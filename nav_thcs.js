(function() {
  var css = [
    "#thcs-v3-nav{background:#0f172a;padding:9px 12px;position:sticky;top:0;z-index:999;box-shadow:0 2px 10px rgba(0,0,0,0.22)}",
    ".nav-v3-wrap{max-width:1240px;margin:0 auto}",
    ".mob-nav-bar{display:none}",
    ".nav-v3-row1,.nav-v3-row2{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;width:100%;margin-bottom:5px}",
    ".nav-v3-item{display:inline-flex;align-items:center;gap:4px;text-decoration:none;font-size:12.5px;font-weight:700;padding:6px 9px;border-radius:9px;background:rgba(255,255,255,0.09);border:none;cursor:pointer}",
    ".nav-v3-item.cur{outline:2px solid #38bdf8;background:rgba(56,189,248,0.22)}",
    ".tc-dd-wrap{position:relative;display:inline-block}",
    ".tc-dd-menu{display:none;position:absolute;top:100%;right:0;margin-top:6px;min-width:230px;background:#1e293b;border:1.5px solid #38bdf8;border-radius:12px;padding:6px;z-index:1005;box-shadow:0 10px 25px rgba(0,0,0,0.35)}",
    ".tc-dd-wrap:hover .tc-dd-menu,.tc-dd-wrap.open .tc-dd-menu{display:block}",
    ".tc-sub-link{display:block;padding:9px 11px;border-radius:8px;color:#f8fafc;text-decoration:none;font-size:13px;font-weight:700}",
    ".tc-sub-link:hover{background:rgba(56,189,248,0.2);color:#38bdf8}",
    "#thcs-v3-footer{display:block;width:100%;clear:both;text-align:center;background:#0f172a;color:#cbd5e1;padding:18px 12px;margin-top:32px;font-size:13px;border-top:2px solid #1e293b}",
    "#thcs-v3-footer a{color:#38bdf8;text-decoration:none;font-weight:700;margin:0 8px}",
    "@media (max-width: 768px){",
    "  .mob-nav-bar{display:flex;justify-content:space-between;align-items:center;gap:8px}",
    "  .nav-v3-rows{display:none;margin-top:8px;padding-top:8px;border-top:1px dashed rgba(255,255,255,0.2)}",
    "  .nav-v3-rows.mob-open{display:block}",
    "  .nav-v3-row1,.nav-v3-row2{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-bottom:6px}",
    "  .nav-v3-item{justify-content:center;padding:8px 6px;font-size:12.5px}",
    "  .tc-dd-wrap{grid-column:1/-1;width:100%}",
    "  .tc-dd-wrap .nav-v3-item{width:100%}",
    "  .tc-dd-menu{position:static;width:100%;margin-top:4px;box-shadow:none}",
    "}"
  ].join("\n");
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var r1 = [
    ["index.html", "Trang Chủ", "#38bdf8"],
    ["luyen-noi-thcs.html", "Luyện Nói AI", "#4ade80"],
    ["luyen-viet-thcs.html", "Luyện Viết AI", "#e879f9"],
    ["tu-vung-thcs.html", "📚 Từ Vựng", "#facc15"],
    ["grammar-in-use.html", "📘 Grammar", "#c084fc"]
  ];
  var r2 = [
    ["trong-am-thcs.html", "🎯 Trọng Âm", "#fb923c"],
    ["luyen-nghe-thcs.html", "🎧 Luyện Nghe", "#34d399"],
    ["on-thi-vao-10.html", "🎓 Ôn Thi Vào 10", "#f0abfc"],
    ["mau-cau-thcs.html", "💬 Mẫu Câu", "#f472b6"],
    ["doc-hieu-2026.html", "📖 Đọc Hiểu 2026", "#60a5fa"],
    ["meo-thi-10.html", "⚡ Mẹo Thi 10", "#fbbf24"],
    ["nghe-chep-truyen.html", "🎧 Nghe Chép", "#2dd4bf"]
  ];

  var cur = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  function mk(a) {
    return '<a class="nav-v3-item' + (cur === a[0] ? ' cur' : '') + '" href="' + a[0] + '" style="color:' + a[2] + '">' + a[1] + '</a>';
  }

  window.openTeacherReadyExam = function(e) {
    if (cur === "index.html" || cur === "") {
      if (e) e.preventDefault();
      var box = document.getElementById("tc-dd-box"); if (box) box.classList.remove("open");
      var rows = document.getElementById("nav-v3-rows"); if (rows) rows.classList.remove("mob-open");
      if (typeof window.openTeacherModal === "function") window.openTeacherModal();
    }
  };

  var dd = '<div class="tc-dd-wrap" id="tc-dd-box">' +
    '<button type="button" class="nav-v3-item" id="btn-nav-teacher" style="color:#fde047;background:rgba(250,204,21,0.18)" onclick="document.getElementById(\'tc-dd-box\').classList.toggle(\'open\')">👩‍🏫 Góc Giáo Viên ▾</button>' +
    '<div class="tc-dd-menu"><a class="tc-sub-link" href="index.html#teacher-hub" onclick="openTeacherReadyExam(event)">📋 Giao HS đề có sẵn</a><a class="tc-sub-link" href="giao-tu-moi.html?role=teacher">📝 Giao HS Từ/Cụm từ mới</a></div></div>';

  var nh = document.getElementById("app-nav") || document.body.insertBefore(document.createElement("div"), document.body.firstChild);
  nh.id = "app-nav";
  nh.innerHTML = '<nav id="thcs-v3-nav"><div class="nav-v3-wrap">' +
    '<div class="mob-nav-bar">' +
      '<button type="button" id="btn-mob-menu" onclick="document.getElementById(\'nav-v3-rows\').classList.toggle(\'mob-open\')" style="background:#1e293b;color:#38bdf8;border:1.5px solid #38bdf8;padding:6px 12px;border-radius:9px;font-weight:800;font-size:13px;cursor:pointer;">☰ Danh Mục (13 Trang)</button>' +
      '<a href="giao-tu-moi.html?role=teacher" style="background:rgba(250,204,21,0.2);color:#fde047;border:1px solid rgba(250,204,21,0.45);padding:6px 10px;border-radius:9px;font-weight:800;font-size:12.5px;text-decoration:none;">👩‍🏫 Góc Giáo Viên</a>' +
    '</div>' +
    '<div class="nav-v3-rows" id="nav-v3-rows"><div class="nav-v3-row1">' + r1.map(mk).join("") + '</div><div class="nav-v3-row2">' + r2.map(mk).join("") + dd + '</div></div>' +
  '</div></nav>';

  // An sach toan bo nut trung lap tren trang chu (Anh 1) va nut Giao Bai thua
  var dupLabels = ["Kho Từ Vựng", "Từ Vựng Nâng Cao", "Grammar in Use", "Trọng Âm", "Luyện Nghe", "Luyện Nói AI", "Luyện Viết AI", "Ôn Thi Vào 10", "Bài Hát Karaoke", "Mẫu Câu Cần Nhớ", "Giao Từ Mới", "Giới thiệu", "Bảo mật", "Liên hệ"];
  function cleanDupAndFooter() {
    var bt = document.getElementById("btn-teacher-assign");
    if (bt) bt.style.setProperty("display", "none", "important");
    document.querySelectorAll("a, button").forEach(function(el) {
      if (el.closest("#thcs-v3-nav") || el.closest("#thcs-v3-footer")) return;
      var txt = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (dupLabels.some(function(lbl) { return txt.indexOf(lbl) !== -1 && txt.length <= lbl.length + 6; })) {
        el.style.setProperty("display", "none", "important");
      }
    });
    // Luon giu Footer o vi tri cuoi cung cua body (sau hop He Sinh Thai Hoc Lieu - Anh 2)
    var ft = document.getElementById("thcs-v3-footer");
    if (!ft) {
      ft = document.createElement("footer"); ft.id = "thcs-v3-footer";
      ft.innerHTML = '<div><b>Tiếng Anh THCS (Lớp 6 – Lớp 9)</b> • Hệ Sinh Thái Học Liệu &amp; Luyện Thi AI Miễn Phí</div>' +
        '<div style="margin-top:6px;"><a href="index.html#about">ℹ Giới thiệu</a> • <a href="index.html#privacy">🔒 Chính sách bảo mật</a> • <a href="mailto:tienganhthcs365@gmail.com">📩 Liên hệ: tienganhthcs365@gmail.com</a></div>';
    }
    if (document.body.lastElementChild !== ft) document.body.appendChild(ft);
  }

  cleanDupAndFooter();
  setTimeout(cleanDupAndFooter, 400);
  setTimeout(cleanDupAndFooter, 1200);

  // Cum nut noi goc phai duoi: Nen Diu Mat & Len Dau Trang
  if (!document.getElementById("thcs-fab-box")) {
    var fab = document.createElement("div"); fab.id = "thcs-fab-box"; fab.className = "thcs-fab-box";
    fab.innerHTML = '<button type="button" class="thcs-fab-btn" title="Bật/Tắt Nền Dịu Mắt" onclick="document.body.classList.toggle(\'warm-eye-mode\')">🌙</button>' +
      '<button type="button" class="thcs-fab-btn" title="Lên Đầu Trang" onclick="window.scrollTo({top:0,behavior:\'smooth\'})">⬆️</button>';
    document.body.appendChild(fab);
  }
})();
