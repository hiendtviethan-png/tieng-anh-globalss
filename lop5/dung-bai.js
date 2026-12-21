/* DỰNG BÀI: biến nội dung trong noi-dung-*.js thành 60 buổi học. Thường không cần sửa file này. */
var UN=[],BANK={};
function parseUnit(txt){var U={w:[],p:[],rq:[],t:[]},P;
 txt.split('\n').forEach(function(l){l=l.trim();if(!l)return;var i=l.indexOf(' '),k=l.slice(0,i),f=l.slice(i+1).split('|');
  if(k=='U'){U.en=f[0];U.vi=f[1]}
  else if(k=='W')U.w.push({en:f[0],pic:f[1],vi:f[2],s:f[3],sv:f[4]});
  else if(k=='P'){P={h:f[0],pat:f[1],n:f[2],q:[],g:[],a:[],d:[]};U.p.push(P)}
  else if(k=='Q')P.q.push({q:f[0],qv:f[1],a:f[2],av:f[3]});
  else if(k=='G')P.g.push(f);
  else if(k=='A')P.a.push({s:f[0],vi:f[1],f:f[2],re:f.slice(3).join('|')});
  else if(k=='D')P.d.push(f);
  else if(k=='DQ')P.dq=f;
  else if(k=='R')U.r=f[0];
  else if(k=='RQ')U.rq.push(f);
  else if(k=='T')U.t.push({q:f[0],n:+f[1],st:f[2].split('/'),m:f[3],need:f[4],re:f.slice(5).join('|')})});
 return U}
function sents(t){return(t.match(/[^.!?]+[.!?]+/g)||[t]).map(function(x){return x.trim()})}
function pure(s){return s.replace(/\s*\(.*?\)/g,'')}
function reEsc(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}
function hasWord(s,w){return new RegExp('(^|[^a-z])'+reEsc(w)+'([^a-z]|$)','i').test(s)}
SPEC.forEach(function(txt,n){var U=parseUnit(txt),no=n+1,pre='u'+no+'.';U.no=no;U.ses=[];UN.push(U);
 function add(id,it){id=pre+id;if(!BANK[id]){it.id=id;it.u=no;BANK[id]=it}return id}
 function half(i){return U.w.slice(i<4?0:4,i<4?4:8)}
 function ear(i,long){var w=U.w[i],o=half(i).filter(function(x){return x!==w}),say=w.en;
  if(long&&o.every(function(x){return!hasWord(w.s,x.en)}))say=w.s;else long=0;
  return add('w'+i+(long?'s':'w'),{t:'pick',k:'nghe',q:'Nghe và chọn hình đúng.',say:say,pics:[w].concat(o),o:[w.vi].concat(o.map(function(x){return x.vi})),why:'“'+w.en+'” là “'+w.vi+'”.'})}
 function card(i){return add('w'+i+'c',{t:'card',k:'nghe',w:U.w[i]})}
 function gap(i){var w=U.w[i],q=w.s.replace(new RegExp(reEsc(w.en),'i'),'______');return add('w'+i+'g',{t:'type',k:'viet',q:q,a:[w.en],vi:w.sv,pic:w.pic,why:'“'+w.en+'” là “'+w.vi+'”.'})}
 function g(p,i){var f=U.p[p].g[i];return add('g'+p+i,{t:'pick',k:'np',q:f[0],o:[f[1],f[2],f[3]],why:f[4]})}
 function rq(i){var f=U.rq[i];return add('r'+i,{t:'pick',k:'doc',q:f[0],o:[f[1],f[2],f[3]],why:f[4],ctx:U.r})}
 function order(id,s,vi){return add(id+'o',{t:'order',k:'viet',c:s.split(' ').join('|'),vi:vi})}
 function v2e(id,s,vi){return add(id+'v',{t:'type',k:'viet',q:'Viết bằng tiếng Anh: '+vi,a:[s],bank:1,why:'Câu đúng là “'+s+'”'})}
 function dict(id,s){return add(id+'d',{t:'type',k:'nghe',q:'Nghe và viết lại cả câu.',a:[s],say:s,bank:1,why:'Câu đúng là “'+s+'”'})}
 function say(id,s,vi){return add(id+'s',{t:'say',k:'noi',s:s,vi:vi||''})}
 function ask(p,i){var a=U.p[p].a[i];return add('a'+p+i,{t:'ask',k:'noi',s:pure(a.s),show:a.s,vi:a.vi,f:a.f,re:a.re})}
 function write(i){var t=U.t[i];return add('t'+i,{t:'write',k:'viet',q:t.q,n:t.n,st:t.st,m:t.m,need:t.need,re:t.re})}
 function firstLong(L,not){for(var i=0;i<L.length;i++)if(L[i][1].split(' ').length>=3&&pre+L[i][0]+'o'!=not)return order(L[i][0],L[i][1],L[i][2])}
 [0,1].forEach(function(s){var b=s*4,p=U.p[s],q=p.q,o1=firstLong([1,2,0].map(function(i){return['q'+s+i+'q',q[i].q,q[i].qv]})),od=firstLong([[2,1],[0,1],[1,1],[2,0],[0,0]].map(function(x){var y=q[x[0]];return x[1]?['q'+s+x[0]+'a',y.a,y.av]:['q'+s+x[0]+'q',y.q,y.qv]}),o1),k1=ear(b+1,1);U.o1=U.o1||[];U.o1.push(o1);if(k1==ear(b+1))k1=add('w'+(b+1)+'d',{t:'type',k:'nghe',q:'Nghe và viết lại từ.',a:[U.w[b+1].en],say:U.w[b+1].en,why:'“'+U.w[b+1].en+'” là “'+U.w[b+1].vi+'”.'});
  U.ses.push({name:p.h,vi:pure(q[0].q),can:['Nghe và đọc được: '+U.w.slice(b,b+4).map(function(w){return w.en}).join(', '),'Hỏi và đáp: “'+pure(q[1].q)+'” – “'+q[1].a+'”',U.t[s].q.replace(/^Viết/,'Viết được')],
   moi:[add('d'+s+'b',{t:'dlg',k:'nghe',d:p.d,blind:1}),add('dq'+s,{t:'pick',k:'nghe',q:p.dq[0],o:[p.dq[1],p.dq[2],p.dq[3]],why:p.dq[4],dl:p.d}),add('d'+s+'t',{t:'dlg',k:'nghe',d:p.d}),card(b),card(b+1),card(b+2),card(b+3),ear(b,1),add('p'+s,{t:'rule',k:'np',h:p.h,p:p.pat.split(';;').map(function(x){return x.replace(/\*(.+?)\*/g,'<mark>$1</mark>')}),e:[[q[0].q,q[0].qv],[q[0].a,q[0].av],[q[1].a,q[1].av]],n:p.n}),say('q'+s+'0q',q[0].q,q[0].qv),say('q'+s+'0a',q[0].a,q[0].av)],
   tap:[ear(b+1),ear(b+2),ear(b+3,1),g(s,0),g(s,1),o1,g(s,2),gap(b+2),g(s,3),od,gap(b+3),dict('q'+s+'0a',q[0].a)],
   noi:[say('q'+s+'1',q[1].q+' '+q[1].a,q[1].qv+' '+q[1].av),ask(s,0),ask(s,1),v2e('q'+s+'2a',q[2].a,q[2].av),write(s)],
   kt:[k1,g(s,4),v2e('q'+s+'1a',q[1].a,q[1].av)]})});
 var R=sents(U.r),mid=R.map(function(x,i){return[i,x.split(' ').length]}).filter(function(x){return x[1]>=4&&x[1]<=8}).map(function(x){return x[0]}),m1=mid[0],m2=mid[mid.length-1],Q0=U.p[0].q,Q1=U.p[1].q;
 U.ses.push({name:'Đọc, viết và nói',vi:'Ôn cả Unit '+no,can:['Nhớ lại 8 từ và 2 mẫu câu của Unit '+no,'Đọc hiểu một đoạn văn ngắn',U.t[2].q.replace(/^Viết/,'Viết được')+' Sau đó nói lại.'],
  on:[ear(3,1),ear(6),g(0,0),g(1,1),U.o1[0],U.o1[1],gap(2)],
  moi:[add('b',{t:'board',k:'nghe',w:U.w}),add('rb',{t:'hear',k:'nghe',s:U.r}),rq(0),add('rt',{t:'read',k:'doc',s:U.r}),rq(1),add('tm',{t:'rule',k:'viet',h:'Cách viết đoạn của em',p:U.t[2].st.map(function(x){return x.trim()+(/[.?!]$/.test(x.trim())?'':' …')}),e:sents(U.t[2].m).map(function(x){return[x,'']}),n:'Đây là bài mẫu. Em dùng các mẫu ở trên để viết về mình. Câu nào cũng mở đầu bằng chữ hoa và kết thúc bằng dấu chấm hoặc dấu hỏi.'}),say('rs1',R[1]),say('rs2',R[2])],
  tap:[rq(2),rq(3),ear(0),ear(4),g(0,2),g(1,3),order('ro'+m1,R[m1],'Xếp lại câu trong bài đọc.'),gap(0),order('ro'+m2,R[m2],'Xếp lại câu trong bài đọc.'),gap(4),dict('q11a',Q1[1].a)],
  noi:[say('rs3',R[R.length-3]+' '+R[R.length-2]),ask(1,1),write(2),add('tk',{t:'talk',k:'noi',wr:pre+'t2',q:'Nói to đoạn em vừa viết. Cố gắng nhìn vào người nghe, đừng chỉ nhìn chữ.'})],
  kt:[ear(5),g(0,4),g(1,4),order('q10q',Q1[0].q,Q1[0].qv),v2e('q00a',Q0[0].a,Q0[0].av)]});
 /* ôn bài cũ: buổi 2 ôn buổi 1, buổi 1 ôn Unit trước */
 U.ses[1].on=[ear(0,1),ear(1),g(0,1),g(0,3),U.o1[0],gap(2),pre+'q00ad'];
 if(no==1){var old=[['cat','🐱','con mèo'],['dog','🐶','con chó'],['ball','⚽','quả bóng'],['book','📘','quyển sách'],['red','#e02b20','màu đỏ'],['fish','🐟','con cá']].map(function(x){return{en:x[0],pic:x[1],vi:x[2]}});
  U.ses[0].on=old.map(function(w,i){var o=[1,2,3].map(function(k){return old[(i+k)%6]});return add('x'+i,{t:'pick',k:'nghe',q:'Nghe và chọn hình đúng.',say:w.en,pics:[w].concat(o),o:[w.vi],why:'“'+w.en+'” là “'+w.vi+'”.'})})}
 else{var v='u'+(no-1)+'.';U.ses[0].on=[v+'w7'+(BANK[v+'w7s']?'s':'w'),v+'w2w',v+'g03',v+'g10',UN[no-2].o1[0],v+'w6g',v+'q10ad']}
});
/* mọi câu cần âm thanh của một Unit: [tên người nói, câu] */
function soundList(no){var out=[];Object.keys(BANK).forEach(function(i){var it=BANK[i];if(it.u!=no)return;
 if(it.say)out.push(['',it.say]);if(it.d)it.d.forEach(function(l){out.push([l[0],l[1]])});
 if(it.t=='card')out.push(['',it.w.en],['',it.w.s]);
 if(it.t=='rule')it.e.forEach(function(x){out.push(['',x[0]])});
 if(it.t=='say'||it.t=='ask')out.push(['',it.s]);
 if(it.t=='order')out.push(['',it.c.replace(/\|/g,' ')]);
 if(it.t=='read'||it.t=='hear')sents(it.s).forEach(function(x){out.push(['',x])})});return out}
