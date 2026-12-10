/* HYDROTECH – artykuł: nagłówek/stopka (HT.initChrome), galeria wszystkich zdjęć i powiększanie zdjęć */
(function () {
  "use strict";
  var HT = window.HT;
  if (HT && HT.initChrome) HT.initChrome();

  /* ---------- Galeria wszystkich zdjęć reportażu (z data/reportaze.js) ---------- */
  Array.prototype.forEach.call(document.querySelectorAll("[data-galeria]"), function (box) {
    var rep = HT && HT.findReportaz ? HT.findReportaz(box.getAttribute("data-galeria")) : null;
    var list = rep ? rep.zdjecia || [] : [];
    var section = box.closest("section");
    if (!list.length) {
      if (section) section.hidden = true;
      return;
    }
    box.innerHTML = list.map(function (z, i) {
      var cap = z.opis || "Zdjęcie " + (i + 1);
      return '<button type="button" class="gallery__item" data-cap="' + HT.esc(cap) + '" aria-label="Powiększ zdjęcie: ' + HT.esc(cap) + '">' +
        HT.imgTag(rep, i, 'loading="lazy" decoding="async" width="800" height="533"', true) +
        (z.opis ? '<span class="gallery__cap">' + HT.esc(z.opis) + "</span>" : "") + "</button>";
    }).join("");
    var count = section && section.querySelector("[data-galeria-liczba]");
    if (count) count.textContent = list.length + " " + HT.plural(list.length, "zdjęcie", "zdjęcia", "zdjęć") + ". ";
  });

  /* ---------- Powiększanie: zdjęcia w tekście i galeria to dwa osobne pokazy ---------- */
  var btns = Array.prototype.slice.call(document.querySelectorAll(".afig__btn, [data-galeria] .gallery__item"));
  var lb = document.getElementById("lightbox");
  if (!btns.length || !lb) return;

  var title = (document.querySelector(".rhead h1") || {}).textContent || "";
  var groups = { tekst: [], galeria: [] };
  btns.forEach(function (b) {
    var img = b.querySelector("img");
    var g = b.closest("[data-galeria]") ? "galeria" : "tekst";
    b.dataset.g = g;
    b.dataset.i = groups[g].length;
    groups[g].push({ src: img.dataset.full || img.src, alt: img.alt, cap: b.getAttribute("data-cap") || img.alt });
  });
  var photos = groups.tekst;

  var lbImg = document.getElementById("lb-img");
  var lbCap = document.getElementById("lb-cap");
  var lbCount = document.getElementById("lb-count");
  var current = 0, lastFocus = null;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function show(i) {
    current = (i + photos.length) % photos.length;
    var p = photos[current];
    lbImg.src = p.src;
    lbImg.alt = p.alt;
    lbCap.innerHTML = esc(p.cap) + "<small>" + esc(title) + "</small>";
    lbCount.textContent = "Zdjęcie " + (current + 1) + " z " + photos.length;
    [current + 1, current - 1].forEach(function (k) {
      var im = new Image();
      im.src = photos[(k + photos.length) % photos.length].src;
    });
  }
  function open(g, i) {
    photos = groups[g];
    lastFocus = document.activeElement;
    show(i);
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(function () { lb.classList.add("is-open"); });
    document.getElementById("lb-close").focus();
  }
  function close() {
    lb.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(function () { lb.hidden = true; }, 180);
    if (lastFocus) lastFocus.focus();
  }

  btns.forEach(function (b) {
    b.addEventListener("click", function () { open(b.dataset.g, +b.dataset.i); });
  });
  document.getElementById("lb-close").addEventListener("click", close);
  document.getElementById("lb-prev").addEventListener("click", function () { show(current - 1); });
  document.getElementById("lb-next").addEventListener("click", function () { show(current + 1); });

  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowRight") show(current + 1);
    else if (e.key === "ArrowLeft") show(current - 1);
    else if (e.key === "Tab") {
      var f = lb.querySelectorAll("button");
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  var swiped = false, x0 = null;
  lb.addEventListener("click", function (e) {
    if (swiped) { swiped = false; return; }
    if (e.target === lb || e.target.classList.contains("lb__fig")) close();
  });
  lb.addEventListener("pointerdown", function (e) { x0 = e.clientX; });
  lb.addEventListener("pointerup", function (e) {
    if (x0 === null) return;
    var dx = e.clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 50) { swiped = true; show(current + (dx < 0 ? 1 : -1)); }
  });
})();
