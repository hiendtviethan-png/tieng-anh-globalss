/* Bộ máy học chung cho mục Giao tiếp và Ngữ pháp.
   Mỗi mục khai báo window.KHOA = {key, title, sub, tips, levels:[{h, sub, lessons:[{id, no, title, sub, time, pks:[số gói âm thanh], items:function(){return [...]}}]}]}
   Các dạng bài (t): learn, dlg, choose, sit, type, rw, order, listen, say; thêm cho IELTS: pq (bài nghe / bài đọc dài có câu hỏi), essay (viết bài), speak (nói theo câu hỏi giám khảo). */
(function(){
'use strict';
var K=window.KHOA,app=document.getElementById('app'),st;
window.AUD=window.AUD||{};
try{st=JSON.parse(localStorage.getItem(K.key))||{}}catch(e){st={}}
st.done=st.done||{};
function save(){try{localStorage.setItem(K.key,JSON.stringify(st))}catch(e){}}
function $(s){return app.querySelector(s)}
function $$(s){return Array.prototype.slice.call(app.querySelectorAll(s))}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function plain(s){return String(s).replace(/\*/g,'')}
function hl(s){return esc(s).replace(/\*([^*]+)\*/g,'<mark>$1</mark>')}
function mix(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
var SPK='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
/* công thức: [từ khóa], S V adj ... tự tô; | hoặc ≠ là dấu chọn */
var SLOT=/^(S|V|V1|V2|V3|V3\/ed|V-ed|V-ed\/V2|V-ing|V3\/ed|O|N|adj|adv|sb|sth|to|V\(nguyên|thể\)|Wh-word|Ving|clause|mệnh|đề|thời|gian|place|time|number|tên|nơi|chốn|giờ|món|đồ|uống|việc|người|nghề|năm|ngày|số|tiền|tiếng|lượng)$/;
function fm(f){
 var out=[],re=/\[([^\]]+)\]|\(([^)]*)\)|(≠|\/|\+|=|…)|([^\s\[\]()]+)/g,m;
 while((m=re.exec(f))){
  if(m[1])out.push('<span class="kw">'+esc(m[1])+'</span>');
  else if(m[2]!=null)out.push('<span class="pl">(</span>'+fm(m[2])+'<span class="pl">)</span>');
  else if(m[3])out.push('<span class="'+(m[3]=='≠'||m[3]=='='?'or':'pl')+'">'+esc(m[3])+'</span>');
  else out.push(SLOT.test(m[4])||/^(V|N|S|O)[0-9\-\/a-z]*$/.test(m[4])||/^(to|adj|adv|sb|sth)\b/.test(m[4])?'<span class="sl">'+esc(m[4])+'</span>':'<span>'+esc(m[4])+'</span>');
 }
 return out.join(' ');
}
/* sửa ký tự gõ nhầm trong It's, I'm, don't; giống chung/tieu-hoc.js */
var DP=/[\u2018-\u201b\u2032\u2035\u00b4\u0060\u02b9-\u02cb\u02ee\u05f3\ua78b\ua78c\uff07\u02bc\u055a\u07f4]/g,LI=/(^|[^\w'])(?:[lL|](?=[bcdfghjkmnpqrstvwxz'](?!\.)|ll\b|T\b|[^\w'|]|$)|1(?=t'?s?\b|'(?:m|ll|ve|d)\b|(?:m|ve|ll) [a-z]))/g;
function sua(s){return s.replace(DP,"'").replace(/'{2,}/g,"'").replace(LI,'$1I').replace(/([a-z])\s?(?:[^\w\s'.\-–—]|_)\s?(s|re|ll|ve|m|t|d)(?![\w'])/gi,"$1'$2").replace(/\b(i)[.\-–](m|d|ll|ve)(?![\w'.])/gi,"$1'$2").replace(/\b(it|he|she|that|what|where|who|there|let|how|name|they|we|you)[.\-–](s|re|ll|ve|d)(?![\w'.])/gi,"$1'$2").replace(/n[.\-–]t(?![\w'])/gi,"n't").replace(/\b(do|does|did|is|are|was|were|could|should|would|has|have|had|must|need|might|ca|wo)'nt\b/gi,"$1n't").replace(/\bi'am\b/gi,'I am').replace(/([a-z])\.(s|re|ll|ve)(?![\w'])/g,"$1'$2")
 .replace(/\b(it|he|she|that|what|where|who|there|let|how|name) s(?![\w'])/gi,"$1's").replace(/\b(they|we|you) re(?![\w'])/gi,"$1're").replace(/\b(i|you|he|she|it|we|they) (ll|ve|d)(?![\w'])/gi,"$1'$2").replace(/\bi m(?![\w'])/gi,"I'm").replace(/\b(do|does|did|is|are|was|were|could|should|would|has|have|had|must|need|might)n t(?![\w'])/gi,"$1n't").replace(/\b(can|won) t(?![\w'])/gi,"$1't")}
/* chuẩn hóa câu trả lời */
function norm(s){
 s=sua(String(s)).toLowerCase().replace(/\*/g,'');
 s=s.replace(/\bcan't\b/g,'cannot').replace(/\bcan not\b/g,'cannot').replace(/\bwon't\b/g,'will not').replace(/\bshan't\b/g,'shall not').replace(/n't\b/g,' not')
  .replace(/\bi'm\b/g,'i am').replace(/'re\b/g,' are').replace(/'ve\b/g,' have').replace(/'ll\b/g,' will').replace(/\bit's\b/g,'it is').replace(/\bthat's\b/g,'that is').replace(/\bthere's\b/g,'there is').replace(/\b(what|he|she|where|who|how|when|here|name)'s\b/g,'$1 is').replace(/\blet's\b/g,'let us').replace(/'d better\b/g,' had better').replace(/'d\b/g,' would');
 return s.replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim();
}
function tho(s){return sua(plain(s)).toLowerCase().replace(/'/g,'').replace(/[^a-z0-9]+/g,' ').trim()}
/* thiếu dấu ’ vẫn đúng, trừ câu đang hỏi chính từ đó (its, it’s, were, we’re) */
function same(x,list){var n=norm(x);return list.some(function(a){return norm(a)==n||tho(a)==tho(x)&&!/^(it'?s|we'?re|we'?ll|i'?ll|she'?ll|he'?ll|who'?s|whose|they'?re|you'?re|your)$/i.test(sua(a).replace(/[^\w']/g,''))})}
/* âm thanh */
var cur=null;
function stop(){if(cur){try{cur.pause()}catch(e){}cur=null}if(window.speechSynthesis)speechSynthesis.cancel();$$('.snd.on,.ln.on').forEach(function(x){x.classList.remove('on')})}
function speak(t,v,slow,done){
 stop();t=plain(t).trim();var k=(v||'')+'|'+t,d=AUD[k];
 if(d){var a=new Audio('data:audio/mpeg;base64,'+d);cur=a;a.playbackRate=slow?.75:1;a.onended=function(){if(cur===a){cur=null;done&&done()}};a.onerror=function(){done&&done()};a.play().catch(function(){done&&done()});return}
 if(window.speechSynthesis){var u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=slow?.7:.9;var vs=speechSynthesis.getVoices().filter(function(x){return/^en(-|_)GB/i.test(x.lang)});if(vs.length)u.voice=vs[0];u.onend=function(){done&&done()};speechSynthesis.speak(u)}else done&&done();
}
function sndBtn(t,v){return'<button class="snd" data-t="'+esc(plain(t))+'" data-v="'+(v||'')+'" aria-label="Nghe">'+SPK+'</button>'}
function wireSnd(){$$('.snd[data-t]').forEach(function(b){b.onclick=function(e){e.stopPropagation();var on=b.classList.contains('on');stop();if(on)return;b.classList.add('on');speak(b.dataset.t,b.dataset.v,false,function(){b.classList.remove('on')})}})}
var loaded={};
function loadPacks(ps,cb){
 var left=(ps||[]).filter(function(n){return!loaded[n]});if(!left.length)return cb();
 var c=left.length,t=setTimeout(fin,15000),f=0;function fin(){if(f)return;f=1;clearTimeout(t);cb()}
 left.forEach(function(n){var s=document.createElement('script');s.src='am-thanh/u'+(n<10?'0':'')+n+'.js';s.onload=s.onerror=function(){loaded[n]=1;if(--c==0)fin()};document.head.appendChild(s)});
}
/* trang chủ */
function all(){var a=[];K.levels.forEach(function(L){a=a.concat(L.lessons)});return a}
function home(){
 stop();var A=all(),d=A.filter(function(l){return st.done[l.id]}).length,nx=A.filter(function(l){return!st.done[l.id]&&!(K.skip&&K.skip(l))})[0]||A.filter(function(l){return!st.done[l.id]})[0];
 var h='<header class="hero"><div class="in"><a class="back" href="'+(K.back||'../index.html')+'">← Trang chính</a><h1>'+K.title+'</h1><p>'+K.sub+'</p><div class="prog"><div class="bar"><u style="width:'+Math.round(d*100/A.length)+'%"></u></div><span>'+d+'/'+A.length+' buổi</span></div></div></header><main class="in">';
 if(nx)h+='<button class="go" id="nx"><small>'+(d?'Học tiếp':'Bắt đầu')+' · '+nx.when+'</small><b>'+nx.title+'</b><small>'+nx.sub+' · '+nx.time+'</small></button>';
 else h+='<div class="box"><b>Em đã học hết lộ trình. Giỏi quá!</b>Em có thể chọn bất kỳ buổi nào để ôn lại.</div>';
 if(K.top)h+=K.top();
 h+='<label class="opt"><input type="checkbox" id="vi" '+(st.vi?'checked':'')+'> Luôn hiện nghĩa tiếng Việt</label>';
 K.levels.forEach(function(L,li){
  h+='<section class="lv"><h2>'+L.h+'<span>'+L.sub+'</span></h2><div class="ls">';
  L.lessons.forEach(function(l){var r=st.done[l.id];h+='<button class="l'+(r?' ok':'')+(l===nx?' now':'')+'" data-l="'+l.id+'"><span class="n">'+(r?'✓':l.no)+'</span><span><b>'+l.title+'</b><small>'+l.when+' · '+l.sub+'</small></span><i>'+(r?r.s+'%':l.time)+'</i></button>'});
  h+='</div></section>';
 });
 h+='<section class="how"><h2>Cách học</h2><ul>'+K.tips.map(function(t){return'<li>'+t+'</li>'}).join('')+'</ul></section></main>';
 app.innerHTML=h;scrollTo(0,0);
 if(nx)$('#nx').onclick=function(){start(nx)};
 $('#vi').onchange=function(){st.vi=this.checked;save()};
 $$('[data-l]').forEach(function(b){b.onclick=function(){start(A.filter(function(l){return l.id==b.dataset.l})[0])}});
 if(K.after)K.after();
}
/* buổi học */
var L,Q,qi,sc,wrong,again;
function start(l){
 L=l;Q=l.items();qi=0;sc={ok:0,n:0};wrong=[];again=false;
 app.innerHTML='<div class="body in"><p class="mut">Đang mở bài học…</p></div>';
 loadPacks(l.pks,function(){show()});
}
function frame(kind){
 app.innerHTML='<div class="wrap"><div class="top"><div class="in"><div class="row"><button id="x">✕ Thoát</button><span class="t">'+L.title+'</span><span style="width:70px;text-align:right;font-size:15px;font-weight:700">'+Math.min(qi+1,Q.length)+'/'+Q.length+'</span></div><div class="bar" style="background:#ffffff90"><u style="width:'+Math.round(qi*100/Q.length)+'%"></u></div></div></div><div class="body in" id="b"></div><div class="foot" id="f"><div class="in" id="fi"></div></div></div>';
 $('#x').onclick=function(){if(qi<2||confirm('Em muốn dừng buổi học này? Kết quả buổi này chưa được lưu.'))home()};
 scrollTo(0,0);return $('#b');
}
function foot(h,c){$('#f').className='foot '+(c||'');$('#fi').innerHTML=h}
function cont(lbl){foot('<button class="main" id="c">'+(lbl||'Tiếp tục')+'</button>');$('#c').onclick=next}
function next(){stop();qi++;if(qi>=Q.length&&wrong.length&&!again){again=true;Q=Q.concat([{t:'note',h:'Ôn lại câu sai',p:'Em làm lại '+wrong.length+' câu vừa sai. Lần này không tính điểm.'}],wrong.map(function(x){var y=Object.assign({},x);y.re=1;return y}))}if(qi>=Q.length)return done();show()}
var tick=null;function untick(){if(tick){clearInterval(tick);tick=null}}
function show(){untick();var it=Q[qi],b=frame();R[it.t](it,b)}
function tools(it,after){
 var h='<div class="tools">';
 if(it.vi)h+='<button data-tg="vi" aria-pressed="'+(st.vi?'true':'false')+'">Dịch tiếng Việt</button>';
 if(it.hint||it.why)h+='<button data-tg="hx" aria-pressed="false">Giải thích</button>';
 return h+'</div><p class="vi'+(st.vi?'':' hide')+'" id="tvi">'+(it.vi?esc(it.vi):'')+'</p><div class="box hide" id="thx"></div>';
}
function wireTools(it){
 var v=$('[data-tg=vi]'),x=$('[data-tg=hx]');
 if(v)v.onclick=function(){var on=v.getAttribute('aria-pressed')!='true';v.setAttribute('aria-pressed',on);$('#tvi').classList.toggle('hide',!on)};
 if(x)x.onclick=function(){var on=x.getAttribute('aria-pressed')!='true';x.setAttribute('aria-pressed',on);fillHx(it);$('#thx').classList.toggle('hide',!on)};
}
function fillHx(it){var b=$('#thx');if(!b)return;b.innerHTML=it._done&&it.why?'<b>Giải thích</b>'+esc(it.why)+(it.hint?'<span class="mut">'+esc(it.hint)+'</span>':''):'<b>Gợi ý</b>'+esc(it.hint||'Em đọc kỹ câu và nhớ lại cấu trúc vừa học.')}
function score(it,ok){if(it.re)return;sc.n++;if(ok)sc.ok++;else wrong.push(it)}
function verdict(ok,it,ans){
 it._done=1;fillHx(it);var x=$('[data-tg=hx]');
 var h='<p>'+(ok?'<b>Đúng rồi!</b> ':'<b>Chưa đúng.</b> Đáp án: <b>'+esc(ans)+'</b>')+'</p>';
 if(!ok&&it.why)h+='<p class="mut" style="margin:0">'+esc(it.why)+'</p>';
 foot(h+'<button class="main" id="c">Tiếp tục</button>',ok?'ok':'bad');$('#c').onclick=next;
 if(it.full)speak(it.full,it.v);
 if(it.full&&!$('#ag')){var t=$('.tools');if(t){t.insertAdjacentHTML('beforeend','<button id="ag">Nghe cả câu</button>');$('#ag').onclick=function(){speak(it.full,it.v)}}}
 if(ok&&x&&x.getAttribute('aria-pressed')=='true')$('#thx').classList.remove('hide');
}
function head(it,def){return'<p class="kind">'+(it.re?'Làm lại · ':'')+esc(it.kind||def)+'</p>'}
function gapped(q){return hl(q).replace(/_{2,}/g,'<span class="gap">?</span>')}
var R={
 note:function(it,b){b.innerHTML=(it.kind?head(it,''):'')+'<p class="q">'+esc(it.h)+'</p><div class="np">'+hl(it.p).replace(/\n/g,'<br>')+'</div>';cont(it.btn||'Bắt đầu')},
 learn:function(it,b){
  b.innerHTML=head(it,'Cấu trúc')+'<div class="fm">'+(it.f?'<div class="f">'+fm(it.f)+'</div>':'')+'<div class="m">'+esc(it.m)+'</div></div>'+
   (it.x?'<div class="tools"><button data-tg="hx2" aria-pressed="false">Giải thích</button><button data-tg="vi2" aria-pressed="'+(st.vi?'true':'false')+'">Dịch tiếng Việt</button></div><div class="box hide" id="hx2">'+esc(it.x).replace(/\n/g,'<br>')+'</div>':'<div class="tools"><button data-tg="vi2" aria-pressed="'+(st.vi?'true':'false')+'">Dịch tiếng Việt</button></div>')+
   '<p class="mut">Ví dụ: bấm loa để nghe, đọc to theo.</p><div class="exs">'+it.ex.map(function(e){return'<div class="ex">'+sndBtn(e[0],it.v)+'<span class="en">'+hl(e[0])+'</span><span class="vi'+(st.vi?'':' hide')+'">'+esc(e[1])+'</span></div>'}).join('')+'</div>';
  wireSnd();
  var a=$('[data-tg=hx2]');if(a)a.onclick=function(){var on=a.getAttribute('aria-pressed')!='true';a.setAttribute('aria-pressed',on);$('#hx2').classList.toggle('hide',!on)};
  var v=$('[data-tg=vi2]');v.onclick=function(){var on=v.getAttribute('aria-pressed')!='true';v.setAttribute('aria-pressed',on);$$('.ex .vi').forEach(function(x){x.classList.toggle('hide',!on)})};
  cont('Em hiểu rồi');
 },
 dlg:function(it,b){
  b.innerHTML=head(it,'Hội thoại')+'<p class="q">'+esc(it.h)+'</p><div class="tools"><button id="pa">Nghe cả bài</button><button data-tg="vi3" aria-pressed="'+(st.vi?'true':'false')+'">Dịch tiếng Việt</button></div><div class="dl">'+
   it.lines.map(function(l,i){return'<button class="ln'+(i%2?' b':'')+'" data-i="'+i+'"><span class="sp">'+esc(l[0])+'</span><span class="en">'+hl(l[1])+'</span><span class="vi'+(st.vi?'':' hide')+'">'+esc(l[2])+'</span></button>'}).join('')+'</div><p class="mut">Bấm từng câu để nghe. Nghe cả bài 2 lần, lần sau đọc to theo.</p>';
  $$('.ln').forEach(function(x){x.onclick=function(){var l=it.lines[+x.dataset.i];stop();x.classList.add('on');speak(l[1],l[3],false,function(){x.classList.remove('on')})}});
  $('#pa').onclick=function(){var i=0;stop();(function go(){if(i>=it.lines.length)return;var x=$$('.ln')[i];$$('.ln').forEach(function(z){z.classList.remove('on')});if(!x)return;x.classList.add('on');x.scrollIntoView({block:'nearest'});var l=it.lines[i++];speak(l[1],l[3],false,function(){setTimeout(go,350)})})()};
  var v=$('[data-tg=vi3]');v.onclick=function(){var on=v.getAttribute('aria-pressed')!='true';v.setAttribute('aria-pressed',on);$$('.ln .vi').forEach(function(x){x.classList.toggle('hide',!on)})};
  cont('Em nghe xong rồi');
 },
 choose:function(it,b){
  var opts=mix(it.o.map(function(x,i){return{x:x,i:i}}));
  b.innerHTML=head(it,'Chọn đáp án đúng')+(it.ctx?'<p class="mut">'+esc(it.ctx)+'</p>':'')+'<p class="sent">'+gapped(it.q)+'</p>'+tools(it)+'<div class="ops'+(it.one?' one':'')+'">'+opts.map(function(o){return'<button data-i="'+o.i+'">'+esc(o.x)+'</button>'}).join('')+'</div>';
  wireTools(it);foot('<p class="mut" style="margin:0">Chọn một đáp án. Bấm “Giải thích” nếu cần gợi ý.</p>');
  $$('.ops button').forEach(function(x){x.onclick=function(){var ok=x.dataset.i=='0';score(it,ok);$$('.ops button').forEach(function(z){z.disabled=true;if(z.dataset.i=='0')z.classList.add('y')});if(!ok)x.classList.add('n');verdict(ok,it,it.o[0])}});
 },
 sit:function(it,b){it.one=1;R.choose(it,b);$('.kind').textContent=(it.re?'Làm lại · ':'')+(it.kind||'Em sẽ nói gì?')},
 listen:function(it,b){
  var opts=mix(it.o.map(function(x,i){return{x:x,i:i}}));
  b.innerHTML=head(it,'Nghe và chọn nghĩa')+'<div class="tools"><button id="p1">Nghe</button><button id="p2">Nghe chậm</button></div><div class="ops one">'+opts.map(function(o){return'<button data-i="'+o.i+'">'+esc(o.x)+'</button>'}).join('')+'</div><p class="big hide" id="tx">'+hl(it.s)+'</p>';
  $('#p1').onclick=function(){speak(it.s,it.v)};$('#p2').onclick=function(){speak(it.s,it.v,true)};setTimeout(function(){speak(it.s,it.v)},300);
  foot('<p class="mut" style="margin:0">Nghe câu tiếng Anh rồi chọn nghĩa đúng.</p>');
  $$('.ops button').forEach(function(x){x.onclick=function(){var ok=x.dataset.i=='0';score(it,ok);$$('.ops button').forEach(function(z){z.disabled=true;if(z.dataset.i=='0')z.classList.add('y')});if(!ok)x.classList.add('n');$('#tx').classList.remove('hide');it._done=1;foot('<p>'+(ok?'<b>Đúng rồi!</b>':'<b>Chưa đúng.</b> Câu này nghĩa là: <b>'+esc(it.o[0])+'</b>')+'</p><button class="main" id="c">Tiếp tục</button>',ok?'ok':'bad');$('#c').onclick=next}});
 },
 type:function(it,b){
  b.innerHTML=head(it,'Điền vào chỗ trống')+'<p class="sent">'+gapped(it.q)+'</p>'+tools(it)+'<label class="mut" for="in">Em gõ phần còn thiếu:</label><input class="t" id="in" autocomplete="off" autocapitalize="off" spellcheck="false">';
  wireTools(it);check(it,function(){return $('#in').value},function(v){return same(v,it.a)||same(it.q.replace(/_{2,}/,v),it.a.map(function(a){return it.q.replace(/_{2,}/,a)}))},it.a[0]);
 },
 rw:function(it,b){
  b.innerHTML=head(it,'Viết lại câu, giữ nguyên nghĩa')+'<p class="orig">'+hl(it.q)+'</p>'+tools(it)+'<label class="mut" for="in">Em viết tiếp câu bắt đầu bằng:</label><p class="start">'+esc(it.s)+' …</p><input class="t" id="in" autocomplete="off" autocapitalize="off" spellcheck="false">';
  wireTools(it);check(it,function(){return it.s+' '+$('#in').value},function(v){return same(v,it.a)},it.a[0]);
 },
 order:function(it,b){
  var w=it.c,sh=mix(w.map(function(x,i){return i})),out=[];if(w.length>2&&sh.join()==w.map(function(x,i){return i}).join())sh.reverse();
  b.innerHTML=head(it,'Sắp xếp thành câu đúng')+tools(it)+'<div class="tray" aria-label="Câu của em"></div><div class="tiles"></div>';wireTools(it);
  function r(){$('.tray').innerHTML=out.map(function(i){return'<button data-o="'+i+'">'+esc(w[i])+'</button>'}).join('');$('.tiles').innerHTML=sh.filter(function(i){return out.indexOf(i)<0}).map(function(i){return'<button data-a="'+i+'">'+esc(w[i])+'</button>'}).join('');
   $$('[data-o]').forEach(function(x){x.onclick=function(){out.splice(out.indexOf(+x.dataset.o),1);r()}});$$('[data-a]').forEach(function(x){x.onclick=function(){out.push(+x.dataset.a);r()}});
   foot('<button class="main" id="c" '+(out.length<w.length?'disabled':'')+'>Kiểm tra</button>');$('#c').onclick=function(){var v=out.map(function(i){return w[i]}).join(' '),ok=same(v,it.a);score(it,ok);$$('.tray button,.tiles button').forEach(function(z){z.disabled=true});verdict(ok,it,it.a[0])}}
  r();
 },
 say:function(it,b){
  b.innerHTML=head(it,'Luyện nói')+(it.p?'<p class="q">'+esc(it.p)+'</p>':'')+'<p class="big">'+hl(it.s)+'</p><p class="vi'+(st.vi||it.p?'':' hide')+'">'+esc(it.vi||'')+'</p>'+
   '<div class="rec"><button id="p1">Nghe mẫu</button><button id="p2">Nghe chậm</button><button class="r" id="rc">Bấm để nói</button><button id="me" disabled>Nghe lại giọng em</button></div><p class="heard mut" id="hd">Nghe mẫu, rồi bấm “Bấm để nói” và đọc to câu trên. Bấm lần nữa để dừng.</p>';
  $('#p1').onclick=function(){speak(it.s,it.v)};$('#p2').onclick=function(){speak(it.s,it.v,true)};setTimeout(function(){speak(it.s,it.v)},300);
  wireRec(it);cont('Em nói được rồi');
 },
 /* IELTS: một câu hỏi gắn với bài nghe (lines) hoặc bài đọc (text) */
 pq:function(it,b){
  var nghe=!!it.lines,h=head(it,nghe?'Listening':'Reading');
  if(nghe)h+='<div class="psg nghe"><p class="mut">'+esc(it.title||'Bài nghe')+'</p><div class="tools"><button id="pa">Nghe bài</button><button id="ps">Nghe chậm</button><button id="pt" disabled>Xem lời bài nghe</button></div><div class="dl hide" id="tr">'+it.lines.map(function(l,i){return'<button class="ln'+(i%2?' b':'')+'" data-i="'+i+'"><span class="sp">'+esc(l[0])+'</span><span class="en">'+hl(l[1])+'</span><span class="vi'+(st.vi?'':' hide')+'">'+esc(l[2]||'')+'</span></button>'}).join('')+'</div></div>';
  else h+='<details class="psg" open><summary>'+esc(it.title||'Bài đọc')+'</summary><div class="tools"><button data-tg="pv" aria-pressed="'+(st.vi?'true':'false')+'">Dịch bài đọc</button></div>'+it.text.map(function(p){return'<p class="pp">'+hl(p[0])+'</p><p class="vi pv'+(st.vi?'':' hide')+'">'+esc(p[1]||'')+'</p>'}).join('')+'</details>';
  var tf=it.o&&it.fixed,opts=it.o?(tf?it.o.map(function(x,i){return{x:x,i:i}}).sort(function(a,c){return it.order.indexOf(a.x)-it.order.indexOf(c.x)}):mix(it.o.map(function(x,i){return{x:x,i:i}}))):null;
  h+='<p class="sent">'+gapped(it.q)+'</p>'+tools(it);
  h+=opts?'<div class="ops'+(it.one||tf?' one':'')+'">'+opts.map(function(o){return'<button data-i="'+o.i+'">'+esc(o.x)+'</button>'}).join('')+'</div>':'<label class="mut" for="in">Em gõ đáp án (tối đa '+(it.max||3)+' từ):</label><input class="t" id="in" autocomplete="off" autocapitalize="off" spellcheck="false">';
  b.innerHTML=h;wireTools(it);
  function play(slow){var i=0;stop();(function go(){if(i>=it.lines.length)return;var l=it.lines[i++];speak(l[1],l[3],slow,function(){setTimeout(go,slow?500:300)})})()}
  if(nghe){$('#pa').onclick=function(){play(false)};$('#ps').onclick=function(){play(true)};if(it.auto)setTimeout(function(){play(false)},400);
   $('#pt').onclick=function(){$('#tr').classList.toggle('hide')};
   $$('#tr .ln').forEach(function(x){x.onclick=function(){var l=it.lines[+x.dataset.i];stop();x.classList.add('on');speak(l[1],l[3],false,function(){x.classList.remove('on')})}})}
  else{var v=$('[data-tg=pv]');v.onclick=function(){var on=v.getAttribute('aria-pressed')!='true';v.setAttribute('aria-pressed',on);$$('.pv').forEach(function(x){x.classList.toggle('hide',!on)})}}
  function fin(){if(nghe){$('#pt').disabled=false}}
  if(opts){foot('<p class="mut" style="margin:0">'+(nghe?'Nghe bài rồi chọn đáp án. Em được nghe lại nhiều lần.':'Đọc bài rồi chọn đáp án.')+'</p>');
   $$('.ops button').forEach(function(x){x.onclick=function(){var ok=x.dataset.i=='0';score(it,ok);$$('.ops button').forEach(function(z){z.disabled=true;if(z.dataset.i=='0')z.classList.add('y')});if(!ok)x.classList.add('n');fin();verdict(ok,it,it.o[0])}})}
  else check(it,function(){return $('#in').value},function(v){if(same(v,it.a))return true;var n=norm(v);return it.a.some(function(a){var m=norm(a);return n.replace(/^(a|an|the) /,'')==m.replace(/^(a|an|the) /,'')})},it.a[0]),$('#c').addEventListener('click',fin);
 },
 /* IELTS Writing: viết tự do, đếm từ, tự kiểm tra, xem bài mẫu */
 essay:function(it,b){
  st.w=st.w||{};var key=L.id+':'+qi;
  b.innerHTML=head(it,'Writing')+'<div class="psg"><p class="q">'+hl(it.q).replace(/\n/g,'<br>')+'</p></div>'+tools(it)+
   '<label class="mut" for="ta">Em viết bài ở đây (nên có khoảng '+it.min+' từ). Bài được lưu lại trên máy.</label><textarea class="ta" id="ta" spellcheck="true"></textarea><p class="mut" id="wc"></p>'+
   '<div class="box hide" id="ck"><b>Em tự kiểm tra bài của mình</b>'+it.chk.map(function(c,i){return'<label class="opt"><input type="checkbox"> '+esc(c)+'</label>'}).join('')+'</div>'+
   '<div class="box hide" id="md"><b>Bài mẫu</b><div class="tools"><button data-tg="mv" aria-pressed="false">Dịch bài mẫu</button></div>'+it.model.map(function(p){return'<p class="pp">'+hl(p[0])+'</p><p class="vi mv hide">'+esc(p[1]||'')+'</p>'}).join('')+'<p class="mut">Phần <mark>tô màu</mark> là cụm từ hay em nên dùng lại.</p></div>';
  wireTools(it);var ta=$('#ta');ta.value=st.w[key]||'';
  function wc(){var n=(ta.value.trim().match(/\S+/g)||[]).length;$('#wc').textContent=n+' / '+it.min+' từ'+(n>=it.min?' · Đủ độ dài rồi!':'');st.w[key]=ta.value;save();return n}
  ta.oninput=wc;wc();
  var mv=$('[data-tg=mv]');mv.onclick=function(){var on=mv.getAttribute('aria-pressed')!='true';mv.setAttribute('aria-pressed',on);$$('.mv').forEach(function(x){x.classList.toggle('hide',!on)})};
  foot('<button class="main" id="c">Xong, xem bài mẫu</button><button id="sk" style="width:100%;margin-top:6px">Chưa viết được, cho em xem bài mẫu trước</button>');
  function show2(){$('#ck').classList.remove('hide');$('#md').classList.remove('hide');it._done=1;fillHx(it);$('#ck').scrollIntoView({behavior:'smooth',block:'start'});cont('Tiếp tục')}
  $('#c').onclick=show2;$('#sk').onclick=show2;
 },
 /* IELTS Speaking: nghe câu hỏi, chuẩn bị, nói có giờ, ghi âm, xem câu trả lời mẫu */
 speak:function(it,b){
  b.innerHTML=head(it,'Speaking')+'<div class="psg"><p class="mut">Giám khảo hỏi:</p><p class="q">'+hl(it.q)+'</p>'+(it.cue&&it.cue.length?'<p class="mut">Em nên nói về:</p><ul class="cue">'+it.cue.map(function(c){return'<li>'+esc(c)+'</li>'}).join('')+'</ul>':'')+'</div>'+tools(it)+
   '<div class="rec"><button id="p1">Nghe câu hỏi</button>'+(it.prep?'<button id="pp">Chuẩn bị '+it.prep+' giây</button>':'')+'<button class="r" id="rc">Bắt đầu nói ('+it.talk+' giây)</button><button id="me" disabled>Nghe lại giọng em</button></div><p class="timer" id="tm"></p><p class="heard mut" id="hd">Em trả lời thành câu đầy đủ, nói thêm lý do hoặc ví dụ. Không cần hoàn hảo.</p>'+
   '<div class="box hide" id="md"><b>Câu trả lời mẫu</b><div class="tools"><button id="pm">Nghe mẫu</button><button data-tg="mv" aria-pressed="false">Dịch</button></div><p class="pp">'+hl(it.model)+'</p><p class="vi mv hide">'+esc(it.mvi||'')+'</p><p class="mut">Em đọc to câu mẫu một lần, rồi tự trả lời lại theo ý của mình.</p></div>';
  wireTools(it);var q=it.q,qv=it.qv||'m';$('#p1').onclick=function(){speak(q,qv)};setTimeout(function(){speak(q,qv)},300);
  var tm=$('#tm');function count(n,lbl,end){untick();var t=n;tm.textContent=lbl+': '+t+' giây';tick=setInterval(function(){t--;tm.textContent=lbl+': '+t+' giây';if(t<=0){untick();tm.textContent=lbl+': hết giờ';end&&end()}},1000)}
  if(it.prep)$('#pp').onclick=function(){stop();count(it.prep,'Thời gian chuẩn bị',function(){tm.textContent='Hết giờ chuẩn bị. Em bấm “Bắt đầu nói”.'})};
  var btn=$('#rc'),me=$('#me'),hd=$('#hd'),mr=null,chunks=[],url=null,on=false,sr=null,SR=window.SpeechRecognition||window.webkitSpeechRecognition,said='';
  btn.onclick=function(){if(on)return halt();stop();on=true;said='';btn.classList.add('on');btn.textContent='Đang nói… bấm để dừng';count(it.talk,'Thời gian nói',halt);
   if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder){navigator.mediaDevices.getUserMedia({audio:true}).then(function(s){chunks=[];mr=new MediaRecorder(s);mr.ondataavailable=function(e){chunks.push(e.data)};mr.onstop=function(){s.getTracks().forEach(function(t){t.stop()});url=URL.createObjectURL(new Blob(chunks,{type:mr.mimeType}));me.disabled=false};mr.start()}).catch(function(){hd.textContent='Máy chưa cho dùng micro. Em cứ nói to theo đồng hồ, rồi xem câu trả lời mẫu.'})}
   if(SR){try{sr=new SR();sr.lang='en-GB';sr.continuous=true;sr.interimResults=false;sr.onresult=function(e){said='';for(var i=0;i<e.results.length;i++)said+=e.results[i][0].transcript+' ';var n=(said.trim().match(/\S+/g)||[]).length;hd.innerHTML='Máy nghe được khoảng <b>'+n+' từ</b>: '+esc(said)};sr.onerror=function(){};sr.start()}catch(e){sr=null}}
  };
  function halt(){if(!on)return;on=false;untick();btn.classList.remove('on');btn.textContent='Nói lại';tm.textContent='Xong lượt nói.';try{if(mr&&mr.state!='inactive')mr.stop()}catch(e){}try{sr&&sr.stop()}catch(e){}$('#md').classList.remove('hide');it._done=1}
  me.onclick=function(){if(url){stop();cur=new Audio(url);cur.play()}};
  $('#pm').onclick=function(){speak(it.model,'')};
  var mv=$('[data-tg=mv]');mv.onclick=function(){var on2=mv.getAttribute('aria-pressed')!='true';mv.setAttribute('aria-pressed',on2);$('.mv').classList.toggle('hide',!on2)};
  foot('<button class="main" id="c">Tiếp tục</button><button id="sm" style="width:100%;margin-top:6px">Xem câu trả lời mẫu</button>');$('#c').onclick=function(){halt();next()};$('#sm').onclick=function(){$('#md').classList.remove('hide');$('#md').scrollIntoView({behavior:'smooth',block:'start'})};
 }
};
function check(it,get,ok,ans){
 var inp=$('#in');foot('<button class="main" id="c" disabled>Kiểm tra</button>');
 inp.oninput=function(){$('#c').disabled=!inp.value.trim()};
 inp.onkeydown=function(e){if(e.key=='Enter'&&inp.value.trim()&&!it._done){e.preventDefault();$('#c').click()}};
 $('#c').onclick=function(){var v=get(),y=ok(v);score(it,y);inp.disabled=true;verdict(y,it,ans)};
 setTimeout(function(){inp.focus()},50);
}
function wireRec(it){
 var btn=$('#rc'),me=$('#me'),hd=$('#hd'),SR=window.SpeechRecognition||window.webkitSpeechRecognition,rec=null,mr=null,chunks=[],url=null,on=false,sr=null;
 btn.onclick=function(){if(on)return halt();stop();on=true;btn.classList.add('on');btn.textContent='Đang nghe… bấm để dừng';hd.textContent='Em đọc to câu trên.';
  if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder){navigator.mediaDevices.getUserMedia({audio:true}).then(function(s){chunks=[];mr=new MediaRecorder(s);mr.ondataavailable=function(e){chunks.push(e.data)};mr.onstop=function(){s.getTracks().forEach(function(t){t.stop()});url=URL.createObjectURL(new Blob(chunks,{type:mr.mimeType}));me.disabled=false};mr.start()}).catch(function(){hd.textContent='Máy chưa cho dùng micro. Em đọc to câu 3 lần rồi tự đánh giá nhé.'})}
  if(SR){try{sr=new SR();sr.lang='en-GB';sr.interimResults=false;sr.maxAlternatives=3;sr.onresult=function(e){var best='',top=0;for(var i=0;i<e.results[0].length;i++){var t=e.results[0][i].transcript,p=match(t,it.s);if(p>top){top=p;best=t}}hd.innerHTML='Máy nghe được: <b>'+esc(best)+'</b> · khớp '+top+'%'+(top>=80?' · Rất tốt!':top>=50?' · Khá rồi, nói lại rõ hơn nhé.':' · Em nghe mẫu và nói lại nhé.')};sr.onerror=function(){};sr.onend=function(){if(on)halt()};sr.start()}catch(e){sr=null}}
  setTimeout(function(){if(on)halt()},12000);
 };
 function halt(){on=false;btn.classList.remove('on');btn.textContent='Bấm để nói';try{if(mr&&mr.state!='inactive')mr.stop()}catch(e){}try{sr&&sr.stop()}catch(e){}if(!SR&&hd.textContent=='Em đọc to câu trên.')hd.textContent='Em bấm “Nghe lại giọng em” để so với giọng mẫu.'}
 me.onclick=function(){if(url){stop();cur=new Audio(url);cur.play()}};
}
function match(a,b){var x=norm(a).split(' '),y=norm(plain(b)).split(' '),hit=0;y.forEach(function(w){var i=x.indexOf(w);if(i>=0){hit++;x.splice(i,1)}});return Math.round(hit*100/y.length)}
function done(){
 stop();var p=sc.n?Math.round(sc.ok*100/sc.n):100,old=st.done[L.id];
 st.done[L.id]={s:old?Math.max(old.s,p):p,d:new Date().toISOString().slice(0,10)};save();
 var A=all(),i=A.indexOf(L),nx=A[i+1];
 app.innerHTML='<main class="in sum"><p class="kind">'+esc(L.title)+'</p><div class="pc">'+p+'%</div><p>Em làm đúng '+sc.ok+'/'+sc.n+' câu.'+(p>=80?' Rất tốt!':p>=50?' Khá lắm, ôn thêm phần sai nhé.':' Em nên học lại buổi này.')+'</p>'+
  (wrong.length?'<div class="wr"><b>Các câu em cần nhớ:</b>'+wrong.map(function(w){return'<div>'+hl(w.full||w.s||w.a&&w.a[0]||w.q)+(w.why?'<br><span class="mut">'+esc(w.why)+'</span>':'')+'</div>'}).join('')+'</div>':'')+
  (nx?'<button class="main" id="n">Buổi tiếp theo: '+esc(nx.title)+'</button>':'')+'<button id="h" style="width:100%">Về danh sách bài</button><button id="r" style="width:100%">Học lại buổi này</button></main>';
 if(nx)$('#n').onclick=function(){start(nx)};$('#h').onclick=home;$('#r').onclick=function(){start(L)};scrollTo(0,0);
}
/* phím tắt trên máy tính */
document.addEventListener('keydown',function(k){var t=k.target,tg=t&&t.tagName;if(k.ctrlKey||k.altKey||k.metaKey||tg=='INPUT'||tg=='TEXTAREA')return;
 if(/^[1-9]$/.test(k.key)){var x=$$('.ops button')[+k.key-1];if(x&&!x.disabled){k.preventDefault();x.click()}return}
 if(k.key=='Enter'&&tg!='BUTTON'&&tg!='A'){var c=document.getElementById('c');if(c&&!c.disabled){k.preventDefault();c.click()}}});
/* cho công cụ tạo âm thanh: danh sách câu cần đọc theo từng gói */
window.allSounds=function(){var O={};all().forEach(function(l){if(!l.pk)return;var S=O[l.pk]=O[l.pk]||[];function a(t,v){if(t)S.push((v||'')+'|'+plain(t).trim())}
 for(var r=0;r<12;r++)l.items().forEach(function(it){if(it.ex)it.ex.forEach(function(e){a(e[0],it.v)});if(it.lines)it.lines.forEach(function(x){a(x[1],x[3])});if(it.full)a(it.full,it.v);if(it.t=='listen'||it.t=='say')a(it.s,it.v);if(it.t=='speak'){a(it.q,it.qv||'m');a(it.model,'')}})});
 Object.keys(O).forEach(function(k){O[k]=Array.from(new Set(O[k]))});return O};
window.KHOA_API={start:start,home:home,all:all,cur:function(){return Q&&Q[qi]},norm:norm};
home();
})();
