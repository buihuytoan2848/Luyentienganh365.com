(function() {
  var css = [
    "#thcs-v3-nav{background:#0f172a;padding:10px 12px;position:sticky;top:0;z-index:999;box-shadow:0 2px 10px rgba(0,0,0,0.2)}",
    ".nav-v3-wrap{max-width:1240px;margin:0 auto}",
    ".nav-v3-row1,.nav-v3-row2{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;width:100%;margin-bottom:5px}",
    ".nav-v3-item{display:inline-flex;align-items:center;gap:4px;text-decoration:none;font-size:12.5px;font-weight:700;padding:6px 9px;border-radius:9px;background:rgba(255,255,255,0.09);border:none;cursor:pointer}",
    ".nav-v3-item.cur{outline:2px solid #38bdf8;background:rgba(56,189,248,0.22)}",
    ".tc-dd-wrap{position:relative;display:inline-block}",
    ".tc-dd-menu{display:none;position:absolute;top:100%;right:0;margin-top:6px;min-width:230px;background:#1e293b;border:1.5px solid #38bdf8;border-radius:12px;padding:6px;z-index:1005}",
    ".tc-dd-wrap:hover .tc-dd-menu,.tc-dd-wrap.open .tc-dd-menu{display:block}",
    ".tc-sub-link{display:block;padding:8px 11px;border-radius:8px;color:#f8fafc;text-decoration:none;font-size:13px;font-weight:700}",
    ".tc-sub-link:hover{background:rgba(56,189,248,0.2);color:#38bdf8}",
    "#thcs-v3-footer{display:block;width:100%;clear:both;text-align:center;background:#0f172a;color:#cbd5e1;padding:16px 12px;margin-top:30px;font-size:13px}",
    "#thcs-v3-footer a{color:#38bdf8;text-decoration:none;font-weight:700;margin:0 6px}"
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
      if (typeof window.openTeacherModal === "function") window.openTeacherModal();
    }
  };

  var dd = '<div class="tc-dd-wrap" id="tc-dd-box">' +
    '<button type="button" class="nav-v3-item" id="btn-nav-teacher" style="color:#fde047;background:rgba(250,204,21,0.18)" onclick="document.getElementById(\'tc-dd-box\').classList.toggle(\'open\')">👩‍🏫 Góc Giáo Viên ▾</button>' +
    '<div class="tc-dd-menu"><a class="tc-sub-link" href="index.html#teacher-hub" onclick="openTeacherReadyExam(event)">📋 Giao HS đề có sẵn</a><a class="tc-sub-link" href="giao-tu-moi.html?role=teacher">📝 Giao HS Từ/Cụm từ mới</a></div></div>';

  var nh = document.getElementById("app-nav") || document.body.insertBefore(document.createElement("div"), document.body.firstChild);
  nh.id = "app-nav";
  nh.innerHTML = '<nav id="thcs-v3-nav"><div class="nav-v3-wrap"><div class="nav-v3-row1">' + r1.map(mk).join("") + '</div><div class="nav-v3-row2">' + r2.map(mk).join("") + dd + '</div></div></nav>';

  setInterval(function() {
    var bt = document.getElementById("btn-teacher-assign");
    if (bt) bt.style.setProperty("display", "none", "important");
  }, 400);

  if (!document.getElementById("thcs-v3-footer")) {
    var ft = document.createElement("footer"); ft.id = "thcs-v3-footer";
    ft.innerHTML = '<b>Tiếng Anh THCS (Lớp 6 – Lớp 9)</b> • <a href="index.html#about">Giới thiệu</a> • <a href="mailto:tienganhthcs365@gmail.com">📩 tienganhthcs365@gmail.com</a>';
    document.body.appendChild(ft);
  }
})();
