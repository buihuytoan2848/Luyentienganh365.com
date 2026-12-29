var curG = '7', curM = 'words', curIdx = 0, recog = null, isRec = false, finalBuffer = '', lastInterim = '', hasEvaluated = false;

function bestKey(idx) {
  if (curM === 'custom') return 'sp_best_custom';
  return 'sp_best_' + curG + '_' + curM + '_' + (idx % SPEAKING_DB[curG][curM].length);
}
function getBest(idx) { var v = localStorage.getItem(bestKey(idx)); return v !== null ? parseFloat(v) : null; }
function setBest(idx, sc) { localStorage.setItem(bestKey(idx), sc.toFixed(1)); }

function speakOne(txt, rate) {
  if (!txt || !('speechSynthesis' in window)) return;
  var u = new SpeechSynthesisUtterance(String(txt));
  u.lang = 'en-US'; u.rate = rate || 0.9; window._curUtter = u;
  if (/Android/i.test(navigator.userAgent)) { window.speechSynthesis.speak(u); return; }
  window.speechSynthesis.cancel();
  setTimeout(function() { window.speechSynthesis.speak(u); }, 40);
}

function getCurObj() {
  if (curM === 'custom') {
    var box = document.getElementById('custom-para-inp');
    var val = (box && box.value.trim()) ? box.value.trim() : 'Learning English every day helps students open new doors to knowledge and future success.';
    return { title: 'Đoạn văn tự nhập của bạn', en: val, vi: 'Văn bản do bạn tự nhập để luyện đọc & nhờ AI góp ý nâng cấp.' };
  }
  var list = SPEAKING_DB[curG][curM];
  return list[curIdx % list.length];
}

function playSample(r) { speakOne(getCurObj().en, r); }

function setGrade(g, btn) {
  if (isRec && recog) { try { recog.abort(); } catch(e){} }
  curG = g; curIdx = 0;
  document.querySelectorAll('.bar:nth-of-type(1) .pill').forEach(function(b) { b.classList.remove('active'); });
  if (btn) btn.classList.add('active');
  renderCard();
}

function setMode(m, btn) {
  if (isRec && recog) { try { recog.abort(); } catch(e){} }
  curM = m; curIdx = 0;
  document.querySelectorAll('.bar:nth-of-type(2) .pill').forEach(function(b) { b.classList.remove('active'); });
  if (btn) btn.classList.add('active');
  renderCard();
}

function selectIdx(i) { if (isRec && recog) { try { recog.abort(); } catch(e){} } curIdx = i; renderCard(); }
function nextItem() { if (isRec && recog) { try { recog.abort(); } catch(e){} } curIdx++; renderCard(); }

function renderQuickList() {
  var qCard = document.getElementById('quick-card');
  if (curM === 'custom') { if (qCard) qCard.style.display = 'none'; return; }
  if (qCard) qCard.style.display = 'block';
  var list = SPEAKING_DB[curG][curM];
  var realIdx = curIdx % list.length;
  var pageSize = 30;
  var start = Math.floor(realIdx / pageSize) * pageSize;
  var slice = list.slice(start, start + pageSize);
  document.getElementById('quick-title').textContent = '📋 Danh sách mẫu Lớp ' + curG + ' (Đang xem ' + (start + 1) + '–' + (start + slice.length) + ' / Tổng ' + list.length + ' mẫu):';
  document.getElementById('quick-list').innerHTML = slice.map(function(it, offset) {
    var i = start + offset;
    var b = getBest(i);
    var badge = (b !== null) ? (' • ' + (b >= 8 ? '🌟' : '🎯') + b.toFixed(1) + 'đ') : '';
    var label = it.title ? it.title : (it.en.length > 32 ? it.en.slice(0, 32) + '...' : it.en);
    return '<button class="list-chip' + (i === realIdx ? ' cur' : '') + '" onclick="selectIdx(' + i + ')">' + (i + 1) + '. ' + label + badge + '</button>';
  }).join('');
}

function renderCard() {
  var customWrap = document.getElementById('custom-box-wrap');
  var targetBox = document.getElementById('sp-target');
  var nextBtn = document.getElementById('btn-next-item');
  var polishPanel = document.getElementById('ai-polish-panel');
  if (polishPanel) polishPanel.style.display = 'none';

  if (curM === 'custom') {
    if (customWrap) customWrap.style.display = 'block';
    if (targetBox) targetBox.style.display = 'none';
    if (nextBtn) nextBtn.style.display = 'none';
    document.getElementById('sp-progress').textContent = '✍️ Chế độ Tự Nhập Đoạn Văn Luyện Đọc & Sửa Văn Phong';
    document.getElementById('sp-ipa').textContent = '';
    document.getElementById('sp-vi').textContent = '💡 Dán đoạn văn tiếng Anh của bạn vào khung trên, sau đó bấm "Nghe mẫu" hoặc "Bấm Để Nói" để AI chấm điểm & gợi ý viết hay hơn!';
  } else {
    if (customWrap) customWrap.style.display = 'none';
    if (targetBox) targetBox.style.display = 'block';
    if (nextBtn) nextBtn.style.display = 'inline-block';
    var list = SPEAKING_DB[curG][curM];
    var realIdx = curIdx % list.length;
    var obj = getCurObj();
    var prevBest = getBest(realIdx);
    document.getElementById('sp-progress').textContent = (obj.title ? obj.title + ' • ' : '') + 'Mẫu ' + (realIdx + 1) + ' / ' + list.length;
    document.getElementById('sp-best').textContent = prevBest !== null ? ('🏆 Kỷ lục: ' + prevBest.toFixed(1) + ' / 10') : '🏆 Kỷ lục: Chưa có';
    document.getElementById('sp-ipa').textContent = obj.ipa || '';
    document.getElementById('sp-target').textContent = obj.en;
    document.getElementById('sp-vi').textContent = '🇻🇳 Nghĩa: ' + obj.vi;
  }
  document.getElementById('res-panel').style.display = 'none';
  document.getElementById('live-box').style.display = 'none';
  document.getElementById('mic-status').textContent = '';
  renderQuickList();
}

window.polishCustomText = async function() {
  var box = document.getElementById('custom-para-inp');
  var raw = (box ? box.value.trim() : '');
  if (!raw) {
    alert('Vui lòng nhập hoặc dán đoạn văn tiếng Anh vào ô trống trước khi bấm sửa!');
    return;
  }
  var panel = document.getElementById('ai-polish-panel');
  var polEl = document.getElementById('polished-txt');
  var tipsEl = document.getElementById('polish-tips');
  if (panel) panel.style.display = 'block';
  if (polEl) polEl.textContent = '⏳ AI đang phân tích ngữ pháp, chính tả và từ vựng...';
  if (tipsEl) tipsEl.innerHTML = '';

  var tips = [];
  var improved = raw.replace(/\s+/g, ' ').trim();

  var localRules = [
    [/\b(obbies|hobies|hobbys)\b/gi, "hobbies", "Sửa lỗi chính tả: viết đúng là 'hobbies' (số nhiều của 'hobby', đủ chữ 'h' ở đầu và gấp đôi chữ 'b')."],
    [/\b(enviroment|environement)\b/gi, "environment", "Sửa chính tả: viết đúng là 'environment' (môi trường)."],
    [/\b(beutiful|beautifull)\b/gi, "beautiful", "Sửa chính tả: viết đúng là 'beautiful'."],
    [/\b(langauge|languge)\b/gi, "language", "Sửa chính tả: viết đúng là 'language' (ngôn ngữ)."],
    [/\b(grammer)\b/gi, "grammar", "Sửa chính tả: viết đúng là 'grammar' (ngữ pháp)."],
    [/\b(studing)\b/gi, "studying", "Sửa chính tả: giữ nguyên 'y' khi thêm '-ing' -> 'studying'."],
    [/\bi am agree\b/gi, "I completely agree", "Lỗi ngữ pháp: 'agree' là động từ thường, dùng 'I agree' (không dùng 'I am agree')."],
    [/\bgo to home\b/gi, "go home", "Lỗi giới từ: trước 'home' chỉ phương hướng không dùng 'to' -> 'go home'."],
    [/\blisten music\b/gi, "listen to music", "Lỗi thiếu giới từ: 'listen' đi với giới từ 'to' -> 'listen to music'."],
    [/\bdiscuss about\b/gi, "discuss", "Lỗi thừa giới từ: 'discuss' + tân ngữ trực tiếp (không dùng 'about')."],
    [/\binterested on\b/gi, "interested in", "Lỗi giới từ: cấu trúc chuẩn là 'interested in + N/V-ing'."],
    [/\bgood in\b/gi, "good at", "Lỗi giới từ: giỏi về lĩnh vực gì dùng 'good at'."],
    [/\bdifferent with\b/gi, "different from", "Lỗi giới từ: khác với cái gì dùng 'different from'."],
    [/\b(although|though)\b([^.!?]+?),\s*\bbut\b\s*/gi, "$1$2, ", "Lỗi thừa liên từ: đã dùng 'Although/Though' ở đầu câu thì không dùng 'but' ở vế sau."],
    [/\balot\b/gi, "a lot", "Sửa chính tả: viết tách hai từ 'a lot'."],
    [/\binformations\b/gi, "valuable information", "Danh từ không đếm được 'information' không thêm 's'."],
    [/\bvery good\b/gi, "outstanding", "Nâng cấp từ vựng: thay 'very good' bằng 'outstanding' hoặc 'beneficial'."],
    [/\bvery important\b/gi, "essential", "Nâng cấp từ vựng: thay 'very important' bằng 'essential' hoặc 'crucial'."],
    [/\bmore better\b/gi, "much better", "Lỗi so sánh kép: không dùng 'more better', dùng 'much better'."],
    [/\bpeople is\b/gi, "people are", "Lỗi hòa hợp chủ vị: 'people' là danh từ số nhiều đi với 'are'."],
    [/\bi\b/g, "I", "Quy tắc viết hoa: đại từ nhân xưng 'I' luôn viết hoa ở mọi vị trí."]
  ];

  localRules.forEach(function(r) {
    if (r[0].test(improved)) {
      improved = improved.replace(r[0], r[1]);
      tips.push(r[2]);
    }
  });

  // Goi them AI Ngu Phap Quoc Te (LanguageTool) de bat moi loi ngu phap & chinh ta con lai
  try {
    var bodyParams = new URLSearchParams();
    bodyParams.append('text', improved);
    bodyParams.append('language', 'en-US');
    var resp = await fetch('https://languagetool.org', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: bodyParams.toString()
    });
    if (resp.ok) {
      var data = await resp.json();
      if (data && Array.isArray(data.matches) && data.matches.length > 0) {
        var offsetShift = 0;
        data.matches.forEach(function(m) {
          if (m.replacements && m.replacements.length > 0) {
            var bestRep = m.replacements[0].value;
            var wrongSeg = improved.substr(m.offset + offsetShift, m.length);
            if (wrongSeg && bestRep && wrongSeg !== bestRep) {
              improved = improved.slice(0, m.offset + offsetShift) + bestRep + improved.slice(m.offset + offsetShift + m.length);
              offsetShift += (bestRep.length - m.length);
              tips.push('AI Ngữ pháp: Sửa "' + wrongSeg + '" ➔ "' + bestRep + '" (' + m.message + ')');
            }
          }
        });
      }
    }
  } catch (e) {}

  improved = improved.replace(/^([a-z])/, function(m) { return m.toUpperCase(); });
  if (!/[.!?]$/.test(improved)) {
    improved += '.';
    tips.push("Bổ sung dấu chấm kết thúc câu hoàn chỉnh.");
  }
  if (tips.length === 0) {
    tips.push("Đoạn văn của bạn đã chuẩn ngữ pháp & chính tả! Bạn có thể thêm từ nối học thuật như 'Moreover,' hoặc 'As a result,' để câu văn trôi chảy hơn.");
  }

  if (polEl) polEl.textContent = improved;
  if (tipsEl) tipsEl.innerHTML = tips.map(function(t) { return '<li>' + t + '</li>'; }).join('');
};

function normWord(w) { return String(w || '').toLowerCase().replace(/[^a-z0-9']/g, ''); }
function simRatio(a, b) {
  if (!a || !b) return 0; if (a === b) return 1;
  var m = a.length, n = b.length, dp = [];
  for (var i = 0; i <= m; i++) dp[i] = [i];
  for (var j = 0; j <= n; j++) dp[0][j] = j;
  for (var i = 1; i <= m; i++) {
    for (var j = 1; j <= n; j++) {
      var c = (a[i - 1] === b[j - 1]) ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + c);
    }
  }
  return 1 - (dp[m][n] / Math.max(m, n));
}

window.evaluateSpeech = function(spokenText) {
  var realIdx = (curM === 'custom') ? 0 : (curIdx % SPEAKING_DB[curG][curM].length);
  var target = getCurObj().en;
  var rawTokens = target.split(/\s+/).filter(Boolean);
  var spokenClean = String(spokenText || '').trim();
  var spokenTokens = spokenClean.split(/\s+/).map(normWord).filter(Boolean);

  var totalPts = 0, htmlTokens = [];
  rawTokens.forEach(function(rawW) {
    var cleanW = normWord(rawW);
    if (!cleanW) return;
    var bestSim = 0;
    spokenTokens.forEach(function(sw) { var s = simRatio(cleanW, sw); if (s > bestSim) bestSim = s; });
    totalPts += bestSim;
    var cls = 'w-err', icon = '❌';
    if (bestSim >= 0.85) { cls = 'w-ok'; icon = '✅'; }
    else if (bestSim >= 0.55) { cls = 'w-near'; icon = '⚠️'; }
    htmlTokens.push('<span class="w-tok ' + cls + '" onclick="speakOne(\'' + cleanW + '\', 0.8)">' + icon + ' ' + rawW + '</span>');
  });

  var scoreNum = rawTokens.length > 0 ? parseFloat(((totalPts / rawTokens.length) * 10).toFixed(1)) : 0.0;
  var prevBest = getBest(realIdx);
  var deltaEl = document.getElementById('score-delta');

  if (prevBest === null || scoreNum > prevBest) {
    setBest(realIdx, scoreNum);
    document.getElementById('sp-best').textContent = '🏆 Kỷ lục: ' + scoreNum.toFixed(1) + ' / 10';
    deltaEl.style.color = '#15803d';
    deltaEl.textContent = (prevBest === null) ? '🆕 Đã lưu kỷ lục đầu tiên!' : ('📈 Kỷ lục mới! Tăng +' + (scoreNum - prevBest).toFixed(1) + ' điểm so với lần trước.');
    if (scoreNum >= 7.0 && typeof window.awardThcsPoints === 'function') window.awardThcsPoints(10, 'Luyện Nói AI đạt ' + scoreNum.toFixed(1) + '/10');
  } else {
    deltaEl.style.color = '#475569';
    deltaEl.textContent = '🏅 Kỷ lục cao nhất của bạn vẫn là ' + prevBest.toFixed(1) + '/10 — Bấm "Đọc Lại Để Nâng Điểm" để vượt qua nhé!';
  }

  document.getElementById('live-box').style.display = 'none';
  document.getElementById('res-panel').style.display = 'block';
  document.getElementById('score-val').textContent = '🎯 Điểm lần này: ' + scoreNum.toFixed(1) + ' / 10';
  document.getElementById('heard-txt').textContent = spokenClean || '(Chưa nghe rõ giọng nói)';
  document.getElementById('word-diff').innerHTML = htmlTokens.join(' ');
  if (curM === 'custom') window.polishCustomText();
  renderQuickList();
};

var micStream = null, audioCtx = null, meterTimer = null;

function stopMicMeter() {
  if (meterTimer) { clearInterval(meterTimer); meterTimer = null; }
  if (micStream) {
    try { micStream.getTracks().forEach(function(t) { t.stop(); }); } catch(e) {}
    micStream = null;
  }
  if (audioCtx) {
    try { audioCtx.close(); } catch(e) {}
    audioCtx = null;
  }
}

async function startMicMeter(statusEl) {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
  try {
    micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    var track = micStream.getAudioTracks()[0];
    var devName = (track && track.label) ? track.label : 'Microphone mặc định';
    var AC = window.AudioContext || window.webkitAudioContext;
    if (AC) {
      audioCtx = new AC();
      var src = audioCtx.createMediaStreamSource(micStream);
      var analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      src.connect(analyser);
      var dataArr = new Uint8Array(analyser.frequencyBinCount);
      meterTimer = setInterval(function() {
        analyser.getByteFrequencyData(dataArr);
        var sum = 0;
        for (var i = 0; i < dataArr.length; i++) sum += dataArr[i];
        var avg = Math.min(10, Math.round((sum / dataArr.length) / 8));
        var bars = '🟩'.repeat(avg) + '⬜'.repeat(10 - avg);
        if (statusEl && isRec) {
          statusEl.style.color = '#15803d';
          statusEl.innerHTML = '🎙️ Mic: <b>' + devName + '</b><br/>🔊 Mức âm thanh: ' + bars;
        }
      }, 150);
    }
  } catch (err) {
    if (statusEl) {
      statusEl.style.color = '#dc2626';
      statusEl.textContent = '⚠️ Trình duyệt bị chặn quyền Micro (' + err.name + '). Hãy bấm biểu tượng ổ khóa trên thanh địa chỉ và chọn Cho phép Micro!';
    }
  }
}

async function toggleMic() {
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var st = document.getElementById('mic-status'), btn = document.getElementById('btn-mic');
  if (!SR) {
    st.style.color = '#dc2626';
    st.textContent = '⚠️ Trình duyệt này không hỗ trợ nhận diện giọng nói. Hãy mở bằng Google Chrome hoặc Microsoft Edge!';
    return;
  }
  if (isRec && recog) {
    try { recog.stop(); } catch(e) {}
    stopMicMeter();
    return;
  }

  finalBuffer = '';
  lastInterim = '';
  hasEvaluated = false;

  await startMicMeter(st);

  recog = new SR();
  recog.lang = 'en-US';
  recog.maxAlternatives = 1;
  var isPara = (curM === 'paragraphs' || curM === 'custom');
  recog.interimResults = isPara;
  recog.continuous = isPara;

  recog.onstart = function() {
    isRec = true;
    btn.classList.add('recording');
    btn.textContent = isPara ? '⏹️ Đọc Xong -> Bấm Chấm Điểm' : '🎙️ Đang nghe... (Đọc to nhé)';
    document.getElementById('live-box').style.display = 'block';
    document.getElementById('live-txt').textContent = 'Đang chờ giọng nói của bạn...';
  };

  recog.onresult = function(ev) {
    var interim = '';
    for (var i = ev.resultIndex; i < ev.results.length; i++) {
      var tr = ev.results[i][0].transcript;
      if (ev.results[i].isFinal) finalBuffer += ' ' + tr;
      else interim += tr;
    }
    lastInterim = interim.trim();
    var showTxt = (finalBuffer + ' ' + lastInterim).trim();
    if (showTxt) document.getElementById('live-txt').textContent = showTxt;

    if (!isPara && finalBuffer.trim().length > 0 && !hasEvaluated) {
      hasEvaluated = true;
      stopMicMeter();
      window.evaluateSpeech(finalBuffer.trim());
    }
  };

  recog.onerror = function(ev) {
    if (ev.error === 'no-speech') {
      st.style.color = '#b45309';
      st.textContent = '⚠️ Không nghe thấy tiếng nói. Hãy kiểm tra xem cột 🔊 Mức âm thanh có nhảy màu xanh không và nói to hơn nhé!';
    } else if (ev.error !== 'aborted') {
      st.style.color = '#dc2626';
      st.textContent = '⚠️ Lỗi nhận diện giọng nói: ' + ev.error + '. Hãy kiểm tra kết nối mạng và quyền Micro!';
    }
  };

  recog.onend = function() {
    isRec = false;
    stopMicMeter();
    btn.classList.remove('recording');
    btn.textContent = '🎙️ Bấm Để Nói';
    var spoken = (finalBuffer + ' ' + lastInterim).trim();
    if (spoken && !hasEvaluated) {
      hasEvaluated = true;
      window.evaluateSpeech(spoken);
    }
  };

  try {
    recog.start();
  } catch (e) {
    st.style.color = '#dc2626';
    st.textContent = '⚠️ Không khởi động được Micro: ' + e.message;
  }
}

renderCard();
