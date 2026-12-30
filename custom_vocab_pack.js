(function(){
  window.encodeVocabPkg=function(o){return btoa(unescape(encodeURIComponent(JSON.stringify(o))));};
  window.decodeVocabPkg=function(b){try{return JSON.parse(decodeURIComponent(escape(atob(b))));}catch(e){return null;}};
  window.DEFAULT_PKG={title:"Unit 10: Nguồn Năng Lượng & Môi Trường",cls:"7A",tasks:[1,2,3,4,5],items:[{en:"protect",vi:"bảo vệ"},{en:"pollute",vi:"gây ô nhiễm"},{en:"solar energy",vi:"năng lượng mặt trời"},{en:"reusable bag",vi:"túi tái sử dụng"}]};
  window.scramblePhrase=function(p){return String(p||'').trim().split(/\s+/).map(function(w){var c=w.split('');for(var i=c.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=c[i];c[i]=c[j];c[j]=t;}return c;});};
  window.checkStudentSentence=function(tp,s){s=String(s||'').trim();if(s.split(/\s+/).filter(Boolean).length<4)return{ok:false,msg:"⚠️ Câu cần tối thiểu 4 từ!"};if(s.toLowerCase().indexOf(tp.toLowerCase().slice(0,4))===-1)return{ok:false,msg:'❌ Chưa có từ "'+tp+'"!'};return{ok:true,msg:'🌟 Tuyệt vời! Câu đạt chuẩn.'};};
  window.scoreSpeechMatch=function(t,sp){var a=String(t||'').toLowerCase().split(/\s+/),h=0;a.forEach(function(w){if(String(sp||'').toLowerCase().indexOf(w.slice(0,4))!==-1)h++;});return parseFloat(((h/Math.max(1,a.length))*10).toFixed(1));};
})();