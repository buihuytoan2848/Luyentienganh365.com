(function() {
  window.ROLEPLAY_DB = {
    "6": [
      { ai: "Hi! What is your favorite subject at your new secondary school?", hint: "My favorite subject is English because it is interesting.", vi: "Chào bạn! Môn học yêu thích của bạn ở trường THCS mới là gì?" },
      { ai: "How do you usually go to school every morning?", hint: "I usually go to school by bicycle with my friends.", vi: "Mỗi sáng bạn thường đi học bằng phương tiện gì?" },
      { ai: "What do you do to protect the environment at school?", hint: "I plant green trees and collect reusable bottles every Friday.", vi: "Bạn làm gì để bảo vệ môi trường ở trường?" }
    ],
    "7": [
      { ai: "Hello! What do you enjoy doing in your free time?", hint: "I enjoy gardening and cycling in the park on weekends.", vi: "Xin chào! Bạn thích làm gì vào thời gian rảnh?" },
      { ai: "How can teenagers stay healthy and fit?", hint: "We should eat fresh vegetables and do exercise every day.", vi: "Thanh thiếu niên làm thế nào để giữ sức khỏe và cân đối?" },
      { ai: "Have you ever joined any community service activities?", hint: "Yes, we donated books and warm clothes to children last month.", vi: "Bạn đã từng tham gia hoạt động cộng đồng nào chưa?" }
    ],
    "8": [
      { ai: "Do you prefer living in the countryside or in a big city? Why?", hint: "I prefer the countryside because the air is fresh and peaceful.", vi: "Bạn thích sống ở nông thôn hay thành phố lớn hơn? Tại sao?" },
      { ai: "What should we prepare before a storm or natural disaster?", hint: "We should prepare an emergency kit with water, food, and a flashlight.", vi: "Chúng ta nên chuẩn bị gì trước khi có bão hoặc thiên tai?" },
      { ai: "How will technology change our learning in the future?", hint: "Students will use smart devices and online classes to learn faster.", vi: "Công nghệ sẽ thay đổi việc học của chúng ta thế nào trong tương lai?" }
    ],
    "9": [
      { ai: "Which traditional craft village in Vietnam would you like to visit?", hint: "I would like to visit Bat Trang pottery village to meet skilled artisans.", vi: "Bạn muốn thăm làng nghề truyền thống nào ở Việt Nam?" },
      { ai: "How do you manage stress before important high school entrance exams?", hint: "I make a well-balanced schedule and get enough sleep every night.", vi: "Bạn quản lý căng thẳng thế nào trước kỳ thi vào lớp 10?" },
      { ai: "Why is it important to be bilingual in English nowadays?", hint: "Being bilingual opens wider career doors and connects us with the world.", vi: "Tại sao ngày nay việc thông thạo song ngữ tiếng Anh lại quan trọng?" }
    ]
  };

  window.playDuolingoChime = function(isGreat) {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      var ctx = new AC();
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.type = 'sine';
      var now = ctx.currentTime;
      if (isGreat) {
        osc.frequency.setValueAtTime(587.33, now);
        osc.frequency.setValueAtTime(880, now + 0.12);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        osc.start(now); osc.stop(now + 0.45);
      } else {
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.setValueAtTime(392, now + 0.14);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        osc.start(now); osc.stop(now + 0.35);
      }
    } catch (e) {}
  };

  window.updateSpeakingStreak = function() {
    var today = new Date().toISOString().slice(0, 10);
    var lastDay = localStorage.getItem('sp_last_day') || '';
    var streak = parseInt(localStorage.getItem('sp_streak') || '0', 10) || 0;
    var todayDone = parseInt(localStorage.getItem('sp_done_' + today) || '0', 10) || 0;
    todayDone++;
    localStorage.setItem('sp_done_' + today, String(todayDone));
    if (lastDay !== today) {
      var yest = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      streak = (lastDay === yest) ? (streak + 1) : 1;
      localStorage.setItem('sp_streak', String(streak));
      localStorage.setItem('sp_last_day', today);
    }
    var el = document.getElementById('sp-streak-bar');
    if (el) {
      var pct = Math.min(100, Math.round((todayDone / 5) * 100));
      el.innerHTML = '🔥 Chuỗi luyện nói: <b>' + streak + ' ngày</b> &nbsp;|&nbsp; 🎯 Mục tiêu hôm nay: <b>' + todayDone + '/5 mẫu</b> (' + pct + '%)';
    }
  };

  window.inspectWordPhonetics = function(word) {
    var w = String(word || '').toLowerCase().trim();
    if (!w) return;
    if (typeof speakOne === 'function') speakOne(w, 0.72);
    var tips = [];
    if (/[td]$/.test(w)) tips.push('Bật rõ âm bật hơi <b>/' + w.slice(-1) + '/</b> ở cuối từ, không nuốt âm cuối.');
    if (/(s|es|ce|se)$/.test(w)) tips.push('Xì nhẹ âm gió <b>/s/</b> hoặc <b>/z/</b> ở đuôi từ.');
    if (/th/.test(w)) tips.push('Đặt nhẹ đầu lưỡi giữa hai hàm răng khi phát âm tổ hợp <b>"th"</b>.');
    if (/(sh|ti|ci)/.test(w)) tips.push('Chu môi nhẹ và đẩy hơi dài cho âm <b>/ʃ/</b>.');
    if (w.length >= 7) tips.push('Từ dài nhiều âm tiết: chú ý tách nhịp rõ ràng và nhấn mạnh trọng âm chính, không đọc ngang bằng.');
    if (tips.length === 0) tips.push('Mở khẩu hình rõ nguyên âm giữa từ và đọc dứt khoát tốc độ chậm 0.7x trước.');

    var box = document.getElementById('elsa-phonetic-tip');
    if (box) {
      box.style.display = 'block';
      box.innerHTML = '🔬 <b>Soi lỗi âm vị từ "<span style="color:#dc2626;">' + w + '</span>":</b> ' + tips.join(' ');
    }
  };

  window._mediaRec = null;
  window._userAudioUrl = null;
  window._activeMicStream = null;
  window.startUserVoiceRecord = function(stream) {
    try {
      if (!stream || typeof MediaRecorder === 'undefined') return;
      window._activeMicStream = stream;
      var chunks = [];
      var mime = '';
      if (MediaRecorder.isTypeSupported('audio/webm;codecs=opus')) mime = 'audio/webm;codecs=opus';
      else if (MediaRecorder.isTypeSupported('audio/webm')) mime = 'audio/webm';
      else if (MediaRecorder.isTypeSupported('audio/mp4')) mime = 'audio/mp4';

      window._mediaRec = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
      window._mediaRec.ondataavailable = function(e) {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };
      window._mediaRec.onstop = function() {
        if (chunks.length > 0) {
          var blob = new Blob(chunks, { type: mime || 'audio/webm' });
          if (window._userAudioUrl) URL.revokeObjectURL(window._userAudioUrl);
          window._userAudioUrl = URL.createObjectURL(blob);
          var pb = document.getElementById('btn-play-my-voice');
          if (pb) pb.style.display = 'inline-block';
        }
        if (window._activeMicStream) {
          try { window._activeMicStream.getTracks().forEach(function(t) { t.stop(); }); } catch(e) {}
          window._activeMicStream = null;
        }
      };
      window._mediaRec.start(100);
    } catch (e) {}
  };
  window.stopUserVoiceRecord = function() {
    try {
      if (window._mediaRec && window._mediaRec.state !== 'inactive') {
        window._mediaRec.stop();
        return true;
      }
    } catch (e) {}
    return false;
  };
  window.playMyRecordedVoice = function() {
    if (!window._userAudioUrl) {
      alert('Chưa có bản ghi âm! Bạn hãy bấm Micro đọc từ/câu trước nhé.');
      return;
    }
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    var au = new Audio(window._userAudioUrl);
    au.volume = 1.0;
    au.play().catch(function(err) {
      alert('Không phát được âm thanh (' + err.message + '). Hãy thử đọc lại 1 lần nữa!');
    });
  };
})();
