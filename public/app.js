import {
  sections,
  entries as initialEntries,
  planets,
  exos,
  glossary,
} from "./data.js";

const strokes = {
  orbit:
    '<circle cx="12" cy="12" r="5"/><ellipse cx="12" cy="12" rx="11" ry="4" transform="rotate(-35 12 12)"/><circle cx="18.5" cy="5.5" r="1.3" fill="currentColor" stroke="none"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.3"/><path d="m16 16 4.4 4.4"/>',
  user: '<circle cx="12" cy="8" r="3.2"/><path d="M5 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2"/>',
  mute: '<path d="M11 4 6 8H3v8h3l5 4zM16 9l5 6m0-6-5 6"/>',
  volume:
    '<path d="M11 4 6 8H3v8h3l5 4zM15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/>',
  triangle: '<path d="m8 4 12 8-12 8z" fill="currentColor" stroke="none"/>',
  spark:
    '<path d="M12 2c1.3 6.1 3.9 8.7 10 10-6.1 1.3-8.7 3.9-10 10-1.3-6.1-3.9-8.7-10-10 6.1-1.3 8.7-3.9 10-10Z"/><path d="M20 2v5m-2.5-2.5h5"/>',
  arrow: '<path d="M3 12h16m-6-6 6 6-6 6"/>',
  cube: '<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10"/>',
  compass:
    '<circle cx="12" cy="12" r="9"/><path d="m16 8-2.6 5.4L8 16l2.6-5.4z"/>',
  mouse: '<rect x="7" y="3" width="10" height="18" rx="5"/><path d="M12 6v4"/>',
  move: '<path d="M12 2v20M2 12h20M9 5l3-3 3 3m-6 14 3 3 3-3M5 9l-3 3 3 3m14-6 3 3-3 3"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  send: '<path d="m22 2-7 20-4-9-9-4zM22 2 11 13"/>',
  star: '<path d="m12 3 2.8 5.7 6.3.9-4.6 4.5 1.1 6.2L12 17.4l-5.6 2.9 1.1-6.2-4.6-4.5 6.3-.9z"/>',
  expand: '<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
  play: '<path d="m7 3 14 9-14 9z"/>',
  pause: '<path d="M8 4v16M16 4v16"/>',
  reset: '<path d="M4 11a8 8 0 1 1 2 6M4 4v7h7"/>',
};
const icon = (name) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
  (strokes[name] || "") +
  "</svg>";
const $ = (s) => document.querySelector(s);
const view = $("#view"),
  modal = $("#modal"),
  drawer = $("#drawer");
const escape = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const norm = (s) =>
  String(s ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/gi, "d")
    .toLowerCase()
    .trim();
const label = (id) => sections.find((s) => s[0] === id)?.[1] || id;
const key = (e) => e.category + "/" + e.id;
const url = (e) => "/" + key(e);
const link = (href, text, classes = "") =>
  '<a class="' + classes + '" href="' + escape(href) + '">' + text + "</a>";
const outside = (href, text) =>
  '<a class="source" target="_blank" rel="noopener noreferrer" href="' +
  escape(href) +
  '">' +
  escape(text) +
  " ↗</a>";
const image = (name, alt = "") =>
  name
    ? '<img src="/img/' +
      escape(name) +
      '.webp" alt="' +
      escape(alt) +
      '" loading="lazy" decoding="async">'
    : "";
const number = (n) =>
  Number(n).toLocaleString("vi-VN", {
    maximumFractionDigits: Math.abs(Number(n)) < 0.01 ? 4 : 2,
  });
const dateText = (d) =>
  /^\d{4}-\d{2}-\d{2}$/.test(d || "") ? d.split("-").reverse().join("/") : d;
const options = (items, select = "") =>
  items
    .map(
      ([val, name]) =>
        '<option value="' +
        escape(val) +
        '"' +
        (String(val) === String(select) ? " selected" : "") +
        ">" +
        escape(name) +
        "</option>",
    )
    .join("");
const photoIDs = {
  earth: "as17-148-22727",
  apollo: "as11-40-5903",
  galaxy: "PIA04921",
  webb: "webb_first_deep_field",
  nebula: "carina_nebula",
  mars: "PIA00407",
  saturn: "PIA21345",
  neptune: "PIA01492",
  jupiter: "PIA02873",
};
let records = initialEntries,
  account = null,
  favorites = new Set(),
  dispose = () => {},
  version = 0;
const navLinks = [
  ["", "Trang chủ"],
  ["solar", "Hệ Mặt Trời"],
  ["exoplanets", "Ngoại hành tinh"],
  ["deep", "Vũ trụ sâu"],
  ["gallery", "Thư viện"],
  ["sim", "Mô phỏng 3D"],
];
const footer = () =>
  '<footer class="footer"><div class="shell"><span>AstroVerse · Bảo tàng vũ trụ trực tuyến</span><span>' +
  outside("https://science.nasa.gov/", "NASA") +
  " · " +
  outside("https://www.esa.int/", "ESA") +
  " · " +
  outside("https://www.jpl.nasa.gov/", "JPL") +
  "</span></div></footer>";
const notice = (t) => '<div class="panel notice">' + t + "</div>";
const facts = (list) =>
  '<dl class="facts">' +
  list
    .filter(([, v]) => v !== undefined && v !== null && v !== "")
    .map(
      ([k, v]) =>
        "<div><dt>" + escape(k) + "</dt><dd>" + escape(v) + "</dd></div>",
    )
    .join("") +
  "</dl>";
const panel = (title, body) =>
  '<section class="panel"><h2>' + title + "</h2>" + body + "</section>";
const renderIcons = (root = document) =>
  root.querySelectorAll("[data-icon]").forEach((n) => {
    n.innerHTML = icon(n.dataset.icon);
  });
renderIcons();
async function api(path, body) {
  const opts =
    body === undefined
      ? {}
      : {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        };
  const response = await fetch("/api/" + path, opts);
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Kết nối chưa thành công.");
  return data;
}
const getAccount = async () => {
  const data = await api("account");
  account = data.user;
  favorites = new Set(data.favorites);
};
function showModal(title, body) {
  modal.innerHTML =
    '<div class="modal-top"><h2>' +
    escape(title) +
    '</h2><button class="square" id="close-modal" aria-label="Đóng">' +
    icon("close") +
    "</button></div>" +
    body;
  $("#close-modal").onclick = () => modal.close();
  if (!modal.open) modal.showModal();
}
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    const r = modal.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      modal.close();
  }
});
function toggleDrawer(open) {
  drawer.hidden = !open;
  $("#rail").setAttribute("aria-expanded", String(open));
}
$("#rail").onclick = () => toggleDrawer(drawer.hidden);
drawer.innerHTML =
  "<h3>Mục lục</h3>" +
  [["", "Trang chủ"], ...sections]
    .map(([id, name]) => link("/" + id, escape(name)))
    .join("");
const refreshNav = (id) =>
  ($("#nav").innerHTML = navLinks
    .map(
      ([path, name]) =>
        '<a href="/' +
        path +
        '"' +
        (id === path ? ' class="active" aria-current="page"' : "") +
        ">" +
        name +
        "</a>",
    )
    .join(""));
function navigation(href) {
  if (location.pathname + location.search + location.hash !== href)
    history.pushState({}, "", href);
  route();
}
document.addEventListener("click", (e) => {
  const a = e.target.closest("a");
  if (
    !a ||
    a.origin !== location.origin ||
    a.target ||
    e.defaultPrevented ||
    e.button !== 0 ||
    e.metaKey ||
    e.ctrlKey ||
    e.altKey ||
    e.shiftKey
  )
    return;
  e.preventDefault();
  if (modal.open) modal.close();
  navigation(a.pathname + a.search + a.hash);
});
window.addEventListener("popstate", route);
function card(e) {
  return (
    '<a class="card' +
    (e.img ? "" : " text-card") +
    '" href="' +
    escape(e.href || url(e)) +
    '">' +
    image(e.img) +
    "<small>" +
    escape(
      e.tag ||
        e.parent ||
        (e.date && dateText(e.date)) ||
        e.method ||
        label(e.category),
    ) +
    "</small><h3>" +
    escape(e.name) +
    "</h3><p>" +
    escape(e.snippet || e.summary) +
    "</p></a>"
  );
}
function page(title, desc, body, back) {
  return (
    '<div class="shell page"><header class="page-head">' +
    (back ? link(back[0], "← " + escape(back[1]), "crumb") : "") +
    '<div class="overline">AstroVerse</div><h1>' +
    escape(title) +
    "</h1>" +
    (desc ? "<p>" + escape(desc) + "</p>" : "") +
    "</header>" +
    body +
    "</div>" +
    footer()
  );
}
function home() {
  const picks = [
    {
      href: "/solar",
      img: "jupiter",
      tag: "LÂN CẬN TRÁI ĐẤT",
      name: "Hệ Mặt Trời",
      summary: "Mặt Trời, tám hành tinh và những vệ tinh tự nhiên.",
    },
    {
      href: "/exoplanets",
      img: "webb",
      tag: "NHỮNG THẾ GIỚI XA XÔI",
      name: "Ngoại hành tinh",
      summary:
        "Tìm hiểu cách chúng ta phát hiện các hành tinh quanh những ngôi sao khác.",
    },
    {
      href: "/deep",
      img: "nebula",
      tag: "VƯỢT XA HỆ MẶT TRỜI",
      name: "Vũ trụ sâu",
      summary: "Hố đen, tinh vân, những ngôi sao và thiên hà.",
    },
  ];
  view.innerHTML =
    '<section class="hero" aria-label="Toàn cảnh không gian" tabindex="0"><div class="hero-art"></div><div class="hero-shade"></div><div class="hero-content"><div class="overline">' +
    icon("spark") +
    ' Bảo tàng vũ trụ trực tuyến</div><h1>Khám phá <span>vũ trụ</span></h1><p>Du hành qua các hành tinh, giải mã những bí ẩn vũ trụ<br class="desktop-break"> và trải nghiệm không gian theo cách của bạn.</p><div class="actions">' +
    link(
      "/solar",
      icon("compass") + " Khám phá ngay " + icon("arrow"),
      "btn primary",
    ) +
    link("/sim", icon("cube") + " Mô phỏng 3D", "btn outline") +
    '</div></div><div class="hero-caption"><div>TRÁI ĐẤT<span>HỆ MẶT TRỜI · DẢI NGÂN HÀ</span></div></div><div class="hero-help"><span>' +
    icon("move") +
    " Kéo để xoay</span><span>" +
    icon("mouse") +
    ' Cuộn để thu phóng</span></div><span class="hero-credit">MINH HỌA TOÀN CẢNH</span></section><section class="shell featured"><div class="section-head"><div><span class="overline">' +
    icon("spark") +
    " Điểm đến nổi bật</span><h2>Bắt đầu hành trình</h2></div>" +
    link("/solar", "Xem Hệ Mặt Trời " + icon("arrow"), "text-link") +
    '</div><div class="grid">' +
    picks.map(card).join("") +
    "</div></section>" +
    footer();
  const hero = $(".hero"),
    art = $(".hero-art");
  let yaw = 0,
    pitch = 0,
    zoom = 1,
    point,
    sky,
    requested = false,
    closed = false;
  dispose = () => {
    closed = true;
    sky?.dispose();
  };
  const startSky = () => {
    if (requested) return;
    requested = true;
    import("./sim.js")
      .then(({ mountSky }) => {
        if (closed) return;
        sky = mountSky(art);
        sky.move(yaw, pitch, zoom);
      })
      .catch(() => {});
  };
  const paint = () => {
    startSky();
    sky?.move(yaw, pitch, zoom);
    art.style.setProperty(
      "--pan",
      (yaw * (hero.clientWidth + (hero.clientWidth <= 600 ? 250 : 0))) / 100 +
        "px",
    );
    art.style.setProperty("--pitch", pitch + "px");
    art.style.setProperty("--zoom", zoom);
  };
  function move(dx, dy) {
    yaw = (yaw + dx) % 100;
    pitch = Math.max(-35, Math.min(35, pitch + dy));
    paint();
  }
  function scale(d) {
    zoom = Math.max(1, Math.min(2.35, zoom + d));
    paint();
  }
  hero.addEventListener("pointerdown", (e) => {
    if (e.target.closest("a") || e.button !== 0) return;
    point = [e.clientX, e.clientY];
    hero.setPointerCapture(e.pointerId);
    hero.classList.add("dragging");
  });
  hero.addEventListener("pointermove", (e) => {
    if (!point) return;
    move(
      ((e.clientX - point[0]) / hero.clientWidth) * 100,
      (e.clientY - point[1]) * 0.47,
    );
    point = [e.clientX, e.clientY];
  });
  for (const ev of ["pointerup", "pointercancel", "lostpointercapture"])
    hero.addEventListener(ev, () => {
      point = null;
      hero.classList.remove("dragging");
    });
  hero.addEventListener(
    "wheel",
    (e) => {
      if (e.ctrlKey || e.target.closest("a")) return;
      if (zoom <= 1 && e.deltaY > 0) return;
      e.preventDefault();
      scale(-e.deltaY * 0.0011);
    },
    { passive: false },
  );
  hero.addEventListener("keydown", (e) => {
    const controls = {
      ArrowLeft: () => move(-4, 0),
      ArrowRight: () => move(4, 0),
      ArrowUp: () => move(0, -8),
      ArrowDown: () => move(0, 8),
      "+": () => scale(0.15),
      "-": () => scale(-0.15),
    };
    if (e.target === hero && controls[e.key]) {
      e.preventDefault();
      controls[e.key]();
    }
  });
}
function searchable(text, query) {
  return norm(query)
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => norm(text).includes(word));
}
function browse(id) {
  const section = sections.find((s) => s[0] === id);
  const isLife = id === "life";
  const items = isLife
    ? records.filter((e) => e.category === "exoplanets" && e.life)
    : id === "saved"
      ? records.filter((e) => (account ? favorites : guestSaved()).has(key(e)))
      : records.filter((e) => e.category === id);
  const facet =
    id === "exoplanets"
      ? ["method", "Phương pháp"]
      : id === "gallery"
        ? ["target", "Thiên thể"]
        : id === "uap"
          ? ["tag", "Trạng thái"]
          : id === "missions" || id === "astronauts"
            ? ["country", "Quốc gia"]
            : id === "solar"
              ? ["parent", "Thiên thể mẹ"]
              : null;
  const instruments = id === "gallery";
  const select = (prop, title, field) =>
    '<select id="' +
    field +
    '" aria-label="' +
    title +
    '">' +
    options([
      ["", title],
      ...[...new Set(items.map((e) => e[prop]).filter(Boolean))]
        .sort()
        .map((x) => [x, x]),
    ]) +
    "</select>";
  let intro = "";
  if (id === "exoplanets")
    intro = notice(
      '<strong id="exo-count">Đang tra cứu số ngoại hành tinh xác nhận…</strong><p>' +
        outside(
          "https://exoplanetarchive.ipac.caltech.edu/",
          "NASA Exoplanet Archive",
        ) +
        "</p>",
    );
  if (isLife)
    intro = notice(
      "<strong>Trái Đất là thiên thể duy nhất đã xác nhận có sự sống.</strong><p>Vùng có thể sống được cho biết mức chiếu xạ có thể cho phép nước lỏng nếu khí quyển phù hợp. Các ứng viên dưới đây cần thêm dữ liệu quan sát.</p>",
    );
  if (id === "uap")
    intro = notice(
      "Các hiện tượng chưa xác định cần thêm dữ liệu để kiểm chứng. Hiện chưa có bằng chứng khoa học xác nhận chúng có nguồn gốc ngoài Trái Đất.",
    );
  if (id === "saved" && !account)
    intro = notice(
      "Bạn có thể lưu nội dung trên thiết bị này hoặc đăng nhập để đồng bộ danh sách yêu thích.",
    );
  if (id === "events")
    intro = notice(
      outside("https://science.nasa.gov/missions/", "Các nhiệm vụ NASA") +
        " · " +
        outside("https://www.nasa.gov/news/", "Tin mới từ NASA"),
    );
  view.innerHTML = page(
    section[1],
    section[2],
    intro +
      '<div class="toolbar"><input id="filter-query" type="search" aria-label="Lọc nội dung" placeholder="Tìm trong chuyên mục…">' +
      (facet ? select(...facet, "facet") : "") +
      (instruments ? select("instrument", "Thiết bị chụp", "instrument") : "") +
      '</div><div id="browse-list"></div>',
  );
  const render = () => {
    const q = $("#filter-query").value,
      f = $("#facet")?.value,
      instrument = $("#instrument")?.value;
    const result = items.filter(
      (e) =>
        searchable(
          [
            e.name,
            e.summary,
            e.tag,
            e.crew,
            e.target,
            e.parent,
            e.method,
            e.country,
            e.date,
          ].join(" "),
          q,
        ) &&
        (!f || e[facet[0]] === f) &&
        (!instrument || e.instrument === instrument),
    );
    $("#browse-list").innerHTML = result.length
      ? id === "universe" || id === "events"
        ? '<div class="timeline">' +
          result
            .map(
              (e) =>
                '<article class="panel"><small>' +
                escape(dateText(e.date)) +
                "</small><h2>" +
                link(url(e), escape(e.name)) +
                "</h2><p>" +
                escape(e.summary) +
                "</p></article>",
            )
            .join("") +
          "</div>"
        : '<div class="grid">' +
          result
            .map((e) => card(isLife ? { ...e, snippet: e.life } : e))
            .join("") +
          "</div>"
      : '<p class="empty">' +
        (id === "saved" && !items.length
          ? "Bạn chưa lưu nội dung nào."
          : "Không tìm thấy nội dung phù hợp.") +
        "</p>";
  };
  $(".toolbar").addEventListener("input", render);
  render();
  if (id === "exoplanets" && !isLife) {
    const target = $("#exo-count");
    api("exoplanets")
      .then((data) => {
        target.textContent = data.total
          ? number(data.total) + " ngoại hành tinh đã được xác nhận"
          : "Tra cứu số lượng cập nhật trong NASA Exoplanet Archive";
        if (data.checked)
          target.title =
            "Cập nhật " + new Date(data.checked).toLocaleString("vi-VN");
      })
      .catch(
        () =>
          (target.textContent =
            "Tra cứu số lượng cập nhật trong NASA Exoplanet Archive"),
      );
  }
}
function media(e) {
  if (!e.img) return "";
  const href =
    e.photo ||
    (photoIDs[e.img]
      ? "https://images.nasa.gov/details/" + photoIDs[e.img]
      : e.link);
  return (
    '<figure class="detail-photo">' +
    image(
      e.img,
      e.category === "solar" || e.category === "gallery"
        ? e.name
        : "Tư liệu liên quan đến " + e.name,
    ) +
    "<figcaption>" +
    escape(e.credit || "Tư liệu ảnh") +
    " · " +
    outside(href, "Xem nguồn ảnh") +
    "</figcaption></figure>"
  );
}
function detail(e) {
  let info = [],
    extra = "",
    related = [];
  if (e.g) {
    info = [
      ["Đường kính trung bình", number(e.diameter) + " km"],
      ["Khối lượng", e.mass],
      ["Nhiệt độ", e.temp],
      ["Trọng lực", number(e.g) + " m/s²"],
      [
        "Khoảng cách đến Mặt Trời",
        e.id === "sun"
          ? "—"
          : e.id === "moon"
            ? "≈ 150 triệu km (gần quỹ đạo Trái Đất)"
            : number(e.distance) + " triệu km",
      ],
      ["Tự quay", e.rotation],
      ["Chu kỳ quỹ đạo", e.period],
    ];
    extra =
      panel("Cấu tạo và khí quyển", "<p>" + escape(e.structure) + "</p>") +
      panel("Khả năng tồn tại sự sống", "<p>" + escape(e.life) + "</p>") +
      panel("Phát hiện khoa học", "<p>" + escape(e.discovery) + "</p>");
    related = records.filter(
      (x) =>
        x.parent === e.name ||
        (x.category === "gallery" && x.target === e.name) ||
        (e.id === "earth" && x.id === "moon"),
    );
  } else if (e.category === "exoplanets") {
    info = [
      ["Khoảng cách đến Trái Đất", "≈ " + number(e.distance) + " năm ánh sáng"],
      ["Năm công bố", e.year],
      ["Phương pháp", e.method],
    ];
    if (e.life)
      extra = panel(
        "Điều kiện có thể phù hợp cho sự sống",
        "<p>" +
          escape(e.life) +
          '</p><p class="muted">Hiện chưa có bằng chứng xác nhận sự sống tại đây.</p>',
      );
  } else if (e.category === "missions") {
    info = [
      ["Ngày phóng", dateText(e.date)],
      ["Quốc gia hoặc tổ chức", e.country],
      ["Mục tiêu", e.objective],
      ["Hành trình", e.route],
      ["Phi hành đoàn", e.crew],
    ];
  } else if (e.category === "astronauts") {
    info = [
      ["Quốc tịch", e.country],
      ["Năm sinh – mất", e.date],
      ["Số chuyến bay", e.flights],
      ["Nhiệm vụ", e.crew],
    ];
    related = records.filter(
      (x) => x.category === "missions" && x.crew?.includes(e.name),
    );
  } else if (e.category === "gallery") {
    info = [
      ["Thời điểm", dateText(e.date)],
      ["Thiết bị", e.instrument],
      ["Thiên thể hoặc địa điểm", e.target],
    ];
  } else if (e.date || e.tag || e.parent) {
    info = [
      ["Thời điểm", dateText(e.date)],
      ["Nhân vật hoặc tổ chức", e.crew],
      ["Phân loại", e.tag],
      ["Thiên thể mẹ", e.parent],
    ];
  }
  const saved = account ? favorites.has(key(e)) : guestSaved().has(key(e));
  view.innerHTML = page(
    e.name,
    "",
    '<div class="toolbar"><button class="btn" id="fav">' +
      icon("star") +
      " <span>" +
      (saved ? "Đã lưu" : "Lưu yêu thích") +
      "</span></button>" +
      (e.g
        ? link(
            "/sim?planet=" + encodeURIComponent(e.id),
            icon("cube") + " Quan sát 3D",
            "btn outline",
          )
        : "") +
      '</div><div class="split"><div>' +
      media(e) +
      panel(
        e.g && !e.parent
          ? "Lịch sử hình thành"
          : e.category === "missions"
            ? "Kết quả"
            : e.category === "astronauts"
              ? "Tiểu sử và thành tựu"
              : e.category === "gallery"
                ? "Ý nghĩa khoa học"
                : "Tổng quan",
        "<p>" + escape(e.summary) + "</p>",
      ) +
      (e.video
        ? panel(
            "Phim tư liệu",
            (e.videoFile
              ? '<video class="documentary" controls preload="none" playsinline' +
                (e.img ? ' poster="/img/' + escape(e.img) + '.webp"' : "") +
                '><source src="' +
                escape(e.videoFile) +
                '" type="video/mp4"></video>'
              : "") + outside(e.video, "Xem hồ sơ video"),
          )
        : "") +
      panel("Nguồn tham khảo", outside(e.link, "Mở tài liệu gốc")) +
      "</div><div>" +
      (info.length ? panel("Thông tin", facts(info)) : "") +
      extra +
      "</div></div>" +
      (related.length
        ? '<div class="section-head"><h2>Tư liệu liên quan</h2></div><div class="grid">' +
          related.map(card).join("") +
          "</div>"
        : ""),
    ["/" + e.category, label(e.category)],
  );
  if (!info.length && !extra)
    view.querySelector(".split").classList.add("single");
  const fav = $("#fav");
  fav.onclick = async () => {
    fav.disabled = true;
    const next = fav.getAttribute("aria-pressed") !== "true";
    try {
      if (account) {
        await api("favorite", { item: key(e), saved: next });
        if (next) favorites.add(key(e));
        else favorites.delete(key(e));
      } else {
        const items = guestSaved();
        if (next) items.add(key(e));
        else items.delete(key(e));
        localStorage.setItem("astro-favorites", JSON.stringify([...items]));
      }
      fav.setAttribute("aria-pressed", String(next));
      fav.querySelector("span").textContent = next ? "Đã lưu" : "Lưu yêu thích";
    } catch (error) {
      fav.querySelector("span").textContent = error.message;
    } finally {
      fav.disabled = false;
    }
  };
  fav.setAttribute("aria-pressed", String(saved));
}
function guestSaved() {
  try {
    return new Set(JSON.parse(localStorage.getItem("astro-favorites") || "[]"));
  } catch {
    return new Set();
  }
}
function findDialog() {
  showModal(
    "Tìm kiếm AstroVerse",
    '<input id="site-query" class="full-input" type="search" placeholder="Nhập tên hành tinh, nhiệm vụ, phi hành gia…" aria-label="Nội dung tìm kiếm"><div class="toolbar"><select id="site-filter" aria-label="Lọc theo chuyên mục">' +
      options([
        ["", "Tất cả chuyên mục"],
        ...sections.filter((s) => s[0] !== "saved").map((s) => s.slice(0, 2)),
      ]) +
      '</select></div><div id="results" aria-live="polite"></div>',
  );
  const input = $("#site-query"),
    filter = $("#site-filter");
  function render() {
    const query = input.value,
      category = filter.value;
    const rows = records
      .filter(
        (e) =>
          (!category || e.category === category) &&
          searchable(
            [
              e.name,
              e.summary,
              e.method,
              e.crew,
              e.instrument,
              e.target,
              e.parent,
              e.date,
              label(e.category),
            ].join(" "),
            query,
          ),
      )
      .sort(
        (a, b) =>
          Number(norm(b.name).includes(norm(query))) -
          Number(norm(a.name).includes(norm(query))),
      );
    $("#results").innerHTML =
      query || category
        ? rows.length
          ? rows
              .slice(0, 30)
              .map((e) =>
                link(
                  url(e),
                  "<b>" +
                    escape(e.name) +
                    "</b><small>" +
                    escape(label(e.category)) +
                    "</small>",
                  "result",
                ),
              )
              .join("")
          : '<p class="empty">Không tìm thấy kết quả.</p>'
        : sections
            .slice(0, 6)
            .map(([id, name]) =>
              link(
                "/" + id,
                "<b>" + escape(name) + "</b>" + icon("arrow"),
                "result",
              ),
            )
            .join("");
  }
  input.oninput = filter.oninput = render;
  render();
  input.focus();
}
$("#search").onclick = findDialog;
document.addEventListener("keydown", (e) => {
  if (
    e.key === "/" &&
    !e.metaKey &&
    !e.ctrlKey &&
    !e.altKey &&
    !e.target.matches("input,textarea,select,[contenteditable]") &&
    !modal.open
  ) {
    e.preventDefault();
    findDialog();
  }
  if (e.key === "Escape" && !drawer.hidden) toggleDrawer(false);
});
function accountDialog(mode = "login") {
  if (account) {
    showModal(
      "Tài khoản AstroVerse",
      '<form class="form-stack" id="profile-form"><label>Tên hiển thị<input name="name" required maxlength="70" value="' +
        escape(account.name) +
        '"></label><p class="muted">' +
        escape(account.email) +
        '</p><button class="btn primary">Lưu thông tin</button><p class="form-note" aria-live="polite"></p></form><div class="toolbar">' +
        link("/saved", "Nội dung yêu thích", "btn") +
        (account.role === "admin"
          ? link("/admin", "Quản trị dữ liệu", "btn")
          : "") +
        '<button class="btn" id="logout">Đăng xuất</button></div>',
    );
    $("#profile-form").onsubmit = async (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      try {
        const data = await api(
          "profile",
          Object.fromEntries(new FormData(form)),
        );
        account = data.user;
        form.querySelector(".form-note").textContent = "Đã lưu thông tin.";
      } catch (error) {
        form.querySelector(".form-note").textContent = error.message;
      }
    };
    $("#logout").onclick = async () => {
      try {
        await api("logout", {});
        await getAccount();
        modal.close();
        route(false);
      } catch (error) {
        $(".form-note").textContent = error.message;
      }
    };
    return;
  }
  const register = mode === "register";
  showModal(
    register ? "Tạo tài khoản" : "Đăng nhập",
    '<form id="auth-form" class="form-stack">' +
      (register
        ? '<label>Tên hiển thị<input name="name" autocomplete="name" required maxlength="70"></label>'
        : "") +
      '<label>Email<input type="email" name="email" autocomplete="email" required maxlength="254"></label><label>Mật khẩu<input type="password" name="password" autocomplete="' +
      (register ? "new-password" : "current-password") +
      '" required minlength="8" maxlength="128"></label><button class="btn primary">' +
      (register ? "Đăng ký" : "Đăng nhập") +
      '</button><p class="form-note" aria-live="polite"></p></form><button id="swap-auth" class="btn">' +
      (register ? "Đã có tài khoản? Đăng nhập" : "Tạo tài khoản mới") +
      "</button>",
  );
  $("#swap-auth").onclick = () =>
    accountDialog(register ? "login" : "register");
  $("#auth-form").onsubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget,
      status = form.querySelector(".form-note"),
      submit = form.querySelector("button");
    submit.disabled = true;
    try {
      const data = await api(mode, Object.fromEntries(new FormData(form)));
      account = data.user;
      await getAccount();
      modal.close();
      route(false);
    } catch (error) {
      status.textContent = error.message;
    } finally {
      submit.disabled = false;
    }
  };
}
$("#account").onclick = () => accountDialog();
function administer() {
  if (account?.role !== "admin") {
    view.innerHTML = page(
      "Quản trị dữ liệu",
      "Tài khoản quản trị có thể cập nhật phần nội dung tóm tắt.",
      '<button class="btn" id="open-account">Tài khoản</button>',
    );
    $("#open-account").onclick = () => accountDialog();
    return;
  }
  view.innerHTML = page(
    "Quản trị dữ liệu",
    "Các thay đổi phần tóm tắt sẽ xuất hiện trong trang chuyên mục và công cụ tìm kiếm.",
    panel(
      "Cập nhật nội dung",
      '<form id="edit-form" class="form-stack"><label>Mục dữ liệu<select name="item">' +
        options(
          records.map((e) => [key(e), label(e.category) + " · " + e.name]),
        ) +
        '</select></label><label>Tóm tắt<textarea name="summary" rows="8" required maxlength="3000"></textarea></label><button class="btn primary">Lưu cập nhật</button><p class="form-note" aria-live="polite"></p></form>',
    ),
  );
  const form = $("#edit-form");
  const fill = () =>
    (form.elements.summary.value =
      records.find((e) => key(e) === form.elements.item.value)?.summary || "");
  form.elements.item.oninput = fill;
  fill();
  form.onsubmit = async (e) => {
    e.preventDefault();
    try {
      await api("admin", Object.fromEntries(new FormData(form)));
      records = (await api("content")).entries;
      form.querySelector(".form-note").textContent = "Đã cập nhật dữ liệu.";
    } catch (error) {
      form.querySelector(".form-note").textContent = error.message;
    }
  };
}
function learn() {
  const planetOptions = planets.map((p) => [p.id, p.name]);
  const pick = (name, id, selected, opts = planetOptions) =>
    "<label>" +
    name +
    ' <select id="' +
    id +
    '">' +
    options(opts, selected) +
    "</select></label>";
  const quiz = [
    [
      "Thiên thể nào có vành đai nổi bật nhất?",
      ["Sao Hỏa", "Sao Thổ", "Sao Thủy"],
      1,
      "Các vành đai Sao Thổ gồm phần lớn là các mảnh băng.",
    ],
    [
      "Ánh sáng Mặt Trời đến Trái Đất mất khoảng bao lâu?",
      ["8 giây", "8 phút 20 giây", "8 giờ"],
      1,
      "Khoảng cách trung bình là 149,6 triệu km.",
    ],
    [
      "Ai là người Việt Nam đầu tiên bay vào vũ trụ?",
      ["Phạm Tuân", "Yuri Gagarin", "Viktor Gorbatko"],
      0,
      "Phạm Tuân bay trên Soyuz 37 vào năm 1980.",
    ],
    [
      "Thiên thể nào đã được xác nhận có sự sống?",
      ["TRAPPIST-1 e", "Sao Hỏa", "Trái Đất"],
      2,
      "Trái Đất là trường hợp duy nhất đã được xác nhận.",
    ],
  ];
  const compare = panel(
    "So sánh thiên thể",
    '<div class="toolbar">' +
      pick("Thiên thể A", "compare-a", "earth") +
      pick("Thiên thể B", "compare-b", "mars") +
      '</div><div id="compare-output" class="table-wrap" aria-live="polite"></div>',
  );
  const weight = panel(
    "Trọng lượng trên thiên thể khác",
    '<div class="toolbar"><label>Khối lượng (kg) <input id="mass" type="number" min="0" step="any" value="60"></label>' +
      pick("Thiên thể", "weight-target", "mars") +
      '</div><p id="weight-output" aria-live="polite"></p>',
  );
  const travel = panel(
    "Ước tính thời gian di chuyển",
    '<div class="toolbar"><label>Quãng đường (km) <input id="travel-distance" type="number" min="0" step="any" value="384400"></label><label>Tốc độ (km/h) <input id="travel-speed" type="number" min="0.000001" step="any" value="28000"></label></div><p id="travel-output" aria-live="polite"></p><p class="muted">Ước tính với tốc độ không đổi và đường đi thẳng.</p>',
  );
  const quizContent = panel(
    "Trắc nghiệm thiên văn",
    '<form id="quiz">' +
      quiz
        .map(
          ([question, answers], index) =>
            '<fieldset class="question"><legend>' +
            escape(question) +
            "</legend>" +
            answers
              .map(
                (answer, j) =>
                  '<label><input type="radio" name="q' +
                  index +
                  '" value="' +
                  j +
                  '" required> ' +
                  escape(answer) +
                  "</label>",
              )
              .join("") +
            '<small class="quiz-feedback"></small></fieldset>',
        )
        .join("") +
      '<button class="btn primary">Chấm điểm</button><p class="form-note" aria-live="polite"></p></form>',
  );
  const dictionary = panel(
    "Từ điển thiên văn",
    '<div id="glossary"><input id="glossary-query" class="full-input" type="search" placeholder="Tìm thuật ngữ…" aria-label="Tìm thuật ngữ"><dl id="glossary-results"></dl></div>',
  );
  view.innerHTML = page(
    "Góc học tập",
    sections.find((s) => s[0] === "learn")[2],
    compare +
      '<div class="split"><div>' +
      weight +
      travel +
      "</div><div>" +
      quizContent +
      "</div></div>" +
      dictionary,
  );
  const get = (id) => planets.find((p) => p.id === $("#" + id).value);
  function calculate() {
    const a = get("compare-a"),
      b = get("compare-b");
    $("#compare-output").innerHTML =
      '<table class="compare-table"><thead><tr><th>Thông số</th><th>' +
      a.name +
      "</th><th>" +
      b.name +
      "</th></tr></thead><tbody>" +
      [
        ["Đường kính", number(a.diameter) + " km", number(b.diameter) + " km"],
        ["Khối lượng", a.mass, b.mass],
        ["Nhiệt độ", a.temp, b.temp],
        ["Trọng lực", number(a.g) + " m/s²", number(b.g) + " m/s²"],
        ["Chu kỳ quỹ đạo", a.period, b.period],
      ]
        .map(
          (row) =>
            "<tr>" +
            row.map((cell) => "<td>" + escape(cell) + "</td>").join("") +
            "</tr>",
        )
        .join("") +
      "</tbody></table>";
    const mass = $("#mass").valueAsNumber,
      target = get("weight-target"),
      weightValue = mass * target.g;
    $("#weight-output").textContent =
      Number.isFinite(weightValue) && mass >= 0
        ? number(weightValue) +
          " N tại " +
          target.name +
          " · Tương đương số chỉ khoảng " +
          number(weightValue / 9.81) +
          " kg trên cân lò xo hiệu chuẩn tại Trái Đất."
        : "Nhập khối lượng hợp lệ.";
    const distance = $("#travel-distance").valueAsNumber,
      speed = $("#travel-speed").valueAsNumber,
      hours = distance / speed;
    $("#travel-output").textContent =
      Number.isFinite(hours) && distance >= 0 && speed > 0
        ? number(hours) + " giờ · khoảng " + number(hours / 24) + " ngày"
        : "Nhập quãng đường không âm và tốc độ lớn hơn 0.";
  }
  for (const input of [
    "compare-a",
    "compare-b",
    "mass",
    "weight-target",
    "travel-distance",
    "travel-speed",
  ])
    $("#" + input).oninput = calculate;
  calculate();
  const drawGlossary = () =>
    ($("#glossary-results").innerHTML =
      glossary
        .filter((row) => searchable(row.join(" "), $("#glossary-query").value))
        .map(
          ([name, def]) =>
            '<div class="panel"><dt><b>' +
            escape(name) +
            "</b></dt><dd>" +
            escape(def) +
            "</dd></div>",
        )
        .join("") || '<p class="empty">Không tìm thấy thuật ngữ.</p>');
  $("#glossary-query").oninput = drawGlossary;
  drawGlossary();
  $("#quiz").onsubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget,
      data = new FormData(form);
    let points = 0;
    quiz.forEach(([, answers, correct, why], index) => {
      const passed = Number(data.get("q" + index)) === correct;
      if (passed) points++;
      form.querySelectorAll(".quiz-feedback")[index].textContent =
        (passed ? "Chính xác. " : "Đáp án: " + answers[correct] + ". ") + why;
    });
    form.querySelector(".form-note").textContent =
      "Kết quả: " + points + "/" + quiz.length;
  };
}
function simulation() {
  const search = new URLSearchParams(location.search);
  const start = search.get("planet") || "system";
  const local = search.get("mode") === "astroverse" || search.has("planet");
  const nasaUrl = "https://eyes.nasa.gov/apps/solar-system/";
  const modeLink = (href, name, active) =>
    `<a href="${href}"${active ? ' aria-current="page"' : ""}>${name}</a>`;
  const modes =
    '<nav class="sim-modes" aria-label="Chọn mô phỏng">' +
    modeLink("/sim", "NASA Eyes", !local) +
    modeLink("/sim?mode=astroverse", "AstroVerse 3D", local) +
    "</nav>";
  if (!local) {
    view.innerHTML =
      '<section class="sim sim-nasa" aria-label="Mô phỏng NASA Eyes"><header class="nasa-bar"><div><h1>Hệ Mặt Trời 3D</h1>' +
      modes +
      "</div>" +
      outside(nasaUrl, "Mở tại NASA") +
      '</header><iframe class="nasa-viewer" title="NASA Eyes on the Solar System" src="' +
      nasaUrl +
      '" allow="fullscreen" allowfullscreen></iframe></section>';
    return;
  }
  const targets = [
    ["system", "Toàn hệ"],
    ...planets.map((x) => [x.id, x.name]),
    ["europa", "Europa"],
    ["titan", "Titan"],
    ["enceladus", "Enceladus"],
    ["phobos", "Phobos"],
    ["deimos", "Deimos"],
    ["io", "Io"],
    ["ganymede", "Ganymede"],
    ["callisto", "Callisto"],
    ["triton", "Triton"],
  ];
  view.innerHTML =
    '<section class="sim" aria-label="Mô phỏng Hệ Mặt Trời"><div class="sim-title"><h1>Hệ Mặt Trời 3D</h1><small>Kéo để xoay · Cuộn để thu phóng</small></div><div class="sim-info">' +
    modes +
    '<div id="sim-detail"></div></div><div class="sim-fallback" role="status">Đang khởi tạo mô phỏng WebGL…</div><div class="sim-legend">Kích thước, khoảng cách và tốc độ đã được điều chỉnh để dễ quan sát.</div><div class="sim-toolbar"><button id="sim-pause" aria-label="Tạm dừng">' +
    icon("pause") +
    '</button><select id="sim-target" aria-label="Chọn thiên thể">' +
    options(targets, start) +
    '</select><label>Tốc độ <select id="sim-speed">' +
    options(
      [
        [0.25, "0,25×"],
        [1, "1×"],
        [5, "5×"],
        [20, "20×"],
        [100, "100×"],
      ],
      1,
    ) +
    '</select></label><label><input id="sim-orbits" type="checkbox" checked> Quỹ đạo</label><button id="sim-reset" aria-label="Đặt lại góc nhìn">' +
    icon("reset") +
    '</button><button id="sim-full" aria-label="Toàn màn hình">' +
    icon("expand") +
    "</button></div></section>";
  const shell = $(".sim"),
    navVersion = version;
  import("./sim.js")
    .then(({ mount }) => {
      if (navVersion !== version) return;
      dispose = mount(shell, planets, icon, records);
    })
    .catch((err) => {
      console.error(err);
      if (shell.isConnected)
        shell.querySelector(".sim-fallback").innerHTML =
          "Thiết bị hoặc trình duyệt hiện không khởi tạo được WebGL. " +
          link("/sim", "Mở NASA Eyes", "source");
    });
}
function route(reset = true) {
  version++;
  dispose();
  dispose = () => {};
  toggleDrawer(false);
  const parts = location.pathname.split("/").filter(Boolean);
  const [id = "", slug] = parts;
  refreshNav(id);
  document.body.classList.toggle("is-sim", id === "sim");
  if (!id) home();
  else if (id === "sim" && !slug) simulation();
  else if (id === "learn" && !slug) learn();
  else if (id === "admin" && !slug) administer();
  else if (
    slug &&
    parts.length === 2 &&
    records.some((e) => e.id === slug && e.category === id)
  )
    detail(records.find((e) => e.id === slug && e.category === id));
  else if (!slug && sections.some((s) => s[0] === id)) browse(id);
  else
    view.innerHTML = page(
      "Không tìm thấy trang",
      "Đường dẫn này không có trong AstroVerse.",
      link("/", "Về trang chủ", "btn primary"),
    );
  document.title = id
    ? (view.querySelector("h1")?.textContent || "Khám phá") + " · AstroVerse"
    : "AstroVerse · Vũ trụ";
  if (reset) {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView();
      else window.scrollTo(0, 0);
    } else window.scrollTo(0, 0);
  }
}
const chat = $("#chat"),
  log = $("#chat-log"),
  chatForm = $("#chat-form");
function toggleChat(open) {
  chat.hidden = !open;
  $("#ai").setAttribute("aria-expanded", String(open));
  if (open) chatForm.querySelector("input").focus();
}
$("#ai").onclick = () => toggleChat(chat.hidden);
$("#hide-chat").onclick = () => {
  toggleChat(false);
  $("#ai").focus();
};
function appendChat(text, className = "") {
  const p = document.createElement("p");
  p.className = className;
  p.textContent = text;
  log.append(p);
  log.scrollTop = log.scrollHeight;
  return p;
}
let asking = false;
async function ask(question) {
  if (asking || !question.trim()) return;
  asking = true;
  chatForm.querySelector("button").disabled = true;
  appendChat(question, "mine");
  const reply = appendChat("Đang tra cứu…");
  try {
    const data = await api("astro", { question });
    reply.textContent = data.answer;
    for (const source of data.sources) {
      const a = document.createElement("a");
      a.href = source.href;
      a.textContent = "↗ " + source.label;
      reply.append(a);
    }
    const mode = document.createElement("small");
    mode.style.display = "block";
    mode.textContent =
      data.mode === "ai"
        ? "AstroAI · Mô hình AI"
        : "AstroAI · Tra cứu thư viện";
    reply.append(mode);
  } catch (error) {
    reply.textContent = error.message || "Không kết nối được AstroAI.";
  } finally {
    asking = false;
    chatForm.querySelector("button").disabled = false;
    log.scrollTop = log.scrollHeight;
  }
}
chatForm.onsubmit = (e) => {
  e.preventDefault();
  const input = chatForm.querySelector("input");
  if (asking) return;
  const value = input.value.trim();
  input.value = "";
  ask(value);
};
$(".suggestions").onclick = (e) => {
  if (e.target.matches("button")) ask(e.target.textContent);
};
let audio,
  volume,
  ambienceOn = false;
function buildAudio() {
  audio = new AudioContext();
  volume = audio.createGain();
  volume.gain.value = 0;
  volume.connect(audio.destination);
  const filter = audio.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 520;
  filter.connect(volume);
  for (const [frequency, level] of [
    [55, 0.25],
    [82.41, 0.18],
    [110, 0.14],
    [164.81, 0.1],
    [220, 0.06],
    [261.63, 0.045],
  ]) {
    const voice = audio.createOscillator(),
      gain = audio.createGain(),
      lfo = audio.createOscillator(),
      depth = audio.createGain();
    voice.type = "sine";
    voice.frequency.value = frequency;
    gain.gain.value = level;
    lfo.frequency.value = 0.063 + frequency / 1500;
    depth.gain.value = level * 0.47;
    lfo.connect(depth).connect(gain.gain);
    voice.connect(gain).connect(filter);
    voice.start();
    lfo.start();
  }
}
async function setSound(enabled) {
  try {
    if (enabled) {
      if (!audio) buildAudio();
      await Promise.race([
        audio.resume(),
        new Promise((_, reject) =>
          setTimeout(
            () => reject(new Error("Âm thanh đang chờ tương tác.")),
            1000,
          ),
        ),
      ]);
      if (audio.state !== "running") return;
    }
    if (volume)
      volume.gain.setTargetAtTime(enabled ? 0.21 : 0, audio.currentTime, 0.24);
    ambienceOn = enabled;
    $("#sound").innerHTML = icon(enabled ? "volume" : "mute");
    $("#sound").setAttribute(
      "aria-label",
      enabled ? "Tắt âm thanh" : "Bật âm thanh",
    );
    $("#sound").setAttribute("aria-pressed", String(enabled));
    localStorage.setItem("astro-sound", enabled ? "on" : "off");
  } catch (error) {
    $("#sound").title = error.message;
  }
}
$("#sound").onclick = () => setSound(!ambienceOn);
if (
  localStorage.getItem("astro-sound") !== "off" &&
  navigator.getAutoplayPolicy?.("audiocontext") === "allowed"
)
  setSound(true);
route(false);
const loadedPath = location.pathname;
Promise.allSettled([
  api("content").then((data) => {
    records = data.entries;
  }),
  getAccount(),
]).then(() => {
  if (
    location.pathname === loadedPath &&
    location.pathname !== "/" &&
    location.pathname !== "/sim"
  )
    route(false);
});
