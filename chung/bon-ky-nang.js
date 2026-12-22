/* BUỔI 6 CỦA MỖI UNIT: LUYỆN 4 KỸ NĂNG (dùng chung lớp 6–12). Nội dung nằm trong lopN/ky-nang.js.
   Bậc 1: lớp 6–7 (có khung từ, gợi ý nhiều). Bậc 2: lớp 8–9. Bậc 3: lớp 10–12 (ít gợi ý, thêm suy luận). */
var KN4=(function(){
var L=+(location.pathname.match(/lop(\d+)/)||[0,6])[1],B=L<8?1:L<10?2:3;
function doc4(t){var o={n:[],lq:[],p:[]};t.split('\n').forEach(function(l){l=l.trim();if(!l)return;var i=l.indexOf(' '),k=l.slice(0,i),f=l.slice(i+1).split('|');
 if(k=='L'){o.gi=f[0];o.lt=f[1];o.l=f[2]}else if(k=='N')o.n.push({q:f[0],a:f[1].split('^')});else if(k=='Q')o.lq.push({q:f[0],o:f.slice(1,4),why:f[4]});
 else if(k=='R'){o.rg=f[0];o.r=f[1].split(' // ')}else if(k=='P')o.p.push({q:f[0],o:f.slice(1,4),why:f[4]});
 else if(k=='S')o.s={q:f[0],d:f[1].split(';'),c:f[2].split(';'),m:f[3]};
 else if(k=='W')o.w={q:f[0],n:+f[1],st:f[2].split(';').map(function(x){return x.trim()}),pts:f[3].split(';').map(function(x){var j=x.indexOf('=');return[x.slice(0,j).trim(),x.slice(j+1).replace(/\//g,'|')]}),m:f[4].replace(/ \/\/ /g,'\n')}});return o}
/* chọn chỗ trống cho bài nghe chép: từ có nghĩa, không phải tên riêng, trải đều trong câu */
function cho(s,k){var W=s.split(' '),c=[];W.forEach(function(w,i){var x=w.replace(/[^A-Za-z]/g,'');if(i&&/^[a-z]+[.,!?;:]?$/.test(w)&&x.length>3&&!/^(with|from|that|this|they|them|their|there|have|will|were|been|than|then|when|your|also|very|into)$/.test(x))c.push(i)});
 if(c.length<=k)return c;var o=[];for(var j=0;j<k;j++)o.push(c[Math.floor((j+.5)*c.length/k)]);return o}
var XET=[null,['Em đã trả lời đủ các ý đề bài yêu cầu chưa?','Động từ đã chia đúng thì và đúng chủ ngữ chưa?','Chính tả, chữ hoa và dấu câu đã đúng chưa?'],
 ['Mỗi ý đã có thêm một chi tiết hoặc ví dụ chưa?','Các câu đã nối với nhau bằng because, so, however … chưa?','Em có dùng được ngữ pháp của Unit này không?','Thì của động từ có thống nhất không?'],
 ['Câu mở đầu có nêu rõ mục đích hoặc ý kiến không?','Mỗi ý chính có lý do hoặc dẫn chứng đi kèm không?','Giọng văn có hợp với người nhận không (trang trọng hay thân mật)?','Có câu nào lặp từ mà em thay được bằng từ khác không?']][B];
var TUXET=[null,['Em nói đủ các ý trong thẻ.','Em nói thành câu, không chỉ nói từng từ.','Người khác nghe rõ được em nói.'],
 ['Em nói đủ các ý và có thêm ví dụ.','Em nối ý bằng because, and then, but …','Em ít dừng lâu giữa câu.','Em phát âm rõ âm cuối (-s, -ed, -t).'],
 ['Em nêu ý kiến rõ và có lý do.','Em có ví dụ hoặc trải nghiệm cụ thể.','Em dùng từ nối để dẫn người nghe.','Em nói gần đủ thời gian mà không đọc từ giấy.','Em nhấn giọng vào từ quan trọng.']][B];
UN.forEach(function(U){if(U.rv||!window.K4||!K4[U.no-1])return;var T=doc4(K4[U.no-1]),no=U.no,pre='u'+no+'.n',pk=30+no,M=U.m,two=U.b.length>1;
 function add(id,it){id=pre+id;it.id=id;it.u=no;BANK[id]=it;return id}
 var W=U.w.filter(function(w,i,a){return w.vi.length<34&&w.en.length<24&&a.findIndex(function(x){return x.vi==w.vi||x.en==w.en})==i}),w6=[];for(var i=0;i<6&&i<W.length;i++)w6.push(W[Math.floor(i*W.length/6)]);
 /* hội thoại của Unit: bài xếp thứ tự và bài đóng vai */
 var D=U.d.slice(0,B==1?5:6),cnt={};U.d.forEach(function(l){cnt[l[0]]=(cnt[l[0]]||0)+1});var vai=Object.keys(cnt).sort(function(a,b){return cnt[b]-cnt[a]})[0];
 var SE=[];U.b.forEach(function(b){sents(DOC[b.no].p.join(' ')).forEach(function(s){var c=wc(s);if(c>=6&&c<=(B==1?13:B==2?16:19)&&!/[‘’“”]/.test(s)&&cho(s,B+1).length==B+1&&SE.indexOf(s)<0)SE.push(s)})});
 function pd(j){var s=SE[Math.floor(j*SE.length/4)];return add('pd'+j,{t:'nghechep',k:'nghe',say:s,cho:cho(s,B+1),tom:esc4(s),why:''})}
 var pds=[];for(i=0;i<4&&i<SE.length;i++)pds.push(pd(i));
 var S={name:'Luyện 4 kỹ năng',kn:1,vi:'Nghe: '+T.lt+'. Đọc: '+T.rg.toLowerCase(),
  can:['Nghe “'+T.lt+'” và ghi được ý chính','Đọc hiểu '+T.rg.toLowerCase()+' trong đời sống','Đóng vai một hội thoại và nói theo chủ đề khoảng '+[0,30,60,90][B]+' giây','Viết: '+T.w.q.replace(/^Viết /,'').replace(/\..*$/,'')],
  on:[add('gh',{t:'ghep',k:'tu',w:w6,tom:'Ghép từ với nghĩa',why:w6.map(function(w){return w.en+': '+w.vi}).join('; ')})],
  moi:[add('l',{t:'ghichu',k:'nghe',gi:T.gi,h:T.lt,s:T.l,n:T.n,qs:T.lq,pk:pk,bank:B==1}),add('x',{t:'xep',k:'nghe',d:D,tom:'Nghe và xếp thứ tự hội thoại',why:D.map(function(l){return l[0]+': '+l[1]}).join(' ')})],
  tap:pds.slice(0,3).concat([add('r',{t:'multi',k:'doc',h:'Đọc '+T.rg.toLowerCase()+' rồi trả lời câu hỏi',p:T.r,qs:T.p}),M.vgap(6)],B==3?[M.syn(1),M.wf(0)]:[]),
  noi:[add('v',{t:'dongvai',k:'noi',d:U.d,vai:vai}),add('s',{t:'noichude',k:'noi',q:T.s.q,y:T.s.d,c:T.s.c,m:T.s.m,pk:pk}),add('w',{t:'write',k:'viet',q:T.w.q,n:T.w.n,st:T.w.st,pts:T.w.pts,m:T.w.m,xet:XET})],
  kt:pds.slice(3).concat([M.gap(1),M.vgap(two?18:14),M.mc(2)],B==3?[M.vb(1)]:[])};
 U.ses.push(S);U.k4=T;
 function esc4(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}});
/* âm thanh riêng của buổi 6: mỗi Unit một tệp, số 30 + Unit */
window.packs4=function(){var P={};UN.forEach(function(U){if(!U.k4)return;P[30+U.no]=sents(U.k4.l).map(function(s){return[U.k4.gi,s]}).concat(sents(U.k4.s.m).map(function(s){return['',s]}))});return P};

/* ===== CÁC DẠNG BÀI ===== */
function o(s){return app.querySelector(s)}
function xong(ok,it,ex,lan){verdict(ok,it,'','',lan);if(!ok){var p=o('.foot p:not(.khen)');p.innerHTML=ex||''}}
function to(s,A){var h=esc(s);A.slice().sort(function(a,b){return b.length-a.length}).forEach(function(a){var e=esc(a).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');h=h.replace(new RegExp('(^|[^\\w>])('+e+')(?![\\w<])','i'),'$1<mark class="da">$2</mark>')});return h}
return{
ghep:function(it,e,b){var W=it.w,n=W.length,ord=mix(W.map(function(x,i){return i})),a=null,z=null,xongN=0,sai=0;
 b.innerHTML='<p class="q">Ghép từ với nghĩa</p><p class="mut">Bấm một từ, rồi bấm nghĩa của nó.</p><div class="gh"><div>'+W.map(function(w,i){return'<button data-a="'+i+'">'+w.en+'</button>'}).join('')+'</div><div>'+ord.map(function(i){return'<button data-z="'+i+'">'+W[i].vi+'</button>'}).join('')+'</div></div>';
 foot('<p class="mut" style="margin:0" id="ct">Còn '+n+' cặp.</p>');
 function ve(){app.querySelectorAll('.gh button').forEach(function(x){x.classList.toggle('sel',x.dataset.a!=null?+x.dataset.a===a:+x.dataset.z===z)})}
 function thu(){ve();if(a==null||z==null)return;var A=o('[data-a="'+a+'"]'),Z=o('[data-z="'+z+'"]'),ok=a==z;[A,Z].forEach(function(x){x.classList.remove('sel');x.classList.add(ok?'y':'n');if(ok)x.disabled=true;else setTimeout(function(){x.classList.remove('n')},700)});a=z=null;
  if(!ok){sai++;return}xongN++;if(o('#ct'))o('#ct').textContent='Còn '+(n-xongN)+' cặp.';if(xongN==n){var g=sai<2;score(it,e,g);if(g)verdict(true,{why:sai?'Em ghép đúng cả '+n+' cặp, chỉ nhầm một lần.':'Em ghép đúng cả '+n+' cặp ngay lần đầu.'},'','',1);else xong(false,it,'Em đã ghép xong nhưng nhầm '+sai+' lần. Em nhìn lại các cặp ở trên rồi đọc to nhé.',1)}}
 on('[data-a]',function(x){a=+x.dataset.a;speak(W[a].en);thu()});on('[data-z]',function(x){z=+x.dataset.z;thu()})},
xep:function(it,e,b){var D=it.d,n=D.length,sh=mix(D.map(function(x,i){return i})),out=[],lan=0;if(sh.every(function(x,i){return x==i}))sh.reverse();
 b.innerHTML='<p class="q">Nghe và xếp hội thoại đúng thứ tự</p><p class="mut">Bấm vào các câu theo thứ tự em nghe được. Bấm lần nữa để bỏ chọn.</p><div class="row"><button class="snd" id="pl">'+IC+'Nghe</button></div>'+NV+'<div class="xep">'+sh.map(function(i){return'<button data-i="'+i+'"><i></i><span>'+D[i][1]+'</span></button>'}).join('')+'</div>';
 o('#nv').hidden=!noVoice;o('#nvb').hidden=true;o('#pl').onclick=function(){speak(D)};
 function r(){app.querySelectorAll('.xep button').forEach(function(x){var k=out.indexOf(+x.dataset.i);x.classList.toggle('sel',k>=0);x.querySelector('i').textContent=k>=0?k+1:''});foot('<button class="main" id="c" '+(out.length<n?'disabled':'')+'>'+(out.length<n?'Còn '+(n-out.length)+' câu':'Kiểm tra')+'</button>');o('#c').onclick=ktra}
 function ktra(){var ok=out.every(function(x,i){return x==i});lan++;if(lan==1)score(it,e,ok);
  if(!ok&&lan==1&&e.s!=4){KHEN.lien=0;var h=KHEN.lay('sua'),d=0;while(out[d]==d)d++;out=out.slice(0,d);r();foot(KHEN.html(h)+'<p style="margin:0">'+(d?'Em đúng '+d+' câu đầu. ':'')+'Nghe lại rồi xếp tiếp từ câu số '+(d+1)+' nhé.</p>','bad');return}
  app.querySelectorAll('.xep button').forEach(function(x){x.disabled=true;var i=+x.dataset.i;x.classList.add(out[i]==i?'y':'n');x.querySelector('i').textContent=i+1});
  if(ok)verdict(true,{why:'Em đã theo được cả hội thoại.'},'','',lan);else xong(false,it,'Thứ tự đúng là các số vừa hiện bên cạnh mỗi câu. Em nghe lại và nhìn theo nhé.',lan)}
 on('.xep button',function(x){var i=+x.dataset.i,k=out.indexOf(i);if(k>=0)out.splice(k,1);else out.push(i);r()});r()},
nghechep:function(it,e,b){var W=it.say.split(' '),C=it.cho,lan=0;
 b.innerHTML='<p class="q">Nghe và điền '+C.length+' từ còn thiếu</p>'+sndBtn()+NV+'<p class="pd" lang="en">'+W.map(function(w,i){var k=C.indexOf(i);if(k<0)return esc(w);var d=w.match(/[.,!?;:]*$/)[0];return'<input type="text" data-k="'+k+'" aria-label="Từ còn thiếu thứ '+(k+1)+'" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" lang="en">'+d}).join(' ')+'</p>';
 bindSnd([it.say]);o('#nv').hidden=!noVoice;o('#nvb').onclick=function(){o('#nv').textContent=it.say};speak(it.say);
 var I=app.querySelectorAll('[data-k]'),A=C.map(function(i){return W[i].replace(/[.,!?;:]+$/,'')});foot('<button class="main" id="c">Kiểm tra</button>');
 function go(){var trong=Array.prototype.filter.call(I,function(x){return!x.value.trim()});if(trong.length){trong[0].focus();return}
  var tel=Array.prototype.some.call(I,function(x,k){var r=CHAM.go({a:[A[k]],q:''},x.value);return!r.ok&&r.go});if(tel){foot('<p>'+CHAM.GO+'</p><button class="main" id="c">Kiểm tra lại</button>');o('#c').onclick=go;return}
  var g=0;I.forEach(function(x,k){var ok=CHAM.go({a:[A[k]],q:''},x.value).ok;x.classList.toggle('y',ok);x.classList.toggle('n',!ok);if(ok){g++;x.disabled=true}});var ok=g==I.length;lan++;if(lan==1)score(it,e,ok);
  if(!ok&&lan==1&&e.s!=4){KHEN.lien=0;var h=KHEN.lay('sua');foot(KHEN.html(h)+'<p>Đúng '+g+'/'+I.length+' từ. Em nghe chậm rồi sửa ô màu đỏ nhé.</p><button class="main" id="c">Kiểm tra lại</button>','bad');o('#c').onclick=go;speak(it.say,true);return}
  I.forEach(function(x){x.disabled=true});if(ok)verdict(true,{why:''},'','',lan);else xong(false,it,'Câu đầy đủ: <b>'+to(it.say,A)+'</b>',lan)}
 o('#c').onclick=go;I.forEach(function(x,k){x.onkeydown=function(z){if(z.key=='Enter'&&!z.isComposing){z.preventDefault();if(k<I.length-1&&!I[k+1].disabled)I[k+1].focus();else go()}}})},
ghichu:function(it,e,b){var A=[],N=it.n,S=sents(it.s).map(function(s){return[it.gi,s]});
 b.innerHTML='<p class="q">Nghe và ghi chú</p><p class="mut">'+(it.bank?'Đọc phần ghi chú trước, rồi nghe và điền bằng các từ trong khung.':'Đọc phần ghi chú trước để đoán loại từ cần điền. Nghe lần 1 lấy ý chính, lần 2 điền từ hoặc số.')+'</p><div class="row"><button class="snd" id="pl">'+IC+'Nghe cả bài</button><button class="snd slow" id="ps">Nghe chậm</button></div>'+NV+
  (it.bank?'<p class="note"><b>Khung từ:</b> '+mix(N.map(function(x){return x.a[0]})).join(' · ')+'</p>':'')+'<div class="nt"><b>'+it.h+'</b>'+N.map(function(x,i){return'<div>'+esc(x.q).replace('___','<input type="text" data-k="'+i+'" aria-label="Ghi chú '+(i+1)+'" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" lang="en">')+'<small id="d'+i+'"></small></div>'}).join('')+'</div>'+it.qs.map(function(q,i){return mqHTML(q,i,N.length+i+1)}).join('')+'<div id="tx"></div>';
 o('#nv').hidden=!noVoice;o('#nvb').onclick=loi;o('#pl').onclick=function(){speak(S)};o('#ps').onclick=function(){speak(S,true)};
 function loi(){o('#tx').innerHTML='<h3>Lời bài nghe</h3><p class="ctx">'+to(it.s,N.map(function(x){return x.a.filter(function(a){return it.s.toLowerCase().indexOf(a.toLowerCase())>=0})[0]||x.a[0]}))+'</p>'}
 var I=app.querySelectorAll('[data-k]');I=Array.prototype.filter.call(I,function(x){return x.tagName=='INPUT'});
 function f(){var n=I.filter(function(x){return!x.value.trim()}).length+it.qs.filter(function(q,i){return A[i]==null}).length,all=N.length+it.qs.length;foot('<button class="main" id="c" '+(n?'disabled':'')+'>'+(n?'Còn '+n+' chỗ trống':'Kiểm tra')+'</button>');
  o('#c').onclick=function(){hush();var g=0;I.forEach(function(x,i){var ok=CHAM.go({a:N[i].a,q:N[i].q.replace('___','______')},x.value).ok;x.disabled=true;x.classList.add(ok?'y':'n');if(ok)g++;else o('#d'+i).textContent='Đáp án: '+N[i].a[0]});it.qs.forEach(function(q,i){if(mqShow(q,i,A[i]))g++});scoreN(it,e,g,all);loi();
   foot(khenN(g,all)+'<p><b>Đúng '+g+'/'+all+'.</b> Em nghe lại và nhìn chỗ tô màu trong lời bài.</p><button class="main" id="c">Tiếp tục</button>',g==all?'ok':g<all/2?'bad':'');o('#c').onclick=next;o('.nt').scrollIntoView()}}
 I.forEach(function(x){x.oninput=f});if(it.qs.length)mqBind(function(i,v){A[i]=v;f()});f()},
dongvai:function(it,e,b){var D=it.d,i=0,toi=0;
 b.innerHTML='<p class="q">Đóng vai '+it.vai+'</p><p class="mut">'+['','Máy đọc lời của bạn kia. Đến lượt em, em nói to câu của mình.','Máy đọc lời của bạn kia. Em nhìn nghĩa tiếng Việt và vài từ đầu rồi nói câu của mình.','Máy đọc lời của bạn kia. Em chỉ nhìn nghĩa tiếng Việt rồi tự nói. Không cần giống từng chữ, miễn đúng ý.'][B]+'</p>'+NV+'<div class="vai" id="vv"></div>';
 o('#nv').hidden=!noVoice;o('#nvb').hidden=true;foot('<button class="main" id="c">Bắt đầu</button>');o('#c').onclick=buoc;
 function them(h){var d=document.createElement('div');d.innerHTML=h;d=d.firstChild;o('#vv').appendChild(d);d.scrollIntoView({block:'center'});return d}
 function buoc(){if(!o('#vv'))return;if(i>=D.length)return het();var l=D[i++];
  if(l[0]!=it.vai){them('<div class="ln">'+kid(l[0],48)+'<span>'+l[1]+'</span></div>');foot('<p class="mut" style="margin:0">'+l[0]+' đang nói…</p>');var qua=false,di=function(){if(qua||!o('#vv'))return;qua=true;buoc()};speak([[l[0],l[1]]],false,null,di);setTimeout(di,3500+l[1].length*110);return}
  toi++;var g=B==1?l[1]:l[2]+(B==2?' <span class="mut" lang="en">('+l[1].split(' ').slice(0,3).join(' ')+' …)</span>':''),d=them('<div class="toi"><b>Lượt của em</b><span>'+g+'</span>'+(B>1?'<p class="note" hidden>'+l[1]+'</p>':'')+'<div class="row"><button class="snd slow" data-m>'+IC+'Nghe mẫu</button>'+(SR?'<button data-mic>'+MIC+'</button>':'')+'</div><p class="mut" data-kq hidden></p></div>');
  d.querySelector('[data-m]').onclick=function(){var n=d.querySelector('.note');if(n)n.hidden=false;speak([[l[0],l[1]]])};
  var mc=d.querySelector('[data-mic]');if(mc){mc.setAttribute('aria-label','Nói cho máy nghe');mc.onclick=function(){hush();stopMic();var r=sr=new SR(),k=d.querySelector('[data-kq]');r.lang='en-US';r.maxAlternatives=3;mc.classList.add('rec');k.hidden=false;k.textContent='Đang nghe, em nói đi…';
   r.onresult=function(v){var al=Array.prototype.slice.call(v.results[0]).map(function(x){return x.transcript}),p=Math.max.apply(null,al.map(function(a){return cmp(l[1],a).p}));k.innerHTML='Máy nghe được: <b>'+esc(al[0])+'</b>'+(p>=.7?' <b lang="en" style="color:var(--ok)">'+KHEN.lay('noi')[0]+'</b>':'')};
   r.onerror=function(){k.textContent='Máy chưa nghe được. Em nói to rồi bấm “Em nói xong” cũng được nhé.'};r.onend=function(){if(sr==r)sr=null;mc.classList.remove('rec')};try{r.start()}catch(x){r.onerror();mc.classList.remove('rec')}}}
  foot('<button class="main" id="c">Em nói xong</button>');o('#c').onclick=function(){stopMic();var n=d.querySelector('.note');if(n)n.hidden=false;buoc()}}
 function het(){tuCham(it,e,'Em vừa nói '+toi+' lượt. Em thấy thế nào?')}},
noichude:function(it,e,b){var chuan=[0,30,45,60][B],noi=[0,30,60,90][B],tm=null,m=null;
 b.innerHTML='<p class="q">'+it.q+'</p><div class="ctx"><b>Em nên nói về:</b><ul style="margin:4px 0 0;padding-left:22px">'+it.y.map(function(x){return'<li>'+x.trim()+'</li>'}).join('')+'</ul></div><div class="note"><b>Mẫu câu giúp em:</b> '+it.c.map(function(x){return x.trim()}).join(' · ')+'</div><div class="dem" id="dm" role="timer">'+chuan+'</div><p class="mut" id="tt" style="text-align:center">Chuẩn bị '+chuan+' giây: ghi vài từ khóa ra giấy, đừng viết cả câu.</p><audio id="au" controls hidden style="width:100%"></audio><div id="mm"></div>'+NV;
 o('#nv').hidden=!noVoice;o('#nvb').hidden=true;
 function dem(n,f){clearInterval(tm);var d=o('#dm');d.textContent=n;tm=setInterval(function(){if(!document.body.contains(d))return clearInterval(tm);n--;d.textContent=n;if(n<=0){clearInterval(tm);f()}},1000)}
 function batdau(){foot('<button class="main" id="c">Bắt đầu nói</button>');o('#c').onclick=thu;o('#dm').textContent=noi;o('#tt').textContent='Đến lúc nói rồi. Em nói khoảng '+noi+' giây nhé.'}
 foot('<button class="main" id="c">Bắt đầu chuẩn bị</button>');o('#c').onclick=function(){foot('<button class="main" id="c">Em sẵn sàng nói</button>');o('#c').onclick=function(){clearInterval(tm);batdau()};dem(chuan,batdau)};
 function thu(){hush();var tt=o('#tt'),dang=false;foot('<button class="main" id="c">Em nói xong</button>');o('#c').onclick=dung;
  function chay(t){tt.textContent=t;dem(noi,function(){if(document.body.contains(tt))tt.textContent='Đủ giờ rồi. Em nói nốt câu rồi bấm “Em nói xong”.'})}
  if(!canRec)return chay('Em nói to lên nhé.');
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(s){if(!document.body.contains(tt)||dang===null){s.getTracks().forEach(function(t){t.stop()});return}var ch=[];m=mr=new MediaRecorder(s);m.ondataavailable=function(x){if(x.data.size)ch.push(x.data)};m.onstop=function(){s.getTracks().forEach(function(t){t.stop()});var a=o('#au');if(a&&document.body.contains(tt)&&ch.length){a.src=URL.createObjectURL(new Blob(ch,{type:m.mimeType}));a.hidden=false}};m.start();chay('Đang ghi âm. Em nói đi.');setTimeout(function(){if(m.state=='recording')m.stop()},18e4)}).catch(function(){if(document.body.contains(tt)&&dang!==null)chay('Chưa dùng được micro. Em cứ nói to rồi tự đánh giá nhé.')});
  function dung(){dang=null;clearInterval(tm);if(m&&m.state=='recording')m.stop();mau()}}
 function mau(){o('#dm').hidden=true;o('#tt').textContent=canRec&&m?'Em nghe lại bài của mình, rồi so với bài mẫu.':'Em nghe bài mẫu rồi so với bài của mình.';o('#mm').innerHTML='<div class="ex"><p class="note"><b>Bài mẫu.</b> '+esc(it.m)+'</p></div><p style="margin-top:10px"><b>Em tự chấm, đánh dấu ý em làm được:</b></p>'+TUXET.map(function(x){return'<label class="tick"><input type="checkbox">'+x+'</label>'}).join('')+'<div class="row"><button class="snd" id="nm2">'+IC+'Nghe bài mẫu</button><button id="lai">Nói lại lần nữa</button></div>';
  o('#nm2').onclick=function(){speak(sents(it.m))};o('#lai').onclick=function(){o('#mm').innerHTML='';o('#au').hidden=true;o('#dm').hidden=false;m=null;batdau()};
  foot('<button class="main" id="c">Xong phần nói</button>');o('#c').onclick=function(){var n=app.querySelectorAll('.tick input:checked').length,ok=n>=TUXET.length/2;ghi(it,e,ok);var h=KHEN.lay(ok?'noi':'sai');khen(h);foot(KHEN.html(h,ok)+'<p>Em đạt '+n+'/'+TUXET.length+' ý. '+(n<TUXET.length?'Lần sau em chọn một ý chưa đạt để luyện nhé.':'')+'</p><button class="main" id="c">Tiếp tục</button>',ok?'ok':'');o('#c').onclick=next}}}
};
function ghi(it,e,ok){if(e.re)return;st.cur.said++;tally('noi',ok);var k=st.cur.sk.noi||(st.cur.sk.noi=[0,0]);k[1]++;if(ok)k[0]++;save()}
function tuCham(it,e,t){foot('<p class="mut">'+t+'</p><div class="row" style="flex-wrap:nowrap"><button id="no" style="flex:1">Cần luyện thêm</button><button id="yes" class="rec" style="flex:1">Em nói được</button></div>');
 function xg(ok){ghi(it,e,ok);var h=KHEN.lay(ok?'noi':'sai');khen(h);foot(KHEN.html(h,ok)+'<button class="main" id="c">Tiếp tục</button>',ok?'ok':'');o('#c').onclick=next}o('#yes').onclick=function(){xg(true)};o('#no').onclick=function(){xg(false)}}
})();
