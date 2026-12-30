(function() {
  var css = [
    "  #thcs-v3-nav { background: #0f172a; padding: 10px 14px; position: sticky; top: 0; z-index: 999; box-shadow: 0 2px 10px rgba(0,0,0,0.2); }",
    "  .nav-v3-wrap { max-width: 1200px; margin: 0 auto; display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }",
    "  .nav-v3-row1, .nav-v3-row2 { display: contents; }",
    "  .nav-v3-item { display: inline-flex; align-items: center; justify-content: center; gap: 6px; text-decoration: none; font-size: 13px; font-weight: 700; padding: 6px 12px; border-radius: 9px; background: rgba(255,255,255,0.09); transition: 0.15s; }",
    "  .nav-v3-item.cur { outline: 2px solid #38bdf8; background: rgba(56,189,248,0.22); }",
    "  #thcs-v3-footer { display: block; width: 100%; clear: both; text-align: center; background: #0f172a; color: #cbd5e1; padding: 18px 12px; margin-top: 32px; font-size: 13px; border-top: 2px solid #1e293b; }",
    "  #thcs-v3-footer a { color: #38bdf8; text-decoration: none; font-weight: 700; margin: 0 8px; }",
    "  @media (max-width: 1024px) {",
    "    .nav-v3-wrap { display: block; }",
    "    .nav-v3-row1 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-bottom: 6px; }",
    "    .nav-v3-row1 .nav-v3-item { padding: 9px 6px; font-size: 13px; background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.18); }",
    "    .nav-v3-row2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px; }",
    "    .nav-v3-row2 .nav-v3-item { padding: 7px 8px; font-size: 12.5px; }",
    "  }"
  ].join("\n");

  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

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
    { href: "tu-vung-nang-cao.html", label: "💎 Từ Nâng Cao", color: "#fb7185" },
    { href: "bai-hat-tieng-anh.html", label: "🎵 Bài Hát", color: "#a78bfa" }
  ];

  var curFile = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  var svgIcon = "<svg width='18' height='18' viewBox='0 0 48 48' fill='none'><circle cx='24' cy='24' r='20' stroke='currentColor' stroke-width='4'/><path d='M16 24l6 6 12-12' stroke='currentColor' stroke-width='4' stroke-linecap='round'/></svg>";

  function mkLink(it, withSvg) {
    var isCur = (curFile === it.href.toLowerCase()) ? " cur" : "";
    return '<a class="nav-v3-item' + isCur + '" href="' + it.href + '" style="color:' + it.color + ';">' + (withSvg ? svgIcon : '') + '<span>' + it.label + '</span></a>';
  }

  var navHost = document.getElementById("app-nav");
  if (!navHost) {
    navHost = document.createElement("div");
    navHost.id = "app-nav";
    document.body.insertBefore(navHost, document.body.firstChild);
  }
  navHost.innerHTML = '<nav id="thcs-v3-nav"><div class="nav-v3-wrap">' +
    '<div class="nav-v3-row1">' + row1.map(function(x) { return mkLink(x, true); }).join("") + '</div>' +
    '<div class="nav-v3-row2">' + row2.map(function(x) { return mkLink(x, false); }).join("") + '</div>' +
    '</div></nav>';

  if (!document.getElementById("thcs-v3-footer")) {
    var ft = document.createElement("footer");
    ft.id = "thcs-v3-footer";
    ft.innerHTML = '<div><b>Tiếng Anh THCS (Lớp 6 – Lớp 9)</b> • Hệ Sinh Thái Học Liệu &amp; Luyện Thi AI Miễn Phí</div>' +
      '<div style="margin-top:6px;"><a href="index.html#about">ℹ Giới thiệu</a> • <a href="index.html#privacy">🔒 Chính sách bảo mật</a> • <a href="mailto:tienganhthcs365@gmail.com">📩 Liên hệ: tienganhthcs365@gmail.com</a></div>';
    document.body.appendChild(ft);
  }

  var dupLabels = [
    "Kho Từ Vựng", "Từ Vựng Nâng Cao", "Grammar in Use", "Trọng Âm",
    "Luyện Nghe", "Luyện Nói AI", "Luyện Viết AI", "Ôn Thi Vào 10",
    "Bài Hát Karaoke", "Mẫu Câu Cần Nhớ", "Giới thiệu", "Bảo mật", "Liên hệ"
  ];
  document.querySelectorAll("a, button").forEach(function(el) {
    if (el.closest("#thcs-v3-nav") || el.closest("#thcs-v3-footer")) return;
    var rawTxt = (el.textContent || "").replace(/\s+/g, " ").trim();
    var isDup = dupLabels.some(function(lbl) { return rawTxt.indexOf(lbl) !== -1 && rawTxt.length <= lbl.length + 6; });
    if (isDup) el.style.setProperty("display","none","important");
  });
})();
