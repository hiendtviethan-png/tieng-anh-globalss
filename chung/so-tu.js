/* SỔ TỪ: từ học sinh đánh dấu ở mọi bài đọc, lưu trên máy (khóa sotu.v1). Ôn lại sau 1, 3, 7, 14, 30 ngày. */
window.SOTU=(function(){
var K='sotu.v1',H=[0,1,3,7,14,30],D=864e5;
function doc(){try{var x=JSON.parse(localStorage.getItem(K));return x&&Array.isArray(x.w)?x:{w:[]}}catch(e){return{w:[]}}}
function ghi(x){try{localStorage.setItem(K,JSON.stringify(x));return true}catch(e){return false}}
function ma(s){return String(s).toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim()}
function homnay(){var d=new Date();d.setHours(0,0,0,0);return d.getTime()}
return{ma:ma,tatca:function(){return doc().w},
 tim:function(s){s=ma(s);return doc().w.filter(function(x){return x.k==s||x.f==s})[0]||null},
 /* o: {w,f (dạng gốc),ip,vi,ex,src,url} */
 luu:function(o){var x=doc(),k=ma(o.w),c=x.w.filter(function(y){return y.k==k})[0];if(!c){c={k:k,b:0,d:Date.now(),due:homnay()};x.w.unshift(c)}
  ['w','f','ip','vi','ex','src','url'].forEach(function(n){if(o[n]!=null)c[n]=n=='f'?ma(o[n]):o[n]});return ghi(x)},
 xoa:function(s){s=ma(s);var x=doc();x.w=x.w.filter(function(y){return y.k!=s&&y.f!=s});return ghi(x)},
 cham:function(s,ok){s=ma(s);var x=doc();x.w.forEach(function(y){if(y.k!=s)return;y.b=ok?Math.min(5,(y.b||0)+1):0;y.due=homnay()+(ok?H[y.b]:1)*D;y.n=(y.n||0)+1});ghi(x)},
 canon:function(){var t=Date.now();return doc().w.filter(function(y){return(y.due||0)<=t})}}})();
