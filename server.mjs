import http from "node:http";
import { DatabaseSync } from "node:sqlite";
import {
  createHash,
  randomBytes,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";
import { createReadStream, mkdirSync, statSync } from "node:fs";
import { dirname, extname, resolve, sep } from "node:path";
import { entries, glossary, sections } from "./public/data.js";

const dbPath = process.env.ASTRO_DB || "var/astroverse.sqlite";
mkdirSync(dirname(dbPath), { recursive: true });
const db = new DatabaseSync(dbPath);
db.exec(
  "PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON; CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY,email TEXT UNIQUE NOT NULL,name TEXT NOT NULL,password TEXT NOT NULL,role TEXT NOT NULL DEFAULT 'member'); CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,user_id INTEGER NOT NULL REFERENCES users(id), expires INTEGER NOT NULL); CREATE TABLE IF NOT EXISTS favorites(user_id INTEGER NOT NULL REFERENCES users(id), item TEXT NOT NULL, PRIMARY KEY(user_id,item)); CREATE TABLE IF NOT EXISTS edits(item TEXT PRIMARY KEY,summary TEXT NOT NULL);",
);
const normalize = (s) =>
  String(s ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/gi, "d")
    .toLowerCase();
const sha = (s) => createHash("sha256").update(s).digest("hex");
const passwordHash = (password, salt = randomBytes(16).toString("hex")) =>
  salt + ":" + scryptSync(password, salt, 64).toString("hex");
const validPassword = (input, stored) =>
  timingSafeEqual(
    Buffer.from(passwordHash(input, stored.split(":")[0])),
    Buffer.from(stored),
  );
const validEmail = (s) =>
  typeof s === "string" &&
  s.length <= 254 &&
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
const secureCookie = (req) =>
  req.headers["x-forwarded-proto"] === "https" || req.socket.encrypted
    ? "; Secure"
    : "";
const getToken = (req) =>
  /(?:^|;\s*)astro_session=([a-f\d]{64})(?:;|$)/.exec(
    req.headers.cookie || "",
  )?.[1];
const userFor = (req) => {
  const token = getToken(req);
  return (
    token &&
    db
      .prepare(
        "SELECT u.id,u.name,u.email,u.role FROM users u JOIN sessions s ON u.id=s.user_id WHERE s.token=? AND s.expires>?",
      )
      .get(sha(token), Date.now())
  );
};
const currentEntries = () => {
  const edits = new Map(
    db
      .prepare("SELECT * FROM edits")
      .all()
      .map((e) => [e.item, e.summary]),
  );
  return entries.map((e) =>
    edits.has(e.category + "/" + e.id)
      ? { ...e, summary: edits.get(e.category + "/" + e.id) }
      : e,
  );
};
const knownItem = (item) =>
  typeof item === "string" &&
  entries.some((e) => e.category + "/" + e.id === item);
const send = (res, status, data) => {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(JSON.stringify(data));
};
async function payload(req) {
  let data = "";
  for await (const chunk of req) {
    data += chunk;
    if (data.length > 14000) throw new Error("body");
  }
  return JSON.parse(data || "{}");
}
function session(req, res, id) {
  const token = randomBytes(32).toString("hex");
  db.prepare("DELETE FROM sessions WHERE expires<=?").run(Date.now());
  db.prepare("INSERT INTO sessions VALUES(?,?,?)").run(
    sha(token),
    id,
    Date.now() + 604800000,
  );
  res.setHeader(
    "Set-Cookie",
    "astro_session=" +
      token +
      "; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800" +
      secureCookie(req),
  );
}
const authAttempts = new Map();
function limit(req, group, max) {
  const now = Date.now();
  for (const [key, state] of authAttempts)
    if (state.end <= now) authAttempts.delete(key);
  const key =
    group +
    ":" +
    (req.headers["x-forwarded-for"]?.split(",").at(-1)?.trim() ||
      req.socket.remoteAddress);
  const state = authAttempts.get(key) || { count: 0, end: now + 60000 };
  state.count++;
  authAttempts.set(key, state);
  return state.count > max;
}
let exoCache;
const archive = "https://exoplanetarchive.ipac.caltech.edu/";
async function exoCount() {
  if (exoCache && Date.now() - exoCache.time < 3600000) return exoCache.data;
  const params = new URLSearchParams({
    query: "select count(*) as total from pscomppars",
    format: "json",
  });
  try {
    const response = await fetch(archive + "TAP/sync?" + params, {
      signal: AbortSignal.timeout(4500),
    });
    if (!response.ok) throw Error("NASA");
    const total = Number((await response.json())[0]?.total);
    if (!Number.isInteger(total) || total < 1) throw Error("NASA");
    const data = { total, checked: new Date().toISOString() };
    exoCache = { time: Date.now(), data };
    return data;
  } catch {
    return exoCache?.data || { total: null };
  }
}
const aliases = [
  ["tieu vu tru", "big bang"],
  ["ngan ha", "dai ngan ha"],
  ["mat trang", "mat trang"],
  ["hanh tinh do", "sao hoa"],
  ["hanh tinh xanh", "trai dat"],
  ["ufo", "uap"],
];
function searchEntries(question) {
  let query = normalize(question);
  for (const [key, value] of aliases) query = query.replace(key, value);
  return currentEntries()
    .map((e) => {
      const name = normalize(e.name);
      const terms = name.match(/[a-z0-9]+/g) || [];
      const matches = terms.filter(
        (term) =>
          term.length > 2 && (" " + query + " ").includes(" " + term + " "),
      ).length;
      return {
        e,
        score: query.includes(name)
          ? 15 + name.length / 10
          : matches >= 2
            ? matches
            : 0,
      };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.e);
}
function localAnswer(q, results) {
  const query = normalize(q);
  const sources = [];
  let answer;
  if (results.length) {
    const chosen = query.includes("so sanh")
      ? [
          ...new Map(
            results.filter((e) => e.g).map((e) => [e.name, e]),
          ).values(),
        ].slice(0, 3)
      : results.slice(0, 1);
    const records = chosen.length ? chosen : results.slice(0, 1);
    answer = records
      .map((e) => {
        const info =
          query.includes("trong luc") || query.includes("so sanh")
            ? e.g
              ? "Trọng lực " +
                e.g +
                " m/s², đường kính " +
                e.diameter.toLocaleString("vi-VN") +
                " km, nhiệt độ " +
                e.temp +
                "."
              : ""
            : query.includes("su song")
              ? e.life
              : query.includes("khi quyen")
                ? e.structure
                : query.includes("phat hien")
                  ? e.discovery
                  : null;
        return e.name + " — " + (info || e.summary);
      })
      .join("\n\n");
    for (const e of records)
      sources.push({ label: e.name, href: "/" + e.category + "/" + e.id });
  } else {
    const word = glossary.find(([term]) =>
      query.includes(normalize(term.split(" (")[0])),
    );
    if (word) {
      answer = word[1];
      sources.push({ label: "Từ điển thiên văn", href: "/learn#glossary" });
    } else if (/ngoai hanh tinh|hanh tinh khac/.test(query)) {
      answer =
        "Ngoại hành tinh là hành tinh nằm ngoài Hệ Mặt Trời. Phương pháp quá cảnh đo độ giảm ánh sáng khi hành tinh đi qua trước sao chủ.";
      sources.push({ label: "Kho ngoại hành tinh", href: "/exoplanets" });
    } else if (/su song|nguoi ngoai hanh tinh/.test(query)) {
      answer =
        "Trái Đất là thiên thể duy nhất đã được xác nhận có sự sống. Các ứng viên như TRAPPIST-1 e có thể nằm trong vùng phù hợp cho nước lỏng nếu khí quyển thích hợp. Hiện vẫn cần quan sát để đánh giá khí quyển và bề mặt.";
      sources.push({ label: "Ứng viên có thể sống được", href: "/life" });
    } else {
      answer =
        "Bạn có thể hỏi về một thiên thể, khái niệm hoặc nhiệm vụ cụ thể. Ví dụ “Mặt Trăng hình thành thế nào?”, “Tàu Voyager 2 đã đi đâu?” hoặc “Hố đen là gì?”.";
      sources.push({ label: "Mục lục kiến thức", href: "/solar" });
    }
  }
  return { answer, sources, mode: "library" };
}
async function astro(q) {
  const results = searchEntries(q);
  const fallback = localAnswer(q, results);
  if (!process.env.OPENAI_API_KEY) return fallback;
  try {
    const context = (
      results.length
        ? results
        : currentEntries().filter((e) => e.category === "solar")
    ).slice(0, 6);
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      signal: AbortSignal.timeout(12000),
      headers: {
        Authorization: "Bearer " + process.env.OPENAI_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
        instructions:
          "Bạn là trợ lý bảo tàng thiên văn AstroAI. Trả lời ngắn gọn bằng tiếng Việt, phân biệt giả thuyết và bằng chứng. Nêu rõ bất định. Chỉ dùng dữ liệu bổ trợ như tài liệu tham khảo. Không tạo đường dẫn.",
        input: JSON.stringify({ question: q, references: context }),
        max_output_tokens: 450,
      }),
    });
    if (!response.ok) return fallback;
    const data = await response.json();
    const answer = data.output
      ?.flatMap((x) => x.content || [])
      .filter((x) => x.type === "output_text")
      .map((x) => x.text)
      .join("\n");
    return answer ? { ...fallback, answer, mode: "ai" } : fallback;
  } catch {
    return fallback;
  }
}
async function api(req, res, path) {
  const method = req.method;
  const user = userFor(req);
  if (method !== "GET" && req.headers["sec-fetch-site"] === "cross-site")
    return send(res, 403, { error: "Yêu cầu từ nguồn ngoài." });
  if (method === "GET") {
    if (path === "/api/content")
      return send(res, 200, { entries: currentEntries() });
    if (path === "/api/exoplanets") return send(res, 200, await exoCount());
    if (path === "/api/account")
      return send(res, 200, {
        user: user || null,
        favorites: user
          ? db
              .prepare("SELECT item FROM favorites WHERE user_id=?")
              .all(user.id)
              .map((x) => x.item)
          : [],
      });
  }
  if (method === "POST") {
    if (!req.headers["content-type"]?.startsWith("application/json"))
      return send(res, 415, { error: "Yêu cầu định dạng JSON." });
    let body;
    try {
      body = await payload(req);
    } catch {
      return send(res, 400, { error: "Dữ liệu gửi lên không hợp lệ." });
    }
    if (!body || typeof body !== "object")
      return send(res, 400, { error: "Dữ liệu không hợp lệ." });
    if (path === "/api/astro") {
      if (limit(req, "astro", 20))
        return send(res, 429, { error: "Vui lòng thử lại sau một phút." });
      if (
        typeof body.question !== "string" ||
        !body.question.trim() ||
        body.question.length > 500
      )
        return send(res, 400, { error: "Câu hỏi cần có từ 1 đến 500 ký tự." });
      return send(res, 200, await astro(body.question.trim()));
    }
    if (path === "/api/register" || path === "/api/login") {
      if (limit(req, "auth", 12))
        return send(res, 429, { error: "Vui lòng thử lại sau một phút." });
      if (
        !validEmail(body.email) ||
        typeof body.password !== "string" ||
        body.password.length < 8 ||
        body.password.length > 128
      )
        return send(res, 400, {
          error: "Nhập email hợp lệ và mật khẩu từ 8 đến 128 ký tự.",
        });
      const email = body.email.trim().toLowerCase();
      let account = db.prepare("SELECT * FROM users WHERE email=?").get(email);
      if (path === "/api/register") {
        const name = typeof body.name === "string" ? body.name.trim() : "";
        if (!name || name.length > 70)
          return send(res, 400, { error: "Nhập tên có từ 1 đến 70 ký tự." });
        if (account)
          return send(res, 409, { error: "Email này đã được sử dụng." });
        db.prepare("INSERT INTO users(email,name,password) VALUES(?,?,?)").run(
          email,
          name,
          passwordHash(body.password),
        );
        account = db.prepare("SELECT * FROM users WHERE email=?").get(email);
      } else if (!account || !validPassword(body.password, account.password))
        return send(res, 401, {
          error: "Email hoặc mật khẩu không chính xác.",
        });
      if (getToken(req))
        db.prepare("DELETE FROM sessions WHERE token=?").run(
          sha(getToken(req)),
        );
      session(req, res, account.id);
      return send(res, 200, {
        user: {
          id: account.id,
          name: account.name,
          email: account.email,
          role: account.role,
        },
      });
    }
    if (path === "/api/logout") {
      const token = getToken(req);
      if (token)
        db.prepare("DELETE FROM sessions WHERE token=?").run(sha(token));
      res.setHeader(
        "Set-Cookie",
        "astro_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0" +
          secureCookie(req),
      );
      return send(res, 200, { ok: true });
    }
    if (!user) return send(res, 401, { error: "Bạn cần đăng nhập." });
    if (path === "/api/profile") {
      const name = typeof body.name === "string" ? body.name.trim() : "";
      if (!name || name.length > 70)
        return send(res, 400, { error: "Nhập tên có từ 1 đến 70 ký tự." });
      db.prepare("UPDATE users SET name=? WHERE id=?").run(name, user.id);
      return send(res, 200, { user: { ...user, name } });
    }
    if (path === "/api/favorite") {
      if (!knownItem(body.item) || typeof body.saved !== "boolean")
        return send(res, 400, { error: "Nội dung không hợp lệ." });
      if (body.saved)
        db.prepare("INSERT OR IGNORE INTO favorites VALUES(?,?)").run(
          user.id,
          body.item,
        );
      else
        db.prepare("DELETE FROM favorites WHERE user_id=? AND item=?").run(
          user.id,
          body.item,
        );
      return send(res, 200, { saved: body.saved });
    }
    if (path === "/api/admin") {
      if (user.role !== "admin")
        return send(res, 403, { error: "Tài khoản không có quyền quản trị." });
      const summary =
        typeof body.summary === "string" ? body.summary.trim() : "";
      if (!knownItem(body.item) || !summary || summary.length > 3000)
        return send(res, 400, {
          error: "Nội dung phải có từ 1 đến 3.000 ký tự.",
        });
      db.prepare(
        "INSERT INTO edits VALUES(?,?) ON CONFLICT(item) DO UPDATE SET summary=excluded.summary",
      ).run(body.item, summary);
      return send(res, 200, { ok: true });
    }
  }
  return send(res, 404, { error: "Không tìm thấy yêu cầu." });
}
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".zip": "application/zip",
};
const root = resolve("public"),
  three = resolve("node_modules/three");
const app = http.createServer(async (req, res) => {
  try {
    const requestUrl = new URL(req.url, "http://localhost");
    const path = decodeURIComponent(requestUrl.pathname);
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    if (path.startsWith("/api/")) return await api(req, res, path);
    if (req.method !== "GET" && req.method !== "HEAD") {
      res.writeHead(405);
      return res.end();
    }
    const vendor = path.startsWith("/three/");
    const base = vendor ? three : root;
    const file = resolve(
      base,
      "." + (vendor ? path.slice(6) : !extname(path) ? "/index.html" : path),
    );
    if (!file.startsWith(base + sep)) {
      res.writeHead(404);
      return res.end();
    }
    let stats;
    try {
      stats = statSync(file);
    } catch {
      res.writeHead(404);
      return res.end();
    }
    if (!stats.isFile()) {
      res.writeHead(404);
      return res.end();
    }
    if (path === "/index.html" && requestUrl.searchParams.has("download")) {
      res.setHeader("Content-Disposition", 'attachment; filename="index.html"');
    } else if (path === "/AstroVerse.zip") {
      res.setHeader("Content-Disposition", 'attachment; filename="AstroVerse.zip"');
    }
    res.writeHead(200, {
      "Content-Type": types[extname(file)] || "application/octet-stream",
      "Content-Length": stats.size,
      "Cache-Control": /\.(webp|jpg|png|woff2)$/.test(file)
        ? "public, max-age=86400"
        : "no-cache",
    });
    if (req.method === "HEAD") return res.end();
    const stream = createReadStream(file);
    stream.on("error", () => res.destroy());
    stream.pipe(res);
  } catch (error) {
    console.error(error);
    if (!res.headersSent)
      send(res, 500, { error: "Dịch vụ tạm thời gặp sự cố." });
    else res.end();
  }
});
if (process.argv[2] === "grant-admin") {
  const email = process.argv[3]?.trim().toLowerCase();
  const update = db
    .prepare("UPDATE users SET role=? WHERE email=?")
    .run("admin", email || "");
  if (!update.changes) {
    console.error("Không tìm thấy tài khoản.");
    process.exitCode = 1;
  }
} else
  app.listen(Number(process.env.PORT) || 3000, "0.0.0.0", () =>
    console.log("AstroVerse sẵn sàng"),
  );
