import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { ZONES, SCENARIOS, LEVERS, DEFAULTS, PRESET_TANGGUH, TARGET, evaluate } from "./model.js";

/* ---------------- state ---------------- */
const KEY = "kotatangguh_v1";
let saved = {};
try { saved = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { saved = {}; }
const S = {
  p: { ...DEFAULTS, ...(saved.p || {}) },
  sc: SCENARIOS[saved.sc] ? saved.sc : "ransom",
  filter: "all",
  sel: null,
  day: true,
  run: null,
};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ p: S.p, sc: S.sc })); } catch (e) {} };
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const lvl = (v) => (v >= 70 ? "ok" : v >= 40 ? "mid" : "bad");
const COL = { ok: 0x3c8a68, mid: 0xd39a2a, bad: 0xc4553f };
const TAGS = { wajib: ["W", "t-w", ""], soa: ["A", "t-s", "s"], bp: ["BP", "t-b", "b"] };

/* ---------------- layout ---------------- */
const POS = {
  hq: [-12, -6], dc: [-2, -12], dr: [14, 12], vault: [-20, -14],
  soc: [4, -4], vendor: [13, -15], comms: [-22, 3],
};
const RING = { hq: 6, dc: 7, dr: 5.6, vault: 4, soc: 4.2, vendor: 4.5, comms: 3 };
const TOP = { hq: 12.5, dc: 5, dr: 4.6, vault: 5, soc: 6.5, vendor: 10, comms: 13 };
const RIVER = [[-34, 15], [-14, 8], [0, 6], [10, 0], [18, -10], [26, -26]];

/* ---------------- renderer ---------------- */
const stage = $("stage");
let renderer = null;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  stage.appendChild(renderer.domElement);
} catch (e) {
  renderer = null;
  $("noGl").classList.remove("hidden");
}

const scene = new THREE.Scene();
const DAY = { bg: 0xece6d6, fog: 0xece6d6, sun: 0xfff4dd, sunI: 2.2, hemi: 1.15 };
const DUSK = { bg: 0xe9d6c6, fog: 0xe9d6c6, sun: 0xffc48a, sunI: 1.5, hemi: 0.8 };
scene.background = new THREE.Color(DAY.bg);
scene.fog = new THREE.Fog(DAY.fog, 110, 210);

const camera = new THREE.PerspectiveCamera(30, 1, 0.5, 500);
camera.position.set(52, 50, 58);
let controls = null;
if (renderer) {
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.maxPolarAngle = 1.22;
  controls.minDistance = 28;
  controls.maxDistance = 150;
  controls.target.set(-2, 0, -2);
}

const hemi = new THREE.HemisphereLight(0xfff8e8, 0xc9c0a6, DAY.hemi);
scene.add(hemi);
const sun = new THREE.DirectionalLight(DAY.sun, DAY.sunI);
sun.position.set(30, 50, 20);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -45, right: 45, top: 45, bottom: -45, near: 1, far: 140 });
sun.shadow.bias = -0.0008;
scene.add(sun);

/* ---------------- helpers ---------------- */
const matCache = {};
function mat(color, opts = {}) {
  const k = color + JSON.stringify(opts);
  if (!matCache[k]) matCache[k] = new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0.02, flatShading: true, ...opts });
  return matCache[k];
}
function mesh(geo, m, x = 0, y = 0, z = 0, parent = scene, shadow = true) {
  const o = new THREE.Mesh(geo, m);
  o.position.set(x, y, z);
  o.castShadow = shadow;
  o.receiveShadow = true;
  parent.add(o);
  return o;
}
const box = (w, h, d, c, x, y, z, parent) => mesh(new THREE.BoxGeometry(w, h, d), mat(c), x, y + h / 2, z, parent);
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

const P = { cream: 0xefe7d4, sand: 0xd9cdb0, brick: 0xc66a4a, green: 0x3f7a5c, navy: 0x2c4a6e, glass: 0x9cc3cf, dark: 0x3a3f38, stone: 0xbdb5a0, white: 0xfbfaf5 };

/* ---------------- ground & river ---------------- */
box(70, 3, 56, 0xcfc5a8, 0, -3, 0);
const top = mesh(new THREE.BoxGeometry(68, 0.4, 54), mat(0xe4ddc8), 0, -0.2, 0, scene, false);
top.receiveShadow = true;
for (let i = 0; i < 9; i++) {
  const g = mesh(new THREE.CircleGeometry(4 + rnd() * 5, 18), mat(0xd3dcb9), -30 + rnd() * 60, 0.02, -24 + rnd() * 48, scene, false);
  g.rotation.x = -Math.PI / 2;
}
const riverCurve = new THREE.CatmullRomCurve3(RIVER.map(([x, z]) => new THREE.Vector3(x, 0.05, z)));
const riverPts = riverCurve.getPoints(120);
(function buildRiver() {
  const pos = [], idx = [], W = 2.6;
  riverPts.forEach((p, i) => {
    const t = riverCurve.getTangent(i / (riverPts.length - 1));
    const n = new THREE.Vector3(-t.z, 0, t.x).normalize().multiplyScalar(W);
    pos.push(p.x + n.x, 0.06, p.z + n.z, p.x - n.x, 0.06, p.z - n.z);
    if (i) { const a = (i - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  const r = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0x2f8f86, roughness: 0.35, metalness: 0.1, side: THREE.DoubleSide }));
  r.receiveShadow = true;
  scene.add(r);
})();
function riverDist(x, z) {
  let d = 1e9;
  for (const p of riverPts) d = Math.min(d, Math.hypot(p.x - x, p.z - z));
  return d;
}

/* roads */
function road(a, b, w = 1.4) {
  const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz);
  const r = mesh(new THREE.BoxGeometry(len, 0.12, w), mat(0x8e887a), (a[0] + b[0]) / 2, 0.06, (a[1] + b[1]) / 2, scene, false);
  r.rotation.y = -Math.atan2(dz, dx);
}
road(POS.hq, POS.dc); road(POS.dc, POS.soc); road(POS.soc, [9, 9]); road([9, 9], POS.dr);
road(POS.hq, POS.comms); road(POS.dc, POS.vault); road(POS.soc, POS.vendor);
// bridge
(function () {
  const b = new THREE.Group(); b.position.set(6.6, 0, 3.2); b.rotation.y = -0.95; scene.add(b);
  box(8, 0.5, 2.2, 0xb08d68, 0, 0.5, 0, b);
  for (const s of [-1, 1]) box(8, 0.5, 0.15, 0x6d5a45, 0, 1, s, b);
})();

/* ---------------- buildings ---------------- */
const zoneGroups = {};
const tintables = {};
function zoneGroup(key) {
  const g = new THREE.Group();
  g.position.set(POS[key][0], 0, POS[key][1]);
  scene.add(g); zoneGroups[key] = g; tintables[key] = [];
  return g;
}
function tint(key, o) { o.material = o.material.clone(); tintables[key].push(o); return o; }

// 01 HQ
(function () {
  const g = zoneGroup("hq");
  box(9, 1, 7.5, P.sand, 0, 0, 0, g);
  const t = tint("hq", box(4.6, 9.5, 4.6, P.cream, -1, 1, 0, g));
  for (let y = 2.2; y < 10; y += 1.3) {
    box(4.7, 0.45, 4.7, P.glass, -1, y, 0, g);
  }
  box(5, 0.5, 5, P.navy, -1, 10.5, 0, g);
  tint("hq", box(3.2, 3, 4, 0xe8d9bf, 2.8, 1, 0.5, g));
  box(3.4, 0.4, 4.2, P.brick, 2.8, 4, 0.5, g);
  mesh(new THREE.CylinderGeometry(0.06, 0.06, 3), mat(P.dark), -1, 12.5, 0, g);
  const flag = mesh(new THREE.BoxGeometry(1.2, 0.7, 0.05), mat(P.coral || 0xc4553f), -0.4, 13.6, 0, g);
  flag.userData.flag = true;
  void t;
})();

// 02 Data center
(function () {
  const g = zoneGroup("dc");
  tint("dc", box(11, 3.2, 6.5, 0xb9a98a, 0, 0, 0, g));
  box(11.2, 0.35, 6.7, P.dark, 0, 3.2, 0, g);
  for (let x = -5; x <= 5; x += 0.8) box(0.25, 2.6, 0.2, 0x6f5a45, x, 0.3, 3.3, g);
  for (let i = 0; i < 4; i++) {
    const c = mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.8, 12), mat(0xa8a69a), -3.8 + i * 2.5, 3.95, -1.2, g);
    mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.1, 12), mat(P.dark), 0, 0.42, 0, c);
  }
})();

// 03 DR site
const drParts = [];
(function () {
  const g = zoneGroup("dr");
  box(8, 0.6, 6.5, P.sand, 0, 0, 0, g);
  drParts.push(tint("dr", box(6.5, 2.6, 4.6, P.cream, 0, 0.6, 0, g)));
  box(6.7, 0.35, 4.8, P.green, 0, 3.2, 0, g);
  for (let x = -2.8; x <= 2.8; x += 0.7) box(0.2, 2, 0.18, 0x6f5a45, x, 0.9, 2.35, g);
  const gen = box(1.4, 1.1, 1.4, 0x9aa38f, 3.2, 0.6, -2.2, g);
  drParts.push(gen);
})();

// 04 Backup vault
(function () {
  const g = zoneGroup("vault");
  tint("vault", mesh(new THREE.CylinderGeometry(3, 3.2, 2.6, 24), mat(P.stone), 0, 1.3, 0, g));
  mesh(new THREE.SphereGeometry(3, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xcfc7b2), 0, 2.6, 0, g);
  const door = mesh(new THREE.CylinderGeometry(1, 1, 0.3, 20), mat(P.navy), 0, 1.3, 3.05, g);
  door.rotation.x = Math.PI / 2;
  mesh(new THREE.TorusGeometry(0.55, 0.08, 6, 16), mat(0xd9b56a), 0, 1.3, 3.25, g);
  for (let a = 0; a < 16; a++) {
    if (a > 5 && a < 7) continue;
    mesh(new THREE.BoxGeometry(0.12, 0.9, 0.12), mat(0x8e887a), Math.cos(a / 16 * Math.PI * 2) * 4.2, 0.45, Math.sin(a / 16 * Math.PI * 2) * 4.2, g);
  }
})();

// 05 SOC
let dish;
(function () {
  const g = zoneGroup("soc");
  tint("soc", box(5.5, 2.2, 5, P.cream, 0, 0, 0, g));
  mesh(new THREE.SphereGeometry(2.1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat(P.glass, { roughness: 0.3 }), 0, 2.2, 0, g);
  mesh(new THREE.CylinderGeometry(0.12, 0.12, 3), mat(P.dark), 2.1, 3.7, -1.8, g);
  dish = new THREE.Group(); dish.position.set(2.1, 5.3, -1.8); g.add(dish);
  const d = mesh(new THREE.SphereGeometry(1.1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 3), mat(P.white), 0, 0, 0, dish);
  d.rotation.x = Math.PI * 0.6;
})();

// 06 Vendor & cloud
const cloud = new THREE.Group();
(function () {
  const g = zoneGroup("vendor");
  box(6, 0.6, 5, P.sand, 0, 0, 0, g);
  for (const [x, z] of [[-2, -1.5], [2, -1.5], [-2, 1.5], [2, 1.5]]) mesh(new THREE.CylinderGeometry(0.18, 0.18, 6), mat(0x8e887a), x, 3.6, z, g);
  box(5.2, 0.3, 4.2, 0x8e887a, 0, 6.6, 0, g);
  cloud.position.set(0, 9, 0); g.add(cloud);
  for (const [x, y, z, r] of [[0, 0, 0, 1.7], [1.6, -0.3, 0.3, 1.3], [-1.6, -0.3, -0.2, 1.3], [0.6, 0.8, -0.4, 1.2], [-0.5, 0.6, 0.8, 1.1]]) {
    tint("vendor", mesh(new THREE.SphereGeometry(r, 16, 12), mat(P.white, { flatShading: false }), x, y, z, cloud));
  }
})();

// 07 Comms tower
let beacon;
(function () {
  const g = zoneGroup("comms");
  box(3, 0.5, 3, P.sand, 0, 0, 0, g);
  for (const [x, z] of [[-0.9, -0.9], [0.9, -0.9], [-0.9, 0.9], [0.9, 0.9]]) {
    const l = mesh(new THREE.CylinderGeometry(0.08, 0.12, 11), mat(P.brick), x * 0.6, 6, z * 0.6, g);
    l.rotation.set(z * 0.07, 0, -x * 0.07);
  }
  for (let y = 2; y < 11; y += 2) tint("comms", box(1.4 - y * 0.07, 0.15, 1.4 - y * 0.07, P.white, 0, y, 0, g));
  beacon = mesh(new THREE.SphereGeometry(0.35, 12, 8), new THREE.MeshStandardMaterial({ color: 0xc4553f, emissive: 0xc4553f, emissiveIntensity: 1 }), 0, 11.7, 0, g);
})();

/* trees & small houses */
const trees = [];
(function () {
  let placed = 0, tries = 0;
  while (placed < 120 && tries < 3000) {
    tries++;
    const x = -32 + rnd() * 64, z = -25 + rnd() * 50;
    if (riverDist(x, z) < 4) continue;
    if (Object.keys(POS).some((k) => Math.hypot(POS[k][0] - x, POS[k][1] - z) < RING[k] + 2.2)) continue;
    if (Math.abs(z - 8.4) < 1.5 && x > 4 && x < 15) continue;
    const s = 0.7 + rnd() * 0.8;
    const t = new THREE.Group(); t.position.set(x, 0, z); t.scale.setScalar(s); scene.add(t);
    mesh(new THREE.CylinderGeometry(0.15, 0.2, 1), mat(0x6d5a45), 0, 0.5, 0, t);
    const c = rnd() < 0.5 ? 0x3f6f4e : 0x58865a;
    mesh(new THREE.ConeGeometry(1, 2.4, 7), mat(c), 0, 2, 0, t);
    mesh(new THREE.ConeGeometry(0.75, 1.8, 7), mat(c), 0, 3, 0, t);
    trees.push(t); placed++;
  }
  for (const [x, z, c] of [[-27, -20, P.brick], [-26, 12, P.green], [24, 20, P.navy], [-8, 16, P.brick], [27, -2, P.green]]) {
    if (riverDist(x, z) < 4) continue;
    box(2.6, 2, 2.2, P.cream, x, 0, z);
    const r = mesh(new THREE.ConeGeometry(2.1, 1.3, 4), mat(c), x, 2.65, z); r.rotation.y = Math.PI / 4;
  }
})();

/* status rings */
const rings = {};
for (const z of ZONES) {
  const r = mesh(new THREE.RingGeometry(RING[z.key] - 0.35, RING[z.key], 48), new THREE.MeshBasicMaterial({ color: COL.ok, transparent: true, opacity: 0.85, side: THREE.DoubleSide }), POS[z.key][0], 0.1, POS[z.key][1], scene, false);
  r.rotation.x = -Math.PI / 2;
  rings[z.key] = r;
}

/* data links (replication / backup / cloud) */
function arc(a, b, h) {
  const A = new THREE.Vector3(POS[a][0], TOP[a], POS[a][1]);
  const B = new THREE.Vector3(POS[b][0], TOP[b], POS[b][1]);
  const M = A.clone().add(B).multiplyScalar(0.5); M.y += h;
  return new THREE.QuadraticBezierCurve3(A, M, B);
}
const links = [
  { key: "dr", curve: arc("dc", "dr", 12), color: 0x2f6f5e },
  { key: "vault", curve: arc("dc", "vault", 7), color: 0x2c4a6e },
  { key: "vendor", curve: arc("dc", "vendor", 6), color: 0x8e887a },
];
for (const l of links) {
  l.line = new THREE.Mesh(new THREE.TubeGeometry(l.curve, 40, 0.06, 5), new THREE.MeshBasicMaterial({ color: 0x6f6a5c, transparent: true, opacity: 0.55 }));
  scene.add(l.line);
  l.dots = [];
  for (let i = 0; i < 4; i++) {
    const d = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), new THREE.MeshBasicMaterial({ color: l.color }));
    d.userData.o = i / 4; scene.add(d); l.dots.push(d);
  }
}

/* flood water & smoke for incidents */
const water = mesh(new THREE.BoxGeometry(16, 1, 11), new THREE.MeshStandardMaterial({ color: 0x3f8f9a, transparent: true, opacity: 0.6 }), POS.dc[0], -0.5, POS.dc[1], scene, false);
water.visible = false;
const smoke = [];
for (let i = 0; i < 40; i++) {
  const s = new THREE.Mesh(new THREE.SphereGeometry(0.5, 8, 6), new THREE.MeshStandardMaterial({ color: 0x6b6b66, transparent: true, opacity: 0.5 }));
  s.visible = false; scene.add(s); smoke.push(s);
}
const alarm = new THREE.PointLight(0xff5a3c, 0, 30);
scene.add(alarm);

/* ---------------- UI build ---------------- */
const zoneList = $("zoneList"), labels = $("labels");
const markers = {};
for (const z of ZONES) {
  const li = document.createElement("li");
  li.dataset.k = z.key;
  li.innerHTML = `<span class="n">${z.id}</span><span><b>${esc(z.name)}</b><small>${esc(z.ref)}</small></span>`;
  li.onclick = () => selectZone(z.key);
  zoneList.appendChild(li);
  const m = document.createElement("div");
  m.className = "mk"; m.textContent = z.id; m.title = z.name;
  m.onclick = () => selectZone(z.key);
  labels.appendChild(m); markers[z.key] = m;
}

const seg = $("scenarioSeg");
for (const [k, s] of Object.entries(SCENARIOS)) {
  const b = document.createElement("button");
  b.dataset.k = k; b.innerHTML = `${esc(s.name)}<small>${esc(s.sub)}</small>`;
  b.onclick = () => { if (S.run) return; S.sc = k; save(); update(); };
  seg.appendChild(b);
}

const leverBox = $("levers");
for (const L of LEVERS) {
  const [t, cls, lc] = TAGS[L.tipe];
  const d = document.createElement("div");
  d.className = "lever " + lc;
  d.innerHTML = `<div class="top"><span class="tg ${cls}">${t}</span>${esc(L.label)}<b id="v_${L.key}"></b></div>
    <input type="range" id="r_${L.key}" min="${L.min}" max="${L.max}" step="${L.step}" aria-label="${esc(L.label)}">
    <div class="ref">${esc(L.ref)}${L.invert ? " · makin kecil makin baik" : ""}</div>`;
  leverBox.appendChild(d);
  const r = d.querySelector("input");
  r.value = S.p[L.key];
  r.oninput = () => { S.p[L.key] = Number(r.value); save(); update(); };
}
const setLevers = (p) => { S.p = { ...p }; for (const L of LEVERS) $("r_" + L.key).value = S.p[L.key]; save(); update(); };
$("btnPreset").onclick = () => !S.run && setLevers(PRESET_TANGGUH);
$("btnDefault").onclick = () => !S.run && setLevers(DEFAULTS);
$("btnReset").onclick = () => {
  if (S.run) return;
  setLevers(DEFAULTS); S.sc = "ransom"; S.filter = "all"; selectZone(null);
  document.querySelectorAll("#tabs button").forEach((b) => b.classList.toggle("on", b.dataset.f === "all"));
  if (controls) { camera.position.set(52, 50, 58); controls.target.set(-2, 0, -2); }
  update();
};
$("btnLight").onclick = () => {
  S.day = !S.day; const L = S.day ? DAY : DUSK;
  scene.background.setHex(L.bg); scene.fog.color.setHex(L.fog);
  sun.color.setHex(L.sun); sun.intensity = L.sunI; hemi.intensity = L.hemi;
  $("btnLight").textContent = S.day ? "☀ Siang" : "☾ Senja";
};
// ikut tombol tema terang/gelap (js/tema.js): tema gelap = latar maket gelap, cahaya sedikit diredupkan
const DARK_BG = 0x111a24;
const syncTema = () => {
  const dark = document.documentElement.getAttribute("data-theme") === "dark", L = S.day ? DAY : DUSK;
  scene.background.setHex(dark ? DARK_BG : L.bg); scene.fog.color.setHex(dark ? DARK_BG : L.fog);
  hemi.intensity = dark ? L.hemi * 0.8 : L.hemi;
};
const _lightBtn = $("btnLight").onclick;
$("btnLight").onclick = () => { _lightBtn(); syncTema(); };
window.addEventListener("temachange", syncTema); syncTema();
$("btnPanel").onclick = () => $("simPanel").classList.toggle("hidden");
document.querySelectorAll("#tabs button").forEach((b) => {
  b.onclick = () => {
    S.filter = b.dataset.f;
    document.querySelectorAll("#tabs button").forEach((x) => x.classList.toggle("on", x === b));
    update();
  };
});

/* ---------------- focus & info ---------------- */
let camGoal = null;
function selectZone(key) {
  S.sel = key;
  document.querySelectorAll("#zoneList li").forEach((li) => li.classList.toggle("sel", li.dataset.k === key));
  for (const k in markers) markers[k].classList.toggle("sel", k === key);
  const card = $("infoCard");
  if (!key) { card.classList.add("hidden"); return; }
  const z = ZONES.find((x) => x.key === key);
  const r = evaluate(S.p, S.sc);
  const h = r.health[key];
  const [t, cls] = TAGS[z.tipe];
  card.innerHTML = `<button class="x" aria-label="Tutup">✕</button>
    <h3>${z.id} · ${esc(z.name)}</h3>
    <p>${esc(z.desc)}</p>
    <p>Kesiapan zona: <b>${h}/100</b> (${lvl(h) === "ok" ? "siap" : lvl(h) === "mid" ? "rawan" : "lemah"}) · <span class="tg ${cls}">${t}</span></p>
    <p class="refs">${esc(z.ref)}</p>`;
  card.querySelector(".x").onclick = () => selectZone(null);
  card.classList.remove("hidden");
  if (controls) {
    const tg = new THREE.Vector3(POS[key][0], 2, POS[key][1]);
    const off = camera.position.clone().sub(controls.target).setLength(48);
    camGoal = { target: tg, pos: tg.clone().add(off) };
  }
}

/* ---------------- update model -> view ---------------- */
let R = evaluate(S.p, S.sc);
function relevant(z) { return S.filter === "all" || z.std.includes(S.filter); }
function update() {
  R = evaluate(S.p, S.sc);
  for (const L of LEVERS) $("v_" + L.key).textContent = S.p[L.key] + L.unit;
  seg.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.k === S.sc));
  $("scDesc").textContent = SCENARIOS[S.sc].desc;

  const ib = $("indexBox");
  ib.innerHTML = `INDEKS <b>${R.grade}</b> <span>${R.total}/100</span>`;
  ib.style.borderColor = R.total >= 70 ? "var(--ok)" : R.total >= 40 ? "var(--mid)" : "var(--bad)";

  const bars = [["ISO 22301", R.scores.iso22301, "var(--green)"], ["ISO 27001", R.scores.iso27001, "var(--coral)"], ["NIST CSF", R.scores.nist, "var(--navy)"]];
  $("scoreBars").innerHTML = bars.map(([n, v, c]) => `<div class="b"><span>${n}</span><div class="track"><div class="fill" style="width:${v}%;background:${c}"></div></div><span class="v">${v}</span></div>`).join("");

  const tR = $("tRto"), tP = $("tRpo");
  tR.querySelector("b").textContent = R.rto + " jam"; tR.className = "tile " + (R.rtoOk ? "ok" : "bad");
  tR.querySelector("em").textContent = R.rtoOk ? "memenuhi RTO 8 jam" : R.mtpdOk ? "lewat RTO 8 jam" : "lewat MTPD 24 jam";
  tP.querySelector("b").textContent = R.rpo + " jam"; tP.className = "tile " + (R.rpoOk ? "ok" : "bad");
  tP.querySelector("em").textContent = R.rpoOk ? "memenuhi RPO 1 jam" : "lewat RPO 1 jam";

  const LV = { nc: "KETIDAKSESUAIAN", ofi: "PELUANG PERBAIKAN", ok: "SESUAI" };
  $("findings").innerHTML = R.findings.map((f) => `<li class="${f.lv}"><span class="lv">${LV[f.lv]}</span><br>${esc(f.t)}<i>${esc(f.ref)}</i></li>`).join("");

  for (const z of ZONES) {
    const h = R.health[z.key], L = lvl(h), rel = relevant(z);
    const li = zoneList.querySelector(`li[data-k="${z.key}"]`);
    li.querySelector(".n").className = "n " + (L === "ok" ? "" : L);
    li.classList.toggle("dim", !rel);
    const m = markers[z.key];
    m.classList.toggle("mid", L === "mid"); m.classList.toggle("bad", L === "bad"); m.classList.toggle("dim", !rel);
    if (!S.run) { rings[z.key].material.color.setHex(COL[L]); }
    rings[z.key].material.opacity = rel ? 0.85 : 0.15;
  }
  links[0].line.visible = S.p.dr > 0;
  if (S.sel) selectZone(S.sel);
}

/* ---------------- incident run ---------------- */
function hitList() {
  return R.hit.filter((k) => !(k === "vault" && S.p.offline >= 50));
}
$("btnRun").onclick = () => {
  if (S.run) return;
  R = evaluate(S.p, S.sc);
  const dur = Math.min(14, 4 + Math.min(R.rto, 48) / 6); // detik animasi
  S.run = { t0: performance.now(), dur, rto: R.rto, hits: hitList(), sc: S.sc, maxH: Math.max(R.rto * 1.15, TARGET.rto + 2) };
  $("btnRun").disabled = true;
  $("clock").classList.remove("hidden");
  for (const k of S.run.hits) { markers[k].classList.add("hit"); rings[k].material.color.setHex(COL.bad); for (const o of tintables[k]) o.material.emissive = new THREE.Color(0x8a2a1a); }
  if (S.sc === "banjir") water.visible = true;
  const k0 = S.run.hits[0];
  alarm.position.set(POS[k0][0], 8, POS[k0][1]);
  smoke.forEach((s, i) => { const k = S.run.hits[i % S.run.hits.length]; s.userData = { k, ph: rnd() }; s.visible = S.sc !== "vendor"; });
};
function endRun() {
  const r = S.run; S.run = null;
  $("btnRun").disabled = false;
  for (const k of r.hits) { markers[k].classList.remove("hit"); for (const o of tintables[k]) o.material.emissive = new THREE.Color(0x000000); }
  smoke.forEach((s) => (s.visible = false));
  water.visible = false; alarm.intensity = 0; cloud.position.y = 9;
  const ok = r.rto <= TARGET.rto, mt = r.rto <= TARGET.mtpd;
  $("clock").innerHTML = `${ok ? "✓" : "✗"} Pulih dalam ${r.rto} jam<small>${ok ? "Memenuhi RTO 8 jam" : mt ? "Lewat RTO 8 jam, masih di bawah MTPD 24 jam" : "Lewat MTPD 24 jam: dampak tak tertahankan"} · data hilang ${R.rpo} jam</small>`;
  setTimeout(() => { if (!S.run) $("clock").classList.add("hidden"); }, 6000);
  update();
}

/* ---------------- loop ---------------- */
const v3 = new THREE.Vector3();
function resize() {
  const w = stage.clientWidth || window.innerWidth, h = stage.clientHeight || window.innerHeight;
  camera.aspect = w / h; camera.updateProjectionMatrix();
  if (renderer) renderer.setSize(w, h, false), (renderer.domElement.style.width = w + "px"), (renderer.domElement.style.height = h + "px");
}
window.addEventListener("resize", resize);

const clock = new THREE.Clock();
function frame() {
  const dt = Math.min(0.05, clock.getDelta()), t = clock.elapsedTime;
  if (camGoal && controls) {
    controls.target.lerp(camGoal.target, 0.08); camera.position.lerp(camGoal.pos, 0.08);
    if (camera.position.distanceTo(camGoal.pos) < 0.3) camGoal = null;
  }
  if (controls) controls.update();
  dish.rotation.y += dt * 0.8;
  beacon.material.emissiveIntensity = 0.4 + 0.6 * (Math.sin(t * 4) > 0 ? 1 : 0);
  cloud.position.y = S.run && S.run.sc === "vendor" ? Math.max(6.5, cloud.position.y - dt * 2) : 9 + Math.sin(t * 1.2) * 0.25;

  // data packets: speed follows backup frequency, DR link follows DR readiness
  const spd = { dr: 0.05 + 0.25 * (S.p.dr / 100), vault: 0.05 + 0.3 * (1 / S.p.backupJam), vendor: 0.15 };
  for (const l of links) {
    const down = S.run && S.run.hits.includes(l.key === "vendor" ? "vendor" : "dc") && l.key !== "dr";
    const show = l.key === "dr" ? S.p.dr > 0 : true;
    l.dots.forEach((d) => {
      d.visible = show && !down;
      d.userData.o = (d.userData.o + dt * spd[l.key]) % 1;
      d.position.copy(l.curve.getPoint(d.userData.o));
    });
  }

  if (S.run) {
    const r = S.run, k = Math.min(1, (performance.now() - r.t0) / 1000 / r.dur);
    const hrs = k * r.maxH;
    const recovered = hrs >= r.rto;
    $("clock").innerHTML = `⏱ T+${hrs.toFixed(1)} jam<small>${recovered ? "Layanan pulih" : SCENARIOS[r.sc].name + " · pemulihan berjalan"} · RTO ${TARGET.rto} jam</small>`;
    alarm.intensity = recovered ? 0 : 40 * (0.5 + 0.5 * Math.sin(t * 6));
    if (r.sc === "banjir") water.position.y = recovered ? Math.max(-0.5, water.position.y - dt) : Math.min(0.9, water.position.y + dt * 0.6);
    smoke.forEach((s) => {
      if (!s.visible) return;
      const ph = (s.userData.ph + t * 0.25) % 1, p = POS[s.userData.k];
      s.position.set(p[0] + Math.sin(ph * 9 + s.userData.ph * 20) * 1.5, 3 + ph * 9, p[1] + Math.cos(ph * 7) * 1.2);
      s.scale.setScalar(0.6 + ph * 1.8); s.material.opacity = recovered ? 0 : 0.45 * (1 - ph);
    });
    if (recovered) for (const h of r.hits) { rings[h].material.color.setHex(COL.ok); markers[h].classList.remove("hit"); for (const o of tintables[h]) o.material.emissive.setHex(0); }
    if (k >= 1) endRun();
  }

  // markers follow 3D anchors
  const rect = stage.getBoundingClientRect();
  for (const z of ZONES) {
    v3.set(POS[z.key][0], TOP[z.key] + 2.2, POS[z.key][1]).project(camera);
    const m = markers[z.key];
    if (v3.z > 1) { m.style.display = "none"; continue; }
    m.style.display = "flex";
    m.style.left = rect.left + (v3.x * 0.5 + 0.5) * rect.width + "px";
    m.style.top = rect.top + window.scrollY + (-v3.y * 0.5 + 0.5) * rect.height + "px";
  }
  if (renderer) renderer.render(scene, camera);
  requestAnimationFrame(frame);
}

resize();
update();
requestAnimationFrame(frame);
window.__kota = { S, evaluate, scene, update }; // untuk uji otomatis
