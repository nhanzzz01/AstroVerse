import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const orbitRadii = [0, 8, 11, 15, 20, 29, 43, 56, 68];
const orbitRates = [0, 4.15, 1.62, 1, 0.53, 0.084, 0.034, 0.012, 0.006];
const axialTilt = [7, 0, 177, 23, 25, 3, 27, 98, 28];
const initialAngles = [0, 0.45, 2.1, -0.4, 1.15, 2.7, 0.53, 3.8, 5.5];
const satellites = [
  ["moon", "earth", 2.1, 0.31, 0xb4bac8, 1.9],
  ["phobos", "mars", 1.21, 0.13, 0x9c857e, 6],
  ["deimos", "mars", 1.65, 0.1, 0xaaa198, 4],
  ["io", "jupiter", 3.02, 0.22, 0xe1b95f, 5],
  ["europa", "jupiter", 3.62, 0.23, 0xd2bca4, 3.2],
  ["ganymede", "jupiter", 4.35, 0.33, 0x928778, 2],
  ["callisto", "jupiter", 5.14, 0.27, 0x827673, 1.4],
  ["titan", "saturn", 4.3, 0.32, 0xeeb359, 1.9],
  ["enceladus", "saturn", 3.1, 0.14, 0xdbedf8, 4.8],
  ["triton", "neptune", 2.5, 0.22, 0xc0abac, -2],
];
function orbit(radius, color, opacity) {
  const points = Array.from({ length: 144 }, (_, i) => {
    const a = (i / 144) * Math.PI * 2;
    return new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius);
  });
  return new THREE.LineLoop(
    new THREE.BufferGeometry().setFromPoints(points),
    new THREE.LineBasicMaterial({ color, transparent: true, opacity }),
  );
}
function ringTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 1;
  const ctx = c.getContext("2d");
  const gradient = ctx.createLinearGradient(0, 0, 256, 0);
  for (const [stop, color] of [
    [0, "#9b795900"],
    [0.08, "#b2937068"],
    [0.18, "#b6a188bb"],
    [0.35, "#c5b291ec"],
    [0.55, "#e0c6a2"],
    [0.62, "#ad9368ed"],
    [0.66, "#52463722"],
    [0.7, "#7e6a5590"],
    [0.81, "#b8a383c0"],
    [0.93, "#bca58ca0"],
    [1, "#8e7d5920"],
  ])
    gradient.addColorStop(stop, color);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 256, 1);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function ring(radius) {
  const g = new THREE.RingGeometry(radius * 1.25, radius * 2, 160);
  const p = g.attributes.position,
    uv = g.attributes.uv;
  for (let n = 0; n < p.count; n++)
    uv.setXY(n, (Math.hypot(p.getX(n), p.getY(n)) / radius - 1.25) / 0.75, 0.5);
  const mesh = new THREE.Mesh(
    g,
    new THREE.MeshBasicMaterial({
      map: ringTexture(),
      side: THREE.DoubleSide,
      transparent: true,
      depthWrite: false,
    }),
  );
  mesh.rotation.x = Math.PI / 2;
  return mesh;
}
function stars() {
  const values = [],
    colors = [];
  for (let i = 0; i < 3900; i++) {
    const a = Math.random() * Math.PI * 2,
      z = Math.random() * 2 - 1,
      r = 220 + Math.random() * 180,
      s = Math.sqrt(1 - z * z),
      b = 0.3 + Math.random() * 0.61;
    values.push(r * s * Math.cos(a), r * z, r * s * Math.sin(a));
    colors.push(b * 0.8, b * 0.85, b);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(values, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  return new THREE.Points(
    g,
    new THREE.PointsMaterial({
      size: 0.45,
      transparent: true,
      opacity: 0.8,
      vertexColors: true,
    }),
  );
}
function sunGlow() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(64, 64, 8, 64, 64, 64);
  g.addColorStop(0, "#fff3b1ff");
  g.addColorStop(0.33, "#fba23991");
  g.addColorStop(0.59, "#f8791a32");
  g.addColorStop(1, "#f46a0700");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: new THREE.CanvasTexture(c),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  sprite.scale.set(17.5, 17.5, 1);
  return sprite;
}
export function mount(root, planets, icon, records) {
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
  renderer.setClearColor(0x040511, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  root.prepend(renderer.domElement);
  renderer.domElement.setAttribute(
    "aria-label",
    "Mô hình không gian Hệ Mặt Trời tương tác",
  );
  const scene = new THREE.Scene(),
    camera = new THREE.PerspectiveCamera(46, 1, 0.04, 670);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minDistance = 0.3;
  controls.maxDistance = 165;
  controls.zoomSpeed = 1.02;
  scene.add(stars(), new THREE.AmbientLight(0xaaaaff, 1.1));
  const light = new THREE.PointLight(0xfff1d0, 180, 0, 0.72);
  scene.add(light, sunGlow());
  const sphere = new THREE.SphereGeometry(1, 48, 32),
    loader = new THREE.TextureLoader();
  const objects = new Map(),
    rings = [],
    orbitGroup = new THREE.Group(),
    clickable = [];
  scene.add(orbitGroup);
  function add(id, parent, radius, color, texture) {
    const carrier = new THREE.Group(),
      axis = new THREE.Group();
    const material =
      id === "sun"
        ? new THREE.MeshBasicMaterial({ color })
        : new THREE.MeshStandardMaterial({ color, roughness: 1 });
    if (texture) {
      const map = loader.load("/tex/" + texture + ".jpg", () => {
        material.color.set(0xffffff);
        material.needsUpdate = true;
      });
      map.colorSpace = THREE.SRGBColorSpace;
      map.anisotropy = Math.min(6, renderer.capabilities.getMaxAnisotropy());
      material.map = map;
    }
    const body = new THREE.Mesh(sphere, material);
    body.scale.setScalar(radius);
    body.userData.id = id;
    axis.add(body);
    carrier.add(axis);
    parent.add(carrier);
    clickable.push(body);
    const record = { id, carrier, axis, body, radius };
    objects.set(id, record);
    return record;
  }
  planets
    .filter((p) => p.id !== "moon")
    .forEach((p, i) => {
      const obj = add(p.id, scene, p.radius, p.color, p.id);
      obj.axis.rotation.z = THREE.MathUtils.degToRad(axialTilt[i]);
      obj.distance = orbitRadii[i];
      obj.rate = orbitRates[i];
      obj.phase = initialAngles[i];
      if (i) {
        const line = orbit(obj.distance, 0x7458a5, 0.49);
        orbitGroup.add(line);
        rings.push(line);
      }
      if (p.id === "saturn") obj.axis.add(ring(p.radius));
    });
  satellites.forEach(([id, parent, radius, size, color, rate], i) => {
    const host = objects.get(parent);
    const obj = add(
      id,
      host.carrier,
      size,
      color,
      id === "moon" ? "moon" : null,
    );
    obj.distance = radius;
    obj.rate = rate;
    obj.phase = 0.54 * i;
    obj.satellite = true;
    const line = orbit(radius, 0x737faf, 0.35);
    host.carrier.add(line);
    rings.push(line);
  });
  const target = root.querySelector("#sim-target"),
    speed = root.querySelector("#sim-speed"),
    orbitToggle = root.querySelector("#sim-orbits"),
    pause = root.querySelector("#sim-pause"),
    detail = root.querySelector("#sim-detail");
  const last = new THREE.Vector3(),
    position = new THREE.Vector3(),
    diff = new THREE.Vector3();
  let selected,
    paused = false,
    elapsed = 0,
    frame,
    time = performance.now(),
    press,
    disposed = false;
  function putObjects() {
    for (const object of objects.values()) {
      const theta = elapsed * object.rate * 0.17 + object.phase;
      object.carrier.position.set(
        Math.cos(theta) * object.distance,
        0,
        Math.sin(theta) * object.distance,
      );
      if (object.satellite)
        object.carrier.position.y = Math.sin(theta) * object.distance * 0.14;
      object.body.rotation.y =
        elapsed * (object.id === "sun" ? 0.17 : object.satellite ? 0.6 : 0.54) +
        object.phase;
    }
    scene.updateMatrixWorld(true);
  }
  function focus() {
    selected = objects.get(target.value);
    detail.replaceChildren();
    if (selected) {
      selected.carrier.getWorldPosition(last);
      controls.target.copy(last);
      const r = Math.max(selected.radius * 5.1, 1.55);
      camera.position
        .copy(last)
        .add(new THREE.Vector3(r * 0.59, r * 0.46, r * 0.78));
      controls.minDistance = selected.radius * 1.45;
      const entry = records.find(
        (e) => e.category === "solar" && e.id === selected.id,
      );
      if (entry) {
        const a = document.createElement("a");
        a.href = "/solar/" + entry.id;
        a.textContent = "Hồ sơ " + entry.name + " →";
        detail.append(a);
      }
    } else {
      controls.target.set(0, 0, 0);
      controls.minDistance = 5.5;
      if (root.clientWidth < 650) camera.position.set(12, 90, 118);
      else camera.position.set(18, 50, 76);
    }
    controls.update();
  }
  function size() {
    const width = root.clientWidth,
      height = root.clientHeight;
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  }
  const resize = new ResizeObserver(size);
  resize.observe(root);
  size();
  putObjects();
  focus();
  target.onchange = focus;
  root.querySelector("#sim-reset").onclick = () => {
    elapsed = 0;
    putObjects();
    target.value = "system";
    focus();
  };
  root.querySelector("#sim-full").onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await root.requestFullscreen();
    } catch {
      detail.textContent = "Trình duyệt chưa cấp chế độ toàn màn hình.";
    }
  };
  orbitToggle.onchange = () =>
    rings.forEach((line) => (line.visible = orbitToggle.checked));
  pause.onclick = () => {
    paused = !paused;
    pause.innerHTML = icon(paused ? "play" : "pause");
    pause.setAttribute("aria-label", paused ? "Tiếp tục" : "Tạm dừng");
  };
  const pointer = new THREE.Vector2(),
    ray = new THREE.Raycaster();
  const clickStart = (e) => (press = [e.clientX, e.clientY]);
  const clickEnd = (e) => {
    if (!press || Math.hypot(e.clientX - press[0], e.clientY - press[1]) > 5)
      return;
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.set(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      (-(e.clientY - rect.top) / rect.height) * 2 + 1,
    );
    ray.setFromCamera(pointer, camera);
    const hit = ray.intersectObjects(clickable, false)[0];
    if (hit) {
      target.value = hit.object.userData.id;
      focus();
    }
  };
  renderer.domElement.addEventListener("pointerdown", clickStart);
  renderer.domElement.addEventListener("pointerup", clickEnd);
  function animate(now) {
    if (disposed) return;
    const dt = Math.min((now - time) / 1000, 0.05);
    time = now;
    if (!paused) {
      elapsed += dt * Number(speed.value);
      putObjects();
    }
    if (selected) {
      selected.carrier.getWorldPosition(position);
      diff.copy(position).sub(last);
      camera.position.add(diff);
      controls.target.add(diff);
      last.copy(position);
    }
    controls.update();
    renderer.render(scene, camera);
    frame = requestAnimationFrame(animate);
  }
  renderer.render(scene, camera);
  root.querySelector(".sim-fallback").hidden = true;
  frame = requestAnimationFrame(animate);
  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    resize.disconnect();
    controls.dispose();
    const geometries = new Set(),
      materials = new Set();
    scene.traverse((obj) => {
      if (obj.geometry) geometries.add(obj.geometry);
      if (obj.material) materials.add(obj.material);
    });
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => {
      m.map?.dispose();
      m.dispose();
    });
    renderer.dispose();
  };
}

export function mountSky(art) {
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.4));
  renderer.setClearColor(0x080619);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene(),
    camera = new THREE.PerspectiveCamera(43, 1, 0.06, 580);
  scene.add(stars(), new THREE.AmbientLight(0x93a5fd, 1.1));
  const sun = new THREE.DirectionalLight(0xf2efff, 2.9);
  sun.position.set(-5, 3, -3);
  scene.add(sun);
  const meshes = [],
    loader = new THREE.TextureLoader(),
    sphere = new THREE.SphereGeometry(1, 60, 44);
  let yaw = 0,
    pitch = 0,
    zoom = 1,
    closed = false;
  let loaded = 0;
  function add(image, radius, position) {
    const texture = loader.load("/tex/" + image + ".jpg", () => {
      if (closed) return;
      loaded++;
      if (loaded === 3) {
        art.classList.add("live-sky");
        draw();
      }
    });
    texture.colorSpace = THREE.SRGBColorSpace;
    const material = new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 1,
    });
    const mesh = new THREE.Mesh(sphere, material);
    mesh.scale.setScalar(radius);
    mesh.position.set(...position);
    scene.add(mesh);
    meshes.push(mesh);
    return mesh;
  }
  const earth = add("earth", 4.75, [0, 0, 0]);
  earth.rotation.set(0.16, 0.71, 0.09);
  add("mars", 0.67, [5, 3.7, -3]);
  add("moon", 0.29, [-4.5, 2.8, -1.5]);
  const atmosphere = new THREE.Mesh(
    sphere,
    new THREE.ShaderMaterial({
      uniforms: { alpha: { value: 0.75 } },
      vertexShader:
        "varying vec3 vNormal; varying vec3 vView; void main(){vec4 p=modelViewMatrix*vec4(position,1.0); vView=normalize(-p.xyz); vNormal=normalize(normalMatrix*normal); gl_Position=projectionMatrix*p;}",
      fragmentShader:
        "uniform float alpha; varying vec3 vNormal; varying vec3 vView; void main(){float edge=clamp(1.0-abs(dot(normalize(vNormal),normalize(vView))),0.0,1.0);gl_FragColor=vec4(0.13,0.36,1.0,pow(edge,4.5)*alpha);}",
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  atmosphere.scale.setScalar(4.82);
  scene.add(atmosphere);
  const canvas = renderer.domElement;
  canvas.className = "sky-canvas";
  art.append(canvas);
  function draw() {
    const phi = (yaw * Math.PI) / 50,
      theta = 0.25 + pitch * 0.007,
      radius = 14 / Math.sqrt(zoom);
    camera.position.set(
      Math.sin(phi) * Math.cos(theta) * radius,
      Math.sin(theta) * radius,
      Math.cos(phi) * Math.cos(theta) * radius,
    );
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    camera.projectionMatrix.elements[9] = 0.87;
    renderer.render(scene, camera);
  }
  function resize() {
    const rect = art.getBoundingClientRect();
    if (rect.width && rect.height) {
      camera.aspect = rect.width / rect.height;
      renderer.setSize(art.clientWidth, art.clientHeight, false);
      draw();
    }
  }
  const observer = new ResizeObserver(resize);
  observer.observe(art);
  resize();
  return {
    move(x, y, z) {
      yaw = x;
      pitch = y;
      zoom = z;
      draw();
    },
    dispose() {
      closed = true;
      observer.disconnect();
      sphere.dispose();
      scene.traverse((obj) => {
        if (obj.isPoints) {
          obj.geometry.dispose();
          obj.material.dispose();
        }
      });
      meshes.forEach((mesh) => {
        mesh.material.map.dispose();
        mesh.material.dispose();
      });
      atmosphere.material.dispose();
      renderer.dispose();
      canvas.remove();
    },
  };
}
