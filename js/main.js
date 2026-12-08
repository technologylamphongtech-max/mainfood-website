/* MainFood – Chà Bông Cá Lóc (trang một sản phẩm) */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* Header + menu điện thoại */
  function initNav() {
    var header = $(".site-header"), nav = $("#nav"), btn = $(".nav-toggle");
    var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 8); };
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    if (!btn) return;
    function set(open) {
      nav.classList.toggle("open", open); document.body.classList.toggle("nav-open", open);
      btn.setAttribute("aria-expanded", open); btn.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
    }
    btn.addEventListener("click", function () { set(!nav.classList.contains("open")); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") set(false); });
    $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { set(false); }); });
  }

  /* Hiệu ứng xuất hiện khi cuộn */
  function initReveal() {
    var els = $$(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: .08 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* Xem ảnh lớn */
  function initLightbox() {
    var box = $(".lightbox"); if (!box) return;
    var img = $("img", box), cap = $(".lb-cap", box), last = null;
    function close() { box.hidden = true; document.body.classList.remove("lb-open"); if (last) last.focus(); }
    $$("[data-lightbox]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault(); last = a;
        img.src = a.getAttribute("href"); img.alt = a.getAttribute("data-lightbox");
        cap.textContent = a.getAttribute("data-lightbox");
        box.hidden = false; document.body.classList.add("lb-open"); $(".lb-close", box).focus();
      });
    });
    box.addEventListener("click", function (e) { if (e.target !== img) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !box.hidden) close(); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
    initNav(); initReveal(); initLightbox();
  });
})();
