import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { ZONES, PROCESSES, SCENARIOS, LEVERS, DEFAULTS, PRESET_BAIK, BACKUP_STEPS, NOTIF_UUPDP, fmtJam, evaluate, restoreTest, backupScore, restoreFactor } from "./app-model.js";
import { BACKUP_CHECKS, AUD_LABEL } from "./backup-audit.js";

/* ---------------- state ---------------- */
const KEY = "maketapp_v1";
let saved = {};
try { saved = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { saved = {}; }
const S = { p: { ...DEFAULTS, ...(saved.p || {}) }, sc: SCENARIOS[saved.sc] ? saved.sc : "ransom", filter: "all", focus: null, day: true, run: null, restore: null, ans: saved.ans || {} };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ p: S.p, sc: S.sc, ans: S.ans })); } catch (e) {} };
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const lvl = (v) => (v >= 70 ? "ok" : v >= 40 ? "mid" : "bad");
const COL = { ok: 0x3c8a68, mid: 0xd39a2a, bad: 0xc4553f };
const TAGS = { wajib: ["W", "t-w", ""], soa: ["A", "t-s", "s"], bp: ["BP", "t-b", "b"] };
const ZN = Object.fromEntries(ZONES.map((z) => [z.key, z]));

/* ---------------- layout ---------------- */
const POS = { hq: [-18, -10], cloud: [2, -12], dr: [33, -12], vault: [16, -15], gateway: [0, 17], cicd: [-14, 9], soc: [14, 1], vendor: [-38, 4], cs: [-24, -1] };
const RING = { hq: 6, cloud: 7.5, dr: 6, vault: 3.8, gateway: 5, cicd: 4.5, soc: 4.3, vendor: 6.5, cs: 4 };
const TOP = { hq: 15, cloud: 11, dr: 7, vault: 5, gateway: 7, cicd: 6, soc: 7, vendor: 6, cs: 6 };
const PHONE = [-5, 3];
const STORE = [-24, 16];
const NET = new THREE.Vector3(6, 6, 34); // "internet": ponsel pengguna

/* ---------------- renderer ---------------- */
const stage = $("stage");
let renderer = null;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  stage.appendChild(renderer.domElement);
} catch (e) { renderer = null; $("noGl").classList.remove("hidden"); }

const scene = new THREE.Scene();
const DAY = { bg: 0xeef0e6, sun: 0xfff4dd, sunI: 2.2, hemi: 1.15 };
const NIGHT = { bg: 0xd9dde6, sun: 0xc8d4ff, sunI: 1.1, hemi: 0.7 };
scene.background = new THREE.Color(DAY.bg);
scene.fog = new THREE.Fog(DAY.bg, 130, 240);
const camera = new THREE.PerspectiveCamera(30, 1, 0.5, 600);
const CAM0 = new THREE.Vector3(62, 56, 70), TGT0 = new THREE.Vector3(-2, 0, 0);
camera.position.copy(CAM0); camera.lookAt(TGT0);
let controls = null;
if (renderer) {
  controls = new OrbitControls(camera, renderer.domElement);
  Object.assign(controls, { enableDamping: true, dampingFactor: 0.08, maxPolarAngle: 1.22, minDistance: 28, maxDistance: 170 });
  controls.target.copy(TGT0);
}
const hemi = new THREE.HemisphereLight(0xfff8e8, 0xc9c0a6, DAY.hemi); scene.add(hemi);
const sun = new THREE.DirectionalLight(DAY.sun, DAY.sunI);
sun.position.set(30, 55, 25); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -60, right: 60, top: 50, bottom: -50, near: 1, far: 160 });
sun.shadow.bias = -0.0008; scene.add(sun);

/* ---------------- helpers ---------------- */
const mc = {};
const mat = (c, o = {}) => { const k = c + JSON.stringify(o); return mc[k] || (mc[k] = new THREE.MeshStandardMaterial({ color: c, roughness: 0.85, metalness: 0.02, flatShading: true, ...o })); };
function mesh(geo, m, x = 0, y = 0, z = 0, parent = scene, shadow = true) {
  const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = shadow; o.receiveShadow = true; parent.add(o); return o;
}
const box = (w, h, d, c, x, y, z, parent) => mesh(new THREE.BoxGeometry(w, h, d), mat(c), x, y + h / 2, z, parent);
const cyl = (rt, rb, h, c, x, y, z, parent, seg = 16) => mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat(c), x, y + h / 2, z, parent);
let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const C = { cream: 0xefe7d4, sand: 0xd9cdb0, brick: 0xc66a4a, green: 0x3f7a5c, navy: 0x2c4a6e, glass: 0x9cc3cf, dark: 0x3a3f38, stone: 0xbdb5a0, white: 0xfbfaf5, asphalt: 0x8e887a, teal: 0x2f8f86 };

/* ---------------- grounds ---------------- */
function plinth(cx, cz, w, d, topCol = 0xe4ddc8) {
  box(w + 2, 3, d + 2, 0xcfc5a8, cx, -3, cz);
  const t = mesh(new THREE.BoxGeometry(w, 0.4, d), mat(topCol), cx, -0.2, cz, scene, false); t.receiveShadow = true;
}
plinth(-4, 0, 54, 46);
plinth(33, -12, 14, 16, 0xdfe3d3);
plinth(-38, 4, 12, 18, 0xe3dccb);
// label pads
function flat(w, d, c, x, z, y = 0.02) { const o = mesh(new THREE.PlaneGeometry(w, d), mat(c), x, y, z, scene, false); o.rotation.x = -Math.PI / 2; return o; }
flat(10, 10, 0xd3dcb9, PHONE[0], PHONE[1]); // plaza lawn
flat(12, 6, 0xd3dcb9, 10, 14);
flat(8, 12, 0xd3dcb9, -27, -14);
// roads
function road(a, b, w = 1.8) {
  const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz);
  const r = mesh(new THREE.BoxGeometry(len + w, 0.1, w), mat(C.asphalt), (a[0] + b[0]) / 2, 0.05, (a[1] + b[1]) / 2, scene, false);
  r.rotation.y = -Math.atan2(dz, dx);
}
road([0, 23], [0, -4]); road([-38, -4], [33, -4]); road([33, -4], [33, -8]); road([-38, -4], [-38, -1]);
// jembatan ke pulau DR dan pulau vendor
for (const [x0, x1] of [[22.5, 26.5], [-32.5, -30.5]]) {
  box(x1 - x0 + 1, 0.4, 2.6, 0xb08d68, (x0 + x1) / 2, -0.3, -4);
  for (const zz of [-5.2, -2.8]) box(x1 - x0 + 1, 0.5, 0.15, 0x6d5a45, (x0 + x1) / 2, 0.1, zz);
} road([-18, -4], [-18, -6]); road([-14, -4], [-14, 5]);
road([14, -4], [14, -2]); road([2, -4], [2, -6]); road([16, -4], [16, -11]); road([-14, 9], STORE, 1.4);
// parking with cars
for (let i = 0; i < 8; i++) {
  flat(1.6, 3, 0xcfc8b5, -27 + (i % 4) * 2.2, -16 + Math.floor(i / 4) * 4, 0.04);
  if (rnd() < 0.75) box(1.1, 0.7, 2, [C.navy, C.brick, C.white, C.teal][i % 4], -27 + (i % 4) * 2.2, 0.05, -16 + Math.floor(i / 4) * 4);
}
// planter trees along boulevard
function tree(x, z, s = 1) {
  const t = new THREE.Group(); t.position.set(x, 0, z); t.scale.setScalar(s); scene.add(t);
  mesh(new THREE.CylinderGeometry(0.12, 0.16, 1), mat(0x6d5a45), 0, 0.5, 0, t);
  mesh(new THREE.SphereGeometry(0.9, 8, 6), mat(rnd() < 0.5 ? 0x58865a : 0x6f9a63), 0, 1.7, 0, t);
}
for (let z = 20; z > -2; z -= 4) { tree(-2, z, 0.9); tree(2, z, 0.9); }
for (let x = -26; x < 20; x += 5) if (Math.abs(x) > 3) tree(x, -6.3, 0.8);
for (const [x, z] of [[-29, 10], [-29, 20], [19, 20], [19, 10], [-8, -20], [8, 20], [30, -5], [36, -19], [-34, -3], [-42, 11]]) tree(x, z, 1.1);

/* ---------------- buildings ---------------- */
const groups = {}, tintables = {};
const zoneGroupsAll = {};
function zg(key, at = POS[key]) { const g = new THREE.Group(); g.position.set(at[0], 0, at[1]); scene.add(g); groups[key] = g; tintables[key] = tintables[key] || []; (zoneGroupsAll[key] = zoneGroupsAll[key] || []).push(g); return g; }
const tint = (key, o) => { o.material = o.material.clone(); tintables[key].push(o); return o; };
function windows(w, h, d, x, y, z, parent, rows, step = 1.3) {
  for (let i = 0; i < rows; i++) box(w + 0.1, 0.4, d + 0.1, C.glass, x, y + 0.6 + i * step, z, parent);
}

// 01 HQ: menara kantor + papan nama
(function () {
  const g = zg("hq");
  box(10, 1, 8, C.sand, 0, 0, 0, g);
  tint("hq", box(5, 11, 5, C.cream, -1.5, 1, 0, g)); windows(5, 11, 5, -1.5, 1, 0, g, 8);
  box(5.4, 0.6, 5.4, C.navy, -1.5, 12, 0, g);
  tint("hq", box(3.6, 4, 5, 0xe8d9bf, 2.8, 1, 0, g)); windows(3.6, 4, 5, 2.8, 1, 0, g, 2, 1.5);
  box(3.8, 0.4, 5.2, C.green, 2.8, 5, 0, g);
  box(4, 1, 0.2, C.dark, -1.5, 9.5, 2.62, g); // papan nama
})();

// 02 Cloud region utama: aula server + awan
const cloudPuffs = new THREE.Group();
(function () {
  const g = zg("cloud");
  tint("cloud", box(12, 3.4, 7, 0xd0c4a8, 0, 0, 0, g));
  box(12.2, 0.35, 7.2, C.dark, 0, 3.4, 0, g);
  for (let x = -5.3; x <= 5.3; x += 0.75) box(0.22, 2.8, 0.2, 0x6f5a45, x, 0.3, 3.6, g);
  for (let i = 0; i < 5; i++) cyl(0.6, 0.6, 0.7, 0xa8a69a, -4.4 + i * 2.2, 3.75, -1.6, g, 12);
  cloudPuffs.position.set(0, 9, 0); g.add(cloudPuffs);
  for (const [x, y, z, r] of [[0, 0, 0, 2], [2, -0.3, 0.3, 1.5], [-2, -0.3, -0.2, 1.5], [0.8, 1, -0.4, 1.4], [-0.7, 0.7, 0.9, 1.3]])
    tint("cloud", mesh(new THREE.SphereGeometry(r, 16, 12), mat(C.white, { flatShading: false }), x, y, z, cloudPuffs));
})();

// 03 DR region (pulau terpisah)
const drCloud = new THREE.Group();
(function () {
  const g = zg("dr");
  tint("dr", box(8, 2.8, 5.5, 0xd8cfb8, 0, 0, 0, g));
  box(8.2, 0.35, 5.7, C.green, 0, 2.8, 0, g);
  for (let x = -3.4; x <= 3.4; x += 0.7) box(0.2, 2.2, 0.18, 0x6f5a45, x, 0.3, 2.85, g);
  drCloud.position.set(0, 6, 0); g.add(drCloud);
  for (const [x, y, z, r] of [[0, 0, 0, 1.4], [1.3, -0.2, 0.2, 1], [-1.3, -0.2, -0.1, 1]])
    mesh(new THREE.SphereGeometry(r, 14, 10), mat(0xe9f1ee, { flatShading: false }), x, y, z, drCloud);
})();

// 04 Brankas backup
(function () {
  const g = zg("vault");
  tint("vault", cyl(2.6, 2.8, 2.4, C.stone, 0, 0, 0, g, 24));
  mesh(new THREE.SphereGeometry(2.6, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xcfc7b2), 0, 2.4, 0, g);
  const door = mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.3, 20), mat(C.navy), 0, 1.2, 2.7, g); door.rotation.x = Math.PI / 2;
  mesh(new THREE.TorusGeometry(0.5, 0.08, 6, 16), mat(0xd9b56a), 0, 1.2, 2.88, g);
})();

// 05 API gateway: gerbang dengan palang
const barriers = [];
(function () {
  const g = zg("gateway");
  for (const x of [-4.5, 4.5]) { tint("gateway", box(1.6, 5, 2.4, C.cream, x, 0, 0, g)); box(1.8, 0.3, 2.6, C.navy, x, 5, 0, g); }
  tint("gateway", box(10.6, 1.1, 2.4, C.navy, 0, 4.2, 0, g));
  box(5, 0.5, 0.1, C.white, 0, 4.5, 1.25, g); // papan "API"
  for (const x of [-2.2, 0, 2.2]) {
    box(0.5, 1.2, 0.5, C.dark, x - 0.9, 0, -0.2, g);
    const b = box(1.8, 0.14, 0.14, 0xe9e2cf, x, 1.0, -0.2, g); b.userData.x = x; barriers.push(b);
  }
})();

// 06 CI/CD & rilis: pabrik build + konveyor ke paviliun toko aplikasi
const conveyorBoxes = [];
(function () {
  const g = zg("cicd");
  tint("cicd", box(7, 3, 5, C.cream, 0, 0, 0, g));
  for (let i = 0; i < 3; i++) mesh(new THREE.CylinderGeometry(0.3, 0.3, 1.6, 10), mat(C.brick), -2 + i * 2, 3.8, -1.2, g);
  box(7.2, 0.3, 5.2, C.brick, 0, 3, 0, g);
  const s = zg("cicd", STORE); groups.cicd = g; // paviliun toko, ikut ditandai zona cicd
  tint("cicd", box(4, 2.2, 4, C.white, 0, 0, 0, s));
  const roof = mesh(new THREE.ConeGeometry(3.3, 1.6, 4), mat(C.green), 0, 3, 0, s); roof.rotation.y = Math.PI / 4;
  const icon = mesh(new THREE.BoxGeometry(1.4, 1.4, 0.2), mat(C.teal), 0, 1.3, 2.1, s); void icon;
  for (let i = 0; i < 6; i++) { const b = mesh(new THREE.BoxGeometry(0.6, 0.6, 0.6), mat([C.navy, C.brick, C.teal][i % 3]), 0, 0.5, 0); b.userData.o = i / 6; conveyorBoxes.push(b); }
})();

// 07 SOC
let dish;
(function () {
  const g = zg("soc");
  tint("soc", box(5.6, 2.4, 5, C.cream, 0, 0, 0, g));
  mesh(new THREE.SphereGeometry(2.1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat(C.glass, { roughness: 0.3 }), 0, 2.4, 0, g);
  cyl(0.12, 0.12, 3, C.dark, 2.2, 2.4, -1.8, g);
  dish = new THREE.Group(); dish.position.set(2.2, 5.7, -1.8); g.add(dish);
  const d = mesh(new THREE.SphereGeometry(1.1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 3), mat(C.white), 0, 0, 0, dish); d.rotation.x = Math.PI * 0.6;
})();

// 08 Vendor pembayaran & OTP (pulau pihak ketiga)
(function () {
  const g = zg("vendor");
  tint("vendor", box(6, 3.4, 5, 0xdccdb0, 0, 0, -4.5, g)); windows(6, 3.4, 5, 0, 0, -4.5, g, 2, 1.3);
  box(6.2, 0.3, 5.2, C.navy, 0, 3.4, -4.5, g);
  tint("vendor", box(5, 2.6, 4, C.cream, 0, 0, 4, g));
  box(5.2, 0.3, 4.2, C.brick, 0, 2.6, 4, g);
  cyl(0.1, 0.1, 4, C.dark, 1.8, 2.9, 4, g); mesh(new THREE.SphereGeometry(0.3, 10, 8), mat(C.brick), 1.8, 7, 4, g);
})();

// 09 Layanan pelanggan & komunikasi
let beacon;
(function () {
  const g = zg("cs");
  tint("cs", box(6, 2.6, 4.5, 0xefe1c8, 0, 0, 0, g)); windows(6, 2.6, 4.5, 0, 0, 0, g, 1, 1);
  box(6.2, 0.3, 4.7, C.green, 0, 2.6, 0, g);
  for (const [x, z] of [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]]) cyl(0.07, 0.1, 6, C.brick, -2 + x * 0.5, 2.9, -1.2 + z * 0.5, g, 6);
  beacon = mesh(new THREE.SphereGeometry(0.3, 12, 8), new THREE.MeshStandardMaterial({ color: 0xc4553f, emissive: 0xc4553f, emissiveIntensity: 1 }), -2, 9.2, -1.2, g);
  // gelembung chat
  const bub = mesh(new THREE.SphereGeometry(1, 16, 10), mat(C.white, { flatShading: false }), 1.2, 4.6, 0.6, g); bub.scale.set(1.4, 0.9, 0.5);
})();

/* ponsel raksasa di plaza: status layanan aplikasi */
let screenCtx = null, screenTex = null;
(function () {
  const g = new THREE.Group(); g.position.set(PHONE[0], 0, PHONE[1]); g.rotation.y = 0.5; scene.add(g);
  box(3, 0.6, 1.6, C.stone, 0, 0, 0, g);
  box(3.4, 6.6, 0.5, 0x2b2f2a, 0, 0.6, 0, g);
  let cv = null;
  try { cv = document.createElement("canvas"); cv.width = 128; cv.height = 256; screenCtx = cv.getContext && cv.getContext("2d"); } catch (e) { screenCtx = null; }
  if (screenCtx) { screenTex = new THREE.CanvasTexture(cv); screenTex.colorSpace = THREE.SRGBColorSpace; }
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(3, 6), screenTex ? new THREE.MeshBasicMaterial({ map: screenTex }) : new THREE.MeshBasicMaterial({ color: 0x3c8a68 }));
  scr.position.set(0, 3.9, 0.26); g.add(scr);
})();
let lastScreen = "";
function drawScreen(state) {
  if (!screenCtx || state === lastScreen) return; lastScreen = state;
  const c = screenCtx, ok = state === "ok", warn = state === "warn";
  c.fillStyle = ok ? "#3c8a68" : warn ? "#d39a2a" : "#c4553f"; c.fillRect(0, 0, 128, 256);
  c.fillStyle = "rgba(255,255,255,.18)"; c.fillRect(14, 22, 100, 14); c.fillRect(14, 196, 100, 30);
  c.fillStyle = "#fff"; c.textAlign = "center";
  c.font = "bold 44px sans-serif"; c.fillText(ok ? "✓" : warn ? "…" : "!", 64, 110);
  c.font = "bold 17px sans-serif"; c.fillText(ok ? "Aplikasi" : warn ? "Memulihkan" : "Gangguan", 64, 150);
  c.font = "14px sans-serif"; c.fillText(ok ? "berjalan" : warn ? "layanan" : "layanan", 64, 170);
  screenTex.needsUpdate = true;
}

/* status rings */
const rings = {};
for (const z of ZONES) {
  const r = mesh(new THREE.RingGeometry(RING[z.key] - 0.35, RING[z.key], 48), new THREE.MeshBasicMaterial({ color: COL.ok, transparent: true, opacity: 0.85, side: THREE.DoubleSide }), POS[z.key][0], 0.1, POS[z.key][1], scene, false);
  r.rotation.x = -Math.PI / 2; rings[z.key] = r;
}

/* material per zona supaya bisa diredupkan saat proses dipilih */
const zoneMats = {};
for (const [key, gs] of Object.entries(zoneGroupsAll)) {
  zoneMats[key] = [];
  for (const g of gs) g.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); zoneMats[key].push(o.material); } });
}
let dimState = "";
function dimZones(lit) {
  const k = lit ? lit.join(",") : "";
  if (k === dimState) return; dimState = k;
  for (const [key, ms] of Object.entries(zoneMats)) {
    const on = !lit || lit.includes(key);
    for (const m of ms) { m.transparent = !on; m.opacity = on ? 1 : 0.22; m.depthWrite = on; m.needsUpdate = true; }
  }
}

/* data links */
function arc(A, B, h) { const M = A.clone().add(B).multiplyScalar(0.5); M.y += h; return new THREE.QuadraticBezierCurve3(A, M, B); }
const P3 = (k, dy = 0) => new THREE.Vector3(POS[k][0], TOP[k] + dy - 2, POS[k][1]);
const links = [
  { key: "repl", from: "cloud", to: "dr", curve: arc(P3("cloud"), P3("dr"), 12), color: 0x2f6f5e },
  { key: "bkp", from: "cloud", to: "vault", curve: arc(P3("cloud"), P3("vault"), 6), color: 0x2c4a6e },
  { key: "api", from: "gateway", to: "cloud", curve: arc(P3("gateway"), P3("cloud"), 8), color: 0x8e887a },
  { key: "pay", from: "cloud", to: "vendor", curve: arc(P3("cloud"), P3("vendor"), 12), color: 0xc98a1b },
  { key: "users", from: "net", to: "gateway", curve: arc(NET, P3("gateway"), 2), color: 0x3c8a68 },
];
for (const l of links) {
  l.line = new THREE.Mesh(new THREE.TubeGeometry(l.curve, 40, 0.06, 5), new THREE.MeshBasicMaterial({ color: 0x6f6a5c, transparent: true, opacity: 0.5 }));
  scene.add(l.line); l.dots = [];
  for (let i = 0; i < 5; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), new THREE.MeshBasicMaterial({ color: l.color })); d.userData.o = i / 5; scene.add(d); l.dots.push(d); }
}
// "pengguna": ponsel kecil melayang di luar kampus
const userPhones = [];
for (let i = 0; i < 6; i++) {
  const ph = box(0.7, 1.3, 0.12, 0x2b2f2a, NET.x - 7 + i * 2.8, 4 + (i % 2), NET.z + (i % 3) - 1);
  userPhones.push(ph);
}
// serangan: titik merah DDoS / eksfiltrasi
const attack = [];
for (let i = 0; i < 40; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 6), new THREE.MeshBasicMaterial({ color: 0xc4553f })); d.visible = false; d.userData = { o: rnd(), j: rnd() }; scene.add(d); attack.push(d); }
const leakCurve = arc(P3("cloud"), new THREE.Vector3(-60, 10, -40), 14);
const smoke = [];
for (let i = 0; i < 36; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.5, 8, 6), new THREE.MeshStandardMaterial({ color: 0x6b6b66, transparent: true, opacity: 0.5 })); s.visible = false; scene.add(s); smoke.push(s); }
const alarm = new THREE.PointLight(0xff5a3c, 0, 34); scene.add(alarm);

/* ---------------- UI ---------------- */
const labels = $("labels"), markers = {};
let svg = null; const leaders = {};
if (document.createElementNS) {
  svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); svg.id = "leaders"; labels.appendChild(svg);
}
const zoneList = $("zoneList"), procList = $("procList");
for (const z of ZONES) {
  const li = document.createElement("li"); li.dataset.k = z.key;
  li.innerHTML = `<span class="n">${z.id}</span><span><b>${esc(z.name)}</b><small>${esc(z.ref)}</small></span>`;
  li.onclick = () => focusZone(z.key); zoneList.appendChild(li);
  const m = document.createElement("div"); m.className = "mk pill"; m.title = z.name;
  m.innerHTML = `<span class="num">${z.id}</span>${esc(z.name)}`;
  m.onclick = () => focusZone(z.key); labels.appendChild(m); markers[z.key] = m;
  if (svg) {
    const ln = document.createElementNS("http://www.w3.org/2000/svg", "line"), c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    c.setAttribute("r", "3"); svg.appendChild(ln); svg.appendChild(c); leaders[z.key] = { ln, c };
  }
}
for (const pr of PROCESSES) {
  const li = document.createElement("li"); li.dataset.k = pr.key;
  li.onclick = () => focusProc(pr.key); procList.appendChild(li);
}
function showTab(l) {
  document.querySelectorAll("#ltabs button").forEach((x) => x.classList.toggle("on", x.dataset.l === l));
  $("procView").classList.toggle("hidden", l !== "proc");
  $("zoneView").classList.toggle("hidden", l !== "zone");
  $("bkpView").classList.toggle("hidden", l !== "bkp");
}
document.querySelectorAll("#ltabs button").forEach((b) => { b.onclick = () => showTab(b.dataset.l); });

const seg = $("scenarioSeg");
for (const [k, s] of Object.entries(SCENARIOS)) {
  const b = document.createElement("button"); b.dataset.k = k; b.innerHTML = `${esc(s.name)}<small>${esc(s.sub)}</small>`;
  b.onclick = () => { if (S.run) return; S.sc = k; save(); update(); }; seg.appendChild(b);
}
const leverBox = $("levers");
const GRP = { wajib: "WAJIB · ISO 22301", soa: "ANNEX A · ISO 27001 (LEWAT SoA)", bp: "BEST PRACTICE · NIST" };
let lastGrp = null;
for (const L of LEVERS) {
  if (L.tipe !== lastGrp) { const h = document.createElement("div"); h.className = "lgrp"; h.textContent = GRP[L.tipe]; leverBox.appendChild(h); lastGrp = L.tipe; }
  const [t, cls, lc] = TAGS[L.tipe];
  const d = document.createElement("div"); d.className = "lever " + lc;
  d.innerHTML = `<div class="top"><span class="tg ${cls}">${t}</span>${esc(L.label)}<b class="stepv" id="v_${L.key}"></b></div>
    <input type="range" id="r_${L.key}" min="${L.min}" max="${L.max}" step="${L.step}" aria-label="${esc(L.label)}">
    <div class="ref">${esc(L.ref)}${L.invert ? " · makin kecil makin baik" : ""}</div>`;
  leverBox.appendChild(d);
  const r = d.querySelector("input"); r.value = S.p[L.key];
  r.oninput = () => { S.p[L.key] = Number(r.value); save(); update(); };
}
const leverText = (L) => { const v = L.steps ? L.steps[S.p[L.key]] : S.p[L.key]; return L.fmt ? L.fmt(v) : L.steps ? fmtJam(v) : v + L.unit; };
const setLevers = (p) => { S.p = { ...p }; for (const L of LEVERS) $("r_" + L.key).value = S.p[L.key]; save(); update(); };
$("btnPreset").onclick = () => !S.run && setLevers(PRESET_BAIK);
$("btnDefault").onclick = () => !S.run && setLevers(DEFAULTS);
$("btnReset").onclick = () => {
  if (S.run) return;
  setLevers(DEFAULTS); S.sc = "ransom"; S.filter = "all"; clearFocus();
  document.querySelectorAll("#tabs button").forEach((b) => b.classList.toggle("on", b.dataset.f === "all"));
  if (controls) { camera.position.copy(CAM0); controls.target.copy(TGT0); }
  update();
};
$("btnLight").onclick = () => {
  S.day = !S.day; const L = S.day ? DAY : NIGHT;
  scene.background.setHex(L.bg); scene.fog.color.setHex(L.bg); sun.color.setHex(L.sun); sun.intensity = L.sunI; hemi.intensity = L.hemi;
  $("btnLight").textContent = S.day ? "☀ Siang" : "☾ Malam";
};
// ikut tombol tema terang/gelap (js/tema.js): tema gelap = latar maket gelap, cahaya sedikit diredupkan
const DARK_BG = 0x111a24;
const syncTema = () => {
  const dark = document.documentElement.getAttribute("data-theme") === "dark", L = S.day ? DAY : NIGHT;
  scene.background.setHex(dark ? DARK_BG : L.bg); scene.fog.color.setHex(dark ? DARK_BG : L.bg);
  hemi.intensity = dark ? L.hemi * 0.8 : L.hemi;
};
const _lightBtn = $("btnLight").onclick;
$("btnLight").onclick = () => { _lightBtn(); syncTema(); };
window.addEventListener("temachange", syncTema); syncTema();
$("btnPanel").onclick = () => { $("simPanel").classList.toggle("hidden"); resize(); };
document.querySelectorAll("#tabs button").forEach((b) => {
  b.onclick = () => { S.filter = b.dataset.f; document.querySelectorAll("#tabs button").forEach((x) => x.classList.toggle("on", x === b)); update(); };
});

/* ---------------- focus ---------------- */
let camGoal = null;
function flyTo(x, z) {
  if (!controls) return;
  const tg = new THREE.Vector3(x, 2, z), off = camera.position.clone().sub(controls.target).setLength(55);
  camGoal = { target: tg, pos: tg.clone().add(off) };
}
function clearFocus() { S.focus = null; $("infoCard").classList.add("hidden"); paintFocus(); }
function showCard(html) {
  const card = $("infoCard"); card.innerHTML = `<button class="x" aria-label="Tutup">✕</button>${html}`;
  card.querySelector(".x").onclick = clearFocus; card.classList.remove("hidden");
}
function focusZone(key) {
  S.focus = { type: "zone", key };
  const z = ZN[key], h = R.health[key], [t, cls] = TAGS[z.tipe];
  const used = PROCESSES.filter((p) => p.deps.includes(key)).map((p) => p.name);
  showCard(`<h3>${z.id} · ${esc(z.name)}</h3><p>${esc(z.desc)}</p>
    <p>Kesiapan: <b>${h}/100</b> (${{ ok: "siap", mid: "rawan", bad: "lemah" }[lvl(h)]}) · <span class="tg ${cls}">${t}</span></p>
    ${used.length ? `<p>Dipakai oleh: ${esc(used.join(", "))}</p>` : ""}<p class="refs">${esc(z.ref)}</p>`);
  flyTo(POS[key][0], POS[key][1]); paintFocus();
  if (key === "vault" && !S.run) showTab("bkp");
}
function focusProc(key) {
  S.focus = { type: "proc", key };
  const pr = R.proc.find((p) => p.key === key);
  const st = !pr.affected ? "Tidak terdampak skenario ini." : `Perkiraan pulih <b>${fmtJam(pr.rec)}</b> (RTO ${fmtJam(pr.rto)}) ${pr.rtoOk ? "✓" : "✗"}${pr.rpo != null ? ` · data hilang <b>${fmtJam(pr.dl)}</b> (RPO ${fmtJam(pr.rpo)}) ${pr.rpoOk ? "✓" : "✗"}` : ""}`;
  showCard(`<h3>${esc(pr.name)}</h3><p>Hasil BIA (contoh): RTO ${fmtJam(pr.rto)} · RPO ${pr.rpo == null ? "tidak relevan" : fmtJam(pr.rpo)} · MTPD ${fmtJam(pr.mtpd)}</p>
    <p>Bergantung pada: ${esc(pr.deps.map((d) => ZN[d].id + " " + ZN[d].name).join(", "))}</p><p>${st}</p><p class="refs">ISO 22301 8.2.2 (BIA) · 8.4.5 (pemulihan)</p>`);
  const xs = pr.deps.map((d) => POS[d][0]), zs = pr.deps.map((d) => POS[d][1]);
  flyTo(xs.reduce((a, b) => a + b) / xs.length, zs.reduce((a, b) => a + b) / zs.length); paintFocus();
}
function paintFocus() {
  const f = S.focus;
  const lit = !f ? null : f.type === "zone" ? [f.key] : PROCESSES.find((p) => p.key === f.key).deps;
  for (const z of ZONES) {
    const rel = (S.filter === "all" || z.std.includes(S.filter)) && (!lit || lit.includes(z.key));
    markers[z.key].classList.toggle("dim", !rel); markers[z.key].classList.toggle("sel", !!lit && lit.includes(z.key));
    rings[z.key].material.opacity = rel ? 0.9 : 0.12;
    zoneList.querySelector(`li[data-k="${z.key}"]`).classList.toggle("dim", !rel);
    zoneList.querySelector(`li[data-k="${z.key}"]`).classList.toggle("sel", f && f.type === "zone" && f.key === z.key);
  }
  procList.querySelectorAll("li").forEach((li) => li.classList.toggle("sel", !!f && f.type === "proc" && li.dataset.k === f.key));
  dimZones(f && f.type === "proc" ? lit : null);
  for (const z of ZONES) if (leaders[z.key]) {
    const on = (S.filter === "all" || z.std.includes(S.filter)) && (!lit || lit.includes(z.key));
    leaders[z.key].ln.setAttribute("class", on ? "" : "dim"); leaders[z.key].c.setAttribute("class", on ? "" : "dim");
  }
}

/* ---------------- update ---------------- */
let R = evaluate(S.p, S.sc);
function update() {
  R = evaluate(S.p, S.sc);
  for (const L of LEVERS) $("v_" + L.key).textContent = leverText(L);
  seg.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.k === S.sc));
  $("scDesc").textContent = SCENARIOS[S.sc].desc;
  const ib = $("indexBox"); ib.innerHTML = `INDEKS <b>${R.grade}</b> <span>${R.total}/100</span>`;
  ib.style.borderColor = R.total >= 70 ? "var(--ok)" : R.total >= 40 ? "var(--mid)" : "var(--bad)";
  const bars = [["ISO 22301", R.scores.iso22301, "var(--green)"], ["ISO 27001", R.scores.iso27001, "var(--coral)"], ["NIST CSF", R.scores.nist, "var(--navy)"]];
  $("scoreBars").innerHTML = bars.map(([n, v, c]) => `<div class="b"><span>${n}</span><div class="track"><div class="fill" style="width:${v}%;background:${c}"></div></div><span class="v">${v}</span></div>`).join("");

  const tile = (id, label, val, sub, ok) => { const t = $(id); t.className = "tile " + (ok ? "ok" : "bad"); t.querySelector("small").textContent = label; t.querySelector("b").textContent = val; t.querySelector("em").textContent = sub; };
  if (R.kind === "breach") {
    tile("tA", "Waktu menahan kebocoran", fmtJam(R.contain), "dari deteksi sampai tertahan", R.contain <= 24);
    tile("tB", "Pemberitahuan ke subjek data", fmtJam(R.notif), R.notif <= NOTIF_UUPDP ? "dalam 3×24 jam (UU PDP Ps. 46)" : "lewat 3×24 jam (UU PDP Ps. 46)", R.notif <= NOTIF_UUPDP);
  } else {
    tile("tA", "Proses memenuhi RTO", `${R.metRto}/${R.proc.length}`, R.worstMtpd ? "ada yang lewat MTPD" : R.metRto === R.proc.length ? "semua sesuai BIA" : "ada yang lewat RTO", R.metRto === R.proc.length);
    tile("tB", "Data hilang", fmtJam(R.dataLoss), R.dataLoss <= 0.25 ? "dalam RPO 15 menit" : "lewat RPO 15 menit", R.dataLoss <= 0.25);
  }
  const LV = { nc: "KETIDAKSESUAIAN", ofi: "PELUANG PERBAIKAN", ok: "SESUAI" };
  $("findings").innerHTML = R.findings.map((f) => `<li class="${f.lv}"><span class="lv">${LV[f.lv]}</span><br>${esc(f.t)}<i>${esc(f.ref)}</i></li>`).join("");

  for (const pr of R.proc) {
    const li = procList.querySelector(`li[data-k="${pr.key}"]`);
    const st = !pr.affected ? `<span class="st na">tidak terdampak</span>` : pr.rtoOk && pr.rpoOk ? `<span class="st ok">pulih ${fmtJam(pr.rec)} ✓</span>` : `<span class="st bad">pulih ${fmtJam(pr.rec)} ✗</span>`;
    li.innerHTML = `<div class="h"><b>${esc(pr.name)}</b>${st}</div>
      <div class="kv"><span>RTO ${fmtJam(pr.rto)}</span><span>RPO ${pr.rpo == null ? "–" : fmtJam(pr.rpo)}</span><span>MTPD ${fmtJam(pr.mtpd)}</span></div>
      <div class="deps">${pr.deps.map((d) => `<span class="zc${pr.affected && R.hit.includes(d) ? " hit" : ""}"><i>${ZN[d].id}</i>${esc(ZN[d].name)}</span>`).join("")}</div>`;
  }
  for (const z of ZONES) {
    const L = lvl(R.health[z.key]);
    zoneList.querySelector(`li[data-k="${z.key}"] .n`).className = "n " + (L === "ok" ? "" : L);
    markers[z.key].classList.toggle("mid", L === "mid"); markers[z.key].classList.toggle("bad", L === "bad");
    if (!S.run) rings[z.key].material.color.setHex(COL[L]);
  }
  links[0].line.visible = S.p.dr > 0;
  renderBackup();
  paintFocus();
  if (S.focus && !S.run) (S.focus.type === "zone" ? refreshZoneCard : refreshProcCard)(S.focus.key);
}
const refreshZoneCard = (k) => { const g = camGoal; focusZone(k); camGoal = g; };
const refreshProcCard = (k) => { const g = camGoal; focusProc(k); camGoal = g; };

/* ---------------- backup & restore ---------------- */
function renderBackup() {
  const p = S.p, bh = BACKUP_STEPS[p.backup], uji = [0, 1, 2, 4, 12][p.ujiRestore];
  const cell = (label, val, ok) => `<div class="${ok ? "ok" : "bad"}"><small>${label}</small><b>${val}</b></div>`;
  $("bkpStat").innerHTML =
    cell("Jeda backup vs RPO 15 mnt", fmtJam(bh), bh <= 0.25) +
    cell("Uji restore per tahun", uji + "x", uji >= 4) +
    cell("Salinan immutable/offline", p.immutable + "%", p.immutable >= 50) +
    cell("Pembatasan akses backup", p.aksesBackup + "%", p.aksesBackup >= 50) +
    cell("Skor kesiapan brankas", backupScore(p) + "/100", backupScore(p) >= 70) +
    cell("Bukti audit dinilai", Object.keys(S.ans).length + "/" + BACKUP_CHECKS.length, Object.keys(S.ans).length === BACKUP_CHECKS.length);
  const right = BACKUP_CHECKS.filter((c) => S.ans[c.id] === c.a).length, done = Object.keys(S.ans).length;
  $("ckScore").textContent = done ? `${right}/${done} tepat` : "";
  const TG = { wajib: ["W", "t-w"], soa: ["A", "t-s"], bp: ["BP", "t-b"] };
  $("checkList").innerHTML = BACKUP_CHECKS.map((c) => {
    const a = S.ans[c.id], [t, cls] = TG[c.tipe];
    const body = a
      ? `<div class="fb ${a === c.a ? "" : "bad"}"><b>${a === c.a ? "Tepat" : "Belum tepat"}:</b> ${AUD_LABEL[c.a]}. ${esc(c.why)}<i>${esc(c.ref)}</i></div>`
      : `<div class="btns"><button data-id="${c.id}" data-a="ok">Sesuai</button><button data-id="${c.id}" data-a="nc">Ketidaksesuaian</button><button data-id="${c.id}" data-a="ofi">OFI</button></div>`;
    return `<li><div class="top"><span class="tg ${cls}">${t}</span>${esc(c.id)} · ${esc(c.q)}</div><div class="ev">${esc(c.ev)}</div>${body}</li>`;
  }).join("");
  $("checkList").querySelectorAll("button[data-id]").forEach((b) => {
    b.onclick = () => { S.ans[b.dataset.id] = b.dataset.a; save(); renderBackup(); };
  });
}
$("btnCkReset").onclick = () => { S.ans = {}; save(); renderBackup(); };
$("btnRestore").onclick = () => {
  if (S.restore || S.run) return;
  S.restore = { t0: performance.now(), dur: 4.5, res: restoreTest(S.p) };
  $("btnRestore").disabled = true; $("rtResult").classList.add("hidden");
  $("clock").classList.remove("hidden");
};
function endRestore() {
  const r = S.restore.res; S.restore = null; $("btnRestore").disabled = false;
  const box = $("rtResult");
  box.className = "rtres " + (r.ok ? "" : "bad");
  box.innerHTML = `<b>${r.ok ? "✓ Uji restore lulus" : "✗ Uji restore belum lulus"}</b>
    <ul><li>Waktu pulih database ${r.gb} GB: ${fmtJam(r.hours)} (RTO ${fmtJam(r.rto)}) ${r.rtoOk ? "✓" : "✗"}</li>
    <li>Data hilang (jeda backup): ${fmtJam(r.loss)} (RPO ${fmtJam(r.rpo)}) ${r.rpoOk ? "✓" : "✗"}</li>
    <li>Integritas sampel: ${r.integrityOk ? "checksum cocok ✓" : "1 dari 5 sampel korup ✗"}</li></ul>
    <i>Bukti uji restore untuk auditor: ISO 27001 A.8.13; NIST SP 800-53 CP-9(1), CP-9(2). Angka ilustrasi.</i>`;
  $("clock").innerHTML = `${r.ok ? "✓" : "✗"} Uji restore ${fmtJam(r.hours)}<small>${r.ok ? "memenuhi RTO dan RPO data akun" : "belum memenuhi RTO, RPO, atau integritas"}</small>`;
  setTimeout(() => { if (!S.run && !S.restore) $("clock").classList.add("hidden"); }, 6000);
}
const restoreDots = [];
for (let i = 0; i < 8; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.4, 10, 8), new THREE.MeshBasicMaterial({ color: 0x2f8f86 })); d.visible = false; d.userData.o = i / 8; scene.add(d); restoreDots.push(d); }

/* ---------------- run ---------------- */
$("btnRun").onclick = () => {
  if (S.run || S.restore) return;
  R = evaluate(S.p, S.sc);
  const maxH = Math.max(R.runHours * 1.15, 6);
  S.run = { t0: performance.now(), dur: Math.min(14, 4 + Math.min(maxH, 60) / 6), hits: R.hit, sc: S.sc, maxH, R };
  $("btnRun").disabled = true; $("clock").classList.remove("hidden");
  for (const k of S.run.hits) { markers[k].classList.add("hit"); rings[k].material.color.setHex(COL.bad); for (const o of tintables[k]) o.material.emissive = new THREE.Color(0x8a2a1a); }
  const k0 = S.run.hits[0]; alarm.position.set(POS[k0][0], 9, POS[k0][1]);
  const smoky = S.sc === "ransom" || S.sc === "region";
  smoke.forEach((s, i) => { s.userData = { k: S.run.hits[i % S.run.hits.length], ph: rnd() }; s.visible = smoky; });
  attack.forEach((d) => (d.visible = S.sc === "ddos" || S.sc === "bocor"));
};
function endRun() {
  const r = S.run; S.run = null; $("btnRun").disabled = false;
  for (const k of r.hits) { markers[k].classList.remove("hit"); for (const o of tintables[k]) o.material.emissive = new THREE.Color(0); }
  smoke.forEach((s) => (s.visible = false)); attack.forEach((d) => (d.visible = false)); alarm.intensity = 0;
  const R2 = r.R;
  let msg;
  if (R2.kind === "breach") msg = `Kebocoran tertahan dalam ${fmtJam(R2.contain)}<small>Pemberitahuan ${fmtJam(R2.notif)} · ${R2.notif <= NOTIF_UUPDP ? "dalam" : "lewat"} batas 3×24 jam UU PDP</small>`;
  else msg = `${R2.metRto === R2.proc.length ? "✓" : "✗"} ${R2.metRto}/${R2.proc.length} proses memenuhi RTO<small>Data hilang ${fmtJam(R2.dataLoss)} · ${R2.worstMtpd ? "ada proses lewat MTPD" : "tidak ada yang lewat MTPD"}</small>`;
  $("clock").innerHTML = msg;
  setTimeout(() => { if (!S.run) $("clock").classList.add("hidden"); }, 7000);
  update();
}

/* ---------------- loop ---------------- */
const v3 = new THREE.Vector3();
function resize() {
  const w = stage.clientWidth || window.innerWidth, h = stage.clientHeight || window.innerHeight;
  // bingkai maket di ruang kosong di antara panel kiri dan kanan
  const desk = (window.innerWidth || w) > 900;
  const lw = desk && !$("zonePanel").classList.contains("hidden") && !(document.body && document.body.classList && document.body.classList.contains("misi-on")) ? 330 : 0;
  const misiOn = document.body && document.body.classList && document.body.classList.contains("misi-on");
  const rw = desk && (misiOn || !$("simPanel").classList.contains("hidden")) ? (misiOn ? 410 : 360) : 0;
  const free = Math.max(320, w - lw - rw), cx = lw + free / 2;
  camera.aspect = w / h;
  camera.zoom = Math.min(1, Math.max(0.45, free / (w * 0.95)));
  camera.setViewOffset(w, h, -(cx - w / 2), desk ? -28 : 0, w, h);
  camera.updateProjectionMatrix();
  if (renderer) { renderer.setSize(w, h, false); renderer.domElement.style.width = w + "px"; renderer.domElement.style.height = h + "px"; }
}
window.addEventListener("resize", resize);
const clk = new THREE.Clock();
function frame() {
  const dt = Math.min(0.05, clk.getDelta()), t = clk.elapsedTime;
  if (camGoal && controls) { controls.target.lerp(camGoal.target, 0.08); camera.position.lerp(camGoal.pos, 0.08); if (camera.position.distanceTo(camGoal.pos) < 0.3) camGoal = null; }
  if (controls) controls.update();
  dish.rotation.y += dt * 0.8;
  beacon.material.emissiveIntensity = Math.sin(t * 4) > 0 ? 1 : 0.3;
  let run = S.run;
  let hrs = 0;
  if (run) { const k = Math.min(1, (performance.now() - run.t0) / 1000 / run.dur); hrs = k * run.maxH; if (k >= 1) { endRun(); run = null; } }
  const hits = run ? run.hits : [];
  const isDown = (key) => run && hits.includes(key) && hrs < (run.R.kind === "breach" ? run.R.contain : run.R.base);

  cloudPuffs.position.y = isDown("cloud") ? Math.max(6, cloudPuffs.position.y - dt * 2) : 9 + Math.sin(t * 1.1) * 0.25;
  drCloud.position.y = 6 + Math.sin(t * 1.3 + 1) * 0.2;
  barriers.forEach((b, i) => { b.rotation.z = isDown("gateway") ? 0 : Math.max(0, Math.sin(t * 2 + i * 2)) * 1.2; });

  // pipeline rilis
  const cA = new THREE.Vector3(POS.cicd[0] - 3, 0.5, POS.cicd[1] + 2.5), cB = new THREE.Vector3(STORE[0] + 2, 0.5, STORE[1] - 1);
  conveyorBoxes.forEach((b) => { if (!isDown("cicd")) b.userData.o = (b.userData.o + dt * 0.12) % 1; b.position.lerpVectors(cA, cB, b.userData.o); });

  const spd = { repl: 0.05 + 0.25 * (S.p.dr / 100), bkp: 0.05 + 0.35 / (1 + BACKUP_STEPS[S.p.backup]), api: 0.3, pay: 0.2, users: 0.35 };
  for (const l of links) {
    const down = (l.from !== "net" && isDown(l.from)) || isDown(l.to);
    const show = l.key === "repl" ? S.p.dr > 0 : true;
    l.dots.forEach((d) => { d.visible = show && !down; d.userData.o = (d.userData.o + dt * spd[l.key]) % 1; d.position.copy(l.curve.getPoint(d.userData.o)); });
  }
  userPhones.forEach((p, i) => { p.position.y = 4 + (i % 2) + Math.sin(t * 1.5 + i) * 0.3; p.rotation.y = Math.sin(t + i) * 0.3; });

  if (run) {
    const R2 = run.R, label = R2.kind === "breach" ? (hrs < R2.contain ? "menahan kebocoran" : hrs < R2.notif ? "menyiapkan pemberitahuan" : "pemberitahuan terkirim") : SCENARIOS[run.sc].name + " · pemulihan berjalan";
    $("clock").innerHTML = `⏱ T+${hrs.toFixed(1)} jam<small>${esc(label)}</small>`;
    const active = R2.kind === "breach" ? hrs < R2.contain : hrs < R2.base;
    alarm.intensity = active ? 40 * (0.5 + 0.5 * Math.sin(t * 6)) : 0;
    smoke.forEach((s) => {
      if (!s.visible) return; const ph = (s.userData.ph + t * 0.25) % 1, p = POS[s.userData.k];
      s.position.set(p[0] + Math.sin(ph * 9 + s.userData.ph * 20) * 1.5, 3.5 + ph * 9, p[1] + Math.cos(ph * 7) * 1.2);
      s.scale.setScalar(0.6 + ph * 1.8); s.material.opacity = active ? 0.45 * (1 - ph) : 0;
    });
    attack.forEach((d) => {
      if (!d.visible) return; d.userData.o = (d.userData.o + dt * (run.sc === "ddos" ? 0.6 : 0.25)) % 1;
      if (run.sc === "ddos") { const p = links[4].curve.getPoint(d.userData.o); d.position.set(p.x + (d.userData.j - 0.5) * 8, p.y + (d.userData.j - 0.5) * 3, p.z); }
      else d.position.copy(leakCurve.getPoint(d.userData.o));
      d.material.opacity = 1; d.scale.setScalar(active ? 1 : 0.001);
    });
    for (const k of hits) if (!isDown(k)) { rings[k].material.color.setHex(COL.ok); markers[k].classList.remove("hit"); for (const o of tintables[k]) o.material.emissive.setHex(0); }
    drawScreen(active ? "down" : "warn");
  } else drawScreen("ok");

  camera.updateMatrixWorld(); layoutLabels();
  if (S.restore) {
    const k = Math.min(1, (performance.now() - S.restore.t0) / 1000 / S.restore.dur), res = S.restore.res;
    $("clock").innerHTML = `⟲ Uji restore T+${(k * res.hours).toFixed(1)} jam<small>Brankas Backup → lingkungan uji Cloud Utama</small>`;
    restoreDots.forEach((d) => { d.visible = true; d.userData.o = (d.userData.o + dt * 0.5) % 1; d.position.copy(links[1].curve.getPoint(1 - d.userData.o)); });
    rings.vault.material.color.setHex(0x2f8f86);
    if (k >= 1) { restoreDots.forEach((d) => (d.visible = false)); endRestore(); update(); }
  }
  if (renderer) renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
/* label: titik jangkar di atap gedung, pil nama di atasnya, tidak saling tumpuk */
const labelW = {};
function layoutLabels() {
  const rect = stage.getBoundingClientRect(), oy = rect.top + (window.scrollY || 0), ox = rect.left;
  const items = [];
  for (const z of ZONES) {
    v3.set(POS[z.key][0], TOP[z.key], POS[z.key][1]).project(camera);
    const m = markers[z.key];
    if (v3.z > 1) { m.style.display = "none"; if (leaders[z.key]) leaders[z.key].ln.style.display = leaders[z.key].c.style.display = "none"; continue; }
    const ax = ox + (v3.x * 0.5 + 0.5) * rect.width, ay = oy + (-v3.y * 0.5 + 0.5) * rect.height;
    const w = labelW[z.key] || (labelW[z.key] = m.offsetWidth || 34 + z.name.length * 6.6);
    items.push({ k: z.key, ax, ay, x: ax, y: ay - 26, w: w + 6, h: 28 });
  }
  // tempatkan dari yang paling bawah di layar; label yang bertabrakan didorong ke atas
  items.sort((a, b) => b.ay - a.ay);
  const placed = [];
  for (const it of items) {
    for (let guard = 0; guard < 30; guard++) {
      const hit = placed.find((p) => Math.abs(p.x - it.x) < (p.w + it.w) / 2 && Math.abs(p.y - it.y) < it.h);
      if (!hit) break;
      it.y = hit.y - it.h;
    }
    placed.push(it);
  }
  for (const it of items) {
    const m = markers[it.k]; m.style.display = "flex"; m.style.left = it.x + "px"; m.style.top = it.y + "px";
    const L = leaders[it.k];
    if (L) {
      L.ln.style.display = L.c.style.display = "";
      L.ln.setAttribute("x1", it.ax); L.ln.setAttribute("y1", it.ay); L.ln.setAttribute("x2", it.x); L.ln.setAttribute("y2", it.y);
      L.c.setAttribute("cx", it.ax); L.c.setAttribute("cy", it.ay);
    }
  }
}
resize(); update(); requestAnimationFrame(frame);
/* ---------------- mode misi ---------------- */
let misi = null;
import("./misi.js").then((m) => {
  misi = m.initMisi({ scene, POS, ZN, labels, stage, camera, $, esc, fmtJam, S, restoreFactor, backupScore,
    setMissionMode(on) {
      if (document.body && document.body.classList) document.body.classList.toggle("misi-on", on);
      if (on) { clearFocus(); $("btnRun").disabled = true; } else { $("btnRun").disabled = false; }
      resize();
    } });
  window.__maket.misi = misi;
}).catch((e) => console.error("Mode misi gagal dimuat", e));
window.__maket = { S, R: () => R, scene, update }; // untuk uji otomatis
