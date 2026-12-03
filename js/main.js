/* MainFood – tương tác và hiển thị dữ liệu từ js/data.js */
(function () {
  "use strict";
  var S = window.SITE || {}, DM = window.DANH_MUC || [], MON = window.MON_AN || [],
      KM = window.KHUYEN_MAI || [], BV = window.BAI_VIET || [];

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) {
    return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var param = function (k) { return new URLSearchParams(location.search).get(k); };
  var tel = function (p) { return "tel:" + String(p).replace(/\D/g, ""); };

  var ICON = {
    arrow: '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    phone: '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.36 1.78.7 2.61a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.83.34 1.71.58 2.61.7A2 2 0 0 1 22 16.92z"/></svg>',
    clock: '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
    pin: '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>'
  };
  var SOCIAL_LABEL = { facebook: "Facebook", zalo: "Zalo", youtube: "YouTube", instagram: "Instagram", tiktok: "TikTok" };

  /* Ảnh: nếu chưa có file ảnh, ô ảnh giữ nền minh hoạ */
  function media(file, alt, cls) {
    return '<div class="media ' + (cls || "") + '">' +
      (file ? '<img src="images/' + esc(file) + '" alt="' + esc(alt) + '" loading="lazy" decoding="async" onerror="this.remove()">' : "") +
      "</div>";
  }
  function price(g) {
    return g ? '<span class="price">' + esc(g) + "</span>" : '<span class="price ask">Giá: liên hệ</span>';
  }
  function catName(id) { var c = DM.filter(function (x) { return x.id === id; })[0]; return c ? c.ten : ""; }
  function thoiHan(k) {
    if (k.tuNgay && k.denNgay) return "Từ " + k.tuNgay + " đến " + k.denNgay;
    if (k.denNgay) return "Hiệu lực đến " + k.denNgay;
    return "Thời hạn: liên hệ hotline để biết chi tiết";
  }

  /* ---------- Mẫu thẻ ---------- */
  function dishCard(m, i) {
    var url = "mon.html?id=" + encodeURIComponent(m.id);
    return '<article class="dish reveal d' + (i % 4) + '">' +
      '<a class="thumb" href="' + url + '" tabindex="-1" aria-hidden="true">' + media(m.anh, m.ten) + "</a>" +
      '<div class="body"><span class="cat">' + esc(catName(m.nhom)) + "</span>" +
      '<h3><a href="' + url + '">' + esc(m.ten) + "</a></h3><p>" + esc(m.moTa) + "</p>" +
      '<div class="foot">' + price(m.gia) + '<a class="more" href="' + url + '" aria-label="Xem chi tiết ' + esc(m.ten) + '">' + ICON.arrow + "</a></div></div></article>";
  }
  function catCard(c, i) {
    var href = "thuc-don.html#" + c.id;
    return '<a class="cat-card reveal d' + (i % 4) + '" href="' + href + '">' + media(c.anh, c.ten) +
      '<div class="cap"><h3>' + esc(c.ten) + "</h3><p>" + esc(c.moTa) + '</p><span class="go">Xem món ' + ICON.arrow + "</span></div></a>";
  }
  function promoCard(k, i) {
    var href = k.lienKet || "khuyen-mai.html";
    return '<article class="promo reveal d' + (i % 3) + '"><div style="position:relative">' +
      (k.badge ? '<span class="badge">' + esc(k.badge) + "</span>" : "") + media(k.anh, k.ten) + "</div>" +
      '<div class="body"><h3>' + esc(k.ten) + "</h3><p>" + esc(k.moTa) + "</p>" +
      '<a class="link-arrow" href="' + esc(href) + '">Xem chi tiết ' + ICON.arrow + "</a>" +
      '<span class="when">' + ICON.clock + esc(thoiHan(k)) + "</span></div></article>";
  }
  function promoFeature(k, heading) {
    var h = heading || "h2";
    return '<div class="promo-feature reveal"><div class="copy">' +
      '<span class="chip">' + esc(k.nhan || "Ưu đãi") + "</span>" +
      "<" + h + ' class="h-lg">' + esc(k.ten) + "</" + h + "><p>" + esc(k.moTa) + "</p>" +
      '<span class="term">' + ICON.clock + esc(thoiHan(k)) + "</span>" +
      '<div class="actions"><a class="btn btn-primary" href="' + tel(S.hotlines[0]) + '">' + ICON.phone + "Gọi " + esc(S.hotlines[0]) + "</a>" +
      (k.lienKet ? '<a class="btn btn-outline-light" href="' + esc(k.lienKet) + '">Xem chi tiết</a>' : "") +
      "</div></div>" + media(k.anh, k.ten) + "</div>";
  }
  function postCard(b, i) {
    var url = "bai-viet.html?id=" + encodeURIComponent(b.id);
    return '<article class="post reveal d' + (i % 3) + '" data-tag="' + esc(b.chuDe) + '">' +
      '<a class="thumb" href="' + url + '" tabindex="-1" aria-hidden="true"><span class="tag">' + esc(b.chuDe) + "</span>" + media(b.anh, b.tieuDe) + "</a>" +
      '<div class="meta"><span>MainFood</span><span aria-hidden="true">·</span><span>' + esc(b.ngay) + "</span></div>" +
      '<h3><a href="' + url + '">' + esc(b.tieuDe) + "</a></h3><p>" + esc(b.tomTat) + "</p></article>";
  }

  /* ---------- Render theo trang ---------- */
  var R = {
    categories: function (el) { el.innerHTML = DM.map(catCard).join(""); },
    featured: function (el) {
      var list = MON.filter(function (m) { return m.noiBat && m.nhom !== "douong"; }).slice(0, 4);
      el.innerHTML = list.map(dishCard).join("");
    },
    "promo-feature": function (el) {
      var k = KM.filter(function (x) { return x.noiBat; })[0] || KM[0];
      if (k) el.innerHTML = promoFeature(k, el.getAttribute("data-heading"));
    },
    promos: function (el) {
      var lim = +el.getAttribute("data-limit") || 99;
      el.innerHTML = KM.filter(function (x) { return !x.noiBat; }).slice(0, lim).map(promoCard).join("");
    },
    terms: function (el) { el.innerHTML = (window.DIEU_KIEN_KM || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join(""); },
    posts: function (el) {
      var lim = +el.getAttribute("data-limit") || 99;
      el.innerHTML = BV.slice(0, lim).map(postCard).join("");
    },
    "post-filters": function (el) {
      var tags = ["Tất cả"].concat(BV.map(function (b) { return b.chuDe; }).filter(function (t, i, a) { return a.indexOf(t) === i; }));
      el.innerHTML = tags.map(function (t, i) {
        return '<button type="button" class="filter' + (i ? "" : " active") + '" data-tag="' + esc(t) + '" aria-pressed="' + (i ? "false" : "true") + '">' + esc(t) + "</button>";
      }).join("");
      el.addEventListener("click", function (e) {
        var b = e.target.closest(".filter"); if (!b) return;
        $$(".filter", el).forEach(function (x) { x.classList.toggle("active", x === b); x.setAttribute("aria-pressed", x === b); });
        var t = b.getAttribute("data-tag");
        $$('[data-render="posts"] .post').forEach(function (p) {
          p.hidden = !(t === "Tất cả" || p.getAttribute("data-tag") === t);
        });
      });
    },
    menu: function (el) {
      el.innerHTML = DM.map(function (c) {
        var items = MON.filter(function (m) { return m.nhom === c.id; });
        var inner;
        if (c.id === "douong") {
          inner = '<ul class="pricelist reveal">' + items.map(function (m) {
            return '<li><span class="name">' + esc(m.ten) + '</span><span class="dots" aria-hidden="true"></span>' + price(m.gia) + "</li>";
          }).join("") + "</ul>";
        } else {
          inner = '<div class="grid grid-3">' + items.map(dishCard).join("") + "</div>";
        }
        return '<section class="group" id="' + c.id + '" data-group="' + c.id + '"><div class="group-head"><h2>' + esc(c.ten) +
          '</h2><span class="line" aria-hidden="true"></span><span class="count">' + items.length + " món</span></div>" + inner + "</section>";
      }).join("");
    },
    "menu-filters": function (el) {
      el.innerHTML = '<button type="button" class="filter active" data-f="all" aria-pressed="true">Tất cả</button>' +
        DM.map(function (c) { return '<button type="button" class="filter" data-f="' + c.id + '" aria-pressed="false">' + esc(c.ten) + "</button>"; }).join("");
      function apply(f) {
        $$(".filter", el).forEach(function (x) { var on = x.getAttribute("data-f") === f; x.classList.toggle("active", on); x.setAttribute("aria-pressed", on); });
        $$("[data-group]").forEach(function (g) { g.hidden = !(f === "all" || g.getAttribute("data-group") === f); });
      }
      el.addEventListener("click", function (e) {
        var b = e.target.closest(".filter"); if (!b) return;
        var f = b.getAttribute("data-f");
        apply(f);
        history.replaceState(null, "", f === "all" ? location.pathname : "#" + f);
        var top = $("#menu-top"); if (top) top.scrollIntoView({ behavior: "smooth" });
      });
      var h = location.hash.slice(1);
      // chờ danh sách món render xong rồi mới lọc theo #nhóm trên URL
      if (h && DM.some(function (c) { return c.id === h; })) setTimeout(function () { apply(h); }, 0);
    },
    dish: function (el) {
      var m = MON.filter(function (x) { return x.id === param("id") && x.nhom !== "douong"; })[0];
      if (!m) {
        var r0 = $('[data-render-after="related-dishes"]'); if (r0) r0.closest("section").hidden = true;
        el.innerHTML = '<div class="empty"><h1 class="h-md">Không tìm thấy món này</h1><p class="muted">Món có thể đã ngừng phục vụ hoặc đường dẫn chưa đúng.</p><a class="btn btn-primary" href="thuc-don.html">Xem thực đơn</a></div>';
        return;
      }
      document.title = m.ten + " | MainFood Việt Nam";
      var crumb = $("[data-crumb]"); if (crumb) crumb.textContent = m.ten;
      var spec = [["Nhóm món", catName(m.nhom)]].concat(m.chiTiet || []);
      var orderUrl = "lien-he.html?mon=" + encodeURIComponent(m.ten) + "#dat-hang";
      el.innerHTML = '<div class="detail">' + media(m.anh, m.ten, "reveal") +
        '<div class="info reveal d1"><span class="eyebrow">' + esc(catName(m.nhom)) + '</span><h1 class="h-lg">' + esc(m.ten) + "</h1>" +
        price(m.gia) + '<p class="desc">' + esc(m.moTa) + "</p>" +
        '<ul class="spec">' + spec.map(function (r) { return "<li><span>" + esc(r[0]) + "</span><span>" + esc(r[1]) + "</span></li>"; }).join("") + "</ul>" +
        '<div class="order-box"><strong>Đặt món này</strong><div class="row">' +
        '<a class="btn btn-primary" href="' + tel(S.hotlines[0]) + '">' + ICON.phone + "Gọi " + esc(S.hotlines[0]) + "</a>" +
        '<a class="btn btn-ghost" href="' + orderUrl + '">Gửi yêu cầu đặt món</a></div>' +
        "<small>Hoặc gọi " + esc(S.hotlines.slice(1).join(" – ")) + " · Giao tận nơi trong giờ mở cửa</small></div></div></div>";
      var rel = $('[data-render-after="related-dishes"]');
      if (rel) {
        var list = MON.filter(function (x) { return x.nhom === m.nhom && x.id !== m.id; }).slice(0, 3);
        if (list.length) rel.innerHTML = list.map(dishCard).join(""); else rel.closest("section").hidden = true;
      }
    },
    article: function (el) {
      var b = BV.filter(function (x) { return x.id === param("id"); })[0];
      if (!b) {
        el.innerHTML = '<div class="empty"><h1 class="h-md">Không tìm thấy bài viết</h1><a class="btn btn-primary" href="blog.html">Về trang Blog</a></div>';
        return;
      }
      document.title = b.tieuDe + " | Blog MainFood";
      var crumb = $("[data-crumb]"); if (crumb) crumb.textContent = b.tieuDe;
      var body = (b.noiDung && b.noiDung.length)
        ? b.noiDung.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("")
        : "<p>" + esc(b.tomTat) + '</p><p class="notice">Nội dung chi tiết của bài viết đang được MainFood cập nhật.</p>';
      el.innerHTML = '<article class="article"><div class="post"><div class="meta"><span class="eyebrow">' + esc(b.chuDe) + "</span></div></div>" +
        '<h1 class="h-lg">' + esc(b.tieuDe) + '</h1><div class="post"><div class="meta"><span>MainFood</span><span aria-hidden="true">·</span><span>' + esc(b.ngay) + "</span></div></div>" +
        media(b.anh, b.tieuDe, "cover") + '<div class="body">' + body + "</div></article>";
      var rel = $('[data-render-after="related-posts"]');
      if (rel) rel.innerHTML = BV.filter(function (x) { return x.id !== b.id; })
        .sort(function (x, y) { return (y.chuDe === b.chuDe) - (x.chuDe === b.chuDe); }).slice(0, 3).map(postCard).join("");
    }
  };

  /* ---------- Thông tin chung (địa chỉ, MXH, bản đồ) ---------- */
  function fillSite() {
    $$("[data-site-address]").forEach(function (el) {
      if (S.diaChi) el.querySelector("[data-v]").textContent = S.diaChi; else el.hidden = true;
    });
    $$("[data-site-socials]").forEach(function (el) {
      var m = S.mangXaHoi || {}, html = Object.keys(m).filter(function (k) { return m[k]; }).map(function (k) {
        return '<a href="' + esc(m[k]) + '" target="_blank" rel="noopener">' + SOCIAL_LABEL[k] + "</a>";
      }).join("");
      var wrap = el.closest("[data-socials-wrap]") || el;
      if (html) el.innerHTML = html; else wrap.hidden = true;
    });
    $$("[data-site-map]").forEach(function (el) {
      if (S.banDo) el.innerHTML = '<iframe src="' + esc(S.banDo) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Bản đồ MainFood"></iframe>';
      else el.hidden = true;
    });
    $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
    if (S.anhMinhHoa) {
      document.body.classList.add("demo-img");
      $$(".footer-bottom").forEach(function (el) {
        var s = document.createElement("span");
        s.className = "img-note";
        s.innerHTML = 'Hình ảnh trên website là ảnh minh hoạ từ <a href="https://www.pexels.com" target="_blank" rel="noopener">Pexels</a>.';
        el.appendChild(s);
      });
    }
  }

  /* ---------- Biểu mẫu đặt món: mở email soạn sẵn gửi MainFood ---------- */
  function initForm() {
    var f = $("#order-form"); if (!f) return;
    var mon = param("mon");
    if (mon) { var g = $("#ghichu"); if (g && !g.value) g.value = mon + " – số lượng: "; }
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!f.reportValidity()) return;
      var d = new FormData(f);
      var body = "Họ và tên: " + d.get("ten") + "\nSố điện thoại: " + d.get("sdt") + "\nNhu cầu: " + d.get("loai") +
        "\nNgày & giờ nhận: " + (d.get("ngay") || "") + "\nMón / ghi chú: " + (d.get("ghichu") || "");
      location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent("Yêu cầu đặt món – " + d.get("ten")) + "&body=" + encodeURIComponent(body);
      $("#form-ok").classList.add("show");
    });
  }

  /* ---------- Header, menu điện thoại ---------- */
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

  /* ---------- Hiệu ứng xuất hiện ---------- */
  function initReveal() {
    var els = $$(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: .08 });
    els.forEach(function (e) { io.observe(e); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    $$("[data-render]").forEach(function (el) {
      var fn = R[el.getAttribute("data-render")];
      if (fn) try { fn(el); } catch (err) { console.error(err); }
    });
    fillSite(); initForm(); initNav(); initReveal();
    if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t && !t.hidden) setTimeout(function () { t.scrollIntoView(); }, 50); }
  });
})();
