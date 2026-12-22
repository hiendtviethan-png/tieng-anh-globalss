var DE=window.DE||[];
window.DEMAP=window.DEMAP||{};
(function(){
function R(x,y,w,h,t,f,fs){return'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+(f||'#fff')+'" stroke="#07525c" stroke-width="2"/><text x="'+(x+w/2)+'" y="'+(y+h/2+6)+'" text-anchor="middle" font-size="'+(fs||15)+'"'+(t.length==1?' font-weight="800"':'')+'>'+t+'</text>'}
var L='#e6defa';
DEMAP.library='<svg viewBox="0 0 640 430" role="img" aria-label="Library ground floor plan"><rect x="20" y="20" width="600" height="360" fill="#f6fbfb" stroke="#07525c" stroke-width="4"/>'+R(290,170,80,60,'Stairs','#dff1f3')+R(250,320,140,32,'Reception','#fff')+R(20,20,130,90,'A',L,22)+R(150,20,170,60,'B',L,22)+R(320,20,170,60,'Toilets')+R(490,20,130,90,'C',L,22)+R(20,190,100,80,'D',L,22)+R(520,170,100,90,'E',L,22)+R(20,290,130,90,'F',L,22)+R(490,290,130,90,'G',L,22)+R(400,185,60,40,'H',L,22)+'<path d="M290 380H350" stroke="#f6fbfb" stroke-width="7"/><text x="320" y="412" text-anchor="middle" font-size="16" font-weight="700">↑ Entrance</text></svg>';
function sea(){return'<rect width="640" height="330" fill="#eef7ea"/><path d="M0 270Q160 245 320 270T640 262V330H0Z" fill="#a8d8ea"/><text x="320" y="312" text-anchor="middle" font-size="17">Sea</text>'}
function nw(){return'<g transform="translate(608 34)"><path d="M0 -20L7 6H-7Z" fill="#07525c"/><text y="22" text-anchor="middle" font-size="15" font-weight="700">N</text></g>'}
function h(x,y,n){for(var i=0,s='';i<n;i++)s+='<path d="M'+(x+i*30)+' '+y+'l11 -10 11 10v13h-22z" fill="#fff" stroke="#07525c" stroke-width="2"/>';return s}
function t(x,y,s){return'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="15">'+s+'</text>'}
DEMAP.v1='<svg viewBox="0 0 640 330" role="img" aria-label="Sandwick in 1980">'+sea()+'<path d="M0 150H640" stroke="#d9c7a0" stroke-width="12"/><path d="M330 150V262" stroke="#d9c7a0" stroke-width="8"/>'+t(80,176,'Main road')+h(60,110,6)+t(145,90,'Houses')+R(360,60,200,70,'Farmland','#dcecc8')+R(210,185,100,46,'Fish market')+R(352,185,80,46,'Shops')+R(470,175,130,66,'Forest','#b9dcae')+'<path d="M330 262V292" stroke="#07525c" stroke-width="7"/>'+t(385,288,'Fishing port')+nw()+'</svg>';
DEMAP.v2='<svg viewBox="0 0 640 330" role="img" aria-label="Sandwick today">'+sea()+'<path d="M0 150H640" stroke="#d9c7a0" stroke-width="12"/><path d="M330 150V262" stroke="#d9c7a0" stroke-width="8"/>'+t(80,176,'Main road')+h(60,110,6)+h(60,60,6)+t(145,38,'Houses')+R(360,60,200,70,'Golf course','#dcecc8')+R(210,185,100,46,'Restaurants')+R(352,185,80,46,'Shops')+R(470,175,130,30,'Hotel')+R(470,211,130,30,'Car park')+'<path d="M330 262V292" stroke="#07525c" stroke-width="7"/>'+t(385,288,'Marina')+nw()+'</svg>';
})();
DE.push(String.raw`DE 4|Đề 4|Nghe: lớp học nấu ăn, thư viện mới (có sơ đồ), vườn trường, giờ đường sắt · Đọc: vườn nổi Mexico, làm mát thành phố, trí nhớ có đáng tin
#L1 Cookery classes
N Part 1. You will hear a woman telephoning a cookery school to ask about classes. First, you have some time to look at questions 1 to 6.
W 1-6|30
N Now listen carefully and answer questions 1 to 6.
A Assistant|m|Thyme and Table Cookery School, good morning.
A Woman|n|Good morning. I'd like to buy a cookery class as a present for my father. He's just retired, and he can't even boil an egg.
A Assistant|m|What a lovely idea. We've got three that would suit a beginner. Shall I tell you about them?
A Woman|n|Yes, please.
A Assistant|m|The first is called First Steps. It's all about the basics, how to chop, how to fry, and so on. {{1:By the end he'd be able to make a good soup}} and a simple main course.
A Woman|n|That sounds about right. When is it?
A Assistant|m|It's on Tuesday mornings, from ten till one, and {{2:it runs for four weeks}}. The price is a hundred and sixty pounds, with all the ingredients.
A Woman|n|OK. And the second?
A Assistant|m|That's Bread for Everyone. It's just one day, a Saturday. {{3:We start early, at half past eight}}, because the dough needs time to rise.
A Woman|n|He does love bread. How much is that one?
A Assistant|m|Eighty-five pounds. And {{4:everyone goes home with a free book}} of recipes as well as what they've baked.
A Woman|n|Nice. And the last one?
A Assistant|m|The last one's called Catch of the Day, and it's about cooking fish. It isn't here at the school. {{5:It takes place in a restaurant by the harbour}}, with a professional chef. That's on a Friday evening.
A Woman|n|Is that suitable for somebody who's never cooked?
A Assistant|m|Yes, absolutely. {{6:The only thing is that the group's very small, with a maximum of six people}}, so it fills up quickly. It costs seventy pounds.
N Before you hear the rest of the conversation, you have some time to look at questions 7 to 10.
W 7-10|30
N Now listen and answer questions 7 to 10.
A Woman|n|I think I'll go for the bread one. Is there a place in March?
A Assistant|m|Let me see. The first of March is full. {{7:There are two places left on the twenty-second}}.
A Woman|n|That's perfect. It's just after his birthday.
A Assistant|m|Great. Does your father have any allergies?
A Woman|n|{{8:He can't eat nuts}}. He's fine with milk and eggs.
A Assistant|m|Thanks for telling me. We'll keep them out of the kitchen that day. Now, he should wear something comfortable, with short sleeves if possible. We've got aprons here.
A Woman|n|Is there anything he should bring?
A Assistant|m|{{9:Just a large box, so that he can carry his bread home}}.
A Woman|n|All right. And how will I get the voucher? Can you email it?
A Assistant|m|We can, but as it's a present, most people like to have a card. {{10:I can put it in the post today}}, if you give me your address.
A Woman|n|Yes, that would be much nicer. It's nineteen Holly Road.
N That is the end of part 1.
G gap|1-6|Complete the table below.\nWrite ONE WORD AND/OR A NUMBER for each answer.
T Class|Main information|Other details
T First Steps|learn to make a [1] and a main course|Tuesday mornings, for [2] weeks; £160
T Bread for Everyone|a Saturday, starting at [3] a.m.|participants receive a free [4]; £85
T Catch of the Day|a Friday evening, held in a [5]|no more than [6] people; £70
G gap|7-10|Complete the notes below.\nWrite ONE WORD AND/OR A NUMBER for each answer.
H Booking: Bread for Everyone
B Date: [7] March
B Food allergy: [8]
B Bring: a large [9]
B Voucher will be sent by [10]
= 1|soup|“he'd be able to make a good soup and a simple main course”.
= 2|4^four|“it runs for four weeks”. Số 160 là giá tiền, không phải số tuần. Khi làm bảng, hãy đọc hết một hàng trước khi nghe.
= 3|8.30^8:30^half past eight^eight thirty|“half past eight”. Viết 8.30 hoặc 8:30 đều được.
= 4|book|“everyone goes home with a free book of recipes”.
= 5|restaurant|“It takes place in a restaurant by the harbour”.
= 6|6^six|“a maximum of six people” = no more than six.
= 7|22^22nd^twenty second|Bẫy: ngày 1 tháng 3 đã kín. Còn chỗ “on the twenty-second”.
= 8|nuts^nut|“He can't eat nuts”. Sữa và trứng thì ăn được.
= 9|box|“Just a large box”. Tạp dề thì trường có sẵn.
= 10|post|Email được nhắc nhưng khách chọn thiệp gửi bưu điện: “put it in the post today”.
#L2 The new city library
N Part 2. You will hear a librarian talking to a group of visitors in a new library. First, you have some time to look at questions 11 to 14.
W 11-14|30
N Now listen carefully and answer questions 11 to 14.
A Librarian|c|Hello, everybody, and welcome to the new Central Library. We've been open for just three weeks, so you're among the first to see it.
A Librarian|c|The old library on King Street was much loved, and some of you probably did your homework there. We had to leave it, but not because of its size, as the newspapers said. {{11:The building was damp, and it was starting to damage the books}}. Repairing it would have cost more than building this one.
A Librarian|c|Before the architects drew anything, we asked four thousand local people what they wanted from a library. We expected them to say more computers. {{12:What they actually asked for, more than anything else, was somewhere quiet to sit}}. So that's what we've tried to give you, on the top floor.
A Librarian|c|Now, the thing people talk about most is the roof. It's covered with grass and wild flowers. It keeps the building cool in summer, and it looks wonderful, but {{13:its main job is to hold rainwater, which we use for flushing the toilets}}. That saves about half the water that we'd otherwise need.
A Librarian|c|You can join today, and it's free. You used to need proof of your address, but {{14:we've changed that, and now all we ask for is something with your photograph on it}}. You can borrow twenty books at a time, and we don't charge fines any more if they're late.
N Before you hear the rest of the talk, you have some time to look at questions 15 to 20.
W 15-20|30
N Now listen and answer questions 15 to 20.
A Librarian|c|Let me explain where everything is on this floor. Please look at your plan. We're at the entrance, at the bottom, with the reception desk right in front of us, and the stairs behind it, in the middle of the building.
A Librarian|c|The first thing most people look for is the café. {{15:As you come in, it's in the corner on your right, at the front of the building}}, so you get the sun in the morning.
A Librarian|c|On the opposite side, {{16:in the front corner on your left, you'll find the children's library}}. It's got its own little door, so that parents don't have to carry pushchairs through the whole building.
A Librarian|c|If you walk on past the children's library, along the left-hand wall, {{17:about halfway down you'll come to the music room}}. There's a piano in there that anybody can play, and don't worry, the walls are very thick.
A Librarian|c|{{18:The local history collection is right at the back, in the left-hand corner}}. We've got maps going back to 1720.
A Librarian|c|Next to that, along the back wall, there's the meeting room. {{19:It's between local history and the toilets}}. Any community group can use it free of charge, but you do need to book.
A Librarian|c|And lastly, the self-service machines, where you borrow and return your books. {{20:You'll see them just to the right of the stairs}}, in the open area. If you have any trouble with them, just ask one of us.
A Librarian|c|OK, let's go up to the first floor.
N That is the end of part 2.
G mc|11-14|Choose the correct letter, A, B or C.
Q 11|Why did the library leave its old building?
o It was too small.
o Its condition was harming the books.
o It was too expensive to rent.
Q 12|What did local people want most?
o a peaceful place
o more computers
o longer opening hours
Q 13|What is the most important purpose of the roof?
o keeping the building cool
o attracting wildlife
o collecting water
Q 14|To join the library, people now need to show
o proof of their address.
o photo identification.
o a bank card.
G map|15-20|Label the plan below.\nWrite the correct letter, A–H, next to questions 15–20.
X library
O A
O B
O C
O D
O E
O F
O G
O H
Q 15|Café
Q 16|Children's library
Q 17|Music room
Q 18|Local history collection
Q 19|Meeting room
Q 20|Self-service machines
= 11|B|“The building was damp, and it was starting to damage the books”. A bị bác bỏ: “not because of its size, as the newspapers said”.
= 12|A|“somewhere quiet to sit” = a peaceful place. Máy tính là điều thư viện DỰ ĐOÁN.
= 13|C|“its main job is to hold rainwater”. Làm mát cũng đúng nhưng không phải việc chính. Chú ý chữ “most important” trong câu hỏi.
= 14|B|“something with your photograph on it” = giấy tờ có ảnh. A là quy định cũ (“You used to need”).
= 15|G|Góc trước, bên PHẢI khi bước vào → G.
= 16|F|Góc trước, bên TRÁI → F.
= 17|D|Dọc tường trái, khoảng giữa → D.
= 18|A|Phía sau cùng, góc trái → A.
= 19|B|Tường sau, giữa local history (A) và Toilets → B.
= 20|H|Ngay bên phải cầu thang, chỗ trống → H. E là bẫy vì cũng ở bên phải nhưng sát tường.
#L3 Research into school gardens
N Part 3. You will hear two trainee teachers, Beth and Oscar, discussing their research into school gardens. First, you have some time to look at questions 21 to 24.
W 21-24|30
N Now listen carefully and answer questions 21 to 24.
A Beth|u|Oscar, have you got ten minutes? I want to check that we agree about the school gardens project before we see Dr Whitlock.
A Oscar|b|Sure. I've got my notes here. Which bit are you worried about?
A Beth|u|The beginning, really. How are we going to explain why we chose it? I know a lot of people are interested in healthy eating.
A Oscar|b|Yes, but for me it was something else. {{21:When I was teaching in that school last spring, there was a boy who never said a word in class. And in the garden he was explaining to everyone how to plant beans}}. I wanted to know if that was common.
A Beth|u|That's a great way to start. Tell that story. Now, we visited five schools. What did you think of the way they used their gardens?
A Oscar|b|I was a bit disappointed. {{22:In four of them it was only the science teachers who took classes outside}}. You could do so much more with it, maths, art, writing.
A Beth|u|I agree. Though I did see one lovely poetry lesson.
A Oscar|b|What about the problems? The head teachers all mentioned money, didn't they?
A Beth|u|They did, but when I looked at the figures, a garden costs very little after the first year. {{23:What really kills them is when one person has done all the work, and then that person leaves}}. We saw that twice.
A Oscar|b|Yes, the one at Hill Road was completely covered in weeds. It was so sad.
A Beth|u|And then the summer holidays. Who does the watering?
A Oscar|b|{{24:I liked what they did at Parkside. They let local families look after the garden in August, and in return they could keep whatever was ready to eat}}. It didn't cost the school a penny.
A Beth|u|Brilliant. That should go in our recommendations.
N Before you hear the rest of the discussion, you have some time to look at questions 25 to 30.
W 25-30|30
N Now listen and answer questions 25 to 30.
A Oscar|b|Right, let's talk about the children. We interviewed sixty of them. What surprised you most?
A Beth|u|Two things, I think. I knew they'd enjoy being outside. But {{25,26:I didn't expect them to talk so much about failure. They'd say things like, all our carrots died, so we tried again in a different place. They seemed quite relaxed about it}}.
A Oscar|b|Yes, that struck me too. In class they hate getting things wrong.
A Beth|u|What was the other one? Oh yes. {{25,26:The older ones helping the younger ones, without being told to}}. The teachers hadn't planned that at all.
A Oscar|b|That's true. I'd thought they might eat more vegetables at home, but only a few parents said so.
A Beth|u|And their test results in science were about the same as other children's. We'll have to be honest about that.
A Oscar|b|Of course. Now, we've got to compare our work with the articles we read. Shall we say what we think of each one?
A Beth|u|OK. There's the one by Morales, from Mexico.
A Oscar|b|{{27:I found that one so useful, because it followed the same children for six years}}. Hardly anyone does that.
A Beth|u|Then Lindgren's, on Swedish schools.
A Oscar|b|Hmm. {{28:It's well written, but she only asked the teachers. There's nothing from the children themselves}}.
A Beth|u|Good point. And the Australian one, by Tran?
A Oscar|b|I liked the results, but {{29:the schools in it were all private ones with lots of money}}. I don't think you can say the same would happen here.
A Beth|u|No. And finally Okafor's.
A Oscar|b|{{30:That's the one that gives step-by-step advice on setting up a garden}}. It's not really research, but any teacher could pick it up and use it tomorrow.
A Beth|u|Great. I think we're ready for Dr Whitlock.
N That is the end of part 3.
G mc|21-24|Choose the correct letter, A, B or C.
Q 21|Oscar became interested in school gardens because of
o his concern about children's diets.
o an article he had read.
o the behaviour of one pupil.
Q 22|What was Oscar's criticism of the schools they visited?
o The gardens were too small.
o The gardens were used for only one subject.
o The teachers did not like going outside.
Q 23|According to Beth, school gardens usually fail because
o they depend on a single person.
o they are too expensive to run.
o head teachers do not support them.
Q 24|What did Oscar like about Parkside School?
o It closed its garden in summer.
o It sold its vegetables to local people.
o It involved the community in caring for the garden.
G two|25-26|Choose TWO letters, A–E.
Q 25-26|Which TWO things about the children surprised the students?
o They ate more vegetables at home.
o They accepted failure calmly.
o They did better in science tests.
o They helped each other naturally.
o They preferred to stay indoors.
G match|27-30|What does Oscar say about each article?\nChoose FOUR answers from the box and write the correct letter, A–F.
O A|It leaves out an important group.
O B|It is out of date.
O C|It covers a long period of time.
O D|It offers practical guidance.
O E|It disagrees with their own results.
O F|It may not apply to ordinary schools.
Q 27|Morales
Q 28|Lindgren
Q 29|Tran
Q 30|Okafor
= 21|C|Câu chuyện về cậu bé im lặng trong lớp nhưng nói nhiều ngoài vườn = the behaviour of one pupil. A là lý do của “a lot of people”, Oscar nói “for me it was something else”.
= 22|B|“only the science teachers who took classes outside” = chỉ dùng cho một môn.
= 23|A|“one person has done all the work, and then that person leaves”. B là lời hiệu trưởng, nhưng Beth xem số liệu thấy chi phí rất thấp.
= 24|C|“They let local families look after the garden” = involved the community. B sai: họ được giữ rau, không phải mua.
= 25|B|“I didn't expect them to talk so much about failure… quite relaxed about it”.
= 26|D|“The older ones helping the younger ones, without being told to”. A và C đều bị bác bỏ ngay sau đó.
= 27|C|“followed the same children for six years” = thời gian dài.
= 28|A|“There's nothing from the children themselves” = bỏ sót một nhóm quan trọng.
= 29|F|“all private ones with lots of money… I don't think you can say the same would happen here” = khó áp dụng cho trường thường.
= 30|D|“step-by-step advice… any teacher could use it” = practical guidance.
#L4 How railways changed time
N Part 4. You will hear part of a lecture about the history of standard time. First, you have some time to look at questions 31 to 40.
W 31-40|45
N Now listen carefully and answer questions 31 to 40.
A Lecturer|w|If I asked you what time it is, you'd look at your phone, and everyone in this room would give me the same answer. We take that completely for granted. But two hundred years ago, every town kept its own time.
A Lecturer|w|Noon was simply the moment when the sun was at its highest. Because the Earth turns, noon in Bristol, in the west of England, came about ten minutes after noon in London. {{31:Nobody minded, because no form of transport was fast enough for it to matter}}. If you travelled by coach, {{32:the guard carried a watch}} that was specially set to lose or gain a few minutes along the way.
A Lecturer|w|Then came the railways. Suddenly ten minutes was important. Passengers missed their trains because the station clock and the church clock didn't agree. More seriously, {{33:if two trains were using the same track, a mistake about the time could cause an accident}}.
A Lecturer|w|In 1840 the Great Western Railway decided to use London time at all its stations, and within a few years most other companies had done the same. But towns didn't always like it. {{34:In some places people felt it was an insult to their local pride}}. A few public clocks were actually made with two minute hands, one for local time and one for railway time. You can still see one in Bristol today.
A Lecturer|w|How did all the clocks get the right time? The answer was the telegraph. {{35:From 1852 a signal was sent along the wires every day from the observatory at Greenwich}}. And there was a more unusual service. {{36:A family called Belville sold the time. They set a watch at Greenwich and carried it round to shops}} and offices in London, and they went on doing it until 1940.
A Lecturer|w|The law was slow to catch up. It wasn't until 1880 that a single time became legal for the whole of Great Britain. {{37:Before that there were arguments in court, for example about whether somebody had arrived too late}}, because nobody could say officially which time was correct.
A Lecturer|w|In larger countries the problem was much worse. In the United States there were dozens of different railway times. On the eighteenth of November 1883 the railway companies divided the country into zones. It became known as {{38:the day of two noons}}, because in many cities the clocks were stopped and noon happened twice.
A Lecturer|w|The following year, representatives of twenty-five nations met in Washington, and they agreed that the world's time should be measured from Greenwich. The choice was a practical one. {{39:Most of the world's ships were already using maps based on it}}. France wasn't happy, and it kept Paris time until 1911.
A Lecturer|w|So what should we learn from this? We think of time as something natural, but the time on your phone is really an agreement, and it was made for business. Even today {{40:governments change their time zone for political reasons}}, or to be closer to an important trading partner. The sun, you might say, no longer has much to do with it.
N That is the end of part 4. You now have two minutes to check your answers.
G gap|31-40|Complete the notes below.\nWrite ONE WORD ONLY for each answer.
H Before the railways
B Differences in local time did not matter because [31] was slow
B On coaches, the guard had a special [32]
H Effects of the railways
B Confusion about time could lead to an [33] on the track
B Some towns were against London time because of local [34]
H Spreading the correct time
B 1852: a daily [35] was sent from Greenwich by telegraph
B The Belville family visited offices and [36] with a watch
H Making it official
B Before 1880 there were arguments about time in [37]
B USA, 1883: the change was called “the day of two [38]”
B 1884: Greenwich was chosen because most [39] already used it
H Today
B Time zones may be changed for [40] or business reasons
= 31|transport|“no form of transport was fast enough for it to matter” → transport was slow.
= 32|watch|“the guard carried a watch that was specially set”.
= 33|accident|“a mistake about the time could cause an accident”. Mạo từ an → từ bắt đầu bằng nguyên âm.
= 34|pride|“an insult to their local pride” (lòng tự hào địa phương).
= 35|signal|“a signal was sent along the wires every day”.
= 36|shops|“carried it round to shops and offices”. Đề đảo thứ tự: offices and shops.
= 37|court|“arguments in court” (ở tòa án).
= 38|noons|“the day of two noons”. Sau two nên có s.
= 39|ships|“Most of the world's ships were already using maps based on it”.
= 40|political|“for political reasons”. Đề song song “… or business reasons” nên cần tính từ.
#R1 The floating gardens of Mexico
P -|When Spanish soldiers entered the Valley of Mexico in 1519, they could hardly believe their eyes. In front of them, in the middle of a lake, stood Tenochtitlan, the capital of the Aztecs. {{1:It was larger than any city in Spain at that time}}, with perhaps 200,000 inhabitants, and it was surrounded by what looked like gardens floating on the water. These were the chinampas, and without them a city of such a size could not have existed.|Tenochtitlan là thành phố khổng lồ trên hồ, sống nhờ các “vườn nổi” chinampa.
P -|{{2:In spite of their popular name, the gardens do not float.}} To make one, farmers chose an area of shallow water and marked out a long, narrow rectangle with wooden {{8:posts}}. They wove branches between them to form a fence, and then filled the space with layers of water plants and {{9:mud}} dug from the bottom of the lake, until the surface stood about a metre above the water. Along the edges they planted willow {{10:trees}}, whose roots grew down and held the banks in place. Between the plots ran a network of canals, just wide enough for a canoe.|Cách làm: đóng cọc, đan cành, đắp lớp cây nước và bùn, trồng liễu giữ bờ.
P -|{{3:The Aztecs did not invent the method. Smaller chinampas had been built in the southern part of the valley centuries before they arrived.}} What the Aztec rulers did was to extend them on an enormous scale, in a carefully planned pattern. They also dealt with a serious danger. The valley contained several connected lakes, and one of them, Texcoco, was salty. In the fifteenth century a wall some sixteen kilometres long was constructed {{11:to keep the salt water away from the fresh}}, which protected the crops and reduced flooding at the same time.|Người Aztec mở rộng kỹ thuật có sẵn và xây tường ngăn nước mặn.
P -|As a farming system the chinampas were extraordinarily productive. Water reached the roots from below, so the plants seldom suffered in dry weather. Several times a year, farmers scooped up mud from the canals and spread it over the plots, {{4:which made it unnecessary to leave the land empty to recover, as European farmers had to do}}. {{12:Seeds were first planted close together in small blocks of mud}}, and only the strongest young plants were moved to the main plot. While one crop was ripening, the next was already growing. In this way a family could take in {{5:as many as seven harvests a year}} of maize, beans, tomatoes and flowers. The canals supplied fish and birds as well, and they allowed the harvest to be delivered to the city's markets by {{13:canoe}}.|Rất năng suất: nước thấm từ dưới, bùn làm phân, tới bảy vụ mỗi năm.
P -|After the Spanish conquest, most of this was lost. The newcomers wanted land for cattle and roads for their horses, and after a series of terrible floods they began to {{6:drain the lakes, a project that took several hundred years}}. Mexico City now stands on the dry bed, and because the soft ground is shrinking as water is pumped from beneath it, parts of the city are sinking by up to fifty centimetres a year. Chinampas survive mainly in the district of Xochimilco, in the south, which was named a World Heritage Site in 1987.|Người Tây Ban Nha rút cạn hồ. Chinampa nay chỉ còn chủ yếu ở Xochimilco.
P -|Even there they are under pressure. {{7:Fewer than a fifth of the remaining plots are thought to be farmed, since most young people prefer jobs in the city}}, and some have been turned into football pitches. The water is polluted, and foreign fish have almost wiped out the axolotl, a strange salamander found nowhere else in the wild. Yet there are signs of new interest. Restaurants in the capital have begun to buy vegetables directly from chinampa farmers, and scientists are working with them to create safe canals for the axolotl, using filters made of plants. Researchers in other countries that face a shortage of fresh water and farmland have also come to look. The technique is about a thousand years old, but the problems that it solves are very much our own.|Chinampa đang bị bỏ hoang và ô nhiễm, nhưng nhà hàng và nhà khoa học bắt đầu quan tâm trở lại.
G tf|1-7|Do the following statements agree with the information given in Reading Passage 1?\nTRUE if the statement agrees with the information\nFALSE if the statement contradicts the information\nNOT GIVEN if there is no information on this
Q 1|In 1519 no Spanish city was as big as Tenochtitlan.
Q 2|Chinampas are called floating gardens because they move on the water.
Q 3|The Aztecs were the first people to build chinampas.
Q 4|Chinampa farmers had to rest their land regularly.
Q 5|Maize was the most valuable crop grown on the chinampas.
Q 6|It took centuries to remove the water from the lakes.
Q 7|Most of the chinampas that still exist are used for farming.
= 1|TRUE|“larger than any city in Spain at that time” = không thành phố Tây Ban Nha nào lớn bằng.
= 2|FALSE|“In spite of their popular name, the gardens do not float”.
= 3|FALSE|“The Aztecs did not invent the method… built centuries before they arrived”.
= 4|FALSE|“made it unnecessary to leave the land empty to recover”: không cần cho đất nghỉ.
= 5|NOT GIVEN|Maize có trong danh sách cây trồng, nhưng bài không nói cây nào có giá trị nhất.
= 6|TRUE|“a project that took several hundred years” = centuries.
= 7|FALSE|“Fewer than a fifth… are thought to be farmed” = chưa đến 20%, trái với “most”.
G gap|8-13|Complete the notes below.\nChoose ONE WORD ONLY from the passage for each answer.
H How chinampas were made and used
B The shape was marked with wooden [8]
B It was filled with water plants and [9] from the lake
B Willow [10] were planted to make the sides stronger
B A long wall separated fresh water from [11] water
B [12] were started in small blocks before being moved
B Food was carried to market by [13]
= 8|posts|“a long, narrow rectangle with wooden posts” (cọc gỗ).
= 9|mud|“layers of water plants and mud dug from the bottom of the lake”.
= 10|trees|“they planted willow trees, whose roots… held the banks”. Đề có were nên là số nhiều.
= 11|salt|“to keep the salt water away from the fresh”. Tính từ trong bài về hồ là salty, nhưng cụm cần điền là salt water.
= 12|seeds|“Seeds were first planted close together in small blocks of mud”.
= 13|canoe|“delivered to the city's markets by canoe”.
#R2 Cooler cities
P A|On a summer afternoon the centre of a large city can be several degrees hotter than the countryside around it. Dark roofs and roads soak up the sun's energy all day and give it back at night, so the city never properly cools. Engines and air conditioners add heat of their own. {{14:For most people this is merely unpleasant, but for the old and the ill it can be deadly: the heatwave that struck Europe in 2003 is believed to have caused more than 70,000 deaths}}, many of them in small flats on the upper floors of city buildings.|A: Vì sao thành phố nóng và nóng nguy hiểm thế nào.
P B|The obvious answer, air conditioning, is also part of the problem. {{15:An air conditioner does not destroy heat; it moves it from the inside of a building to the street outside.}} One study of Phoenix, in Arizona, calculated that the machines raised the night temperature of the city by more than one degree. {{22:They also consume a great deal of electricity, usually at the very moment when everyone else is using it.}} This has led planners to look at other methods, some of them very new and others very old.|B: Điều hòa đẩy nóng ra đường và tốn điện, nên cần cách khác.
P C|Among the oldest are the wind towers of Iran. In the desert city of Yazd, tall chimneys catch the breeze above the rooftops and send it down into the rooms below, {{16:sometimes across a pool or an underground water channel, which cools it further}}. The buildings have thick earth walls and stand close together, so that narrow lanes stay in the shade. “{{19:We used to think of these towers as something for tourists to photograph,” says Leila Farahani, an architect in Tehran. “Now my students measure them, because they do for nothing what we pay a fortune to do with machines.}}”|C: Tháp gió Iran: kỹ thuật cổ, làm mát không tốn điện.
P D|{{17:The cheapest modern method comes in a tin.}} In 2017 the Indian city of Ahmedabad, which had lost over a thousand people in a heatwave seven years before, began to paint the roofs of poor neighbourhoods white. A pale surface reflects sunlight and can make the rooms below it two to five degrees cooler. {{17:The paint costs very little, and most of the work was done by volunteers and students.}} Its effect weakens as the roof becomes dirty, however, so it has to be washed or painted again. {{20:“A white roof is not a project, it's a habit,” says Dev Raval, who trained some of the first teams. “If nobody owns the job of cleaning it, in two years you have a grey roof.”}}|D: Sơn mái trắng ở Ahmedabad: rẻ, hiệu quả nhưng phải bảo dưỡng.
P E|Medellín, in Colombia, chose plants. {{18:Between 2016 and 2019 the city created thirty “green corridors”, lines of trees and bushes along its busiest roads and old waterways, and trained people from poor districts, some of whom had been unemployed for years, to look after them.}} City officials report that average temperatures along the corridors have fallen by about two degrees. {{23:Trees cool the air in two ways, by giving shade and by releasing water through their leaves.}} The planting has also brought back birds and butterflies. {{21:Camila Restrepo, a biologist who has studied the scheme, warns that it is not a simple recipe. “People want to know how many trees to buy,” she says. “I tell them to ask how much water they have. In a dry city, the wrong tree is just another thirsty neighbour.”}}|E: Hành lang xanh ở Medellín: cây che bóng, tạo việc làm, nhưng phải hợp với lượng nước.
P F|None of these methods will be enough alone. {{24:Specialists recommend beginning with a map that shows which streets are hottest and who lives in them}}, since the poorest areas usually have the fewest trees. {{25:They also stress the value of simple warnings: a telephone call to an elderly neighbour may save more lives than a new park.}} In the longer run, though, the shape of the city itself will have to change. {{26:Streets were designed in the twentieth century for the movement of cars. In the twenty-first, it seems, they will have to be designed for shade.}}|F: Phải kết hợp nhiều cách, bắt đầu từ bản đồ nhiệt và cảnh báo người dân.
G match|14-18|Reading Passage 2 has six paragraphs, A–F.\nWhich paragraph contains the following information?\nNB You may use any letter more than once.
O A
O B
O C
O D
O E
O F
Q 14|examples of people whose health is most at risk from heat
Q 15|an explanation of why a common solution makes the situation worse
Q 16|a description of how moving air can be made cooler naturally
Q 17|a reference to an inexpensive measure carried out by unpaid workers
Q 18|an example of a scheme that created jobs
G match|19-21|Look at the following statements and the list of people below.\nMatch each statement with the correct person, A–D.\nThere is one name you do not need.
O A|Dev Raval
O B|Camila Restrepo
O C|Leila Farahani
O D|the mayor of Medellín
Q 19|Traditional designs are now being studied seriously.
Q 20|A method will only work if someone is responsible for maintaining it.
Q 21|Local conditions should be considered before a solution is chosen.
G gap|22-26|Complete the summary below.\nChoose ONE WORD ONLY from the passage for each answer.
H Fighting the heat
S Air conditioners use a lot of [22], often at the busiest times. Trees are a useful alternative because they provide [23] and also give off water. Experts say that cities should first produce a [24] of the hottest streets. They add that a phone call to an older [25] can be very effective. In the future, streets will need to be planned less for [26] and more for protection from the sun.
= 14|A|“for the old and the ill it can be deadly” = nhóm có sức khỏe dễ gặp nguy hiểm nhất.
= 15|B|Điều hòa “moves it from the inside… to the street outside” nên thành phố nóng hơn.
= 16|C|Gió đi qua hồ hoặc kênh nước ngầm “which cools it further”.
= 17|D|“costs very little… done by volunteers and students” = rẻ, người làm không lương.
= 18|E|“trained people from poor districts, some… unemployed for years” = tạo việc làm.
= 19|C|“something for tourists to photograph. Now my students measure them” = giờ được nghiên cứu nghiêm túc.
= 20|A|“If nobody owns the job of cleaning it…” = phải có người chịu trách nhiệm bảo dưỡng.
= 21|B|“ask how much water they have” = xét điều kiện địa phương trước.
= 22|electricity|“consume a great deal of electricity” = use a lot of.
= 23|shade|“by giving shade and by releasing water” → provide shade.
= 24|map|“beginning with a map that shows which streets are hottest”.
= 25|neighbour|“a telephone call to an elderly neighbour”. Chép đúng chính tả Anh–Anh.
= 26|cars|“designed… for the movement of cars. In the twenty-first… for shade”.
#R3 The unreliable witness
P -|Most of us believe that remembering is like playing a recording. The picture may be a little faded, but the events are stored somewhere, and with enough effort they can be found again. Surveys show that this view is held by a majority of the public and by a worrying number of police officers. {{27:Psychologists have known for almost a century that it is false.}} The question that interests me is why {{27:the news has travelled so slowly}}.|Nhiều người tin trí nhớ như băng ghi hình. Khoa học biết từ lâu điều đó sai, nhưng công chúng chậm biết.
P -|In 1932 Frederic Bartlett, of the University of Cambridge, described how he had asked English students to read a Native American story full of ghosts and canoes, and to write it down again after various periods of time. {{28:The stories became shorter, and they also became more English. Canoes turned into boats. Details that made no sense to the students vanished, or were given reasons.}} None of the students knew that they were doing this. {{31:Remembering, Bartlett concluded, is less like opening a drawer than like telling a story, and we build the past afresh each time we need it.}}|Bartlett 1932: người nhớ lại truyện tự sửa cho hợp với văn hóa của mình mà không biết.
P -|Forty years later Elizabeth Loftus showed how easily the building work can be disturbed. She and a colleague let students watch films of car accidents and then asked how fast the cars had been going. {{29:Those who were asked about cars that had “smashed into” each other gave higher speeds than those who heard the word “hit”. A week later, they were also more likely to remember broken glass, although there had been none in the film.}} A single word had not merely changed an answer. It had changed a memory.|Loftus: chỉ đổi một từ trong câu hỏi là người xem nhớ khác, thậm chí nhớ cả kính vỡ không có thật.
P -|It is sometimes said that such things happen only with unimportant events, and that we never forget the great shocks of our lives. The evidence is against it. The day after the space shuttle Challenger exploded in 1986, Ulric Neisser asked over a hundred students to write down how they had heard the news. {{32:Nearly three years later he asked them again. Many of the accounts were completely different, yet the students were very sure of them.}} One, when shown her own earlier description, is said to have answered: that is my handwriting, but it is not what happened. {{36:What I take from this is that the strength of our feelings about a memory tells us very little about whether it is true.}}|Vụ nổ tàu Challenger: ba năm sau sinh viên kể khác hẳn nhưng vẫn rất chắc chắn. Tự tin không đồng nghĩa với đúng.
P -|Nowhere does this matter more than in court. {{33:In the United States, more than three hundred and fifty people have been freed from prison after tests of DNA proved that they could not have committed the crime. In about seven cases out of ten, at least one witness had sworn to have seen them.}} The great majority of those witnesses were not lying. They were honest people, doing their best, who had been shown a row of faces and encouraged to choose. {{30:And each time they repeated their story, to the police, to the lawyers and finally to the jury, they became more certain of it.}}|Ở Mỹ hơn 350 người được minh oan nhờ ADN; khoảng 7/10 vụ có nhân chứng nhận nhầm mà không nói dối.
P -|{{37:It would be wrong to conclude from this that witnesses should not be heard at all.}} Recent work suggests that when people are questioned soon after the event, in neutral language, by an officer who does not know which person is the suspect, those who say at once that they are sure are usually right. {{34:The harm is done later, by delay, by repetition and by hints.}} These reforms are cheap, and a number of police forces have adopted them. {{38:I find it hard to understand why any force should still refuse.}}|Không nên bỏ lời khai, mà cần hỏi sớm, trung lập, bởi người không biết nghi phạm.
P -|Why, then, should we have a memory that works so badly? Perhaps because we are asking the wrong question. A recording device would be a poor thing to carry about in one's head. {{39:What we need from the past is not every detail but help in deciding what to do next}}, and for that a system that keeps the general idea, joins things together and lets the rest go is close to ideal. {{35:The same process that puts broken glass where there was none also allows us to imagine a holiday we have not taken yet.}} Scans show that many of the same areas of the brain are active in both.|Trí nhớ “kém” vì nó được làm ra để giúp ta tính việc tiếp theo, không phải để ghi hình.
P -|I sometimes meet people who are upset by all this, and who feel that something has been taken away from them. I do not feel that way. It is true that my clearest picture of my grandfather may have been put together partly from photographs. {{40:But I was the one who put it together, out of affection}}, and I would not exchange it for a film.|Kết: trí nhớ được ghép lại, nhưng ghép bằng tình cảm nên vẫn đáng quý.
G mc|27-30|Choose the correct letter, A, B, C or D.
Q 27|What is the writer's main interest in the first paragraph?
o how the police store recordings
o why a mistaken belief is still so common
o how memory changes with age
o whether surveys can be trusted
Q 28|In Bartlett's experiment, the students
o refused to read the story to the end.
o remembered the details better than the main events.
o changed the story to fit their own experience.
o knew that their versions contained mistakes.
Q 29|The study by Loftus demonstrated that
o the wording of a question can affect what people remember.
o most people cannot judge speed correctly.
o films are not a good way of testing memory.
o broken glass is easily forgotten.
Q 30|According to the writer, witnesses in court become more certain because they
o are paid to give evidence.
o want to see somebody punished.
o have seen photographs of the crime.
o have told their story many times.
= 27|B|“The question that interests me is why the news has travelled so slowly” = vì sao niềm tin sai vẫn phổ biến.
= 28|C|“Canoes turned into boats… became more English” = sửa cho hợp với trải nghiệm của mình. D sai: “None of the students knew”.
= 29|A|“smashed into” hay “hit” làm thay đổi cả câu trả lời lẫn ký ức = cách đặt câu hỏi có ảnh hưởng.
= 30|D|“each time they repeated their story… they became more certain of it”.
G bank|31-35|Complete the summary using the list of words, A–I, below.
O A|confident
O B|future
O C|honest
O D|delayed
O E|create
O F|innocent
O G|recent
O H|find
O I|frightened
H How memory works
S According to Bartlett, we do not simply look for a memory but [31] it each time. Neisser found that students were [32] about memories that were in fact wrong. In the United States, many [33] people have been sent to prison because of witnesses' mistakes. Problems often begin when questioning is [34]. However, the way memory works has an advantage, because it helps us to think about the [35].
= 31|E|“we build the past afresh each time” = tạo lại (create). H (find) là ý bị bác bỏ: “less like opening a drawer”.
= 32|A|“very sure of them” = confident.
= 33|F|ADN chứng minh “they could not have committed the crime” = vô tội. C (honest) là từ tả nhân chứng, không phải người bị tù.
= 34|D|“The harm is done later, by delay” → delayed.
= 35|B|“imagine a holiday we have not taken yet” = nghĩ về tương lai.
G yn|36-40|Do the following statements agree with the views of the writer in Reading Passage 3?\nYES if the statement agrees with the views of the writer\nNO if the statement contradicts the views of the writer\nNOT GIVEN if it is impossible to say what the writer thinks about this
Q 36|A person who feels certain about a memory is probably right about it.
Q 37|Courts should stop listening to witnesses.
Q 38|All police forces ought to introduce the recommended changes.
Q 39|Memory would serve us better if it stored every detail.
Q 40|The writer's grandfather enjoyed being photographed.
= 36|NO|“the strength of our feelings about a memory tells us very little about whether it is true”.
= 37|NO|“It would be wrong to conclude… that witnesses should not be heard at all”.
= 38|YES|“I find it hard to understand why any force should still refuse” = tác giả cho rằng mọi nơi nên áp dụng.
= 39|NO|“What we need… is not every detail”; máy ghi hình trong đầu sẽ là “a poor thing”.
= 40|NOT GIVEN|Có nhắc ảnh của ông, nhưng không nói ông có thích chụp ảnh hay không.
#W1 The maps below show the village of Sandwick in 1980 and today.
D [{"k":"svg","id":"v1","t":"Sandwick, 1980"},{"k":"svg","id":"v2","t":"Sandwick today"}]
K Phân tích đề|• Dạng: hai bản đồ, trước và nay → tả SỰ THAY ĐỔI.\n• Dùng: quá khứ đơn cho năm 1980; hiện tại hoàn thành (has been replaced, have been built) cho thay đổi đến nay.\n• Tìm ba nhóm: cái mới có, cái biến mất, cái giữ nguyên (đường chính, cửa hàng).\n• Xu hướng chung: từ làng chài thành nơi du lịch.
K Dàn ý 4 đoạn|1. Mở bài.\n2. Overview: làng chài thành điểm du lịch; nhà cửa tăng, thiên nhiên giảm; đường không đổi.\n3. Thân 1: khu phía nam, gần biển (cảng, chợ cá, rừng).\n4. Thân 2: khu phía bắc của đường chính (nhà ở, đất nông nghiệp).\nChia theo KHU VỰC dễ theo dõi hơn chia theo năm.
K Từ vựng bản đồ|has been converted into / has been replaced by / has given way to / was cut down to make room for / remains unchanged / to the north of / on the eastern side.
M The two maps show *how the coastal village of Sandwick has developed* since 1980.
M *Overall,* Sandwick *has been transformed from* a small fishing community *into* a holiday destination. The number of houses has doubled and several tourist facilities have been added, *at the expense of* farmland and forest. The road layout, however, *has remained the same*.
M *The most significant changes have taken place near the sea.* In 1980 there was a fishing port with a fish market beside the road leading to it. The port is now a marina, and the market *has given way to* restaurants, although the shops opposite *are still there*. Further east, an area of forest *has been cut down to make room for* a hotel, which has its own car park.
M *North of the main road,* the village has also grown. There used to be a single row of houses on the western side, but a second row *has since been built* behind it. The farmland to the east of these houses *has completely disappeared* and *been replaced by* a golf course.
#W2 In some countries, more and more people are choosing to live alone.|Is this a positive or negative development?
K Phân tích đề|• Dạng: Positive or negative development. Phải chọn một phía hoặc nói rõ bên nào nặng hơn. Tránh kết luận “vừa tốt vừa xấu” mà không ngã ngũ.\n• Từ khóa: “choosing” (tự chọn), khác với người buộc phải sống một mình.\n• Xét cả cá nhân lẫn xã hội.
K Dàn ý|1. Mở bài: hiện tượng + ý kiến (nhìn chung tích cực, có một điều kiện).\n2. Thân 1: tích cực cho cá nhân (tự do, kỹ năng, dấu hiệu độc lập kinh tế).\n3. Thân 2: mặt tiêu cực (cô đơn, thiếu nhà, tốn năng lượng).\n4. Thân 3: vì sao mặt tích cực vẫn nặng hơn, cách giảm mặt xấu.\n5. Kết bài.
K Vì sao bài mẫu đạt điểm cao|• Phân biệt hai khái niệm dễ lẫn: living alone (sống một mình) và being lonely (cô đơn). Đây là lập luận sâu.\n• Thừa nhận nhược điểm cụ thể rồi đưa cách xử lý, không né tránh.\n• Kết bài nhắc lại đúng ý kiến ở mở bài.
M *In many developed countries, the number of* people who live by themselves *has risen sharply* in the last few decades. Although this trend creates certain difficulties for society, *I consider it to be a largely positive development*.
M *For the individual, the benefits are considerable.* People who live alone decide for themselves how to spend their time and money, and they learn to cook, repair things and manage a budget. *Perhaps more importantly,* the trend shows that people now have a choice. In the past many women remained in unhappy marriages because they could not afford to leave. The fact that they can now rent a flat of their own *is a sign of* progress rather than of selfishness.
M *There are, admittedly, some disadvantages.* One person in a flat uses almost as much heating as two, and more homes are needed for the same population, *which pushes up prices*. There is also the danger that somebody who falls ill will have no one to help them, *particularly in old age*.
M *However, these problems can be managed,* and they should not be confused with loneliness. *Living alone is not the same as being alone.* A young professional who sees friends every evening may have a richer social life than a parent who never leaves the house. What matters is whether cities offer smaller, affordable homes and places where people can meet. Shared gardens, evening classes and regular visits to elderly residents *make a real difference*.
M *In conclusion,* the growth in single-person households brings practical challenges, but it *reflects greater freedom and independence*. As long as communities adapt to it, I believe *the advantages outweigh the drawbacks*.
#S1 Your family or friends; Photographs; Cooking
K Cách trả lời Part 1|Khi so sánh hai người hay hai thời điểm, dùng: whereas, while, compared to. Giọng nói tự nhiên, có thể dùng: actually, to be honest, I guess.
Q Let's talk about your family. Do you spend much time with your family?|*Not as much as I'd like to.* We all have different schedules, but we never miss Sunday lunch. My mother *takes it very seriously*.
Q Who are you most similar to in your family?|My father, *I suppose*. We're both quite quiet, and we both get annoyed when people are late.
Q Let's talk about photographs. Do you like taking photos?|Yes, but mostly of food and of my cat, *to be honest*. I'm not very good at photographing people. They always have their eyes closed.
Q Do you prefer to keep photos on your phone or to print them?|They're nearly all on my phone, but I *make an effort to* print a few every year. You don't really look at a photo *once it's buried under* three thousand others.
Q Do you like it when other people take photos of you?|*Not particularly.* I never know what to do with my hands. I'm fine in a group, though.
Q Let's talk about cooking. Can you cook?|I can cook about five dishes well, and I just repeat them. My speciality is chicken curry, which I *learnt from* a neighbour.
Q Is there a dish you would like to learn to make?|I'd love to make proper bread. I've tried twice, and *both times it came out* as hard as a brick.
#S2 Describe a public place that you think could be improved|where it is;what it is like now;how you would improve it;and explain why these changes are important to you
K Ghi chú 1 phút|Bus station – grey, no seats, no shade – trees, benches, screen, clean toilets – grandmother waits 1 hour – first impression.\nPhần cải thiện dùng: I'd…, If it were up to me…, There could be….
K Mẹo ghi điểm|Đây là cơ hội dùng câu điều kiện loại 2: “If I were in charge, I would…”. Đừng chỉ liệt kê: mỗi thay đổi kèm một lý do.
M I'd like to describe the central bus station in my hometown, because *it's a place that* I use very often and complain about *every single time*.
M It's right in the middle of town, next to the market. At the moment it's basically a large square of concrete with a small ticket office in one corner. There are only four benches, *two of which are broken*, and there's no shade at all. In summer the ground gets so hot that you can feel it through your shoes. *On top of that,* there's no information, so everybody keeps asking everybody else where the next bus is going.
M *If I were in charge,* I'd start with trees. They're cheap, and in five years the whole square would be cooler. Then I'd put in proper seats with a roof, a clean toilet, and a simple screen showing the next departures. I'd also *set aside* a corner for the women who sell drinks and snacks, because at present they have to stand in the road, which is dangerous.
M These changes matter to me *for a personal reason*. My grandmother takes the bus to see her sister every week, and sometimes she has to stand for almost an hour. *It upsets me to think* of her there in the heat. And then there's the question of *first impressions*. It's the first thing visitors see when they arrive, and *it doesn't do our town justice*.
#S3 Public spaces and community
K Cách trả lời Part 3|Khi câu hỏi có hai phía (private companies / governments), nói cả hai rồi chốt. Ví dụ cụ thể ở nơi em sống rất được điểm.
Q What makes a good public space?|*Above all,* people should feel that they're allowed to stay. Shade, seats and toilets *make more difference than* expensive sculptures. If you see both old people and teenagers there in the evening, *it's probably well designed*.
Q Do people use parks and squares differently now compared with the past?|I think so. My parents say the square was where you went to hear the news. Now we have phones for that, so people go out *to exercise or to take photos*, and less to talk to strangers. *It's a bit of a shame, really.*
Q Who should pay for public spaces, governments or private companies?|*Primarily* governments, because these places belong to everyone. Companies can contribute, but they usually expect something in return, *such as* advertising. If a park is owned by a shopping centre, a guard can ask you to leave, and then *it isn't truly public*.
Q How can people be encouraged to take care of public places?|*Involve them from the beginning.* If residents have planted the flowers, they won't let anyone step on them. Fines have their place, but *they only work while somebody is watching*.
Q Do you think cities will be better places to live in fifty years' time?|*I'm cautiously optimistic.* Cities know what they need to do: more trees, fewer cars, better housing. *Whether they can afford it is another matter,* and the climate will make everything harder. But when I see what some places have achieved in ten years, I think *it can be done*.`);
