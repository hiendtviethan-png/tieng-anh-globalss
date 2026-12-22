/* TRANG ĐỌC: TD.ve(o) trả về HTML của một bài đọc trên tờ giấy, tự chia trang và lật trang.
   o: {id, t: tên bài, src: 'Lớp 9 · Unit 1', ps: [{h: html, vi: bản dịch, lb: nhãn đoạn, sau: html}],
       fd: tệp bản dịch trong chung/dich, thi: 1 = đang thi (không dịch, không tra), dich: 0 = ẩn nút dịch, day: 1 = lấp đầy khung, be: 1 = chữ tiểu học} */
window.TD=(function(){
var goc=(document.currentScript&&document.currentScript.src||'../chung/trang-doc.js').replace(/trang-doc\.js.*$/,''),
 DS={},n=0,nho={},CO=[16,18,21,24],G=36,tra=null,EM=window.speechSynthesis;
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function lay(k,d){try{var v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}}
function dat(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var TAI={};function tai(f,cb){var T=TAI[f];if(!T){T=TAI[f]={ok:0,q:[]};var s=document.createElement('script');s.src=goc+f;s.onload=function(){T.ok=1;T.q.splice(0).forEach(function(c){c(1)})};s.onerror=function(){TAI[f]=null;T.q.forEach(function(c){c(0)})};T.q.push(cb);document.head.appendChild(s)}else if(T.ok)cb(1);else T.q.push(cb)}
/* ---- bản dịch: khóa tính từ chữ cái và số của đoạn ---- */
function khoa(s){s=s.replace(/<[^>]+>/g,'').toLowerCase().replace(/&#?[a-z0-9]+;/g,'').replace(/[^a-z0-9]/g,'');var h=5381;for(var i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36)}
/* ---- từ điển ---- */
var TU=null,BQ={};
function moTu(){if(TU||!window.TUDIEN)return;TU={};window.TUDIEN.split('\n').forEach(function(l){var a=l.split('|');if(a[1])TU[a[0]]={w:a[0],vi:a[1],ip:a[2]||''}});(window.TUDIEN_BQT||'').split(/\s+/).forEach(function(p){p=p.split(':');BQ[p[0]]=p[1]})}
var DUOI=[["'s",''],["s'",'s'],["'re",''],["'ll",''],["'ve",''],["'d",''],["'m",''],['ies','y'],['ves','f'],['ves','fe'],['es',''],['s',''],['ied','y'],['ed',''],['ed','e'],['ing',''],['ing','e'],['ying','ie'],['ier','y'],['iest','y'],['er',''],['er','e'],['est',''],['est','e'],['ily','y'],['ly',''],['ly','le']];
function tim(s){s=SOTU.ma(s);if(!TU)return null;if(TU[s])return TU[s];
 var x=null,p=s.split(' ');if(p.length>1){var a=p.slice(),c=a.length-1;[0,c].some(function(i){return dang(a[i]).some(function(g){var b=a.slice();b[i]=g;x=TU[b.join(' ')];return x})});return x}
 dang(s).some(function(g){x=TU[g];return x});return x}
function dang(s){var o=[];if(BQ[s])o.push(BQ[s]);DUOI.forEach(function(d){if(s.length>d[0].length+1&&s.slice(-d[0].length)==d[0]){var g=s.slice(0,-d[0].length);o.push(g+d[1]);if(BQ[g])o.push(BQ[g]);if(/^(ed|ing|er|est)$/.test(d[0])&&!d[1]&&/([a-z])\1$/.test(g))o.push(g.slice(0,-1))}});return o}
/* ---- HTML ---- */
function ve(o){var id='td'+(++n);DS[id]=o;o.co=+lay('td.co',1);
 Promise.resolve().then(function(){var e=document.getElementById(id);if(e)gan(e,o);else delete DS[id]});
 return'<div class="td'+(o.be?' be':'')+'" id="'+id+'" style="--co:'+(CO[o.co]||18)+'px"><div class="td-cu">'+(o.thi||o.dich===0?'':'<button type="button" data-v="dich" aria-pressed="false">Dịch bài</button>')+
 '<button type="button" class="td-a" data-v="nho" aria-label="Chữ nhỏ hơn">A−</button><button type="button" class="td-a" data-v="to" aria-label="Chữ to hơn">A+</button><button type="button" data-v="full" aria-pressed="false">Mở rộng</button>'+(o.thi?'':'<a class="td-so" href="'+goc+'../so-tu/index.html" target="_blank">Sổ từ <b data-dem></b></a>')+'</div>'+(o.thi?'':huongdan())+
 '<div class="td-to" tabindex="0" role="group" aria-label="Bài đọc'+(o.t?' '+esc(o.t):'')+'"><div class="td-dau"><b>'+esc(o.src||'')+'</b><span data-t1></span></div><div class="td-kh"><div class="td-cot">'+(o.t?'<h2>'+esc(o.t)+'</h2>':'')+
 o.ps.map(function(p,i){return'<p data-p="'+i+'">'+(p.lb?'<span class="lb">'+esc(p.lb)+'</span>':'')+p.h+'</p><p class="td-vi" data-vi="'+i+'" hidden>'+esc(p.vi||'')+'</p>'+(p.sau||'')}).join('')+'</div></div>'+
 '<div class="td-chan"><div class="td-ch"><button type="button" data-v="truoc" aria-label="Trang trước">‹ Trước</button><button type="button" data-v="sau" aria-label="Trang sau">Sau ›</button></div><span aria-live="polite" data-t2></span></div></div>'+
 '<p class="td-nhac">'+(o.thi?'Chạm vào từ để tô vàng. Từ em tô được cất vào Sổ từ để xem nghĩa sau khi thi.':'')+'<span data-nl> Vuốt ngang hoặc bấm Sau để lật trang.</span></p></div>'}
/* hướng dẫn chọn từ: lần đầu mở sẵn 3 bước, sau đó thu còn một dòng */
function huongdan(){var m=lay('td.hd','')!='1';return'<div class="td-hd"><p><span><b>Bí từ nào, chạm vào từ đó</b> để xem nghĩa và lưu vào Sổ từ.</span><button type="button" data-hd aria-expanded="'+m+'">'+(m?'Ẩn':'Cách dùng')+'</button></p><div data-hb'+(m?'':' hidden')+'><ol><li><b>Chạm vào từ</b> em chưa biết trong bài, ví dụ <span class="td-w dang">village</span>. Dùng máy tính thì bấm chuột.</li><li><b>Xem nghĩa</b> ở bảng vừa hiện ra. Em có thể bấm Nghe, hoặc sửa nghĩa cho dễ nhớ.</li><li><b>Bấm “Đánh dấu và lưu vào Sổ từ”</b>. Từ sẽ được tô vàng: <span class="td-w luu">village</span>.</li></ol><p>Muốn ôn lại, em bấm nút <b>Sổ từ</b> ở phía trên. Muốn lưu cả cụm từ, em bấm <b>+ từ trước</b> hoặc <b>+ từ sau</b>.</p><button type="button" class="chinh" data-hx>Em hiểu rồi</button></div></div>'}
var bao=null;function baoLuu(w){if(bao)bao.remove();var b=bao=document.createElement('div');b.className='td-bao';b.setAttribute('role','status');b.innerHTML='<span>Đã lưu “'+esc(w)+'” vào Sổ từ.</span> <a href="'+goc+'../so-tu/index.html" target="_blank">Mở Sổ từ</a>';document.body.appendChild(b);setTimeout(function(){b.remove()},4500)}
/* bọc từng từ */
var CH='[A-Za-z\u00c0-\u024f\u1e00-\u1eff]+',RE=new RegExp(CH+"(?:['’]"+CH+')*(?:-'+CH+"(?:['’]"+CH+')*)*','g');
function boc(e){var W=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,{acceptNode:function(t){var p=t.parentNode;return p.closest('select,.td-vi,.gist,.lb,sup')?2:/[A-Za-z]/.test(t.data)?1:2}}),L=[],t;while(t=W.nextNode())L.push(t);
 L.forEach(function(t){var f=document.createDocumentFragment(),i=0,s=t.data,m;RE.lastIndex=0;while(m=RE.exec(s)){if(m[0].length==1&&!/[aiAI]/.test(m[0]))continue;if(m.index>i)f.appendChild(document.createTextNode(s.slice(i,m.index)));var w=document.createElement('span');w.className='td-w';w.textContent=m[0];f.appendChild(w);i=m.index+m[0].length}if(i<s.length)f.appendChild(document.createTextNode(s.slice(i)));t.parentNode.replaceChild(f,t)})}
function gan(e,o){
 var kh=e.querySelector('.td-kh'),cot=e.querySelector('.td-cot'),to=e.querySelector('.td-to'),q=function(s){return e.querySelector(s)},tr=0,so=1,W=0,buoc=0,H=0,neo=nho[o.id]||0,cu='';
 boc(cot);var TW=[].slice.call(cot.querySelectorAll('.td-w'));
 function full(){return e.classList.contains('full')}
 function chia(){ /* chia trang theo khung hiện có */
  if(!e.isConnected)return;var w=kh.clientWidth;if(!w)return;
  var doi=full()&&innerWidth>=1000;e.classList.toggle('doi',doi);w=kh.clientWidth;W=doi?(w-2*G)/2:w;
  cot.style.cssText='width:'+W+'px;height:auto;columns:auto';var tn=cot.scrollHeight,vo=to.offsetHeight-kh.offsetHeight;
  if(full())H=innerHeight-to.getBoundingClientRect().top-vo-22;
  else if(o.day){var c=e.parentNode,cs=getComputedStyle(c),nh=q('.td-nhac');H=c.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-q('.td-cu').offsetHeight-nh.offsetHeight-vo-24-(q('.td-hd')?q('.td-hd').offsetHeight+8:0)}
  else H=Math.min(innerHeight-(innerWidth<760?250:290),W*1.41);
  H=Math.max(H,240);if(!full()&&!o.day&&tn<=H*1.15)H=Math.max(H,tn);
  var g=doi?2*G:G;kh.style.height=(tn<=H?tn:Math.floor(H))+'px';
  if(tn<=H){so=1;buoc=0;cot.style.cssText='width:'+(doi?w:W)+'px;height:auto'}
  else{cot.style.cssText='width:'+w+'px;height:'+Math.floor(H)+'px;column-width:'+Math.floor(W)+'px;column-gap:'+g+'px';var k=doi?2:1;buoc=k*(w-(k-1)*g)/k+k*g;
   so=Math.max(1,Math.ceil((cot.scrollWidth+g-4)/buoc))}
  e.classList.toggle('nhieu',so>1);tr=0;cot.style.transform='';den(TW[neo],1)}
 function trangCua(x){if(!x||!buoc)return 0;var r=x.getClientRects()[0];if(!r)return 0;return Math.max(0,Math.min(so-1,Math.floor((r.left-cot.getBoundingClientRect().left+2)/buoc)))}
 function dau(){if(!buoc){neo=0;return}var a=kh.getBoundingClientRect().left;for(var i=0;i<TW.length;i++){var r=TW[i].getClientRects()[0];if(r&&r.left>=a-2){neo=i;break}}nho[o.id]=neo}
 function hien(){cot.style.transform=tr?'translateX('+(-tr*buoc)+'px)':'';var s=so>1?'Trang '+(tr+1)+'/'+so:'';q('[data-t1]').textContent=s;q('[data-t2]').textContent=s;q('.td-chan').hidden=so<2;q('[data-nl]').hidden=so<2;q('.td-nhac').hidden=so<2&&!o.thi;q('[data-v=truoc]').disabled=!tr;q('[data-v=sau]').disabled=tr>=so-1}
 function den(x,im){tr=trangCua(x);hien();if(!im)dau()}
 function lat(d){var m=tr+d;if(m<0||m>=so)return;var tinh=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(!tinh&&kh.animate){var c=document.createElement('div');c.className='td-lat';c.setAttribute('aria-hidden','true');var k=cot.cloneNode(true),sg=cot.querySelectorAll('select');k.querySelectorAll('select').forEach(function(z,i){z.value=sg[i].value;z.tabIndex=-1});k.querySelectorAll('[id]').forEach(function(z){z.removeAttribute('id')});c.appendChild(k);
   if(d<0)k.style.transform=m?'translateX('+(-m*buoc)+'px)':'';if(d>0){tr=m;hien()}kh.appendChild(c);
   var A=[{transform:'rotateY(0)',opacity:1},{transform:'rotateY(-70deg)',opacity:1,offset:.8},{transform:'rotateY(-90deg)',opacity:0}],an=c.animate(d>0?A:A.slice().reverse().map(function(f){f=Object.assign({},f);if(f.offset!=null)f.offset=1-f.offset;return f}),{duration:420,easing:'ease-in-out'});
   var xong=function(){if(!c.parentNode)return;c.remove();if(d<0){hien()}};if(d<0)tr=m;an.onfinish=xong;setTimeout(xong,600);
   if(d<0){q('[data-t1]').textContent=q('[data-t2]').textContent='Trang '+(m+1)+'/'+so}}
  else{tr=m;hien()}
  dongTra();setTimeout(dau,d<0?620:20)}
 function to_mau(){var A=SOTU.tatca(),one={},cum=[];A.forEach(function(x){[x.k,x.f].forEach(function(k){if(!k)return;if(k.indexOf(' ')<0)one[k]=1;else cum.push(k.split(' '))})});
  var N=TW.map(function(w){return SOTU.ma(w.textContent)});TW.forEach(function(w,i){var x=one[N[i]];if(!x&&TU&&!TU[N[i]]){x=dang(N[i]).some(function(g){return one[g]&&TU[g]})}w.classList.toggle('luu',!!x)});
  cum.forEach(function(c){for(var i=0;i<=N.length-c.length;i++)if(c.every(function(p,j){return N[i+j]==p}))for(var j=0;j<c.length;j++)TW[i+j].classList.add('luu')});var b=q('[data-dem]');if(b)b.textContent=A.length?A.length:''}
 o._mau=to_mau;o._den=function(x){den(x)};o._chia=chia;
 function dich(on){o.dangDich=on;var b=q('[data-v=dich]');function lam(){cot.querySelectorAll('.td-vi').forEach(function(v){if(!v.textContent)v.textContent=dichDoan(+v.dataset.vi)||'';v.hidden=!on||!v.textContent});if(b){b.setAttribute('aria-pressed',on);b.textContent=on?'Ẩn dịch':'Dịch bài'}dau();chia()}canDich(lam)}
 function canDich(cb){if(o.fd&&o.ps.some(function(p){return!p.vi}))tai('dich/'+o.fd+'.js?v=1',function(){cb()});else cb()}
 function dichDoan(i){var p=o.ps[i];return p.vi||window.DICH&&DICH[khoa(p.g||p.h)]||''}
 function hd(m){var b=q('[data-hd]');q('[data-hb]').hidden=!m;b.setAttribute('aria-expanded',m);b.textContent=m?'Ẩn':'Cách dùng';if(!m)dat('td.hd','1');dau();chia()}
 if(q('.td-hd')){q('[data-hd]').onclick=function(){hd(q('[data-hb]').hidden)};q('[data-hx]').onclick=function(){hd(false)}}
 e.querySelector('.td-cu').onclick=function(v){var b=v.target.closest('button');if(!b)return;var k=b.dataset.v;if(k=='dich')dich(!o.dangDich);
  if(k=='nho'||k=='to'){dau();o.co=Math.max(0,Math.min(CO.length-1,o.co+(k=='to'?1:-1)));dat('td.co',o.co);e.style.setProperty('--co',CO[o.co]+'px');chia()}
  if(k=='full'){dau();var f=e.classList.toggle('full');b.textContent=f?'Thu nhỏ':'Mở rộng';b.setAttribute('aria-pressed',f);document.documentElement.style.overflow=f?'hidden':'';chia();to.focus({preventScroll:true})}};
 q('[data-v=truoc]').onclick=function(){lat(-1)};q('[data-v=sau]').onclick=function(){lat(1)};o._lat=lat;
 to.addEventListener('keydown',function(k){if(/^(INPUT|SELECT|TEXTAREA)$/.test(k.target.tagName))return;if(k.key=='ArrowRight'){lat(1);k.preventDefault()}if(k.key=='ArrowLeft'){lat(-1);k.preventDefault()}});
 e.addEventListener('keydown',function(k){if(k.key=='Escape'&&full()&&!tra){k.stopPropagation();q('[data-v=full]').click()}});
 var x0=null,y0,vuot=0;kh.addEventListener('touchstart',function(t){x0=t.touches.length==1?t.touches[0].clientX:null;y0=t.touches[0].clientY},{passive:true});
 kh.addEventListener('touchend',function(t){if(x0==null)return;var c=t.changedTouches[0],dx=c.clientX-x0,dy=c.clientY-y0;x0=null;if(Math.abs(dx)>45&&Math.abs(dx)>1.5*Math.abs(dy)){vuot=Date.now();lat(dx<0?1:-1)}},{passive:true});
 cot.addEventListener('focusin',function(f){if(so>1&&trangCua(f.target)!=tr)den(f.target)});
 kh.addEventListener('scroll',function(){kh.scrollLeft=0}); /* trình duyệt tự cuộn khi bấm Tab */
 cot.addEventListener('click',function(v){var w=v.target.closest('.td-w');if(!w||Date.now()-vuot<400)return;var i=TW.indexOf(w);if(i<0)return;if(o.thi)danhdau(i);else bang(i,i)});
 function cauChua(i){var p=TW[i].closest('[data-p]');if(!p||p.querySelector('select'))return'';var r=document.createRange();r.setStart(p,0);r.setEndBefore(TW[i]);var a=r.toString().length,s=p.textContent,re=/[.!?]+["'”’)]*\s+(?=["'“‘(]?[A-Z])/g,b=0,c=s.length,m;while(m=re.exec(s)){var z=m.index+m[0].length;if(/\b(Mr|Mrs|Ms|Dr|St)\.\s*$/.test(s.slice(0,z)))continue;if(z<=a)b=z;else{c=z;break}}s=s.slice(b,c).trim();return s.length>260?'':s}
 function danhdau(i){var s=TW[i].textContent;if(TW[i].classList.contains('luu')){var c=SOTU.tim(s)||tim(s)&&SOTU.tim(tim(s).w);if(c)SOTU.xoa(c.k)}else{var t=tim(s);SOTU.luu({w:t?t.w:s,f:s,ip:t&&t.ip||'',vi:t&&t.vi||'',ex:cauChua(i),src:o.src||'',url:duong()})}tatCa()}
 /* bảng tra từ: a..b là các từ đang chọn */
 function bang(a,b){dongTra();var s=TW.slice(a,b+1).map(function(w){return w.textContent}).join(' ');
  if(a==b)[3,2].some(function(L){for(var i=Math.max(0,a-L+1);i<=a&&i+L<=TW.length;i++){if(TW[i].closest('p')!=TW[i+L-1].closest('p'))continue;var t=TW.slice(i,i+L).map(function(w){return w.textContent}).join(' ');if(tim(t)){a=i;b=i+L-1;s=t;return true}}});
  ve_bang(a,b,s)}
 function ve_bang(a,b,s){dongTra();TW.forEach(function(w,i){w.classList.toggle('dang',i>=a&&i<=b)});
  var t=tim(s),c=SOTU.tim(s)||t&&SOTU.tim(t.w),nghia=t?t.vi:'',d=document.createElement('div'),pi=+(TW[a].closest('[data-p]')||{dataset:{}}).dataset.p;
  if(!t&&/[- ]/.test(s)){nghia='';var ph=s.split(/[- ]/).map(function(x){var y=tim(x);return y?x+': '+y.vi.split(';')[0]:''}).filter(Boolean)}
  d.className='td-tra';d.setAttribute('role','dialog');d.setAttribute('aria-label','Tra từ '+s);
  d.innerHTML='<div class="h"><h3>'+esc(s)+'</h3><button type="button" data-x aria-label="Đóng bảng tra từ">Đóng</button></div>'+(t&&(t.ip||t.w!=SOTU.ma(s))?'<p class="ip">'+(t.w!=SOTU.ma(s)?'Từ gốc: <b>'+esc(t.w)+'</b> ':'')+esc(t.ip)+'</p>':'')+
  '<p class="ng">'+(nghia?esc(nghia):TU?'<span class="nho">'+(/^[A-Z]/.test(s)?'Có thể là tên riêng. ':'Chưa có nghĩa sẵn. ')+'Em xem bản dịch của đoạn rồi tự ghi nghĩa.</span>':'Đang mở từ điển…')+'</p>'+(ph&&ph.length?'<p class="nho">'+esc(ph.join(' · '))+'</p>':'')+
  '<div class="r"><button type="button" data-n>Nghe</button>'+(a>0&&TW[a-1].closest('p')==TW[a].closest('p')&&b-a<5?'<button type="button" data-tr>+ từ trước</button>':'')+(b<TW.length-1&&TW[b+1].closest('p')==TW[b].closest('p')&&b-a<5?'<button type="button" data-sa>+ từ sau</button>':'')+(o.dich===0||isNaN(pi)?'':'<button type="button" data-d>Dịch đoạn này</button>')+'</div><p class="dv" hidden></p>'+
  '<label>Nghĩa em muốn ghi nhớ<input maxlength="120" autocomplete="off" value="'+esc(c?c.vi:nghia)+'"></label><div class="r"><button type="button" class="chinh" data-l>'+(c?'Lưu lại nghĩa':'Đánh dấu và lưu vào Sổ từ')+'</button>'+(c?'<button type="button" class="co" data-b>Bỏ đánh dấu</button>':'')+'</div>';
  document.body.appendChild(d);tra=d;var f=function(x){return d.querySelector(x)};
  d.addEventListener('keydown',function(k){k.stopPropagation();if(k.key=='Escape')dongTra();if(k.key=='Enter'&&k.target.tagName=='INPUT')f('[data-l]').click()});
  f('[data-x]').onclick=dongTra;f('[data-n]').onclick=function(){noi(s)};
  if(f('[data-tr]'))f('[data-tr]').onclick=function(){ve_bang(a-1,b,gop(a-1,b))};if(f('[data-sa]'))f('[data-sa]').onclick=function(){ve_bang(a,b+1,gop(a,b+1))};
  if(f('[data-d]'))f('[data-d]').onclick=function(){var p=f('.dv');canDich(function(){p.textContent=dichDoan(pi)||'Đoạn này chưa có bản dịch.';p.hidden=false;p.scrollIntoView({block:'nearest'})})};
  f('[data-l]').onclick=function(){var g=t?t.w:s,ok=SOTU.luu({w:c?c.w:g,f:s,ip:t?t.ip:'',vi:f('input').value.trim(),ex:cauChua(a)||undefined,src:o.src||'',url:duong()});tatCa();if(ok){dongTra();baoLuu(c?c.w:g);if(q('[data-hb]')&&!q('[data-hb]').hidden)hd(false)}else f('.dv').hidden=false,f('.dv').textContent='Máy không cho lưu. Em tắt chế độ ẩn danh rồi thử lại.'};
  if(f('[data-b]'))f('[data-b]').onclick=function(){SOTU.xoa(c.k);tatCa();dongTra()};
  if(!TU)tuDien(function(){if(tra==d)bang(a,b)});
  var r=TW[a].getBoundingClientRect(),h=d.getBoundingClientRect();if(!full()&&innerWidth<760&&r.bottom>h.top-10)window.scrollBy({top:r.bottom-h.top+40,behavior:'smooth'})}
 function gop(a,b){return TW.slice(a,b+1).map(function(w){return w.textContent}).join(' ')}
 var RO=window.ResizeObserver&&new ResizeObserver(function(){if(!e.isConnected){RO.disconnect();return}var s=(full()?innerWidth+'x'+innerHeight:o.day?e.parentNode.clientWidth+'x'+e.parentNode.clientHeight:to.clientWidth+'')+full();if(s!=cu){cu=s;requestAnimationFrame(chia)}});
 if(RO){RO.observe(to);if(o.day)RO.observe(e.parentNode)}else addEventListener('resize',chia);
 e._o=o;chia();to_mau();if(o.hien)dich(true);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){if(e.isConnected)chia()});
 setTimeout(function(){tuDien(to_mau)},300)}
function duong(){return location.pathname.split('/').slice(-2).join('/')}
function tuDien(cb){if(TU)return cb();tai('tu-dien.js?v=1',function(ok){moTu();if(!TU&&!ok)TU={};cb()})}
function tatCa(){Object.keys(DS).forEach(function(i){if(document.getElementById(i))DS[i]._mau&&DS[i]._mau();else delete DS[i]})}
function dongTra(){if(tra){tra.remove();tra=null}document.querySelectorAll('.td-cot .td-w.dang').forEach(function(w){w.classList.remove('dang')})}
function noi(s){if(window.TD.doc)return window.TD.doc(s);if(!EM)return;EM.cancel();var u=new SpeechSynthesisUtterance(s);u.lang='en-GB';u.rate=.85;EM.speak(u)}
document.addEventListener('pointerdown',function(v){if(tra&&!tra.contains(v.target)&&!v.target.closest('.td-w'))dongTra()});
/* rời bài học thì đóng bảng và bỏ chế độ mở rộng */
new MutationObserver(function(){if(document.documentElement.style.overflow=='hidden'&&!document.querySelector('.td.full'))document.documentElement.style.overflow='';if(tra&&!document.querySelector('.td-cot .td-w.dang'))dongTra()}).observe(document.documentElement,{childList:true,subtree:true});
window.addEventListener('storage',tatCa);
/* lật tới trang có phần tử x (ví dụ chỗ tô vàng của lời giải) */
function den(x){var e=x&&x.closest('.td');if(e&&e._o)e._o._den(x)}
/* bài đọc của lớp 3–12: it.id dạng u<unit>.<bài> */
function lop(n,it,ps,x){var m=/^u(\d+)/.exec(it.id||''),o={src:'Lớp '+n+(m?' · '+(m[1]>20?'Ôn cuối kỳ '+(m[1]-20):'Unit '+m[1]):''),fd:'lop'+n,be:n<6,ps:ps.map(function(p){return typeof p=='string'?{h:p}:p})};o.id=o.fd+khoa(o.ps.map(function(p){return p.g||p.h}).join(''));for(var k in x||{})o[k]=x[k];return ve(o)}
return{ve:ve,lop:lop,den:den,tim:tim,khoa:khoa,tuDien:tuDien,dong:dongTra}})();
