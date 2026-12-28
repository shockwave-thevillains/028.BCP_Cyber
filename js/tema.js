// Tema terang/gelap untuk semua halaman. Dimuat di <head> (bukan module) supaya tema terpasang sebelum halaman tampil.
(function () {
  var K = "bcp_tema", root = document.documentElement, t = null;
  try { t = localStorage.getItem(K); } catch (e) {}
  root.setAttribute("data-theme", t === "dark" ? "dark" : "light");
  var cur = function () { return root.getAttribute("data-theme") === "dark" ? "dark" : "light"; };
  var label = function (b) {
    var d = cur() === "dark";
    b.innerHTML = d ? "☀️ <span>Terang</span>" : "🌙 <span>Gelap</span>";
    b.title = d ? "Ganti ke tema terang" : "Ganti ke tema gelap";
    b.setAttribute("aria-label", b.title);
    b.setAttribute("aria-pressed", d ? "true" : "false");
  };
  var set = function (v) {
    root.setAttribute("data-theme", v);
    try { localStorage.setItem(K, v); } catch (e) {}
    var m = document.querySelector('meta[name="color-scheme"]'); if (m) m.setAttribute("content", v === "dark" ? "dark" : "light");
    var bs = document.querySelectorAll(".tema-btn"); for (var i = 0; i < bs.length; i++) label(bs[i]);
    try { window.dispatchEvent(new CustomEvent("temachange", { detail: v })); } catch (e) {}
  };
  window.BCPTema = { get: cur, set: set, toggle: function () { set(cur() === "dark" ? "light" : "dark"); } };
  var mount = function () {
    if (document.querySelector(".tema-btn")) return;
    var slot = document.querySelector("[data-tema-slot]"), b = document.createElement("button");
    b.type = "button"; b.className = "tema-btn" + (slot ? "" : " floating");
    label(b); b.onclick = window.BCPTema.toggle;
    (slot || document.body).appendChild(b);
    var m = document.querySelector('meta[name="color-scheme"]'); if (m) m.setAttribute("content", cur());
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
  // halaman lain yang terbuka di tab berbeda ikut berganti
  window.addEventListener("storage", function (e) { if (e.key === K && (e.newValue === "dark" || e.newValue === "light") && e.newValue !== cur()) set(e.newValue); });
})();
