(function() {
  var css = [
    "  #thcs-v3-nav { background: #0f172a; padding: 10px 12px; position: sticky; top: 0; z-index: 999; box-shadow: 0 2px 10px rgba(0,0,0,0.2); }",
    "  .nav-v3-wrap { max-width: 1240px; margin: 0 auto; display: flex; flex-wrap: wrap; justify-content: center; gap: 5px; align-items: center; }",
    "  .nav-v3-row1, .nav-v3-row2 { display: contents; }",
    "  .nav-v3-item { display: inline-flex; align-items: center; justify-content: center; gap: 5px; text-decoration: none; font-size: 12.5px; font-weight: 700; padding: 6px 8px; border-radius: 9px; background: rgba(255,255,255,0.09); border: none; cursor: pointer; }",
    "  .nav-v3-item.cur { outline: 2px solid #38bdf8; background: rgba(56,189,248,0.22); }",
    "  .tc-dd-wrap { position: relative; display: inline-block; }",
    "  .tc-dd-menu { display: none; position: absolute; top: 100%; right: 0; margin-top: 6px; min-width: 235px; background: #1e293b; border: 1.5px solid #38bdf8; border-radius: 12px; padding: 6px; box-shadow: 0 10px 25px rgba(0,0,0,0.35); z-index: 1005; }",
    "  .tc-dd-wrap:hover .tc-dd-menu, .tc-dd-wrap.open .tc-dd-menu { display: block; }",
    "  .tc-sub-link { display: block; text-align: left; padding: 9px 12px; border-radius: 8px; color: #f8fafc; text-decoration: none; font-size: 13px; font-weight: 700; cursor: pointer; }",
    "  .tc-sub-link:hover { background: rgba(56,189,248,0.2); color: #38bdf8; }",
    "  #rule-modal { max-width: 780px !important; margin: 10px auto !important; border-radius: 12px !important; padding: 14px !important; }",
    "  #thcs-v3-footer { display: block; width: 100%; clear: both; text-align: center; background: #0f172a; color: #cbd5e1; padding: 18px 12px; margin-top: 32px; font-size: 13px; border-top: 2px solid #1e293b; }",
    "  #thcs-v3-footer a { color: #38bdf8; text-decoration: none; font-weight: 700; margin: 0 8px; }",
    "  @media (max-width: 1024px) {",
    "    .nav-v3-wrap { display: block; }",
    "    .nav-v3-row1 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-bottom: 6px; }",
    "    .nav-v3-row1 .nav-v3-item { padding: 8px 4px; font-size: 12.5px; background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.18); }",
    "    .nav-v3-row2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px; }",
    "    .nav-v3-row2 .nav-v3-item, .tc-dd-wrap { width: 100%; }",
    "    .tc-dd-wrap .nav-v3-item { width: 100%; padding: 7px 8px; font-size: 12.5px; }",
    "    .tc-dd-menu { position: static; width: 100%; margin-top: 4px; box-shadow: none; }",
    "  }"
  ].join("\n");
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var row1 = [
    { href: "index.html", label: "Trang Chủ", color: "#38bdf8" },
    { href: "luyen-noi-thcs.html", label: "Luyện Nói AI", color: "#4ade80" },
    { href: "luyen-viet-thcs.html", label: "Luyện Viết AI", color: "#e879f9" }
  ];
  var row2 = [
    { href: "tu-vung-thcs.html", label: "📚 Từ Vựng", color: "#facc15" },
    { href: "grammar-in-use.html", label: "📘 Grammar", color: "#c084fc" },
    { href: "trong-am-thcs.html", label: "🎯 Trọng Âm", color: "#fb923c" },
    { href: "luyen-nghe-thcs.html", label: "🎧 Luyện Nghe", color: "#34d399" },
    { href: "on-thi-vao-10.html", label: "🎓 Ôn Thi Vào 10", color: "#f0abfc" },
    { href: "mau-cau-thcs.html", label: "💬 Mẫu Câu", color: "#f472b6" },
    { href: "doc-hieu-2026.html", label: "📖 Đọc Hiểu 2026", color: "#60a5fa" }
  ];

  var curFile = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  var svgIcon = "<svg width='16' height='16' viewBox='0 0 48 48' fill='none'><circle cx='24' cy='24' r='20' stroke='currentColor' stroke-width='4'/><path d='M16 24l6 6 12-12' stroke='currentColor' stroke-width='4' stroke-linecap='round'/></svg>";
  function mkLink(it, withSvg) {
    var isCur = (curFile === it.href.toLowerCase()) ? " cur" : "";
    return '<a class="nav-v3-item' + isCur + '" href="' + it.href + '" style="color:' + it.color + ';">' + (withSvg ? svgIcon : '') + '<span>' + it.label + '</span></a>';
  }

  window.openTeacherReadyExam = function(ev) {
    var p = location.pathname.toLowerCase();
    if (p.indexOf("index.html") !== -1 || p.endsWith("/")) {
      if (ev) ev.preventDefault();
      var box = document.getElementById("tc-dd-box"); if (box) box.classList.remove("open");
      if (typeof window.openTeacherModal === "function") window.openTeacherModal();
    }
  };

  var teacherDropdown = '<div class="tc-dd-wrap" id="tc-dd-box">' +
    '<button type="button" class="nav-v3-item" id="btn-nav-teacher" style="color:#fde047;background:rgba(250,204,21,0.18);border:1px solid rgba(250,204,21,0.4);" onclick="document.getElementById(\'tc-dd-box\').classList.toggle(\'open\')">👩‍🏫 Góc Giáo Viên ▾</button>' +
    '<div class="tc-dd-menu" id="tc-dd-menu">' +
      '<a class="tc-sub-link" id="link-ready-exam" href="index.html#teacher-hub" onclick="openTeacherReadyExam(event)">📋 Giao HS đề có sẵn</a>' +
      '<a class="tc-sub-link" id="link-new-vocab" href="giao-tu-moi.html?role=teacher">📝 Giao HS Từ/Cụm từ mới</a>' +
    '</div></div>';

  var navHost = document.getElementById("app-nav");
  if (!navHost) { navHost = document.createElement("div"); navHost.id = "app-nav"; document.body.insertBefore(navHost, document.body.firstChild); }
  navHost.innerHTML = '<nav id="thcs-v3-nav"><div class="nav-v3-wrap">' +
    '<div class="nav-v3-row1">' + row1.map(function(x) { return mkLink(x, true); }).join("") + '</div>' +
    '<div class="nav-v3-row2">' + row2.map(function(x) { return mkLink(x, false); }).join("") + teacherDropdown + '</div>' +
    '</div></nav>';

  function hideDupTeacherBtn() {
    var b = document.getElementById("btn-teacher-assign");
    if (b) b.style.setProperty("display", "none", "important");
  }
  hideDupTeacherBtn();
  new MutationObserver(hideDupTeacherBtn).observe(document.body, { childList: true, subtree: true });

  var dupLabels = ["Kho Từ Vựng", "Từ Vựng Nâng Cao", "Grammar in Use", "Trọng Âm", "Luyện Nghe", "Luyện Nói AI", "Luyện Viết AI", "Ôn Thi Vào 10", "Bài Hát Karaoke", "Mẫu Câu Cần Nhớ", "Giao Từ Mới", "Giới thiệu", "Bảo mật", "Liên hệ"];
  document.querySelectorAll("a, button").forEach(function(el) {
    if (el.closest("#thcs-v3-nav") || el.closest("#thcs-v3-footer")) return;
    var rawTxt = (el.textContent || "").replace(/\s+/g, " ").trim();
    if (dupLabels.some(function(lbl) { return rawTxt.indexOf(lbl) !== -1 && rawTxt.length <= lbl.length + 6; })) {
      el.style.setProperty("display", "none", "important");
    }
  });

  var gameBtns = Array.prototype.slice.call(document.querySelectorAll("button, a")).filter(function(el) {
    return !el.closest("#thcs-v3-nav") && el.textContent && el.textContent.indexOf("Flashcards") !== -1;
  });
  if (gameBtns.length > 0 && gameBtns[0].parentElement) {
    var gBar = gameBtns[0].parentElement;
    gBar.style.setProperty("display", "flex", "important");
    gBar.style.setProperty("flex-wrap", "wrap", "important");
    gBar.style.setProperty("justify-content", "center", "important");
    gBar.style.setProperty("gap", "6px", "important");
    gBar.querySelectorAll("button, a").forEach(function(b) {
      b.style.setProperty("padding", "6px 10px", "important");
      b.style.setProperty("font-size", "12.5px", "important");
    });
  }

  if (!document.getElementById("thcs-v3-footer")) {
    var ft = document.createElement("footer"); ft.id = "thcs-v3-footer";
    ft.innerHTML = '<div><b>Tiếng Anh THCS (Lớp 6 – Lớp 9)</b> • Hệ Sinh Thái Học Liệu &amp; Luyện Thi AI Miễn Phí</div>' +
      '<div style="margin-top:6px;"><a href="index.html#about">ℹ Giới thiệu</a> • <a href="index.html#privacy">🔒 Chính sách bảo mật</a> • <a href="mailto:tienganhthcs365@gmail.com">📩 Liên hệ: tienganhthcs365@gmail.com</a></div>';
    document.body.appendChild(ft);
  }

  if ((curFile === "index.html" || curFile === "") && location.hash === "#teacher-hub") {
    setTimeout(function() { window.openTeacherReadyExam(); }, 250);
  }
})();
