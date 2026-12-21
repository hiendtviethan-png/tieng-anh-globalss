/* DỰNG BÀI LỚP 10: ghép tai-lieu.js, noi-dung-*.js và de-thi.js thành 10 Unit x 5 buổi, 2 phần ôn tập cuối kỳ và 4 đề thi thử.
   Thường không cần sửa file này. */
var UN=[],BANK={},EX={},SAME=[];
function parseUnit(txt){var U={d:[],dq:[],k:[],f:null,fq:[],b:[],a:[]},K,B;
 txt.split('\n').forEach(function(l){l=l.trim();if(!l)return;var i=l.indexOf(' '),k=l.slice(0,i),f=l.slice(i+1).split('|');
  if(k=='U'){U.en=f[0];U.vi=f[1]}
  else if(k=='D')U.d.push(f);else if(k=='DQ')U.dq.push(f);
  else if(k=='K'){K={h:f[0],p:f[1],n:f[2],e:[]};U.k.push(K)}
  else if(k=='E')K.e.push(f);
  else if(k=='F')U.f={h:f[0],n:f[1],w:f[2].split(/,\s*/)};else if(k=='FQ')U.fq.push(f);
  else if(k=='B'){B={no:+f[0],q:[]};U.b.push(B)}else if(k=='RQ')B.q.push(f);
  else if(k=='A')U.a.push({s:f[0],vi:f[1],f:f[2],re:f.slice(3).join('|')});
  else if(k=='T')U.t={q:f[0],n:+f[1],st:f[2].split('/').map(function(x){return x.trim()}),m:f[3],need:f[4],re:f.slice(5).join('|')}});
 return U}
function sents(t){return(t.match(/[^.!?]+[.!?]+['’”]?/g)||[t]).map(function(x){return x.trim()}).reduce(function(a,x){ /* không cắt ở 7 a.m. */
 if(a.length&&(/\b[ap]\.$/.test(a[a.length-1])||/\b[ap]\.m\.$/.test(a[a.length-1])&&!/^[A-Z‘'“]/.test(x)||/^[a-z,]/.test(x)))a[a.length-1]+=(/\b[ap]\.$/.test(a[a.length-1])?'':' ')+x;else a.push(x);return a},[])}
function wc(s){return s.split(' ').length}
function uline(s){return s.replace(/\{(.*?)\}/g,'<u>$1</u>')}
function bare(s){return s.replace(/[{}]/g,'')}
function reEsc(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}
function wRe(w){return new RegExp('(^|[^A-Za-z])'+reEsc(w)+'(?![A-Za-z])','i')}
function getU(no){return UN.filter(function(U){return U.no==no})[0]}
SPEC.forEach(function(txt,n){var U=parseUnit(txt),no=n+1,pre='u'+no+'.',N=NP[no];U.no=no;U.ses=[];UN.push(U);
 function add(id,it){id=pre+id;if(!BANK[id]){it.id=id;it.u=no;BANK[id]=it}return id}
 U.w=[];U.b.forEach(function(b){TU[b.no].forEach(function(w){U.w.push({en:w[0],ipa:w[1],c:w[2],vi:w[3],s:w[4],sv:w[5]})})});
 var M=U.w.length;
 function near(i,k){ /* 3 từ khác trong cùng nhóm 8, khác cả nghĩa */
  var g=i-i%8,o=[],W=U.w;for(var j=1;j<8&&o.length<3;j++){var x=g+(i%8+j*(k||3))%8;if(x!=i&&o.indexOf(x)<0&&W[x].vi!=W[i].vi&&W[x].en!=W[i].en&&!SAME.some(function(s){return s.indexOf(W[x].en)>=0&&s.indexOf(W[i].en)>=0}))o.push(x)}return o}
 function why(w){return'“'+w.en+'” '+w.ipa+' là “'+w.vi+'”.'}
 function card(i){return add('w'+i+'c',{t:'card',k:'tu',w:U.w[i]})}
 function ear(i){var w=U.w[i];return add('w'+i+'e',{t:'pick',k:'nghe',q:'Nghe và chọn nghĩa đúng.',say:w.en,o:[w.vi].concat(near(i).map(function(x){return U.w[x].vi})),why:why(w)})}
 function mean(i){var w=U.w[i];return add('w'+i+'m',{t:'pick',k:'tu',q:'Từ nào có nghĩa là “'+w.vi+'”?',o:[w.en].concat(near(i,5).map(function(x){return U.w[x].en})),why:why(w)})}
 function has(i){return wRe(U.w[i].en).test(U.w[i].s)}
 function hole(i){var w=U.w[i];return w.s.replace(wRe(w.en),'$1______')}
 function vgap(i){var w=U.w[i];if(!has(i))return mean(i);return add('w'+i+'v',{t:'pick',k:'tu',q:hole(i),note:w.sv,o:[w.en].concat(near(i,5).map(function(x){return U.w[x].en})),why:why(w)})}
 function gap(i){var w=U.w[i];if(!has(i))return add('w'+i+'t',{t:'type',k:'viet',q:'Nghe và viết lại từ.',say:w.en,vi:w.vi,a:[w.en],why:why(w)});
  return add('w'+i+'g',{t:'type',k:'viet',q:hole(i),vi:w.sv+' (bắt đầu bằng chữ “'+w.en[0]+'”)',a:[w.en],why:why(w)})}
 function mc(i){var f=N.mc[i];return add('mc'+i,{t:'pick',k:'np',q:f[0],o:f.slice(1,5),why:f[5]})}
 function vf(i){var f=N.vf[i],w=f.f+' '+f.why;if(f.o)return add('vf'+i,{t:'pick',k:'np',q:f.q,o:f.o,why:f.why});
  return add('vf'+i,{t:'type',k:'np',q:f.q,head:N.h2.replace(/ vào chỗ trống|\.$/g,'')+(f.L?'. Viết lại cả câu.':'.'),vi:f.vi,a:f.a,long:f.L,why:w})}
 function er(i){var f=N.er[i];return add('er'+i,{t:'type',k:'np',q:'Câu này có một lỗi sai. Sửa lại cho đúng.',vi:f.vi,a:f.a,pre:f.q,long:1,why:f.why})}
 function rw(i){var f=N.rw[i];return add('rw'+i,{t:'type',k:'viet',q:f.q,head:N.h4,vi:f.vi,a:f.a,pre:f.st+' ',long:1,why:f.why})}
 function od(i){var f=N.od[i];return add('od'+i,{t:'order',k:'viet',c:f.c.join('|'),full:f.f,vi:f.vi,why:f.why})}
 function fq(i){var f=U.fq[i],W=f.slice(1,5);return add('fq'+i,{t:'pick',k:'pa',q:f[0],o:W.map(uline),wl:W.some(function(x){return x.split(' ').length>1})?W:(/trong câu/.test(f[0])?null:W.map(bare)),why:f[5]})}
 function ph(i){var f=N.ph[i],W=f.slice(0,4);return add('ph'+i,{t:'pick',k:'pa',q:'Phần gạch chân của từ nào đọc khác ba từ còn lại?',o:W.map(uline),wl:W.map(bare),why:f[4]})}
 function wr(i){var f=N.wr[i];return add('wr'+i,{t:'type',k:'viet',q:f[0],head:'Dùng từ gợi ý để viết thành câu hoàn chỉnh. Chia động từ và thêm từ nếu cần.',vi:f[2],a:f[1],long:1,why:f[3]})}
 function vb(i){var f=N.vb[i];return add('vb'+i,{t:'pick',k:'tu',q:f[0],o:f.slice(1,5),why:f[5]})}
 function bx(i){var f=N.box[i];return add('bx'+i,{t:'type',k:'tu',q:f.q,head:'Điền một từ trong khung: '+N.boxw.join(' · '),vi:f.vi,a:f.a,long:f.L,why:f.f+' '+f.why})}
 function wf(i){var f=N.wf[i];return add('wf'+i,{t:'type',k:'tu',q:f.q,head:'Viết dạng đúng của từ in hoa trong ngoặc.',vi:f.vi,a:f.a,long:f.L,why:f.f+' '+f.why})}
 function syn(i){var f=N.syn[i];return add('sy'+i,{t:'pick',k:'tu',q:'Từ nào '+(f[1]=='CLOSEST'?'ĐỒNG NGHĨA':'TRÁI NGHĨA')+' với “'+f[0]+'” trong câu: '+f[2],o:f.slice(3,7),why:f[7]+' '+f[8]})}
 function dq(i){var f=U.dq[i];return add('dq'+i,{t:'pick',k:'nghe',q:f[0],o:f.slice(1,4),why:f[4],dl:U.d})}
 function say(id,s,vi){return add(id+'s',{t:'say',k:'noi',s:s,vi:vi||''})}
 function v2e(id,s,vi){return add(id+'v',{t:'type',k:'viet',q:'Viết bằng tiếng Anh: '+vi,a:[s],bank:1,long:1,why:''})}
 function dict(id,s){return add(id+'d',{t:'type',k:'nghe',q:'Nghe và viết lại cả câu.',a:[s],say:s,bank:1,long:1,why:''})}
 function ask(i){var a=U.a[i];return add('a'+i,{t:'ask',k:'noi',s:a.s,vi:a.vi,f:a.f,re:a.re})}
 function rule(i){var k=U.k[i];return add('k'+i,{t:'rule',k:'np',h:k.h,p:k.p.split(';;').map(function(x){return x.replace(/\*(.+?)\*/g,'<mark>$1</mark>')}),e:k.e,n:k.n})}
 function sound(){return add('f',{t:'rule',k:'pa',h:'Phát âm: '+U.f.h,p:[U.f.w.join(', ')],e:U.f.w.map(function(x){return[x,'']}),n:U.f.n})}
 function words(a,b,id,h){return add(id,{t:'board',k:'tu',h:h,w:U.w.slice(a,b)})}
 function rd(j){return DOC[U.b[j].no]}
 function hear(j){return add('b'+j+'h',{t:'hear',k:'nghe',s:rd(j).p.join(' '),h:rd(j).en})}
 function read(j){return add('b'+j+'r',{t:'read',k:'doc',d:rd(j)})}
 function comp(j){return add('b'+j+'q',{t:'multi',k:'doc',h:'Đọc lại bài và trả lời 4 câu hỏi',p:rd(j).p,qs:U.b[j].q.map(function(f){return{q:f[0],o:f.slice(1,4),why:f[4]}})})}
 function retell(j){var d=rd(j);return add('b'+j+'k',{t:'talk',k:'noi',q:'Kể lại bài “'+d.en+'” bằng 4–5 câu của em.',hint:d.p.map(function(x){return x.split(' ').slice(0,5).join(' ')+' …'})})}
 function pickS(j,k){var L=sents(rd(j).p.join(' ')).filter(function(s){var c=wc(s);return c>=6&&c<=13&&!/[‘’“”]|'[A-Z]/.test(s)});return L[k%L.length]}
 function cloze(){var c=N.cl;return add('cl',{t:'cloze',k:'doc',h:'Chọn từ điền vào chỗ trống (có một từ không dùng)',p:c.t,box:c.box,a:c.a,vi:c.vi})}
 function tf(){return add('tf',{t:'multi',k:'doc',h:'Đọc đoạn văn rồi chọn True (đúng) hoặc False (sai)',p:[N.cl.full],qs:N.tf.map(function(f){return{q:f[0],o:['True','False'],a:f[1]=='T'?0:1,why:f[2]}})})}
 var two=U.b.length>1,shortD=U.d.map(function(l,i){return i}).filter(function(i){var c=wc(U.d[i][1]);return c>=5&&c<=14});
 function dl(k){var l=U.d[shortD[k%shortD.length]];return say('d'+shortD[k%shortD.length],l[1],l[2])}
 U.m={vb:vb,bx:bx,wf:wf,syn:syn,ear:ear,mean:mean,vgap:vgap,gap:gap,mc:mc,vf:vf,er:er,rw:rw,od:od,fq:fq,ph:ph,wr:wr,dq:dq,ask:ask,rule:rule,sound:sound,cloze:cloze,tf:tf,words:words,retell:retell};
 var P=no>1?UN.filter(function(x){return x.no==no-1})[0].m:null,E0=U.k[0].e,E1=U.k[U.k.length-1].e;
 function lst(a,b,f){var o=[];for(var i=a;i<b;i++)o.push(f(i));return o}
 var ttl=function(j){return rd(j).en};
 U.ses.push({name:'Từ mới và hội thoại',vi:U.w.slice(0,4).map(function(w){return w.en}).join(', ')+' …',
  can:['Nghe hiểu một hội thoại về chủ đề '+U.en,'Nhớ và dùng được 8 từ: '+U.w.slice(0,8).map(function(w){return w.en}).join(', '),'Trả lời câu hỏi: “'+U.a[0].s+'”'],
  on:P?[P.ear(9),P.vgap(3),P.mc(5),P.gap(12),P.vf(2),P.wr(7),P.ph(6)]:lst(0,6,function(i){var f=[['I ___ a student.','am','is','are','“I” đi với “am”.'],['She ___ to school every day.','goes','go','going','“She” đi với động từ thêm -s hoặc -es.'],['There ___ two books on the table.','are','is','be','Danh từ số nhiều dùng “There are”.'],['He ___ TV last night.','watched','watches','watch','“last night” là quá khứ, dùng “watched”.'],['They ___ football now.','are playing','plays','played','“now” dùng hiện tại tiếp diễn.'],['She can ___ very well.','swim','swims','swimming','Sau “can” động từ giữ nguyên.']][i];return add('x'+i,{t:'pick',k:'np',q:f[0],o:f.slice(1,4),why:f[4]})}),
  moi:[add('db',{t:'dlg',k:'nghe',d:U.d,blind:1}),dq(0),dq(1),add('dt',{t:'dlg',k:'nghe',d:U.d}),dq(2),dq(3)].concat(lst(0,8,card)),
  tap:[ear(0),mean(1),ear(2),vgap(3),mean(4),vgap(5),ear(6),vgap(7),vb(0),gap(0),gap(1),vb(1),gap(3),vb(2)],
  noi:[dl(0),dl(1),dl(2),ask(0)],kt:[ear(5),vgap(2),mean(7),gap(4),vb(3),vgap(6)]});
 U.ses.push({name:'Ngữ pháp và phát âm',vi:U.k.map(function(k){return k.h}).join('. '),
  can:U.k.map(function(k){return'Dùng được: '+k.h}).concat(['Phân biệt phát âm: '+U.f.h]),
  on:[mean(0),ear(4),vgap(1),mean(6),gap(5),dq(1)],
  moi:[].concat.apply([],U.k.map(function(k,i){return[rule(i),say('k'+i+'e',k.e[0][0],k.e[0][1])]})).concat([sound()]),
  tap:[mc(0),mc(1),vf(0),mc(2),od(0),vf(1),mc(3),er(0),mc(8),od(1),fq(0),fq(1),ph(0),vf(2),wr(0),mc(9)],
  noi:[v2e('e0',E0[1][0],E0[1][1]),dict('e1',wc(E1[0][0])<4?E0[0][0]:E1[0][0]),say('od0',N.od[0].f,N.od[0].vi),say('e2',E1[1][0],E1[1][1]),ask(1)],
  kt:[mc(4),mc(5),ph(1),vf(3)]});
 U.ses.push({name:'Đọc: '+ttl(0),vi:rd(0).vi,
  can:['Đọc hiểu bài “'+ttl(0)+'”','Nhớ và dùng được 8 từ: '+U.w.slice(8,16).map(function(w){return w.en}).join(', '),'Kể lại bài đọc bằng lời của em'],
  on:[vgap(0),mc(1),ear(7),vf(0),od(1),gap(2)],moi:lst(8,16,card).concat([hear(0),read(0),comp(0)]),
  tap:[ear(8),mean(9),vgap(10),ear(11),vgap(12),mean(13),gap(8),gap(10),gap(14),wf(0),bx(0),vb(4),wf(1),ph(2),wr(1),dict('p0',pickS(0,0))],
  noi:[say('p1',pickS(0,1)),say('p2',pickS(0,2)),retell(0)],kt:[vgap(9),ear(12),mean(15),vgap(14),gap(11)]});
 if(two)U.ses.push({name:'Đọc: '+ttl(1),vi:rd(1).vi,
  can:['Đọc hiểu bài “'+ttl(1)+'”','Nhận ra 16 từ của bài','Sửa được lỗi ngữ pháp thường gặp'],
  on:[mean(10),ear(14),mc(3),vf(1),gap(9),ph(1)],moi:lst(16,24,card).concat([hear(1),read(1),comp(1),words(24,32,'wl','8 từ còn lại của bài')]),
  tap:[ear(16),vgap(17),mean(18),vgap(20),ear(22),mean(25),vgap(27),gap(19),gap(21),gap(30),syn(0),bx(1),wf(2),syn(1),vb(5),er(1),mc(10),ph(3),wr(2),wr(3)],
  noi:[say('q1',pickS(1,1)),say('q2',pickS(1,3)),retell(1)],kt:[vgap(23),ear(28),mean(29),vgap(16),mc(6)]});
 else U.ses.push({name:'Luyện đọc và điền từ',vi:'Một đoạn văn mới, 5 chỗ trống, 4 câu đúng sai',
  can:['Điền từ vào đoạn văn','Chọn True, False dựa vào bài đọc','Nhớ chắc 16 từ của Unit'],
  on:[mean(10),ear(14),mc(3),vf(1),gap(9),ph(1)],moi:[words(0,16,'wl','Nhớ lại 16 từ của Unit'),rule(0),cloze(),tf()],
  tap:[ear(3),mean(8),vgap(11),ear(13),vgap(15),gap(6),gap(7),gap(13),er(1),mc(2),ph(3),wr(2),wr(3),dict('p5',pickS(0,4))],
  noi:[say('p3',pickS(0,3)),say('p4',pickS(0,5)),ask(1)],kt:[vgap(4),ear(10),mean(12),mc(6),gap(15)]});
 U.ses.push({name:'Nói và viết',vi:U.t.q,
  can:['Viết lại câu mà không đổi nghĩa','Trả lời 4 câu hỏi về chủ đề '+U.en,U.t.q.replace(/^Viết/,'Viết được')],
  on:[ear(two?17:1),vgap(two?24:5),mc(4),gap(13),vf(2),od(0)],
  moi:[add('tm',{t:'rule',k:'viet',h:'Dàn ý bài viết',p:U.t.st.map(function(x){return x+(/[,.?!]$/.test(x)?' …':' …')}),e:sents(U.t.m).map(function(x){return[x,'']}),n:'Đây là bài mẫu, bấm vào từng câu để nghe. Em dùng dàn ý ở trên để viết về mình, đừng chép lại bài mẫu.'})],
  tap:[rw(0),rw(1),er(2),od(2),rw(2),syn(2),rw(3),er(3),od(3),rw(4),bx(2),wf(3),syn(3),wr(4),wr(5),mc(11),vf(5)].concat(two?[cloze(),tf()]:[]),
  noi:[ask(0),ask(1),ask(2),ask(3),add('t',{t:'write',k:'viet',q:U.t.q,n:U.t.n,st:U.t.st,m:U.t.m,need:U.t.need,re:U.t.re}),add('tk',{t:'talk',k:'noi',wr:pre+'t',q:'Nói to đoạn em vừa viết. Cố gắng nhìn vào người nghe, đừng chỉ nhìn chữ.'})],
  kt:[mc(7),vf(4),ph(4),vb(6),bx(3),mean(two?31:9),gap(two?26:12)]});
 /* một câu không xuất hiện hai lần trong một buổi */
 U.ses.forEach(function(s){var seen={};['kt','noi','moi','tap','on'].forEach(function(g){s[g]=s[g].filter(function(x){if(seen[x])return false;return seen[x]=1})})})});

/* ===== ĐỀ THI THỬ ===== */
EXAM.forEach(function(txt,n){var X={id:n,d:[],mn:'',p:[]},a={lt:[],lq:[],p:[],g:[],cg:[],rq:[],w:[]};
 txt.split('\n').forEach(function(l){l=l.trim();if(!l)return;var i=l.indexOf(' '),k=l.slice(0,i),f=l.slice(i+1).split('|');
  if(k=='X'){X.hk=+f[0];X.name=f[1]}else if(k=='LD')X.d.push(f);
  else if(k=='LT')a.lt.push({q:f[0],o:['True','False'],a:f[1]=='T'?0:1,why:f[2],k:'nghe'});
  else if(k=='MN')X.mn=f[0];else if(k=='LQ')a.lq.push({q:f[0],o:f.slice(1,4),why:f[4],k:'nghe'});
  else if(k=='P'||k=='S')a.p.push({q:k=='P'?'Từ nào có phần gạch chân phát âm khác?':'Từ nào có trọng âm khác?',o:f.slice(0,4).map(uline),why:f[4],k:'pa'});
  else if(k=='G')a.g.push({q:f[0],o:f.slice(1,5),why:f[5],k:'np'});
  else if(k=='CT')X.ct=f[0];else if(k=='CG')a.cg.push({q:'Chỗ trống ('+(a.cg.length+1)+')',o:f.slice(0,3),why:f[3],k:'doc'});
  else if(k=='RT')X.rt=f[0];else if(k=='RQ')a.rq.push({q:f[0],o:f.slice(1,4),why:f[4],k:'doc'});
  else if(k=='WQ')a.w.push({q:f[0],st:f[1],a:f[2].split('^'),why:f[3],k:'viet'});
  else if(k=='WO')a.w.push({q:'Viết thành câu: '+f[0],a:f[1].split('^'),why:f[2],k:'viet'});
  else if(k=='T'){X.t=f[0];X.th=f[1]}});
 X.p=[{h:'Phần 1. Nghe',s:'Bài 1. Nghe hội thoại và chọn True hoặc False.',d:X.d,q:a.lt},{s:'Bài 2. Nghe và chọn đáp án đúng.',mn:X.mn,q:a.lq},
  {h:'Phần 2. Ngôn ngữ',s:'Bài 3. Phát âm'+''+'.',q:a.p},{s:'Bài 4. Chọn đáp án đúng.',q:a.g},
  {h:'Phần 3. Đọc',s:'Bài 5. Đọc và chọn từ điền vào chỗ trống.',tx:X.ct,q:a.cg},{s:'Bài 6. Đọc và trả lời câu hỏi.',tx:X.rt,q:a.rq},
  {h:'Phần 4. Viết',s:'Bài 7. Viết lại câu hoặc sắp xếp từ thành câu.',q:a.w}];
 X.n=0;X.p.forEach(function(p){p.q.forEach(function(q){q.n=++X.n})});EX[n]=X});

/* ===== ÔN TẬP CUỐI KỲ: số 21 là kỳ 1 (Unit 1–5), 22 là kỳ 2 (Unit 6–10) ===== */
[1,2].forEach(function(hk){var A=hk==1?[1,2,3]:[6,7,8],B=A.slice(-1).map(function(x){return[x+1,x+2]})[0],all=A.concat(B),V=function(no){return getU(no).m},no=20+hk,ses=[];
 function each(L,f){return[].concat.apply([],L.map(function(u){return[].concat(f(V(u),getU(u).w.length,u))}))}
 function rng(L){return'Unit '+L[0]+'–'+L[L.length-1]}
 [A,B].forEach(function(L,j){ses.push({name:'Từ vựng và phát âm, '+rng(L),vi:'Nhớ lại từ, nghe từ, phát âm',on:[],
  can:['Nhớ lại từ vựng của '+rng(L),'Phân biệt các âm đã học trong '+rng(L)],
  moi:each(L,function(m,n,u){return[m.words(0,16,'rw','16 từ đầu của Unit '+u+': '+getU(u).en),m.sound()]}),
  tap:each(L,function(m,n){return[m.ear(1),m.vgap(n-2),m.mean(n-5),m.vb(7),m.ph(5)]}).concat(each(L,function(m,n){return[m.gap(5),m.vgap(13),m.ph(7),m.ph(8)]})),
  noi:each(L,function(m){return m.ask(0)}),kt:each(L,function(m,n){return[m.mean(3),m.gap(n-7)]})})});
 [A,B].forEach(function(L,j){ses.push({name:'Ngữ pháp, '+rng(L),vi:L.map(function(u){return getU(u).k[0].h}).join('. '),on:[],
  can:L.map(function(u){return'Unit '+u+': '+getU(u).k.map(function(k){return k.h}).join(', ')}),
  moi:each(L,function(m,n,u){return getU(u).k.map(function(k,i){return m.rule(i)})}),
  tap:each(L,function(m){return[m.mc(0),m.vf(1),m.syn(0),m.er(0)]}).concat(each(L,function(m){return[m.mc(6),m.er(3),m.wr(6)]})),
  noi:each(L,function(m){return m.ask(1)}),kt:each(L,function(m){return[m.mc(7),m.vf(4)]})})});
 var tu=getU(hk==1?5:10);
 ses.push({name:'Đọc, viết và nói, '+rng(all),vi:'Điền từ, viết lại câu, trả lời câu hỏi, viết đoạn',on:[],
  can:['Điền từ và đọc hiểu đoạn văn ngắn','Viết lại câu theo các mẫu của cả học kỳ','Trả lời 5 câu hỏi về 5 chủ đề'],
  moi:each([all[1],all[3]],function(m){return[m.cloze(),m.tf()]}),
  tap:each(all,function(m){return m.rw(1)}).concat(each([all[0],all[2],all[4]],function(m){return m.rw(3)})),
  noi:each(all,function(m){return m.ask(2)}).concat(['u'+tu.no+'.t','u'+tu.no+'.tk']),kt:each(all,function(m){return m.wr(8)}).slice(0,5)});
 EXAM.forEach(function(t,i){if(EX[i].hk==hk)ses.push({name:'Đề thi thử, '+EX[i].name.toLowerCase(),vi:'40 câu, 60 phút, chấm thang 10',exam:i})});
 ses.forEach(function(s,i){s.pk=no*10+i+1});
 UN.splice(hk==1?5:11,0,{no:no,en:'Ôn tập cuối kỳ '+hk,vi:rng(all)+', kèm 2 đề thi thử',rv:1,ses:ses,w:[]})});

/* ===== ÂM THANH CẦN CÓ ===== */
function itemSounds(it){var out=[];function a(s){out.push(['',s])}
 if(it.say)a(it.say);if(it.d&&it.t!='read')it.d.forEach(function(l){out.push([l[0],l[1]])});if(it.dl)it.dl.forEach(function(l){out.push([l[0],l[1]])});
 if(it.t=='card'){a(it.w.en);a(it.w.s)}if(it.t=='board')it.w.forEach(function(w){a(w.en)});
 if(it.t=='rule')it.e.forEach(function(x){a(x[0])});if(it.t=='say'||it.t=='ask')a(it.s);if(it.t=='order')a(it.full);
 if(it.t=='read')it.d.p.forEach(function(p){sents(p).forEach(a)});if(it.t=='hear')sents(it.s).forEach(a);if(it.wl)it.wl.forEach(a);return out}
function packs(){var P={};function put(k,L){P[k]=(P[k]||[]).concat(L)}
 Object.keys(BANK).forEach(function(i){put(BANK[i].u,itemSounds(BANK[i]))});
 UN.forEach(function(U){if(!U.rv)return;U.ses.forEach(function(s){if(s.exam!=null){var X=EX[s.exam];put(s.pk,X.d.concat(sents(X.mn).map(function(x){return['',x]})))}
  else['moi','tap','noi','kt'].forEach(function(g){s[g].forEach(function(i){put(s.pk,itemSounds(BANK[i]))})})})});return P}
