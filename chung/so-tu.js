/* SỔ TỪ: từ học sinh đánh dấu ở mọi bài đọc, lưu trên máy (khóa sotu.v1). Ôn lại sau 1, 3, 7, 14, 30 ngày. */
window.SOTU=(function(){
/* ---- nghe từ: âm thanh ghi sẵn trong chung/tieng (400 gói), chạy được cả trong Zalo; từ lạ mới nhờ giọng của trình duyệt ---- */
var goc=(document.currentScript&&document.currentScript.src||'../chung/so-tu.js').replace(/so-tu\.js.*$/,''),GOI={},au=null,luot=0;
function goi(s){s=s.replace(/[^a-z]/g,'');var h=5381;for(var i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h%400}
function mo(s,cb){var n=goi(s),G=GOI[n];if(!G||G.hong){G=GOI[n]={q:[]};var e=document.createElement('script'),x=function(ok){return function(){G.xong=1;G.hong=!ok;clearTimeout(t);G.q.splice(0).forEach(function(f){f()})}},t=setTimeout(x(0),12000);e.src=goc+'tieng/'+n+'.js?v=1';e.onload=x(1);e.onerror=x(0);G.q.push(cb);document.head.appendChild(e)}else if(G.xong)cb();else G.q.push(cb)}
function tieng(s){return window.TIENG&&TIENG[s]}
/* tải trước để bấm Nghe là kêu ngay; cb(danh sách từ có tiếng hoặc null) */
function san(s,cb){s=ma(s);mo(s,function(){if(tieng(s))return cb&&cb([s]);var p=s.split(' '),n=p.length;if(n<2)return cb&&cb(null);p.forEach(function(w){mo(w,function(){if(!--n)cb&&cb(p.every(tieng)?p:null)})})})}
/* bao(chữ): báo cho học sinh khi đang tải hoặc không nghe được; chữ rỗng là đang phát */
function doc_to(s,bao){var me=++luot;bao=bao||function(){};if(au)au.pause();var cho=setTimeout(function(){if(me==luot)bao('Đang tải âm thanh…')},250);
 san(s,function(L){clearTimeout(cho);if(me!=luot)return;if(L){bao('');au=au||new Audio();var i=0;(function phat(){if(me!=luot||i>=L.length)return;au.src='data:audio/mpeg;base64,'+tieng(L[i++]);au.onended=phat;var p=au.play();if(p&&p.catch)p.catch(function(e){if(me==luot&&e.name!='AbortError')bao('Máy chưa cho phát âm thanh. Em bấm Nghe lần nữa.')})})();return}
  var S=window.speechSynthesis;if(!S||!window.SpeechSynthesisUtterance){bao(navigator.onLine===false?'Máy đang mất mạng nên chưa nghe được.':'Từ này chưa có âm thanh. Em mở trang bằng Chrome hoặc Safari để nghe nhé.');return}
  bao('');S.cancel();var u=new SpeechSynthesisUtterance(s);u.lang='en-GB';u.rate=.85;var ok=0;u.onstart=function(){ok=1};u.onerror=function(){if(me==luot&&!ok)bao('Máy này chưa đọc được từ này.')};S.speak(u)})}
var K='sotu.v1',H=[0,1,3,7,14,30],D=864e5;
function doc(){try{var x=JSON.parse(localStorage.getItem(K));return x&&Array.isArray(x.w)?x:{w:[]}}catch(e){return{w:[]}}}
function ghi(x){try{localStorage.setItem(K,JSON.stringify(x));return true}catch(e){return false}}
function ma(s){return String(s).toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim()}
function homnay(){var d=new Date();d.setHours(0,0,0,0);return d.getTime()}
return{ma:ma,doc:doc_to,san:san,tatca:function(){return doc().w},
 tim:function(s){s=ma(s);return doc().w.filter(function(x){return x.k==s||x.f==s})[0]||null},
 /* o: {w,f (dạng gốc),ip,vi,ex,src,url} */
 luu:function(o){var x=doc(),k=ma(o.w),c=x.w.filter(function(y){return y.k==k})[0];if(!c){c={k:k,b:0,d:Date.now(),due:homnay()};x.w.unshift(c)}
  ['w','f','ip','vi','ex','src','url'].forEach(function(n){if(o[n]!=null)c[n]=n=='f'?ma(o[n]):o[n]});return ghi(x)},
 xoa:function(s){s=ma(s);var x=doc();x.w=x.w.filter(function(y){return y.k!=s&&y.f!=s});return ghi(x)},
 cham:function(s,ok){s=ma(s);var x=doc();x.w.forEach(function(y){if(y.k!=s)return;y.b=ok?Math.min(5,(y.b||0)+1):0;y.due=homnay()+(ok?H[y.b]:1)*D;y.n=(y.n||0)+1});ghi(x)},
 canon:function(){var t=Date.now();return doc().w.filter(function(y){return(y.due||0)<=t})}}})();
