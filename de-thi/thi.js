/* Phòng thi IELTS. Đề viết trong de1.js … de5.js, mỗi dòng: mã + các trường cách nhau bởi |
 #L1 tên · N lời dẫn · W a-b|giây (chờ đọc câu hỏi) · A người|giọng|lời · #R1 tên · P chữ|đoạn|ý chính
 G dạng|a-b|lệnh · O chữ|lựa chọn chung · H tiêu đề · B gạch đầu dòng [n] · S đoạn tóm tắt [n] · T hàng bảng|… · Q n|câu · o lựa chọn riêng · = n|đáp án^khác|giải thích
 {{n:câu chứa đáp án}} đánh dấu chỗ có đáp án. #W1 đề · D {biểu đồ} · K mục|nội dung · M đoạn mẫu · #S1 #S2 #S3 */
(function(){
var app=document.getElementById('app'),TS=[],KEY='dt.v1';
var st;try{st=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){st={}}st.done=st.done||{};
function save(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
function $(s,r){return(r||document).querySelector(s)}function $$(s,r){return[].slice.call((r||document).querySelectorAll(s))}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function plain(s){return s.replace(/\{\{[\d,]+:/g,'').replace(/\}\}/g,'')}
function rng(s){var a=s.split('-');var r=[];for(var i=+a[0];i<=+(a[1]||a[0]);i++)r.push(i);return r}
(window.DE||[]).forEach(function(txt){var T={L:[],R:[],W:[],S:[]},P=null,G=null,Q=null;
 txt.split('\n').forEach(function(ln){if(!ln.trim())return;var i=ln.indexOf(' '),c=i<0?ln:ln.slice(0,i),r=i<0?'':ln.slice(i+1),p=r.split('|').map(function(x){return x.replace(/\\n/g,'\n')});
  if(c=='DE'){T.n=+p[0];T.t=p[1];T.d=p[2]}
  else if(c[0]=='#'){P={k:c[1],i:+c[2],t:p[0],sub:p[1],scr:[],ps:[],g:[],ans:{},K:[],M:[],q:[],f:p};T[c[1]].push(P);G=null}
  else if(c=='N')P.scr.push({w:'',v:'',s:r,n:1});
  else if(c=='W')P.scr.push({wait:+p[1]||30,r:p[0]});
  else if(c=='A')P.scr.push({w:p[0],v:p[1],s:p[2]});
  else if(c=='P')P.ps.push(p);
  else if(c=='G'){G={k:p[0],r:rng(p[1]),rs:p[1],ins:p[2],o:[],x:[]};P.g.push(G);Q=null}
  else if(c=='O')G.o.push(p);
  else if(c=='X')G.map=r;
  else if(c=='H'||c=='B'||c=='S')G.x.push({t:c,s:r});
  else if(c=='T')G.x.push({t:'T',c:p});
  else if(c=='Q'){if(P.k=='S')P.q.push(p);else{Q={t:'Q',n:rng(p[0]),s:p[1],o:[]};G.x.push(Q)}}
  else if(c=='o')Q.o.push(r);
  else if(c=='='){var gg=P.g.filter(function(g){return g.r.indexOf(+p[0])>=0})[0];P.ans[+p[0]]={a:p[1].split('^'),why:p.slice(2).join('|'),k:gg.k,g:gg}}
  else if(c=='D')P.D=JSON.parse(r);
  else if(c=='K')P.K.push(p);
  else if(c=='M')P.M.push(r);
  else console.warn('Dòng lạ:',ln)});
 TS.push(T)});
var SK={L:['Listening','Nghe','4 phần, 40 câu, khoảng 30 phút. Mỗi bài chỉ phát một lần, cuối bài có 2 phút kiểm tra lại.'],R:['Reading','Đọc','3 bài đọc, 40 câu, 60 phút.'],W:['Writing','Viết','Task 1 (ít nhất 150 từ) và Task 2 (ít nhất 250 từ), 60 phút.'],S:['Speaking','Nói','3 phần, 11–14 phút. Có giọng giám khảo và thu âm để em nghe lại.']};
var KN={gap:'Điền từ',bank:'Tóm tắt có khung từ',mc:'Trắc nghiệm A, B, C',two:'Chọn 2 đáp án',match:'Nối thông tin',tf:'True / False / Not Given',yn:'Yes / No / Not Given',head:'Nối tiêu đề',map:'Điền bản đồ'};
var HOW={gap:'1. Đọc giới hạn số từ và gạch chân. Viết quá số từ là sai dù đúng ý.\n2. Đoán loại từ cần điền: danh từ, số, tính từ? Số ít hay số nhiều?\n3. Tìm từ đồng nghĩa với các từ quanh chỗ trống. Đáp án luôn là từ có nguyên văn trong bài.\n4. Kiểm tra chính tả và chữ s cuối từ.',
bank:'1. Đọc cả đoạn tóm tắt để biết nó ứng với phần nào của bài.\n2. Đoán loại từ cần điền rồi gạch bớt lựa chọn sai ngữ pháp.\n3. Từ trong khung thường là từ đồng nghĩa, không giống hệt trong bài.',
mc:'1. Gạch chân từ khóa trong câu hỏi, chưa đọc kỹ các lựa chọn.\n2. Tìm chỗ tương ứng trong bài và tự trả lời trước.\n3. So với các lựa chọn. Bẫy hay gặp: từ giống hệt trong bài nhưng sai ý, hoặc đúng sự thật nhưng không trả lời câu hỏi.',
two:'1. Các lựa chọn không theo thứ tự trong bài.\n2. Với mỗi lựa chọn, hỏi: người nói có đồng ý điều này không, hay chỉ nhắc đến?\n3. Hai đáp án được chấm riêng, đúng một vẫn có 1 điểm.',
match:'1. Các câu hỏi thường theo thứ tự trong bài nghe. Riêng dạng tìm đoạn văn thì không theo thứ tự.\n2. Đọc danh sách lựa chọn trước và nghĩ sẵn cách nói khác.\n3. Để ý xem lựa chọn có được dùng nhiều lần không (NB).',
tf:'TRUE: bài nói đúng như câu này.\nFALSE: bài nói ngược lại.\nNOT GIVEN: bài không cho biết, dù em nghĩ nó hợp lý.\nCâu hỏi theo đúng thứ tự trong bài. Cẩn thận với all, only, first, most.',
yn:'Hỏi về Ý KIẾN của tác giả, không phải sự kiện.\nYES: khớp với quan điểm tác giả. NO: trái với quan điểm tác giả. NOT GIVEN: tác giả không nói đến.\nĐừng dùng ý kiến của em.',
head:'1. Đọc câu đầu và câu cuối của đoạn, rồi tóm tắt đoạn bằng vài từ.\n2. Tiêu đề đúng bao trùm CẢ đoạn. Tiêu đề chỉ khớp một chi tiết là bẫy.\n3. Làm đoạn dễ trước rồi loại dần.',
map:'1. Trước khi nghe, tìm điểm bắt đầu (you are here, entrance) và các chỗ đã có tên.\n2. Lắng nghe từ chỉ hướng: on your left, opposite, just past, in the corner.\n3. Đưa tay theo đường đi khi nghe.'};
function band(r,k){var t=k=='L'?[[39,9],[37,8.5],[35,8],[32,7.5],[30,7],[26,6.5],[23,6],[18,5.5],[16,5],[13,4.5],[10,4],[8,3.5],[6,3],[4,2.5]]:[[39,9],[37,8.5],[35,8],[33,7.5],[30,7],[27,6.5],[23,6],[19,5.5],[15,5],[13,4.5],[10,4],[8,3.5],[6,3],[4,2.5]];for(var i=0;i<t.length;i++)if(r>=t[i][0])return t[i][1];return r?2:0}
function rd(x){return Math.floor(x*2+.5)/2}
function fb(b){return b.toFixed(1)}
/* ===== trang chính ===== */
var stopAll=function(){};
function head(t,sub,bk){return'<div class="hero"><div class="in w">'+bk+'<h1>'+t+'</h1><p>'+sub+'</p></div></div>'}
function got(T,k){return st.done[T.n+k]}
function overall(T){var b=['L','R','W','S'].map(function(k){return got(T,k)&&got(T,k).b});if(b.some(function(x){return x==null}))return null;return rd(b.reduce(function(a,c){return a+c},0)/4)}
function home(){stopAll();window.scrollTo(0,0);
 app.innerHTML=head('5 đề thi thử IELTS Academic','Đủ 4 kỹ năng, đúng số câu và thời gian như thi trên máy tính. Làm xong có điểm band và lời giải từng câu.','<a class="back" href="../ielts/index.html">← IELTS từng bước</a>')+
 '<main class="in w"><div class="tests">'+TS.map(function(T){var o=overall(T);return'<button class="tc" data-t="'+T.n+'"><b>Đề '+T.n+'</b><small>'+esc(T.d)+'</small><span class="bd">'+['L','R','W','S'].map(function(k){var g=got(T,k);return'<span>'+SK[k][0]+' '+(g?fb(g.b):'–')+'</span>'}).join('')+(o!=null?'<span>Overall '+fb(o)+'</span>':'')+'</span></button>'}).join('')+'</div>'+
 '<div class="how"><h2>Dùng 5 đề thế nào cho hiệu quả?</h2><ul><li><b>Đề 1:</b> làm ở chế độ Luyện tập để quen các dạng câu hỏi. Không bấm giờ.</li><li><b>Đề 2 đến đề 4:</b> mỗi tuần một đề ở chế độ Thi thử. Ngày hôm sau dành hẳn một buổi xem lời giải.</li><li><b>Đề 5:</b> để dành, làm trước ngày thi khoảng một tuần, làm liền Nghe, Đọc, Viết như thi thật.</li><li>Với mỗi câu sai, ghi vào sổ lỗi: sai vì từ vựng, vì hiểu nhầm, hay vì hết giờ?</li><li>Band dưới 5.0 thì em học các chặng trong <a href="../ielts/index.html">IELTS từng bước</a> trước, đề thi sẽ đỡ nản hơn.</li></ul></div>'+
 '<p class="warn">Đây là đề luyện tập do chương trình tự biên soạn theo cấu trúc đề IELTS Academic, không phải đề thi thật đã ra và không do IELTS phát hành. Điểm band của Nghe và Đọc là ước lượng, vì mỗi đề thật có thang quy đổi lệch nhau 1–2 câu.</p></main>';
 $$('[data-t]').forEach(function(b){b.onclick=function(){test(TS.filter(function(T){return T.n==b.dataset.t})[0])}})}
function saved(T,k){try{return JSON.parse(localStorage.getItem('dt.u'+T.n+k))}catch(e){return null}}
function test(T){stopAll();window.scrollTo(0,0);var o=overall(T);
 app.innerHTML=head('Đề '+T.n,esc(T.d),'<button class="back" id="bk">← 5 đề thi</button>')+'<main class="in w">'+(o!=null?'<div class="over">Overall của em: <b>'+fb(o)+'</b> <span class="mut">trung bình 4 kỹ năng, làm tròn 0.5</span></div>':'')+
 '<button class="go" id="all"><small>Như thi thật · khoảng 2 giờ 40 phút</small><b>Thi liền Nghe → Đọc → Viết</b></button><div class="skills">'+['L','R','W','S'].map(function(k){var g=got(T,k),s=saved(T,k);return'<div class="sk"><h3>'+SK[k][0]+(g?'<span>'+fb(g.b)+'</span>':'')+'</h3><p>'+SK[k][2]+'</p><div class="row2">'+(s&&s.open?'<button class="pri" data-r="'+k+'">Làm tiếp</button>':'')+'<button class="'+(s&&s.open?'':'pri')+'" data-x="'+k+'">Thi thử</button>'+(k=='L'||k=='R'?'<button data-p="'+k+'">Luyện tập</button>':'')+(s&&!s.open||k=='S'||k=='W'?'<button data-v="'+k+'">Xem lời giải</button>':'')+'</div></div>'}).join('')+'</div>'+
 '<p class="mut"><b>Thi thử:</b> có đồng hồ, bài nghe phát một lần. <b>Luyện tập:</b> không bấm giờ, được nghe lại, xem lời giải khi nộp.</p></main>';
 $('#bk').onclick=home;$('#all').onclick=function(){run(T,'L','x',null,true)};
 $$('[data-x]').forEach(function(b){b.onclick=function(){run(T,b.dataset.x,'x')}});
 $$('[data-p]').forEach(function(b){b.onclick=function(){run(T,b.dataset.p,'p')}});
 $$('[data-r]').forEach(function(b){b.onclick=function(){var s=saved(T,b.dataset.r);run(T,b.dataset.r,s.m,s,s.all)}});
 $$('[data-v]').forEach(function(b){b.onclick=function(){var k=b.dataset.v;if(k=='W')wRev(T,saved(T,'W')||{e:['','']});else if(k=='S')sRev(T,[]);else exam(T,k,'v',saved(T,k))}})}
function run(T,k,m,s,all){if(k=='W')writing(T,s,all);else if(k=='S')speaking(T);else exam(T,k,m,s,all)}
/* ===== âm thanh ===== */
window.AUD=window.AUD||{};var au=new Audio(),tok=0,rate=1,ld={};
function loadA(n,cb){if(ld[n])return cb();var s=document.createElement('script');s.src='am-thanh/u'+n+'.js';s.onload=s.onerror=function(){ld[n]=1;cb()};document.head.appendChild(s)}
function key(x){return(x.v||'')+'|'+plain(x.s).trim()}
function say(x,cb){var my=++tok,d=0;function f(){if(d||my!=tok)return;d=1;cb&&cb()}var c=AUD[key(x)];au.pause();
 if(c){au.src='data:audio/mpeg;base64,'+c;au.playbackRate=rate;au.onended=f;au.onerror=f;var p=au.play();p&&p.catch(function(){if(my==tok)window._blk&&window._blk()})}
 else if(window.speechSynthesis){speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(plain(x.s));u.lang='en-GB';u.rate=.95*rate;u.onend=u.onerror=f;speechSynthesis.speak(u)}else setTimeout(f,500)}
function hush(){tok++;au.pause();window.speechSynthesis&&speechSynthesis.cancel()}
/* ===== vẽ câu hỏi ===== */
/* sửa ký tự gõ nhầm trong It's, I'm, don't; giống chung/tieu-hoc.js */
var DP=/[\u2018-\u201b\u2032\u2035\u00b4\u0060\u02b9-\u02cb\u02ee\u05f3\ua78b\ua78c\uff07\u02bc\u055a\u07f4]/g,LI=/(^|[^\w'])(?:[lL|](?=[bcdfghjkmnpqrstvwxz'](?!\.)|ll\b|T\b|[^\w'|]|$)|1(?=t'?s?\b|'(?:m|ll|ve|d)\b|(?:m|ve|ll) [a-z]))/g;
function sua(s){return s.replace(DP,"'").replace(/'{2,}/g,"'").replace(LI,'$1I').replace(/([a-z])\s?(?:[^\w\s'.\-–—]|_)\s?(s|re|ll|ve|m|t|d)(?![\w'])/gi,"$1'$2").replace(/\b(i)[.\-–](m|d|ll|ve)(?![\w'.])/gi,"$1'$2").replace(/\b(it|he|she|that|what|where|who|there|let|how|name|they|we|you)[.\-–](s|re|ll|ve|d)(?![\w'.])/gi,"$1'$2").replace(/n[.\-–]t(?![\w'])/gi,"n't").replace(/\b(do|does|did|is|are|was|were|could|should|would|has|have|had|must|need|might|ca|wo)'nt\b/gi,"$1n't").replace(/\bi'am\b/gi,'I am').replace(/([a-z])\.(s|re|ll|ve)(?![\w'])/g,"$1'$2")
 .replace(/\b(it|he|she|that|what|where|who|there|let|how|name) s(?![\w'])/gi,"$1's").replace(/\b(they|we|you) re(?![\w'])/gi,"$1're").replace(/\b(i|you|he|she|it|we|they) (ll|ve|d)(?![\w'])/gi,"$1'$2").replace(/\bi m(?![\w'])/gi,"I'm").replace(/\b(do|does|did|is|are|was|were|could|should|would|has|have|had|must|need|might)n t(?![\w'])/gi,"$1n't").replace(/\b(can|won) t(?![\w'])/gi,"$1't")}
function norm(s){return sua(String(s||'')).toLowerCase().replace(/[,£$%"“”.]/g,'').replace(/[-–\/]/g,' ').replace(/\s+/g,' ').trim()}
function okq(P,n,u){var a=P.ans[n];if(!u)return false;if(a.k=='gap')return a.a.some(function(x){return norm(x)==norm(u)});
 if(a.k=='two')return a.g.x.some(function(q){return q.n.indexOf(n)>=0&&q.n.some(function(m){return P.ans[m].a[0]==u})});return a.a[0]==u}
function qhtml(P,U,rev){return P.g.map(function(g){
 var opt=g.o.map(function(o){return o[0]}),tf=g.k=='tf'?['TRUE','FALSE','NOT GIVEN']:g.k=='yn'?['YES','NO','NOT GIVEN']:null;
 function cls(n){return rev?(okq(P,n,U[n])?' y':' x'):''}
 function ca(n){return rev&&!okq(P,n,U[n])?'<span class="ca">'+esc(P.ans[n].a[0])+'</span>':''}
 function sel(n){return'<select data-n="'+n+'" class="'+cls(n)+'" aria-label="Câu '+n+'"'+(rev?' disabled':'')+'><option value="">–</option>'+opt.map(function(o){return'<option'+(U[n]==o?' selected':'')+'>'+esc(o)+'</option>'}).join('')+'</select>'}
 function fill(s){return esc(s).replace(/\[(\d+)\]/g,function(_,n){return'<span class="gi"><span class="num" id="q'+n+'">'+n+'</span>'+(g.k=='bank'?sel(+n):'<input type="text" data-n="'+n+'" class="'+cls(+n)+'" aria-label="Câu '+n+'" autocomplete="off" autocapitalize="off" spellcheck="false" value="'+esc(U[n]||'')+'"'+(rev?' disabled':'')+'>')+'</span>'+ca(+n)})}
 var h='<section class="grp"><h3>Questions '+g.rs.replace('-','–')+'</h3><p class="ins">'+esc(g.ins)+'</p>';
 if(rev)h+='<details class="how2"><summary>Cách làm dạng '+KN[g.k]+'</summary><p>'+HOW[g.k]+'</p></details>';
 if(g.map)h+='<div class="ch">'+window.DEMAP[g.map]+'</div>';
 if(g.o.some(function(o){return o[1]}))h+='<div class="op">'+g.o.map(function(o){return'<span>'+(o[1]?'<b>'+esc(o[0])+'</b> '+esc(o[1]):'<b>'+esc(o[0])+'</b>')+'</span>'}).join('')+'</div>';
 var note='',tb='',qs='';
 function flush(){if(tb){note+='<div class="sc"><table>'+tb+'</table></div>';tb=''}}
 g.x.forEach(function(x){
  if(x.t=='T'){var th=!tb;tb+='<tr>'+x.c.map(function(c){return(th?'<th>':'<td>')+fill(c)+(th?'</th>':'</td>')}).join('')+'</tr>';return}flush();
  if(x.t=='H')note+='<h4>'+fill(x.s)+'</h4>';else if(x.t=='B')note+='<div class="b">'+fill(x.s)+'</div>';else if(x.t=='S')note+='<div>'+fill(x.s)+'</div>';
  else{var n=x.n[0];
   if(g.k=='mc'||tf||g.k=='two'){var ch=tf||x.o.map(function(_,i){return'ABCDEFG'[i]});
    qs+='<div class="qi" role="group"><p class="s">'+x.n.map(function(m){return'<span class="num" id="q'+m+'">'+m+'</span>'}).join('')+esc(x.s)+'</p>'+ch.map(function(c,i){var on=x.n.some(function(m){return U[m]==c}),right=x.n.some(function(m){return P.ans[m].a[0]==c});return'<label class="'+(rev?(right?'y':on?'x':''):'')+'"><input type="'+(g.k=='two'?'checkbox':'radio')+'" name="q'+n+'" '+(g.k=='two'?'data-two="'+x.n.join(',')+'"':'data-n="'+n+'"')+' value="'+c+'"'+(on?' checked':'')+(rev?' disabled':'')+'><span>'+(tf?c:'<b>'+c+'</b>&nbsp; '+esc(x.o[i]))+'</span></label>'}).join('')+'</div>'}
   else qs+='<div class="mt"><span class="num" id="q'+n+'">'+n+'</span><span class="tx">'+esc(x.s)+'</span>'+sel(n)+ca(n)+'</div>'}
 });flush();
 if(note)h+='<div class="nt">'+note+'</div>';h+=qs;
 if(rev)h+=g.r.map(function(n){var a=P.ans[n],ok=okq(P,n,U[n]);return'<div class="ex '+(ok?'y':'x')+'"><b>Câu '+n+': '+esc(a.a.join(' / '))+'</b>'+(ok?' · em làm đúng':' · em '+(U[n]?'chọn “'+esc(U[n])+'”':'bỏ trống'))+'<br>'+esc(a.why)+'<br><button data-go="'+n+'">Xem chỗ này trong bài</button>'+(P.k=='L'?'<button data-hear="'+n+'">Nghe lại chỗ này</button>':'')+'</div>'}).join('');
 return h+'</section>'}).join('')}
function mk(s,rev){s=esc(s);return rev?s.replace(/\{\{([\d,]+):([\s\S]*?)\}\}/g,function(_,n,t){return'<mark data-m=",'+n+',"><sup>'+n+'</sup>'+t+'</mark>'}):plain(s)}
function mm(s){s=Math.max(0,s);return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
/* ===== làm bài Nghe, Đọc ===== */
function exam(T,k,mode,s,all){
 stopAll();var U=s&&s.u||{},parts=T[k],cur=s&&s.c||0,left=s&&s.open&&s.l||(k=='R'?3600:null),rev=mode=='v',tab=0,iv,dead=0,pos=0,wt=null,phase='';
 var step=s&&s.open&&s.pos||[0,0];
 function keep(open){try{localStorage.setItem('dt.u'+T.n+k,JSON.stringify({u:U,c:cur,l:left,m:mode,open:open,pos:step,all:all}))}catch(e){}}
 function bye(){dead=1;clearInterval(iv);clearInterval(wt);hush();window._blk=null}
 stopAll=function(){if(!dead){bye()}stopAll=function(){}};
 function cnt(){return Object.keys(U).filter(function(n){return U[n]}).length}
 function draw(){var P=parts[cur],two=k=='R'||rev;
  app.innerHTML='<div class="exam"><div class="eb"><button id="ex">✕ Thoát</button><span>Đề '+T.n+' · '+SK[k][0]+(rev?' · Lời giải':'')+'</span>'+(rev?'<button id="rs">Điểm</button>':'<span class="tm" id="tm"></span><button id="sb">Nộp bài</button>')+'</div>'+
  (k=='L'?'<div class="au" id="au"></div>':'')+
  (two?'<div class="tabs" role="tablist"><button role="tab" data-tab="0">'+(k=='R'?'Bài đọc':'Lời bài nghe')+'</button><button role="tab" data-tab="1">'+(rev?'Lời giải':'Câu hỏi')+'</button></div>':'')+
  '<div class="panes">'+(two?'<div class="pane" id="p0">'+(k=='R'?TD.ve({id:'dt'+T.n+P.i,t:P.t,src:'IELTS đề '+T.n+' · Bài đọc '+P.i,fd:'de-thi',day:1,thi:mode=='x',ps:P.ps.map(function(p){return{h:mk(p[1],rev),g:plain(p[1]),lb:p[0]!='-'?p[0]:'',sau:rev&&p[2]?'<p class="gist">'+esc(p[2])+'</p>':''}})}):'<div class="scr"><h2>'+esc(P.t)+'</h2>'+P.scr.map(function(x,i){return x.wait?'':'<p><button class="pl" data-pl="'+i+'" aria-label="Nghe câu này">▶</button>'+(x.w?'<span class="who">'+esc(x.w)+':</span>':'')+mk(x.s,1)+'</p>'}).join('')+'</div>')+'</div>':'')+
  '<div class="pane'+(two?'':' solo')+'" id="p1"><h2 style="font-size:20px;margin-bottom:10px">'+(k=='R'?'Reading Passage ':'Part ')+P.i+(k=='L'?'':' · '+esc(P.t))+'</h2>'+qhtml(P,U,rev)+'</div></div>'+
  '<div class="nv"><div class="pt">'+parts.map(function(p,i){return'<button data-part="'+i+'" aria-pressed="'+(i==cur)+'">'+(k=='R'?'Bài ':'Part ')+(i+1)+'</button>'}).join('')+'</div><div class="qs" id="qs"></div></div></div>';
  if(two)setTab(tab);nav();wire();tick();if(k=='L')bar()}
 function setTab(i){tab=i;$$('.tabs button').forEach(function(b){b.setAttribute('aria-selected',b.dataset.tab==i)});$('#p0').classList.toggle('off',i!=0);$('#p1').classList.toggle('off',i!=1)}
 function nav(){var P=parts[cur],ns=Object.keys(P.ans).map(Number).sort(function(a,b){return a-b});$('#qs').innerHTML=ns.map(function(n){return'<button data-q="'+n+'" class="'+(rev?(okq(P,n,U[n])?'y':'x'):U[n]?'a':'')+'">'+n+'</button>'}).join('');
  $$('#qs button').forEach(function(b){b.onclick=function(){if($('.tabs'))setTab(1);$('#q'+b.dataset.q).scrollIntoView({block:'center'})}})}
 function wire(){
  $('#ex').onclick=function(){if(rev){bye();return test(T)}keep(true);bye();test(T)};
  if($('#rs'))$('#rs').onclick=function(){bye();result()};
  if($('#sb'))$('#sb').onclick=function(){var m=40-cnt();if(confirm(m?'Em còn '+m+' câu chưa làm. Nộp bài luôn?':'Nộp bài?'))submit()};
  $$('.tabs button').forEach(function(b){b.onclick=function(){setTab(+b.dataset.tab)}});
  $$('[data-part]').forEach(function(b){b.onclick=function(){cur=+b.dataset.part;tab=0;if(mode=='p'&&k=='L'){hush();clearInterval(wt);phase='';step=[cur,0]}draw()}});
  $$('#p1 [data-n]').forEach(function(e){e.oninput=e.onchange=function(){U[e.dataset.n]=e.value;nav();keep(true)}});
  $$('#p1 [data-two]').forEach(function(e){e.onchange=function(){var ns=e.dataset.two.split(','),ck=$$('#p1 [name='+e.name+']:checked');if(ck.length>ns.length){e.checked=false;return}ns.forEach(function(n,i){U[n]=ck[i]?ck[i].value:''});nav();keep(true)}});
  $$('[data-go]').forEach(function(b){b.onclick=function(){var m=$('mark[data-m*=",'+b.dataset.go+',"]');if(!m)return;$$('mark.on').forEach(function(x){x.classList.remove('on')});setTab(0);m.classList.add('on');TD.den(m);if(!m.closest('.td'))m.scrollIntoView({block:'center'})}});
  $$('[data-hear]').forEach(function(b){b.onclick=function(){var a=parts[cur].scr,i=a.findIndex(function(x){return x.s&&new RegExp('\\{\\{([\\d,]*,)?'+b.dataset.hear+'[,:]').test(x.s)});if(i<0)return;loadA(T.n+''+(cur+1),function(){say(a[i])})}});
  $$('[data-pl]').forEach(function(b){b.onclick=function(){loadA(T.n+''+(cur+1),function(){say(parts[cur].scr[+b.dataset.pl])})}})}
 function tick(){var t=$('#tm');if(!t)return;t.textContent=mode=='p'?'Luyện tập':left==null?'':mm(left);t.classList.toggle('low',left!=null&&left<=300&&mode!='p')}
 /* bài nghe */
 function bar(msg){var a=$('#au');if(!a)return;
  if(rev){a.innerHTML='<span class="st">Bấm ▶ ở từng câu để nghe lại. Chỗ có đáp án được tô vàng.</span><button id="sl">'+(rate==1?'Nghe chậm':'Tốc độ thường')+'</button>';$('#sl').onclick=function(){rate=rate==1?.8:1;au.playbackRate=rate;bar()};return}
  a.innerHTML='<span class="st" id="ms">'+(msg||(phase=='go'?'🔊 Đang phát Part '+(step[0]+1):mode=='p'?'Đọc câu hỏi trước, rồi bấm nghe Part '+(cur+1)+'.':'Đeo tai nghe. Bấm bắt đầu khi em sẵn sàng.'))+'</span>'+(phase==''?'<button class="pri" id="pg">'+(step[1]?'Nghe tiếp':mode=='p'?'Nghe Part '+(cur+1):'Bắt đầu bài nghe')+'</button>':mode=='p'?'<button id="pz">Tạm dừng</button>':'')+(mode=='p'?'<button id="pr">Nghe lại từ đầu</button>':'');
  if($('#pg'))$('#pg').onclick=function(){phase='go';rate=1;bar('Đang tải âm thanh…');loadA(T.n+''+(step[0]+1),function(){if(!dead)next()})};
  if($('#pz'))$('#pz').onclick=function(){hush();clearInterval(wt);phase='';bar()};
  if($('#pr'))$('#pr').onclick=function(){hush();clearInterval(wt);step=[cur,0];phase='go';loadA(T.n+''+(cur+1),function(){if(!dead)next()})}}
 function count(sec,txt,cb){clearInterval(wt);var e=Date.now()+sec*1000;function f(){var r=Math.ceil((e-Date.now())/1000);if(r<=0){clearInterval(wt);cb();return}bar(txt+' '+mm(r))}f();wt=setInterval(f,500)}
 window._blk=function(){phase='';bar('Trình duyệt chặn âm thanh. Em bấm nút để nghe tiếp.')};
 function next(){if(dead||phase!='go')return;var P=parts[step[0]],x=P.scr[step[1]];
  if(!x){if(mode=='p'){phase='';step=[cur,0];bar('Hết Part '+(cur+1)+'. Em có thể nghe lại hoặc sang phần khác.');return}
   if(step[0]==3){left=120;phase='end';bar('Bài nghe đã hết. Em có 2 phút kiểm tra lại đáp án.');return}
   return count(30,'Hết Part '+(step[0]+1)+'. Kiểm tra lại đáp án:',function(){step=[step[0]+1,0];cur=step[0];keep(true);draw();loadA(T.n+''+(step[0]+1),next)})}
  if(step[1]==0&&cur!=step[0]){cur=step[0];draw()}
  if(x.wait){step[1]++;return count(mode=='p'?5:x.wait,'Đọc trước câu '+x.r.replace('-','–')+':',function(){bar();next()})}
  bar();say(x,function(){step[1]++;keep(true);setTimeout(next,x.n?700:350)})}
 function score(){var r=0;parts.forEach(function(P){Object.keys(P.ans).forEach(function(n){if(okq(P,+n,U[n]))r++})});return r}
 function submit(){bye();keep(false);var r=score(),b=band(r,k);st.done[T.n+k]={s:Math.round(r*2.5),b:b,r:r,d:Date.now()};save();result()}
 function result(){var r=score(),b=band(r,k),by={};window.scrollTo(0,0);parts.forEach(function(P){Object.keys(P.ans).forEach(function(n){var a=by[P.ans[n].k]=by[P.ans[n].k]||[0,0];a[1]++;if(okq(P,+n,U[n]))a[0]++})});
  var lo=Object.keys(by).sort(function(x,y){return by[x][0]/by[x][1]-by[y][0]/by[y][1]})[0];
  app.innerHTML=head('Đề '+T.n+' · '+SK[k][0],'Kết quả của em','<button class="back" id="bk">← Đề '+T.n+'</button>')+'<main class="in w res"><div class="over"><span class="big">'+fb(b)+'</span><br>Đúng '+r+'/40 câu · band ước lượng</div><div><h2 style="font-size:20px">Theo phần</h2><div class="ty">'+parts.map(function(P,i){var ns=Object.keys(P.ans);return'<span>'+(k=='R'?'Bài ':'Part ')+(i+1)+': '+esc(P.t)+'</span><b>'+ns.filter(function(n){return okq(P,+n,U[n])}).length+'/'+ns.length+'</b>'}).join('')+'</div></div><div><h2 style="font-size:20px">Theo dạng câu hỏi</h2><div class="ty">'+Object.keys(by).map(function(x){return'<span>'+KN[x]+'</span><b>'+by[x][0]+'/'+by[x][1]+'</b>'}).join('')+'</div></div>'+
  (r<40?'<div class="how"><h2>Nên luyện trước: '+KN[lo]+'</h2><p class="kk">'+HOW[lo]+'</p></div>':'')+'<button class="main" id="rv">Xem lời giải từng câu</button>'+(all&&k!='W'?'<button class="main" id="nx">Thi tiếp '+(k=='L'?'Reading':'Writing')+'</button>':'')+'</main>';
  $('#bk').onclick=function(){test(T)};$('#rv').onclick=function(){exam(T,k,'v',{u:U,c:0})};if($('#nx'))$('#nx').onclick=function(){run(T,k=='L'?'R':'W','x',null,true)}}
 if(!rev&&mode!='p')iv=setInterval(function(){if(left==null||(k=='L'&&phase!='end'))return;left--;tick();if(left%5==0)keep(true);if(left<=0)submit()},1000);
 if(k=='L'&&!(s&&s.open))left=null;if(k=='L'&&mode=='p')step=[cur,step[0]==cur?step[1]:0];
 draw();exam._=submit}
/* ===== Viết ===== */
var CO=['#0c7480','#d93a25','#8a5a00','#5b3fa8','#17713d','#b02a78'];
function chart(D){if(!D)return'';if(D instanceof Array)return D.map(chart).join('');var h=D.t?'<p style="font-weight:700">'+esc(D.t)+'</p>':'';
 function lg(a){return'<div class="lg">'+a.map(function(x,i){return'<span><i style="background:'+CO[i]+'"></i>'+esc(x)+'</span>'}).join('')+'</div>'}
 if(D.k=='svg')return'<div class="ch">'+h+window.DEMAP[D.id]+'</div>';
 if(D.k=='table')return'<div class="ch nt"><div class="sc">'+h+'<table>'+D.r.map(function(r,i){return'<tr>'+r.map(function(c){return i?'<td>'+esc(c)+'</td>':'<th>'+esc(c)+'</th>'}).join('')+'</tr>'}).join('')+'</table></div></div>';
 if(D.k=='pie'){return'<div class="ch">'+h+'<svg viewBox="0 0 '+D.p.length*300+' 300" role="img">'+D.p.map(function(p,j){var a=-Math.PI/2,cx=j*300+150;return p[1].map(function(v,i){var b=a+v/100*2*Math.PI,m=(a+b)/2,r='<path d="M'+cx+' 165L'+(cx+115*Math.cos(a))+' '+(165+115*Math.sin(a))+'A115 115 0 '+(v>50?1:0)+' 1 '+(cx+115*Math.cos(b))+' '+(165+115*Math.sin(b))+'Z" fill="'+CO[i]+'" stroke="#fff" stroke-width="3"/><text x="'+(cx+76*Math.cos(m))+'" y="'+(171+76*Math.sin(m))+'" text-anchor="middle" font-size="17" font-weight="700" style="fill:#fff">'+v+'%</text>';a=b;return r}).join('')+'<text x="'+cx+'" y="26" text-anchor="middle" font-size="20" font-weight="700">'+esc(p[0])+'</text>'}).join('')+'</svg>'+lg(D.s)+'</div>'}
 var W=640,H=360,L=52,B=310,Tp=18,R=W-14,mx=D.max,n=D.x.length,s='',G=D.n||5;
 for(var g=0;g<=G;g++){var y=B-(B-Tp)*g/G;s+='<path d="M'+L+' '+y+'H'+R+'" stroke="#cfdcdb"/><text x="'+(L-8)+'" y="'+(y+5)+'" text-anchor="end" font-size="15">'+Math.round(mx*g/G*10)/10+'</text>'}
 var sw=(R-L)/(D.k=='line'?n-1:n);
 D.x.forEach(function(x,i){s+='<text x="'+(D.k=='line'?L+sw*i-(i==n-1?12:0):L+sw*(i+.5))+'" y="'+(B+24)+'" text-anchor="middle" font-size="15">'+esc(x)+'</text>'});
 D.s.forEach(function(q,j){if(D.k=='line'){s+='<path d="M'+q[1].map(function(v,i){return(L+sw*i)+' '+(B-(B-Tp)*v/mx)}).join('L')+'" fill="none" stroke="'+CO[j]+'" stroke-width="3.5"/>'+q[1].map(function(v,i){return'<circle cx="'+(L+sw*i)+'" cy="'+(B-(B-Tp)*v/mx)+'" r="4.5" fill="'+CO[j]+'"/>'}).join('')}
  else{var bw=sw*.76/D.s.length;q[1].forEach(function(v,i){var hh=(B-Tp)*v/mx,x=L+sw*i+sw*.12+bw*j;s+='<rect x="'+x+'" y="'+(B-hh)+'" width="'+(bw-2)+'" height="'+hh+'" fill="'+CO[j]+'"/><text x="'+(x+bw/2-1)+'" y="'+(B-hh-4)+'" text-anchor="middle" font-size="13">'+v+'</text>'})}});
 return'<div class="ch">'+h+(D.u?'<p class="mut">'+esc(D.u)+'</p>':'')+'<svg viewBox="0 0 '+W+' '+H+'" role="img">'+s+'</svg>'+lg(D.s.map(function(q){return q[0]}))+'</div>'}
function wc(s){return(s.trim().match(/\S+/g)||[]).length}
function wp(P){return'<p class="mut">'+(P.i==1?'You should spend about 20 minutes on this task.':'You should spend about 40 minutes on this task. Write about the following topic:')+'</p><p style="font-weight:700;white-space:pre-line;margin:10px 0">'+esc(P.f.join('\n\n'))+'</p>'+(P.i==1?'<p>Summarise the information by selecting and reporting the main features, and make comparisons where relevant.</p>':'<p>Give reasons for your answer and include any relevant examples from your own knowledge or experience.</p>')+'<p>Write at least '+(P.i==1?150:250)+' words.</p>'+chart(P.D)}
function writing(T,s,all){stopAll();var e=s&&s.e||['',''],left=s&&s.open?s.l:3600,cur=0,iv,tab=0;
 function keep(o){try{localStorage.setItem('dt.u'+T.n+'W',JSON.stringify({e:e,l:left,open:o,m:'x'}))}catch(x){}}
 stopAll=function(){clearInterval(iv);stopAll=function(){}};
 function draw(){var P=T.W[cur];app.innerHTML='<div class="exam"><div class="eb"><button id="ex">✕ Thoát</button><span>Đề '+T.n+' · Writing</span><span class="tm" id="tm">'+mm(left)+'</span><button id="sb">Nộp bài</button></div><div class="tabs"><button data-tab="0">Đề bài</button><button data-tab="1">Bài viết</button></div><div class="panes"><div class="pane" id="p0"><h2>Writing Task '+P.i+'</h2>'+wp(P)+'</div><div class="pane" id="p1"><textarea id="ta" aria-label="Bài viết Task '+P.i+'" spellcheck="false">'+esc(e[cur])+'</textarea><p style="font-weight:700" id="wc"></p></div></div><div class="nv"><div class="pt">'+[0,1].map(function(i){return'<button data-w="'+i+'" aria-pressed="'+(i==cur)+'">Task '+(i+1)+'</button>'}).join('')+'</div></div></div>';
  function f(){$('#wc').textContent='Số từ: '+wc(e[cur])+' / '+(cur?250:150)}f();
  function sT(i){tab=i;$$('.tabs button').forEach(function(b){b.setAttribute('aria-selected',b.dataset.tab==i)});$('#p0').classList.toggle('off',i!=0);$('#p1').classList.toggle('off',i!=1)}sT(tab);
  $$('.tabs button').forEach(function(b){b.onclick=function(){sT(+b.dataset.tab)}});
  $('#ta').oninput=function(){e[cur]=this.value;f();keep(true)};$$('[data-w]').forEach(function(b){b.onclick=function(){cur=+b.dataset.w;tab=0;draw()}});
  $('#ex').onclick=function(){keep(true);stopAll();test(T)};$('#sb').onclick=function(){if(confirm('Nộp bài viết?'))fin()}}
 function fin(){stopAll();keep(false);wRev(T,{e:e})}
 iv=setInterval(function(){left--;var t=$('#tm');if(t){t.textContent=mm(left);t.classList.toggle('low',left<=300)}if(left%10==0)keep(true);if(left<=0)fin()},1000);draw()}
var LV={5:'Có ý nhưng chưa phát triển, lỗi khá nhiều',6:'Đủ ý, mạch lạc vừa phải, còn lỗi nhưng vẫn hiểu',7:'Ý rõ và phát triển tốt, từ và câu đa dạng, ít lỗi',8:'Trả lời rất đầy đủ, tự nhiên, lỗi hiếm'};
var BO=[4,4.5,5,5.5,6,6.5,7,7.5,8,8.5,9];
function crit(id,cs){return'<div class="cr" id="'+id+'">'+cs.map(function(c){return'<label><span><b>'+c[0]+'</b> · '+c[1]+'</span><select><option value="">Chọn band</option>'+[4,5,6,7,8,9].map(function(b){return'<option value="'+b+'">'+b+(LV[b]?' – '+LV[b]:'')+'</option>'}).join('')+'</select></label>'}).join('')+'</div>'}
function avg(id){var v=$$('#'+id+' select').map(function(s){return+s.value});return v.some(function(x){return!x})?null:v.reduce(function(a,b){return a+b},0)/v.length}
function mdl(P){return P.K.map(function(k){return'<div class="how"><h2>'+esc(k[0])+'</h2><p class="kk">'+esc(k[1])+'</p></div>'}).join('')+'<div class="mdl"><h2 style="font-size:20px;margin-bottom:8px">Bài mẫu ('+wc(P.M.join(' ').replace(/\*/g,''))+' từ)</h2>'+P.M.map(function(m){return'<p>'+esc(m).replace(/\*([^*]+)\*/g,'<mark>$1</mark>')+'</p>'}).join('')+'<p class="mut">Phần tô tím là cụm từ đáng học. Đây là một cách trả lời tốt, không phải cách duy nhất.</p></div>'}
function wRev(T,s){stopAll();window.scrollTo(0,0);var C1=['Trả lời đề (Task)','Mạch lạc, chia đoạn','Từ vựng','Ngữ pháp'],D1=['Có overview, đủ điểm chính, số liệu đúng?','Mỗi đoạn một ý, từ nối tự nhiên?','Đa dạng, chính xác, ít lặp?','Có câu phức, ít lỗi?'],D2=['Trả lời hết các phần của đề, quan điểm rõ?','Mỗi đoạn một ý chính, có giải thích và ví dụ?','Đa dạng, đúng ngữ cảnh?','Có câu phức, ít lỗi?'];
 app.innerHTML=head('Đề '+T.n+' · Writing','Phân tích đề, dàn ý, bài mẫu và tự chấm','<button class="back" id="bk">← Đề '+T.n+'</button>')+'<main class="in w">'+T.W.map(function(P,i){return'<section class="res"><h2 style="font-size:25px">Task '+P.i+'</h2><div>'+wp(P)+'</div>'+(s.e[i]?'<div class="sk"><h3>Bài của em <span>'+wc(s.e[i])+' từ</span></h3><p style="white-space:pre-line;color:inherit">'+esc(s.e[i])+'</p>'+(wc(s.e[i])<(i?250:150)?'<p class="warn">Bài thiếu từ so với yêu cầu, thi thật sẽ bị trừ điểm.</p>':'')+'</div>':'')+mdl(P)+'<div class="sk"><h3>Tự chấm Task '+P.i+'</h3>'+crit('c'+i,C1.map(function(c,j){return[c,(i?D2:D1)[j]]}))+'</div></section>'}).join('')+'<button class="main" id="sv">Lưu điểm Writing</button><p class="mut" id="sm">Máy không chấm được bài viết. Em tự chấm theo 4 tiêu chí, tốt nhất là nhờ thầy cô chấm lại. Task 2 tính gấp đôi Task 1.</p></main>';
 $('#bk').onclick=function(){test(T)};$('#sv').onclick=function(){var a=avg('c0'),b=avg('c1');if(a==null||b==null){$('#sm').textContent='Em chọn band cho đủ 8 tiêu chí rồi bấm lưu.';return}var w=rd((a+2*b)/3);st.done[T.n+'W']={s:Math.round(w/9*100),b:w,d:Date.now()};save();$('#sm').textContent='Đã lưu. Writing của em: '+fb(w)}}
/* ===== Nói ===== */
function speaking(T){stopAll();var Q=[],i=0,rec=null,ck=[],out=[],iv,sm=null;
 T.S.forEach(function(P){if(P.i==2)Q.push({p:2,P:P});else P.q.forEach(function(q){Q.push({p:P.i,q:q})})});
 function off(){clearInterval(iv);hush();if(rec&&rec.state!='inactive')rec.stop();rec=null}
 stopAll=function(){off();if(sm)sm.getTracks().forEach(function(t){t.stop()});stopAll=function(){}};
 function clk(sec,cb){clearInterval(iv);var e=Date.now()+sec*1000;function f(){var r=Math.ceil((e-Date.now())/1000),c=$('#ck');if(c)c.textContent=mm(r);if(r<=0){clearInterval(iv);cb&&cb()}}f();iv=setInterval(f,300)}
 function record(){if(!sm||!window.MediaRecorder)return;var c=[],n=i;try{rec=new MediaRecorder(sm);rec.ondataavailable=function(e){c.push(e.data)};rec.onstop=function(){out[n]=URL.createObjectURL(new Blob(c,{type:c[0]&&c[0].type}))};rec.start()}catch(e){rec=null}}
 function fr(h,b){app.innerHTML='<div class="wrap"><div class="top"><div class="in"><div class="row"><button id="ex">✕ Thoát</button><span class="t">Đề '+T.n+' · Speaking</span><span class="t" style="flex:none">'+Math.min(i+1,Q.length)+'/'+Q.length+'</span></div></div></div><div class="body in">'+h+'</div><div class="foot"><div class="in">'+b+'</div></div></div>';$('#ex').onclick=function(){stopAll();test(T)}}
 function show(){off();if(i>=Q.length){stopAll();return sRev(T,out,Q)}var x=Q[i];
  if(x.p==2){var P=x.P;fr('<p class="kind">Part 2 · Nói một mình 1–2 phút</p>'+cue(P)+'<p>Em có 1 phút chuẩn bị. Ghi vài từ khóa ra giấy, đừng viết cả câu.</p><p class="clock" id="ck"></p><p class="mut" id="ph">Chuẩn bị</p>','<button class="main" id="c">Bắt đầu nói luôn</button>');
   var talk=function(){$('#ph').textContent='Đang nói. Cố nói đủ 2 phút.';$('#c').textContent='Em nói xong';$('#c').onclick=go;record();clk(120,go)};clk(60,talk);$('#c').onclick=talk;return}
  fr('<p class="kind">Part '+x.p+' · '+(x.p==1?'Trả lời 2–3 câu':'Trả lời 4–6 câu, có lý do và ví dụ')+'</p><p class="q">'+esc(x.q[0])+'</p><div class="tools"><button id="ag">Nghe lại câu hỏi</button></div><p class="clock" id="ck"></p>','<button class="main" id="c">Câu tiếp theo</button>');
  var y={v:'m',s:x.q[0]},f=function(){record();clk(x.p==1?30:60)};loadA(T.n+'5',function(){say(y,f)});$('#ag').onclick=function(){say(y)};$('#c').onclick=go}
 function go(){off();i++;show()}
 fr('<p class="kind">Speaking · 11–14 phút</p><p class="q">Giám khảo sẽ hỏi, em trả lời thành tiếng.</p><div class="np">Part 1: hỏi về bản thân và chủ đề quen thuộc.<br>Part 2: nói theo thẻ gợi ý, chuẩn bị 1 phút, nói 1–2 phút.<br>Part 3: thảo luận sâu hơn về chủ đề Part 2.</div><p class="mut">Nếu em cho phép dùng micro, bài nói được thu lại để em nghe sau khi thi. Bản thu chỉ nằm trên máy của em, thoát trang là mất.</p>','<button class="main" id="a">Bắt đầu và thu âm</button><button id="b">Bắt đầu, không thu âm</button>');
 $('#b').onclick=show;$('#a').onclick=function(){if(!navigator.mediaDevices)return show();navigator.mediaDevices.getUserMedia({audio:true}).then(function(m){sm=m;show()},show)}}
function cue(P){return'<div class="cue"><b>'+esc(P.f[0])+'</b><span>You should say:</span><ul>'+P.f[1].split(';').map(function(x){return'<li>'+esc(x)+'</li>'}).join('')+'</ul></div>'}
function sRev(T,out,Q){stopAll();window.scrollTo(0,0);var n=0;function au1(){var u=out[n++];return u?'<audio controls src="'+u+'" style="width:100%"></audio>':''}
 app.innerHTML=head('Đề '+T.n+' · Speaking','Câu trả lời mẫu, cách phát triển ý và tự chấm','<button class="back" id="bk">← Đề '+T.n+'</button>')+'<main class="in w">'+T.S.map(function(P){return'<section class="res"><h2 style="font-size:25px">Part '+P.i+(P.i==2?'':' · '+esc(P.t))+'</h2>'+(P.i==2?cue(P)+au1()+mdl(P):P.K.map(function(k){return'<div class="how"><h2>'+esc(k[0])+'</h2><p class="kk">'+esc(k[1])+'</p></div>'}).join('')+P.q.map(function(q){return'<div class="sk"><h3>'+esc(q[0])+'</h3>'+au1()+'<p style="color:inherit">'+esc(q[1]).replace(/\*([^*]+)\*/g,'<mark>$1</mark>')+'</p></div>'}).join(''))+'</section>'}).join('')+'<div class="sk"><h3>Tự chấm bài nói</h3>'+crit('cs',[['Trôi chảy, mạch lạc','Nói liền, ít ngập ngừng, có từ nối?'],['Từ vựng','Đủ để nói về chủ đề, có cụm từ tự nhiên?'],['Ngữ pháp','Có câu phức, đúng thì?'],['Phát âm','Rõ, có trọng âm, dễ nghe?']])+'</div><button class="main" id="sv">Lưu điểm Speaking</button><p class="mut" id="sm">Nghe lại bản thu rồi chấm thật lòng. Có thầy cô nghe cùng thì càng tốt.</p></main>';
 $('#bk').onclick=function(){test(T)};$('#sv').onclick=function(){var a=avg('cs');if(a==null){$('#sm').textContent='Em chọn band cho đủ 4 tiêu chí rồi bấm lưu.';return}a=rd(a);st.done[T.n+'S']={s:Math.round(a/9*100),b:a,d:Date.now()};save();$('#sm').textContent='Đã lưu. Speaking của em: '+fb(a)}}
/* cho công cụ tạo âm thanh và kiểm tra */
window.THI={TS:TS,exam:exam,home:home,test:test,okq:okq,plain:plain,wRev:wRev,sRev:sRev,writing:writing,speaking:speaking,band:band,sounds:function(){var O={};TS.forEach(function(T){T.L.forEach(function(P){O[T.n+''+P.i]=P.scr.filter(function(x){return x.s}).map(key)});O[T.n+'5']=[].concat.apply([],T.S.filter(function(P){return P.i!=2}).map(function(P){return P.q.map(function(q){return'm|'+q[0]})}))});return O}};
home();
})();
