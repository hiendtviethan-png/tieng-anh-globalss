/* DÙNG CHUNG CHO LỚP 3 ĐẾN 12: chấm câu gõ, chấm bài viết và lời khen tiếng Anh */
var CHAM=(function(){
var N1='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '),N10='_ _ twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
function so(n){n=+n;if(n<20)return N1[n];if(n<100)return N10[n/10|0]+(n%10?' '+N1[n%10]:'');if(n<1000)return N1[n/100|0]+' hundred'+(n%100?' '+so(n%100):'');if(n<1e6)return so(n/1000|0)+' thousand'+(n%1000?' '+so(n%1000):'');return''+n}
/* bỏ dấu tiếng Việt, ký tự ẩn, các kiểu dấu ' của từng bàn phím, và khoảng trắng quanh dấu ' */
/* các ký tự em hay gõ nhầm khi viết It's, I'm, don't: mọi kiểu dấu ’, dấu phẩy hoặc cách trống thay cho ’, và chữ l, số 1, dấu | thay cho chữ I hoa (nhìn giống hệt nhau) */
var DP=/[\u2018-\u201b\u2032\u2035\u00b4\u0060\u02b9-\u02cb\u02ee\u05f3\ua78b\ua78c\uff07\u02bc\u055a\u07f4]/g,LI=/(^|[^\w'])(?:[lL|](?=[bcdfghjkmnpqrstvwxz'](?!\.)|ll\b|T\b|[^\w'|]|$)|1(?=t'?s?\b|'(?:m|ll|ve|d)\b|(?:m|ve|ll) [a-z]))/g;
function sua(s){return s.replace(DP,"'").replace(/'{2,}/g,"'").replace(LI,'$1I').replace(/([a-z])\s?(?:[^\w\s'.\-–—]|_)\s?(s|re|ll|ve|m|t|d)(?![\w'])/gi,"$1'$2").replace(/\b(i)[.\-–](m|d|ll|ve)(?![\w'.])/gi,"$1'$2").replace(/\b(it|he|she|that|what|where|who|there|let|how|name|they|we|you)[.\-–](s|re|ll|ve|d)(?![\w'.])/gi,"$1'$2").replace(/n[.\-–]t(?![\w'])/gi,"n't").replace(/\b(do|does|did|is|are|was|were|could|should|would|has|have|had|must|need|might|ca|wo)'nt\b/gi,"$1n't").replace(/\bi'am\b/gi,'I am').replace(/([a-z])\.(s|re|ll|ve)(?![\w'])/g,"$1'$2")
 .replace(/\b(it|he|she|that|what|where|who|there|let|how|name) s(?![\w'])/gi,"$1's").replace(/\b(they|we|you) re(?![\w'])/gi,"$1're").replace(/\b(i|you|he|she|it|we|they) (ll|ve|d)(?![\w'])/gi,"$1'$2").replace(/\bi m(?![\w'])/gi,"I'm").replace(/\b(do|does|did|is|are|was|were|could|should|would|has|have|had|must|need|might)n t(?![\w'])/gi,"$1n't").replace(/\b(can|won) t(?![\w'])/gi,"$1't")}
function sach(s){return sua(String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').replace(/[\u200b-\u200d\u2060\ufeff]/g,'').replace(/\u00a0/g,' ')).replace(/[“”]/g,'"')
 .replace(/(\w)\s+'\s*(s|m|re|ll|ve|d|t)\b/gi,"$1'$2").replace(/(\w)'\s+(s|m|re|ll|ve|d|t)\b/gi,"$1'$2")}
var VT={im:'i am',ive:'i have',id:'i would',its:'it is',hes:'he is',shes:'she is',thats:'that is',whats:'what is',wheres:'where is',whos:'who is',hows:'how is',whens:'when is',theres:'there is',theyre:'they are',youre:'you are',theyll:'they will',youll:'you will',itll:'it will',lets:'let us',cant:'can not',cannot:'can not',wont:'will not'};
var CT={color:'colour',colors:'colours',favorite:'favourite',gray:'grey',center:'centre',theater:'theatre',neighbor:'neighbour',practice:'practise',practicing:'practising',mom:'mum',math:'maths',kilometer:'kilometre',kilometers:'kilometres',km:'kilometres',okay:'ok',vietnam:'viet nam',tshirt:'t shirt',icecream:'ice cream',hanoi:'ha noi',theaters:'theatres',centers:'centres',neighbors:'neighbours',neighborhood:'neighbourhood',favorites:'favourites',colorful:'colourful',behavior:'behaviour',labor:'labour',honor:'honour',traveled:'travelled',traveling:'travelling',traveler:'traveller',travelers:'travellers',canceled:'cancelled',jewelry:'jewellery',program:'programme',programs:'programmes',meter:'metre',meters:'metres',liter:'litre',liters:'litres',learned:'learnt',dreamed:'dreamt',burned:'burnt',spelled:'spelt',skillful:'skilful',fulfill:'fulfil',toward:'towards',airplane:'aeroplane',license:'licence',defense:'defence',percent:'per cent',alot:'a lot'};
function chuan(s,h){s=' '+sach(s).toLowerCase()+' ';
 s=s.replace(/(\d)[.,](\d{3})\b/g,'$1$2').replace(/(\d)\s*[:.]\s*00\b/g,"$1 o'clock").replace(/\bo\s*'?\s*clock\b/g,'oclock').replace(/\bt\.\s?v\b/g,'tv').replace(/\bp\.\s?e\b/g,'pe').replace(/\bi\.\s?t\b/g,'it');
 if(h)s=s.replace(/'d(?= (?:better|been|gone|done|had|never|already|just|\w+ed)\b)/g,' had').replace(/'s(?= (?:been|got|gone|done|had|become|already|just|never|lived|worked)\b)/g,' has');
 s=s.replace(/\bcan't\b/g,'can not').replace(/\bwon't\b/g,'will not').replace(/n't\b/g,' not').replace(/\b(is|are|was|were|do|does|did|could|should|would|has|have|had|must|need|might)nt\b/g,'$1 not').replace(/\blet's\b/g,'let us')
  .replace(/\bi'm\b/g,'i am').replace(/'re\b/g,' are').replace(/'ll\b/g,' will').replace(/'ve\b/g,' have').replace(/'d\b/g,' would').replace(/\b(he|she|it|where|what|who|that|name|there|how|when|here)'s\b/g,'$1 is');
 s=s.replace(/'/g,'').replace(/[^a-z0-9]+/g,' ').replace(/\b\d+\b/g,so);
 return s.trim().split(' ').map(function(w){return Object.prototype.hasOwnProperty.call(VT,w)?VT[w]:Object.prototype.hasOwnProperty.call(CT,w)?CT[w]:w.replace(/^(\w{3,}[iy])z(e|es|ed|er|ers|ing|ation|ations)$/,'$1s$2')}).join(' ')}
function tho(s){return sach(s).toLowerCase().replace(/'/g,'').replace(/[^a-z0-9]+/g,' ').trim()}
function dau(s){return(sach(s).match(/\w'\w/g)||[]).length}
/* so một câu: 0 sai, 1 đúng, 2 đúng nhưng dính hoặc tách chữ */
function sat(s){return sach(s).toLowerCase().replace(/[^a-z0-9']+/g,' ').trim()}
function giong(a,v){var x=chuan(a),y=chuan(v),x2=chuan(a,1),y2=chuan(v,1);if(x==y||x2==y||x==y2||x2==y2||tho(a)==tho(v))return 1;return x.replace(/ /g,'')==y.replace(/ /g,'')?2:0}
/* các cách viết khác cũng đúng của câu dịch: đổi chỗ hai vế của "and", đưa thời gian hoặc "please" lên đầu */
function khac(a){var L=[a],m;
 var b=a.replace(/\b((?:the )?[a-z]+) and ((?:the )?[a-z]+)(?=[.!?,]|$)/i,function(z,p,q){return/^(turn|dance|sing|like)$/i.test(q)?z:q+' and '+p});if(b!=a&&!/upstairs|downstairs|straight/i.test(a))L.push(b);
 var t=/^([^.!?]+?),? (in the (?:morning|afternoon|evening)|at noon|at (?:\w+ o'clock|\w+ thirty)|on \w+days(?: and \w+days)?|every day|(?:once|twice) a week|last \w+|today|please)[.!?]$/i;
 L.slice().forEach(function(s){m=s.match(t);if(m&&!/^it'?s$/i.test(m[1])&&m[1].split(' ').length>1)L.push(m[2]+', '+m[1]+'.')});return L}
/* chấm câu gõ. it: câu hỏi, v: chữ em gõ. Trả về {ok, nhac:[lời nhắc], loi: gợi ý khi sai, go: đang bật bộ gõ tiếng Việt} */
function go(it,v){var A=[],full=null,best=0,r={ok:false,nhac:[]};
 it.a.forEach(function(a){A=A.concat(it.bank&&!it.say?khac(a):[a])});
 A.forEach(function(a){var g=giong(a,v)||(it.pre&&it.long?giong(a,it.pre+' '+v):0);if(g&&(!best||g<best))best=g});
 /* câu hỏi đang kiểm tra chính dấu ’ (its, it’s, were, we’re) thì phải viết đúng dấu đó */
 if(best&&(it.pre&&giong(it.pre,it.a[0])||it.k=='np'&&!it.long&&/^(it'?s|we'?re|we'?ll|i'?ll|she'?ll|he'?ll|we'?d)$/.test(sat(it.a[0])))&&!it.a.some(function(a){return sat(a)==sat(v)||chuan(a)==chuan(v)&&/'/.test(sat(a))&&/ /.test(sat(v))}))best=0;
 if(!best&&!it.bank&&!it.long&&/_{3,}/.test(it.q)){
  it.a.forEach(function(a){var c=it.q.replace(/_{3,}/,a);if(giong(c,v)){best=1;full=1}
   var tr=(it.q.split(/_{3,}/)[0].match(/\b(a|an|the|some|my|your)\s*$/i)||[])[1];if(tr&&chuan(v)==chuan(tr+' '+a))best=1});}
 /* lỗi sai chỉ nằm ở dấu câu thì chấm cả dấu câu */
 var cau=it.pre&&sat(it.pre)==sat(it.a[0]);function dc(s){return sach(s).toLowerCase().replace(/\s+/g,' ').replace(/ ([,.;!?])/g,'$1').replace(/[.!?\s]+$/,'').trim()}
 if(best&&cau&&!it.a.some(function(a){return dc(a)==dc(v)}))best=0;
 if(best){r.ok=true;var u=v.trim(),d=it.a[0];
  if(it.bank||it.long||full){if(!/^[^\w]*[A-Z0-9]/.test(sach(u)))r.nhac.push('viết hoa đầu câu');if(/(^|\s)i('|\s|$)/.test(sach(u)))r.nhac.push('viết hoa chữ I');if(!/[.?!]["”]?$/.test(u))r.nhac.push('thêm dấu cuối câu')}
  if(tho(d)==tho(u)&&dau(u)<dau(d))r.nhac.push('viết dấu ’ như trong “'+(d.match(/\S*\w['’]\w\S*/)||[d])[0].replace(/[.,!?]+$/,'')+'”');
  if(!/\d/.test(d)&&/(^|[^\w'’])[l1|](?=[mtsnfdv]|['’`´]|\s)/.test(u)&&/(^|\W)I/.test(sach(u)))r.nhac.push('gõ chữ I hoa, đừng gõ nhầm chữ l (chữ lờ)');
  if(best==2)r.nhac.push('viết đúng khoảng cách: “'+d+'”');return r}
 if(/[^\x00-\x7f’‘“”´–—…\u00a0\u200b-\u200d]/.test(v)&&/[\u0300-\u036fđĐ]/.test(v.normalize('NFD')))r.go=true;
 var x=chuan(it.a[0]).split(' '),y=chuan(v).split(' '),du=y.filter(function(w){var i=x.indexOf(w);if(i>=0){x.splice(i,1);return false}return true});
 /* chỉ ra đúng chữ em đã gõ, không phải chữ máy đã đổi */
 var go0=[];du.forEach(function(w){v.trim().split(/\s+/).some(function(t){t=t.replace(/^[^\w]+|[.,!?;:"”]+$/g,'');if(t&&go0.indexOf(t)<0&&chuan(t).split(' ').indexOf(w)>=0){go0.push(t);return true}})});
 if(!it.bank&&!it.long)r.loi=giong(it.a[0],v)?'Chỗ này cần viết đúng dấu ’.':'Em so từng chữ với đáp án nhé.';
 else if(du.length)r.loi=go0.length?'Chỗ cần sửa: '+go0.slice(0,3).map(function(w){return'“'+w+'”'}).join(', ')+'.':'';
 else if(x.length)r.loi='Câu của em còn thiếu '+x.length+' từ.';
 else r.loi='Em dùng đủ từ rồi, chỉ sai thứ tự.';
 if(cau&&giong(it.a[0],v))r.loi='Các từ đúng rồi, chỉ sai dấu câu.';
 return r}
var GO='Máy đang gõ tiếng Việt có dấu nên chữ bị đổi. Em chuyển bàn phím sang tiếng Anh (EN) rồi gõ lại nhé. Lần này không tính là sai. Nếu không đổi được, em bấm “Xem đáp án”.';
/* chấm bài viết. Phải có: đủ câu, đúng mẫu, không sai ngữ pháp. Chữ hoa và dấu câu chỉ nhắc, không làm mất điểm */
function thay(v){return v.replace(/\b(im)\b/gi,"I'm").replace(/(^|[^\w'])i(?=$|[^\w])/g,'$1I').replace(/\bits\b/gi,function(z){return z[0]+"t's"}).replace(/\b(he|she|that|what|where|who|how|there|let)s\b/gi,"$1's").replace(/\b(they|you)re\b/gi,"$1're").replace(/\b(they|you)ll\b/gi,"$1'll").replace(/\bid like\b/gi,"I'd like")
  .replace(/\b(is|are|was|were|do|does|did|could|should|would|has|have|had|must|need|might)nt\b/gi,"$1n't").replace(/\bcant\b/gi,"can't").replace(/\bwont\b/gi,"won't").replace(/\b(name)s (?=[A-Z])/g,"$1's ").replace(/\b(my|his|her|your) names (?!are\b)/gi,"$1 name's ").replace(/(^|[.!?,]\s*)(i|we)ll (?=[a-z])/gi,"$1$2'll ").replace(/\bfavorite\b/gi,'favourite').replace(/\bcolor\b/gi,'colour').replace(/\s+/g,' ')}
function viet(it,raw){var v=sach(raw).replace(/\b(Mr|Mrs|Ms|Dr)\./g,'$1').replace(/(\d)[.](\d)/g,'$1:$2').trim(),S=[],hoa=true,cham=true;
 v.split(/\n+/).forEach(function(l){(l.match(/[^.!?]+[.!?]*/g)||[]).forEach(function(x){if(!/\w/.test(x))return;S.push(x);var c=(x.match(/\w/)||[''])[0];if(c!=c.toUpperCase())hoa=false;if(!/[.!?]$/.test(x.trim()))cham=false})});
 var n=S.length+S.filter(function(x){return/^\W*(hello|hi|goodbye|bye)\b[^,]*,\s*\w+('|\s)/i.test(x)&&x.trim().split(/\s+/).length>3}).length,re=new RegExp(it.re,'i'),t=thay(v),er=[];
 var ND="(?:^|[.!?,]\\s*|\\b(?:and|but|because|so)\\s+)";
 function co(p){return new RegExp(ND+p,'i').test(t)}
 if(co('(he|she|it) (are|am)\\b'))er.push('“he”, “she”, “it” đi với “is”.');
 if(co('(he|she) have\\b'))er.push('“he”, “she” đi với “has”.');
 if(/\bI (has|is|are)\b/.test(t.replace(/\band I\b/g,'and me')))er.push('“I” đi với “am” hoặc “have”.');
 if(co('(they|we|you) (is|am|has)\\b'))er.push('“they”, “we”, “you” đi với “are” hoặc “have”.');
 if(/\ba (ear|eye|eraser|elephant|egg|apple|orange)\b/i.test(t))er.push('Trước ear, eye, eraser, elephant, egg, apple, orange dùng “an”.');
 if(/\b(two|three|four|five|six|seven|eight|nine|ten) (year|dog|cat|rabbit|bird|parrot|book|pen|pencil|doll|car|window|chair|brother|sister)\b(?!-)/i.test(t))er.push('Từ hai trở lên, tên đồ vật hoặc con vật thêm “s”.');
 var nhac=[];if(!hoa)nhac.push('Mỗi câu bắt đầu bằng chữ hoa.');if(!cham)nhac.push('Cuối mỗi câu có dấu chấm hoặc dấu hỏi.');if(/(^|[^\w'])i(?=$|[^\w])/.test(v))nhac.push('Chữ “I” (tớ) luôn viết hoa.');
 if(/\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|april|june|july|august|september|october|november|december)/.test(v))nhac.push('Tên thứ và tên tháng viết hoa.');
 var du=n>=it.n,mau=re.test(v)||re.test(t);
 if(!du)er.unshift('Em viết thêm cho đủ '+it.n+' câu nhé.');if(!mau)er.unshift('Bài cần: '+it.need.charAt(0).toLowerCase()+it.need.slice(1)+'.');
 return{c:[['Đủ '+it.n+' câu',du],['Mỗi câu bắt đầu bằng chữ hoa',!!v&&hoa],['Câu nào cũng có dấu kết thúc',!!v&&cham],[it.need,mau]],er:er,nhac:nhac,ok:!!v&&du&&mau&&!er.length,go:/[\u0300-\u036f]/.test(raw.normalize('NFD'))&&!mau}}
/* chấm đoạn văn, thư, email từ lớp 6. it.n: số từ ít nhất; it.pts: [[ý cần có, mẫu]]; nếu không có thì dùng it.need, it.re */
function doan(it,raw){var v=sach(raw).trim(),w=v.replace(/\b(Mr|Mrs|Ms|Dr|etc)\./gi,'$1').replace(/(\d)\.(\d)/g,'$1:$2').replace(/\b([ap])\.m\.(?=\s*(?:$|[A-Z]))/g,'$1m.').replace(/\b([ap])\.m\b\.?/gi,'$1m').replace(/\.{2,}/g,'.'),hoa=true,cham=true,t=thay(v),er=[],nhac=[];
 var D=w.split(/\n+/).filter(function(l){return/\w/.test(l)});
 D.forEach(function(l,k){var thu=D.length>1&&(/^\s*(dear|hi|hello|to|from|subject|date|time|place|title|best|love|yours|regards|sincerely|see you|thanks|kind|warm)\b/i.test(l)&&l.trim().split(/\s+/).length<9||l.trim().split(/\s+/).length<5||!k&&!/[.!?]/.test(l)&&l.trim().split(/\s+/).length<13);
  (l.match(/[^.!?]+[.!?]*/g)||[]).forEach(function(x){if(!/\w/.test(x))return;var c=(x.match(/\w/)||[''])[0];if(c!=c.toUpperCase())hoa=false;if(!thu&&!/[.!?:]["')\s]*$/.test(x))cham=false})});
 var N=(v.match(/[A-Za-z0-9']+/g)||[]).length,ND="(?:^|[.!?,;]\\s*|\\b(?:and|but|because|so|that|when|if)\\s+)";
 function co(p){return new RegExp(ND+p,'i').test(t)}
 if(/(^|[.!?,]\s*)I (has|is|are)\b/.test(t))er.push('“I” đi với “am” hoặc “have”.');
 if(co('(they|we|you) (is|am|has|was)\\b'))er.push('“they”, “we”, “you” đi với “are”, “were” hoặc “have”.');
 if(co('(he|she|it) (are|am|were|have)\\b')&&!/\b(if|wish|as if|as though|though)\b[^.!?]*\b(he|she|it) were\b/i.test(t)&&!/\b(suggest|recommend|insist)\w*\b[^.!?]*\b(he|she|it) have\b/i.test(t))er.push('“he”, “she”, “it” đi với “is”, “was” hoặc “has”.');
 if(/\b(should|will|can|must|could|might)(n't| not)? to\b/i.test(t))er.push('Sau should, will, can, must không có “to”.');
 if(/\benjoy(s|ed)? to\b/i.test(t))er.push('Sau “enjoy” dùng V-ing.');
 if(/\b(didn't|did not) (went|gave|made|bought|taught|took|saw|was|were|had|got|came|ate)\b/i.test(t))er.push('Sau “didn’t” động từ về nguyên mẫu.');
 if(/\balthough\b[^.!?]*,\s*but\b/i.test(t))er.push('Không dùng “although” và “but” trong cùng một câu.');
 if(!hoa)nhac.push('Mỗi câu bắt đầu bằng chữ hoa.');if(!cham)nhac.push('Cuối mỗi câu có dấu kết thúc.');if(/(^|[^\w'])i(?=$|[^\w.])/.test(v))nhac.push('Chữ “I” luôn viết hoa.');
 var P=(it.pts||[[it.need,it.re]]).map(function(p){var e=new RegExp(p[1],'i');return[p[0],!!v&&(e.test(v)||e.test(t))]}),thieu=P.filter(function(p){return!p[1]});
 if(thieu.length)er.unshift('Bài còn thiếu: '+thieu.map(function(p){return p[0].charAt(0).toLowerCase()+p[0].slice(1)}).join('; ')+'.');
 if(N<it.n)er.unshift('Em viết thêm khoảng '+(it.n-N)+' từ nữa nhé.');
 return{c:[['Đủ '+it.n+' từ trở lên (đang có '+N+' từ)',N>=it.n],['Mỗi câu bắt đầu bằng chữ hoa',!!v&&hoa],['Câu nào cũng có dấu kết thúc',!!v&&cham]].concat(P),er:er,nhac:nhac,ok:!!v&&N>=it.n&&!thieu.length&&!er.length,go:/[\u0300-\u036f]/.test(raw.normalize('NFD'))&&thieu.length>0}}
return{chuan:chuan,go:go,viet:viet,doan:doan,GO:GO,khac:khac}})();

/* ===== LỜI KHEN BẰNG TIẾNG ANH ===== (sửa lời khen ở đây thì phải tạo lại chung/khen.js) */
var KHEN={
 dung:[['Great job!','Em làm tốt lắm!'],['Well done!','Làm tốt lắm!'],['Excellent!','Xuất sắc!'],['Awesome!','Tuyệt vời!'],['Fantastic!','Quá hay!'],['Perfect!','Hoàn hảo!'],['Amazing!','Thật đáng nể!'],['Wonderful!','Tuyệt quá!'],['Good work!','Bài làm tốt!'],['You did it!','Em làm được rồi!'],['That\'s right!','Đúng rồi!'],['You\'re a star!','Em là ngôi sao!'],['Super!','Siêu quá!'],['Way to go!','Giỏi lắm!']],
 sua:[['Good try!','Em cố gắng tốt lắm!'],['Almost there!','Sắp đúng rồi!'],['Try again!','Thử lại nhé!'],['You can do it!','Em làm được mà!']],
 sai:[['Don\'t give up!','Đừng bỏ cuộc nhé!'],['Nice try!','Em đã cố gắng!'],['Keep going!','Cố lên nào!']],
 lai:[['You got it!','Em sửa đúng rồi!'],['Now you know it!','Giờ thì em biết rồi!']],
 viet:[['Great writing!','Bài viết hay lắm!'],['I love your writing!','Bài viết của em rất hay!']],
 noi:[['Great speaking!','Em nói hay lắm!'],['Good for you!','Giỏi quá!'],['Keep it up!','Cứ thế phát huy nhé!']],
 chuoi:{3:['Three in a row!','Đúng 3 câu liền!'],5:['Five in a row! Super!','Đúng 5 câu liền!'],10:['Ten in a row! You\'re amazing!','Đúng 10 câu liền!']},
 het:[['Congratulations! You finished the lesson!','Chúc mừng em đã học xong!'],['Hooray! I\'m so proud of you!','Hoan hô! Thầy cô rất tự hào về em!']],
 lon:[['Spot on!','Chính xác tuyệt đối!'],['Nicely done!','Làm rất gọn gàng!'],['Impressive!','Rất ấn tượng!'],['Sharp thinking!','Tư duy sắc bén!'],['Nailed it!','Trúng phóc!'],['Outstanding!','Nổi bật lắm!'],['Great job!','Em làm tốt lắm!'],['Well done!','Làm tốt lắm!'],['Excellent!','Xuất sắc!'],['Good work!','Bài làm tốt!'],['That\'s right!','Đúng rồi!'],['Brilliant!','Rất xuất sắc!']],
 cu:{},lien:0,
 lay:function(k){var L=this[k],i;do{i=Math.random()*L.length|0}while(L.length>1&&i==this.cu[k]);this.cu[k]=i;return L[i]},
 /* đúng ngay lần đầu thì cộng chuỗi, sai thì đếm lại từ đầu */
 cham:function(ok,lan){if(ok&&lan==1){this.lien++;return this.chuoi[this.lien]||(this.lien>10&&this.lien%10==0?this.chuoi[10]:this.lay('dung'))}this.lien=0;return this.lay(ok?'lai':'sai')},
 html:function(x,sao){return'<p class="khen">'+(sao?'<i aria-hidden="true">⭐</i>':'')+'<b lang="en">'+x[0]+'</b><span>'+x[1]+'</span></p>'},
 /* lớp 10–12 dùng lời khen hợp lứa tuổi hơn */
 cap3:function(){this.dung=this.lon;this.chuoi[5]=['Five in a row!','Đúng 5 câu liền!'];this.chuoi[10]=['Ten in a row! Outstanding!','Đúng 10 câu liền!'];this.het=[['Congratulations! You finished the lesson!','Chúc mừng em đã học xong!'],['Great effort today!','Hôm nay em đã rất cố gắng!']]},
 moi:function(){var s=this,o=[];['dung','lon','sua','sai','lai','viet','noi','het'].forEach(function(k){s[k].forEach(function(x){o.push(x[0])})});[3,5,10].forEach(function(k){o.push(s.chuoi[k][0])});return o}};
