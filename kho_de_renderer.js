(function() {
  var curG = 'Lop_6', curHk = 'HK1', curIdx = 0, curChoices = {};

  function getMergedList(g, hk) {
    var list = [];
    if (g === 'Lop_6' && hk === 'HK1' && Array.isArray(window.ALL_HK1_LOP6_14)) {
      list = list.concat(window.ALL_HK1_LOP6_14);
    }
    if (window.KHO_DE_CUSTOM && window.KHO_DE_CUSTOM[g] && Array.isArray(window.KHO_DE_CUSTOM[g][hk])) {
      list = list.concat(window.KHO_DE_CUSTOM[g][hk]);
    }
    return list;
  }

  function speakAudio(txt, rate) {
    if (!txt || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(String(txt));
    u.lang = 'en-US'; u.rate = rate || 0.9; window._u = u;
    window.speechSynthesis.speak(u);
  }

  window.selectKhoGrade = function(g) { curG = g; curIdx = 0; renderKhoBar(); };
  window.selectKhoTerm = function(hk) { curHk = hk; curIdx = 0; renderKhoBar(); };

  window.selectKhoExam = function(idx) {
    var list = getMergedList(curG, curHk);
    var body = document.getElementById('kho-de-body');
    if (!list.length) {
      body.innerHTML = '<div style="padding:18px;text-align:center;color:#64748b;background:#f8fafc;border-radius:12px;border:1.5px dashed #cbd5e1;">📂 Chưa có đề trong mục <b>' + curG.replace('_', ' ') + ' - ' + curHk + '</b>.<br/>Hãy thả file đề (.pdf, .docx, .txt) vào thư mục <code>C:\\Tieng anh THCS\\kho_de_mau\\' + curG + '\\' + curHk + '</code> và nhấp đúp <b>CAP_NHAT_KHO_DE.bat</b>!</div>';
      return;
    }
    curIdx = idx; curChoices = {};
    var ex = list[idx];
    document.querySelectorAll('#kho-de-tabs .kd-tab').forEach(function(b, k) {
      b.style.background = (k === idx) ? '#1cb0f6' : '#ffffff';
      b.style.color = (k === idx) ? '#ffffff' : '#3c3c3c';
      b.style.borderColor = (k === idx) ? '#1899d6' : '#e5e5e5';
    });
    var audioBar = ex.audio ? ('<div style="display:flex;gap:6px;"><button type="button" id="kd-play" style="background:#1cb0f6;color:#fff;border:none;border-bottom:3.5px solid #1899d6;padding:6px 11px;border-radius:10px;font-weight:800;cursor:pointer;">▶️ Nghe Đề</button><button type="button" id="kd-slow" style="background:#0284c7;color:#fff;border:none;border-bottom:3.5px solid #0369a1;padding:6px 11px;border-radius:10px;font-weight:800;cursor:pointer;">🐢 Chậm</button></div>') : '';
    var qHtml = ex.questions.map(function(q, qi) {
      var opts = q.opts.map(function(o, oi) {
        return '<button type="button" id="kdo-' + qi + '-' + oi + '" onclick="pickKdOpt(' + qi + ',' + oi + ')" style="text-align:left;padding:8px 11px;border:2px solid #e5e5e5;border-bottom:3.5px solid #cecece;border-radius:11px;background:#fff;font-weight:700;font-size:13.5px;cursor:pointer;">' + o + '</button>';
      }).join('');
      return '<div style="background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:12px;padding:11px;margin-bottom:9px;">' +
        '<div style="font-weight:800;font-size:14px;margin-bottom:7px;color:#1e293b;">Câu ' + (qi + 1) + ': ' + q.q + '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:6px;">' + opts + '</div>' +
        '<div id="kde-' + qi + '" style="display:none;margin-top:7px;padding:7px 10px;background:#d7ffb8;border-left:4px solid #58cc02;border-radius:8px;font-size:13px;color:#2b6300;font-weight:700;">💡 ' + (q.exp || 'Đáp án chuẩn theo hướng dẫn chấm.') + '</div></div>';
    }).join('');

    body.innerHTML = '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;background:#ddf4ff;border:2px solid #84d8ff;border-radius:12px;padding:10px 12px;margin-bottom:10px;">' +
      '<div><strong style="color:#0369a1;font-size:15px;">' + ex.title + '</strong><div style="font-size:12.5px;color:#0284c7;">Tổng số: ' + ex.questions.length + ' câu • Thang điểm 10</div></div>' + audioBar + '</div>' + qHtml +
      '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:8px;">' +
        '<button type="button" id="btn-grade-kd" onclick="gradeKdExam()" style="background:#58cc02;color:#fff;border:none;border-bottom:4px solid #46a302;padding:10px 20px;border-radius:13px;font-weight:800;font-size:14.5px;cursor:pointer;">✅ Nộp Bài &amp; Chấm Điểm Thang 10</button>' +
        '<span id="kd-score-out" style="font-weight:800;font-size:15.5px;color:#46a302;"></span></div>';

    if (ex.audio) {
      document.getElementById('kd-play').onclick = function() { speakAudio(ex.audio, 0.92); };
      document.getElementById('kd-slow').onclick = function() { speakAudio(ex.audio, 0.72); };
    }
  };

  window.pickKdOpt = function(qi, oi) {
    curChoices[qi] = oi;
    var ex = getMergedList(curG, curHk)[curIdx];
    ex.questions[qi].opts.forEach(function(_, k) {
      var b = document.getElementById('kdo-' + qi + '-' + k);
      if (!b) return;
      b.style.background = (k === oi) ? '#ddf4ff' : '#fff';
      b.style.borderColor = (k === oi) ? '#1cb0f6' : '#e5e5e5';
    });
  };

  window.gradeKdExam = function() {
    var ex = getMergedList(curG, curHk)[curIdx], r = 0;
    ex.questions.forEach(function(q, qi) {
      q.opts.forEach(function(_, k) {
        var b = document.getElementById('kdo-' + qi + '-' + k);
        if (!b) return;
        if (k === q.ans) { b.style.background = '#d7ffb8'; b.style.borderColor = '#58cc02'; b.style.color = '#2b6300'; }
        else if (curChoices[qi] === k) { b.style.background = '#ffdfe0'; b.style.borderColor = '#ff4b4b'; b.style.color = '#ea2b2b'; }
      });
      if (curChoices[qi] === q.ans) r++;
      var e = document.getElementById('kde-' + qi); if (e) e.style.display = 'block';
    });
    var sc10 = ((r / ex.questions.length) * 10).toFixed(2);
    document.getElementById('kd-score-out').textContent = '🎯 Điểm số: ' + sc10 + '/10 (Đúng ' + r + '/' + ex.questions.length + ' câu)';
    if (r > 0 && typeof window.awardThcsPoints === 'function') window.awardThcsPoints(r * 5, ex.title);
  };

  function renderKhoBar() {
    ['Lop_6', 'Lop_7', 'Lop_8', 'Lop_9'].forEach(function(g) {
      var b = document.getElementById('kdg-' + g);
      if (b) { b.style.background = (g === curG) ? '#1cb0f6' : '#fff'; b.style.color = (g === curG) ? '#fff' : '#3c3c3c'; }
    });
    ['HK1', 'HK2'].forEach(function(hk) {
      var b = document.getElementById('kdh-' + hk);
      if (b) { b.style.background = (hk === curHk) ? '#ff9600' : '#fffbeb'; b.style.color = (hk === curHk) ? '#fff' : '#b45309'; }
    });
    var list = getMergedList(curG, curHk);
    document.getElementById('kho-de-tabs').innerHTML = list.map(function(ex, i) {
      var shortLbl = ex.title.split('—')[0].trim();
      return '<button type="button" class="kd-tab" onclick="selectKhoExam(' + i + ')" style="padding:7px 8px;border:2px solid #e5e5e5;border-bottom:3.5px solid #cecece;border-radius:11px;background:#fff;font-weight:800;font-size:12px;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">📄 ' + shortLbl + '</button>';
    }).join('');
    window.selectKhoExam(0);
  }

  function mountBox() {
    var oldBox = document.getElementById('hk1-g6-official-box');
    if (oldBox) oldBox.style.display = 'none';
    if (document.getElementById('kho-de-master-box')) return;
    var anchor = document.getElementById('daily-gamify-card') || document.getElementById('prof-bar');
    if (!anchor) return;
    var host = document.createElement('div');
    host.id = 'kho-de-master-box';
    host.style.cssText = 'max-width:980px;margin:12px auto;padding:0 12px;';
    host.innerHTML = '<div style="background:#ffffff;border:2px solid #e5e5e5;border-bottom:4px solid #cecece;border-radius:16px;padding:14px;">' +
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">' +
        '<strong style="color:#1899d6;font-size:15.5px;">🗂️ Ngân Hàng Đề Thi Chính Thức &amp; Mở Rộng (Lớp 6 – Lớp 9)</strong>' +
        '<div style="display:flex;gap:5px;flex-wrap:wrap;">' +
          '<button type="button" id="kdg-Lop_6" onclick="selectKhoGrade(\'Lop_6\')" style="padding:5px 10px;border:2px solid #84d8ff;border-bottom:3px solid #1cb0f6;border-radius:10px;font-weight:800;font-size:12px;cursor:pointer;">Lớp 6</button>' +
          '<button type="button" id="kdg-Lop_7" onclick="selectKhoGrade(\'Lop_7\')" style="padding:5px 10px;border:2px solid #84d8ff;border-bottom:3px solid #1cb0f6;border-radius:10px;font-weight:800;font-size:12px;cursor:pointer;">Lớp 7</button>' +
          '<button type="button" id="kdg-Lop_8" onclick="selectKhoGrade(\'Lop_8\')" style="padding:5px 10px;border:2px solid #84d8ff;border-bottom:3px solid #1cb0f6;border-radius:10px;font-weight:800;font-size:12px;cursor:pointer;">Lớp 8</button>' +
          '<button type="button" id="kdg-Lop_9" onclick="selectKhoGrade(\'Lop_9\')" style="padding:5px 10px;border:2px solid #84d8ff;border-bottom:3px solid #1cb0f6;border-radius:10px;font-weight:800;font-size:12px;cursor:pointer;">Lớp 9</button>' +
          '<button type="button" id="kdh-HK1" onclick="selectKhoTerm(\'HK1\')" style="padding:5px 10px;border:2px solid #fde68a;border-bottom:3px solid #f59e0b;border-radius:10px;font-weight:800;font-size:12px;cursor:pointer;">Học Kỳ 1</button>' +
          '<button type="button" id="kdh-HK2" onclick="selectKhoTerm(\'HK2\')" style="padding:5px 10px;border:2px solid #fde68a;border-bottom:3px solid #f59e0b;border-radius:10px;font-weight:800;font-size:12px;cursor:pointer;">Học Kỳ 2</button>' +
        '</div></div>' +
      '<div id="kho-de-tabs" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:6px;margin-bottom:12px;"></div>' +
      '<div id="kho-de-body"></div></div>';
    anchor.parentNode.insertBefore(host, anchor.nextSibling);
    renderKhoBar();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountBox);
  else mountBox();
  setTimeout(mountBox, 500);
})();
