var DE=window.DE||[];
window.DEMAP=window.DEMAP||{};
DEMAP.paper=(function(){var B=[[20,30,'1 Collection','Used paper is collected'],[230,30,'2 Sorting','By hand, into grades'],[440,30,'3 Pulping','Mixed with water'],[440,175,'4 Cleaning','Ink, metal, glue removed'],[230,175,'5 Rolling','Water pressed out'],[20,175,'6 Drying','Hot rollers, 130°C'],[20,320,'7 Cutting','Large rolls cut up'],[230,320,'8 New products','Newspapers, boxes']];
var A=['M200 75H224','M410 75H434','M530 125V169','M440 220H416','M230 220H206','M110 265V314','M200 365H224'];
return'<svg viewBox="0 0 640 440" role="img" aria-label="How paper is recycled"><defs><marker id="ar" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#07525c"/></marker></defs>'+B.map(function(b){return'<rect x="'+b[0]+'" y="'+b[1]+'" width="180" height="90" rx="12" fill="#f1ecfc" stroke="#5b3fa8" stroke-width="2"/><text x="'+(b[0]+90)+'" y="'+(b[1]+38)+'" text-anchor="middle" font-size="18" font-weight="700">'+b[2]+'</text><text x="'+(b[0]+90)+'" y="'+(b[1]+64)+'" text-anchor="middle" font-size="14">'+b[3]+'</text>'}).join('')+A.map(function(d){return'<path d="'+d+'" stroke="#07525c" stroke-width="3" fill="none" marker-end="url(#ar)"/>'}).join('')+'<path d="M410 365H632V14H110V26" stroke="#d93a25" stroke-width="3" stroke-dasharray="8 6" fill="none" marker-end="url(#ar)"/><text x="515" y="395" text-anchor="middle" font-size="14">Used again (up to 6 times)</text></svg>'})();
DE.push(String.raw`DE 3|Đề 3|Nghe: xin việc phục vụ tiệc, nhà hát cộng đồng, chuyến thực địa đầm lầy, tâm lý xếp hàng · Đọc: xe đạp thay đổi xã hội, động vật ngủ, tên gọi màu sắc
#L1 Star Events Catering
N Part 1. You will hear a man telephoning a catering company about a part-time job. First, you have some time to look at questions 1 to 5.
W 1-5|30
N Now listen carefully and answer questions 1 to 5.
A Manager|g|Star Events, Rachel speaking.
A Man|w|Hi, my name's Tom Barlow. I'm phoning about the part-time jobs on your website. Are they still available?
A Manager|g|They are, yes. We're looking for people to serve food at weddings and parties. We don't need anyone in the kitchen just now.
A Man|w|That's fine. Serving is what I'd like to do. Where would I be working?
A Manager|g|All over the region. Our office is in Milton, but most events are at hotels. {{1:Next month we've got a big one at the museum}}, which should be fun.
A Man|w|I haven't got a car. Would that be a problem?
A Manager|g|Not at all. {{2:There's a minibus that takes staff from the station}}, and it brings you back at the end.
A Man|w|Oh, good. And what's the pay?
A Manager|g|It's eleven pounds twenty an hour to begin with. {{3:After three months it goes up to twelve pounds fifty}}.
A Man|w|OK. Do you provide a uniform?
A Manager|g|We give you a shirt and an apron. {{4:You need your own black trousers}}, and dark shoes, not trainers.
A Man|w|I've got those from my last job.
A Manager|g|Perfect. And we ask everybody to do some training before they start. It's not long. It's all done in {{5:one evening, usually a Tuesday}}, and we pay you for it.
N Before you hear the rest of the conversation, you have some time to look at questions 6 to 10.
W 6-10|30
N Now listen and answer questions 6 to 10.
A Manager|g|Can I ask you a few questions now?
A Man|w|Sure, go ahead.
A Manager|g|Have you done this kind of work before?
A Man|w|Yes, {{6:I worked in a café for two years}} when I was at school. I was mostly on the till, but I served tables as well.
A Manager|g|Great. And what are you doing at the moment?
A Man|w|I'm at college. {{7:I'm studying design}}. I've got classes from Monday to Thursday.
A Manager|g|So you'd be free at weekends?
A Man|w|Saturdays are fine, all day. {{8:I can't do Sunday mornings, because I coach a children's football team}}. After lunch would be OK.
A Manager|g|That's no problem. Do you speak any other languages? We get a lot of international guests.
A Man|w|{{9:I speak some Spanish}}. My grandmother's from Chile. My French is terrible, though, so please don't put that down.
A Manager|g|I won't! Now, I'll need the name of somebody who can give you a reference.
A Man|w|Could I use my old boss at the café? Her name's Helen Frayne. {{10:That's F, R, A, Y, N, E.}}
A Manager|g|Lovely. If you email me her phone number, I'll give her a call this week. Then I'll be in touch about the training.
N That is the end of part 1.
G gap|1-10|Complete the notes below.\nWrite ONE WORD AND/OR A NUMBER for each answer.
H The job
B Work: serving food at weddings and parties
B Next month: a large event at the [1]
B Staff are taken to work by [2]
B Pay after three months: £ [3] an hour
B Staff must bring black [4] and dark shoes
B Training takes place on a [5] evening
H The applicant: Tom Barlow
B Experience: two years in a [6]
B Student of [7]
B Not available on [8] mornings (football)
B Other language: [9]
B Reference: Helen [10]
= 1|museum|“a big one at the museum”. Hotels là nơi diễn ra phần lớn sự kiện, không phải sự kiện tháng sau.
= 2|minibus^a minibus|“There's a minibus that takes staff from the station”.
= 3|12.50^12.5^twelve pounds fifty^twelve fifty|Lương ban đầu 11.20. Đề hỏi SAU ba tháng: “goes up to twelve pounds fifty”.
= 4|trousers|Công ty cho áo và tạp dề. “You need your own black trousers”. Luôn có s.
= 5|Tuesday|“one evening, usually a Tuesday”.
= 6|café^cafe|“I worked in a café for two years”.
= 7|design|“I'm studying design”.
= 8|Sunday|Bẫy: Saturday thì rảnh cả ngày. “I can't do Sunday mornings”.
= 9|Spanish|Tiếng Pháp bị loại: “My French is terrible… don't put that down”. Tên ngôn ngữ viết hoa.
= 10|Frayne|Đánh vần F-R-A-Y-N-E. Chú ý chữ A và chữ E dễ nhầm với người Việt: A đọc là “ây”, E đọc là “i”.
#L2 The Lantern Theatre reopens
N Part 2. You will hear a radio presenter talking about a local theatre that is about to reopen. First, you have some time to look at questions 11 to 16.
W 11-16|30
N Now listen carefully and answer questions 11 to 16.
A Presenter|n|Now, some good news for the arts in our town. After four years of silence, the Lantern Theatre opens its doors again on Saturday, and I've been to have a look round.
A Presenter|n|Many listeners will remember that the Lantern closed very suddenly. There were stories about money problems, and even about a ghost. {{11:The real reason was much less exciting. Inspectors found that the roof wasn't safe}}, and there was nothing for it but to send everyone home.
A Presenter|n|The repairs cost almost two million pounds. The town council gave a third of that, and a national charity gave another third. {{12:For the rest, the theatre did something rather clever. It invited people to pay for a seat, and in return their name was put on the back of it}}. All three hundred and twenty seats were taken within six weeks.
A Presenter|n|So what's different? The front of the building looks just as it did in 1911, and the famous red curtain is still there. {{13:The biggest change is one you'll feel rather than see. There's now far more space between the rows}}, so tall people like me can finally sit in comfort. It does mean there are fewer seats than before.
A Presenter|n|The first show is a comedy called The Last Train to Brighton. It was written by a local woman, Doris Kemp, who's eighty-three. {{14:She isn't a professional writer. She spent forty years driving buses in this town, and all the stories in the play were told to her by passengers}}.
A Presenter|n|Now, two things the director is particularly proud of. {{15,16:The first is that on Wednesday afternoons there'll be relaxed performances}}. The lights stay on, the sound is lower, and nobody minds if you walk about or make a noise. {{15,16:They're meant for families with very young children, and for anyone who finds a normal theatre too much}}.
A Presenter|n|And the second is a new scheme for young people. There's been a youth theatre here since the 1980s, so that's nothing new. But {{15,16:from this month, anybody under twenty-five can come and learn backstage skills, such as lighting and sound, from the professionals, without paying anything}}.
A Presenter|n|They'd hoped to open a restaurant as well, but that will have to wait until next year.
N Before you hear the rest of the talk, you have some time to look at questions 17 to 20.
W 17-20|30
N Now listen and answer questions 17 to 20.
A Presenter|n|If you'd like to go, here's some practical information. Tickets for the first week are nearly gone, but there's still plenty of choice after that.
A Presenter|n|You can book online or by phone. {{17:The box office itself is open from noon until eight}}, every day except Monday.
A Presenter|n|Prices start at nine pounds. And here's a tip. {{18:If there are any seats left an hour before the show, they're sold for five pounds}}, but you have to go in person.
A Presenter|n|Parking has always been difficult in that part of town. {{19:The theatre has made an agreement with the supermarket}} across the road, so after six o'clock you can leave your car there for nothing. Just show your ticket.
A Presenter|n|And finally, if you'd like to see behind the scenes, there's an open day on Sunday the fourteenth. You can stand on the stage, try on the costumes, and {{20:children can make a mask to take home}}. It's free, and you don't need to book.
A Presenter|n|I'll be there on Saturday night, in seat H12, and yes, it does have my name on it.
N That is the end of part 2.
G mc|11-14|Choose the correct letter, A, B or C.
Q 11|Why did the theatre close four years ago?
o It had run out of money.
o Part of the building was dangerous.
o Too few people were coming.
Q 12|How did the theatre raise the last part of the money?
o It asked people to sponsor a seat.
o It received a gift from a national charity.
o It sold tickets in advance.
Q 13|What is the main improvement for audiences?
o There are more seats.
o There is a new curtain.
o There is more room for their legs.
Q 14|Doris Kemp's play is based on
o the history of the railway.
o things people told her at work.
o her experience as an actor.
G two|15-16|Choose TWO letters, A–E.
Q 15-16|Which TWO new things does the theatre offer?
o a restaurant
o performances in a more informal atmosphere
o a youth theatre group
o free technical training for young people
o cheaper tickets for families
G gap|17-20|Complete the notes below.\nWrite ONE WORD AND/OR A NUMBER for each answer.
H Visitor information
B Box office hours: from 12 until [17] p.m. (closed Mondays)
B Seats still available one hour before the show cost £ [18]
B Free evening parking at the [19]
B Open day: children can make a [20]
= 11|B|“the roof wasn't safe” = một phần tòa nhà nguy hiểm. A là lời đồn (“There were stories about money problems… The real reason…”).
= 12|A|“invited people to pay for a seat… their name was put on the back” = tài trợ ghế. B là một phần ba khác, không phải phần cuối.
= 13|C|“far more space between the rows… tall people can finally sit in comfort” = chỗ để chân. A ngược lại: số ghế ÍT hơn.
= 14|B|“driving buses… stories were told to her by passengers” = chuyện nghe được khi làm việc.
= 15|B|“relaxed performances… nobody minds if you walk about” = không khí thoải mái hơn.
= 16|D|“learn backstage skills… without paying” = đào tạo kỹ thuật miễn phí. C có từ những năm 1980 nên không mới; A phải chờ sang năm.
= 17|8^eight|“from noon until eight”: noon = 12 giờ trưa.
= 18|5^five|Giá thường từ £9. Ghế còn trống trước một giờ: £5.
= 19|supermarket|“made an agreement with the supermarket… leave your car there for nothing” (for nothing = miễn phí).
= 20|mask|“children can make a mask to take home”. Costumes là để thử, không phải để làm.
#L3 A field trip to a salt marsh
N Part 3. You will hear a geography student called Nadia talking to her tutor about a field trip to a salt marsh. First, you have some time to look at questions 21 to 25.
W 21-25|30
N Now listen carefully and answer questions 21 to 25.
A Tutor|m|Hello, Nadia. Do sit down. So, how was the field trip to Saltholme Marsh?
A Nadia|g|Really good, thanks. Cold, but good. I'd never been to a salt marsh before. {{21:I'd imagined it would be rather empty and dull, just mud. But there's so much going on once you start looking}}.
A Tutor|m|Most students say that. And you went in October. I know some people wanted to go in summer.
A Nadia|g|Yes, it would have been warmer! But {{22:our lecturer explained that the highest tides come in autumn, and that's when you can see how the marsh protects the land}}. In summer there's not much to measure.
A Tutor|m|Quite right. Now, you were measuring how the marsh slows down the waves. How did the equipment work out?
A Nadia|g|The sensors were fine. The difficulty was the mud. {{23:It took us so long to walk between the points that we only finished eight of the twelve before the tide came in}}.
A Tutor|m|Eight is enough for a report, as long as you say so.
A Nadia|g|OK. The results were clear, anyway. The waves lost about half their height in the first forty metres.
A Tutor|m|That agrees with the published figures. Did anything not fit?
A Nadia|g|Yes, one thing. {{24:Point six. The waves there were actually higher than at point five}}, and I can't explain it. I was thinking of leaving it out.
A Tutor|m|Please don't. {{24:An odd result is often the most interesting part. Go back to your photographs, and see if the ground is different there}}.
A Nadia|g|Actually, there was a deep channel near it. That could be the reason.
A Tutor|m|There you are, then. Now, you also talked to some local people, I believe?
A Nadia|g|We interviewed a few farmers. {{25:I'd expected them to be against the marsh, because it used to be farmland. But most of them had changed their minds after the floods in 2013}}. They'd seen that the fields behind the marsh stayed dry.
A Tutor|m|That's a lovely detail. Do put it in.
N Before you hear the rest of the discussion, you have some time to look at questions 26 to 30.
W 26-30|30
N Now listen and answer questions 26 to 30.
A Tutor|m|Let's talk about how you'll organise the report. You've got to explain how a salt marsh forms. Can you take me through it?
A Nadia|g|I'll try. It starts with a sheltered place, such as a bay, where the water's calm. {{26:Because the water moves slowly, it drops the mud it's carrying}}, and a flat area builds up.
A Tutor|m|Good. And then?
A Nadia|g|Then the first plants arrive. They have to be able to live with salt. {{27:Their roots hold the mud together}}, so it isn't washed away.
A Tutor|m|Yes. And the plants do something else.
A Nadia|g|Oh, yes. {{28:The stems slow the water down even more, so more mud is trapped}}, and the level of the marsh rises.
A Tutor|m|Exactly. So what happens as it gets higher?
A Nadia|g|It's covered by the sea less often. So {{29:the soil becomes less salty, and different plants can move in, such as grasses}}. That's when you start to see a lot more birds.
A Tutor|m|And the final stage?
A Nadia|g|{{30:Channels are cut by the water as it runs out at low tide}}. They look like the branches of a tree from above.
A Tutor|m|Excellent. A diagram would help there. You should also say something about the future, because if the sea rises faster than the mud can build up, the marsh will drown.
A Nadia|g|I've got a good article on that. When do you need the report?
A Tutor|m|Two weeks on Friday. And do check your references this time.
N That is the end of part 3.
G mc|21-25|Choose the correct letter, A, B or C.
Q 21|How did Nadia feel about the marsh?
o It was colder than she had been told.
o It was more interesting than she had expected.
o It was similar to other places she had visited.
Q 22|Why did the trip take place in autumn?
o The tides are higher then.
o The weather is more comfortable.
o Fewer visitors go there.
Q 23|What problem did the students have?
o Their equipment was damaged.
o They forgot to take photographs.
o They could not collect all the data they had planned.
Q 24|What does the tutor advise Nadia to do about point six?
o leave it out of the report
o look for an explanation
o measure it again
Q 25|What did Nadia learn about the local farmers?
o Their opinion of the marsh had become more positive.
o They wanted to use the marsh for farming.
o They had lost money because of the marsh.
G gap|26-30|Complete the flow chart below.\nWrite ONE WORD ONLY for each answer.
H How a salt marsh forms
B Slow-moving water drops the [26] that it is carrying.
B The first plants arrive. Their [27] hold the ground together.
B The [28] of the plants slow the water further, and the marsh rises.
B The soil contains less salt, so new plants such as [29] can grow.
B Water running out at low tide cuts [30] in the marsh.
= 21|B|“I'd imagined it would be rather empty and dull… But there's so much going on” = thú vị hơn mong đợi.
= 22|A|“the highest tides come in autumn”. B sai: mùa hè mới ấm hơn.
= 23|C|“we only finished eight of the twelve” = không thu đủ dữ liệu. Thiết bị thì “fine”.
= 24|B|“Go back to your photographs, and see if the ground is different” = tìm lời giải thích. A là ý của Nadia, bị thầy từ chối: “Please don't”.
= 25|A|“had changed their minds after the floods” từ phản đối sang ủng hộ = tích cực hơn.
= 26|mud|“it drops the mud it's carrying”.
= 27|roots|“Their roots hold the mud together”. Số nhiều vì động từ là hold.
= 28|stems|“The stems slow the water down even more” (stem = thân cây).
= 29|grasses^grass|“different plants can move in, such as grasses”.
= 30|channels|“Channels are cut by the water”: câu bị động trong bài thành chủ động trong đề.
#L4 The psychology of queues
N Part 4. You will hear part of a lecture about the psychology of waiting in queues. First, you have some time to look at questions 31 to 40.
W 31-40|45
N Now listen carefully and answer questions 31 to 40.
A Lecturer|c|Good afternoon. Most of us will spend many months of our lives standing in line, and yet few people realise that queues are a serious subject of study. Today I want to look at them from two sides: the mathematics, and, more importantly, the psychology.
A Lecturer|c|The mathematics began in Copenhagen in 1909, with a Danish engineer named Agner Erlang. {{31:He worked for a telephone company}}, and he wanted to know how many operators were needed so that callers wouldn't wait too long. His formulas are still used today, for example to plan call centres and hospitals.
A Lecturer|c|But numbers only tell us how long people wait. They don't tell us how long it feels. And here there's a famous story about an airport in Houston, in Texas. Passengers kept complaining about the time it took to get their bags. The managers employed more staff, and the wait fell to eight minutes, which is quite normal. But the complaints continued.
A Lecturer|c|So they looked more carefully. It took passengers one minute to walk to the baggage area, and then seven minutes standing there. The solution was surprising. {{32:They moved the arrival gates further away}}, so that people had to walk for six minutes. The bags took just as long as before, but {{33:the complaints almost disappeared}}.
A Lecturer|c|The lesson is that time when we're occupied feels shorter than time when we've got nothing to do. That's why {{34:many hotels and office buildings put mirrors next to the lifts}}. People look at themselves, and they forget that they're waiting.
A Lecturer|c|The second principle is uncertainty. A wait of unknown length feels longer than a known one. {{35:If a train is late and nobody explains why, passengers become anxious}}. Theme parks understand this very well. They put up signs that say, for example, forty-five minutes from this point. And {{36:they deliberately make the estimate too long}}, so that when you reach the front after thirty-five minutes, you feel you've won something.
A Lecturer|c|The third principle, and perhaps the strongest, is fairness. We get angry when somebody who came after us is served first, even if it costs us only a few seconds. This is why {{37:many banks changed to a single line}} that feeds several counters. It isn't always faster, but nobody can choose the wrong queue. In supermarkets, on the other hand, there's often not enough space for that.
A Lecturer|c|There are cultural differences as well. {{38:In some countries people take a ticket with a number and sit down}}, and in others they simply ask who's last, and remember that person's face. It's a mistake to think that there's no system just because you can't see a line.
A Lecturer|c|Finally, endings matter. Research on memory shows that we judge an experience mostly by its best or worst moment and by how it finished. {{39:So if a queue moves quickly at the end, people remember the whole wait as shorter}}.
A Lecturer|c|What does this mean for anyone who manages a business? Reducing the waiting time is expensive. {{40:Improving the experience of waiting is often cheap}}, and it may do more to keep customers happy. Next week, we'll look at what happens when the queue is online and completely invisible.
N That is the end of part 4. You now have two minutes to check your answers.
G gap|31-40|Complete the notes below.\nWrite ONE WORD ONLY for each answer.
H Mathematics of queues
B Erlang was employed by a [31] company in Copenhagen
H Houston airport
B Problem: passengers were unhappy about waiting for bags
B Solution: the arrival [32] were moved
B Result: far fewer [33]
H Principle 1: being occupied
B Hotels often place [34] beside lifts
H Principle 2: uncertainty
B Without an explanation, train passengers feel [35]
B Theme parks give an [36] of the waiting time that is longer than necessary
H Principle 3: fairness
B Many [37] now use one line for several counters
H Other points
B In some countries, people waiting are given a [38] with a number on it
B A queue seems shorter if it moves fast at the [39]
B Improving the experience of waiting is often [40]
= 31|telephone|“He worked for a telephone company”.
= 32|gates|“They moved the arrival gates further away”. Đề có “were” nên là số nhiều.
= 33|complaints|“the complaints almost disappeared” = far fewer complaints.
= 34|mirrors|“put mirrors next to the lifts” = place beside.
= 35|anxious|“passengers become anxious”. Sau feel cần tính từ.
= 36|estimate|“deliberately make the estimate too long”. Có mạo từ “an” nên từ bắt đầu bằng nguyên âm.
= 37|banks|“many banks changed to a single line”. Bẫy: supermarkets “on the other hand” thì không.
= 38|ticket|“take a ticket with a number”.
= 39|end|“if a queue moves quickly at the end”.
= 40|cheap|“Improving the experience of waiting is often cheap”, đối lập với “Reducing the waiting time is expensive”.
#R1 The machine that changed ordinary lives
P -|In 1815 a volcano erupted in Indonesia, and the dust it threw into the air brought cold, wet summers to much of the northern half of the world. {{1:Harvests failed in Germany, and horses starved or were eaten.}} Some historians believe that this is what led a German baron, Karl von Drais, to look for a means of transport that did not need to be fed, although others doubt the connection. {{2:Whatever his reasons, in 1817 Drais showed the public a wooden machine with two wheels in a line. It had no pedals.}} The rider sat on it and pushed against the ground with his feet, as a small child does today on a balance bike.|Bối cảnh ra đời: Drais làm ra xe gỗ hai bánh không bàn đạp năm 1817, có thể do thiếu ngựa.
P -|The machine was fashionable for a couple of summers and then forgotten. The next step was taken in Paris in the 1860s, when pedals were fixed to the front wheel. {{3:Several people later claimed the credit for this idea, and it has never been settled who deserved it.}} The new “velocipede” was heavy, and it had iron tyres; English riders called it the {{8:boneshaker}}. Because each turn of the pedals moved the wheel round only once, the simplest way to go faster was to make the front wheel bigger. By the 1870s this wheel had grown to as much as a metre and a half in height, with a tiny one behind. The high bicycle was fast and elegant, but {{9:if it hit a stone, the rider was thrown over the front head first}}. It appealed mainly to athletic young men with money.|Bàn đạp xuất hiện ở Paris. Bánh trước ngày càng to để chạy nhanh, nhưng nguy hiểm.
P -|What turned a dangerous sport into everyday transport was the so-called safety bicycle. In 1885 John Kemp Starley of Coventry began to sell the Rover, which had two wheels of similar size and {{10:a chain that drove the back wheel}}. The rider now sat low between the wheels, with both feet close to the ground. {{4:Experienced riders laughed at it at first, but they stopped when it began to win races.}} Three years later John Boyd Dunlop, a vet working in Belfast, fitted air-filled {{11:tyres}} to his son's tricycle to make it more comfortable. {{5:He did not know that a similar invention had been patented, and forgotten, forty years before.}} With these two improvements the bicycle had taken the form that it still has.|Xe an toàn năm 1885: hai bánh bằng nhau, xích kéo bánh sau; thêm lốp hơi của Dunlop.
P -|The effects were remarkable. In the 1890s factories in Britain and the United States turned out bicycles by the million, and prices fell until a worker could buy one with a few weeks' wages, or second-hand for much less. People who had rarely gone beyond the next village could now travel thirty kilometres and be home by evening. They looked for work further away, and also for love. {{6:Studies of English marriage records suggest that, after the bicycle arrived, country people were more likely to marry someone from outside their own district.}} Doctors argued over whether cycling was good for the health, and {{12:churches complained that people were out riding on Sundays}} when they should have been at prayer.|Xe đạp rẻ dần, người lao động đi xa hơn để tìm việc và cả tìm bạn đời.
P -|For women the change was greater still. A bicycle allowed them to go out alone, and it could not be ridden easily in the long, heavy skirts of the time. {{13:Many began to wear loose trousers known as bloomers}}, to the delight of some and the horror of others. In 1896 the American campaigner Susan B. Anthony declared that the bicycle had done more to free women than anything else in the world.|Xe đạp giúp phụ nữ tự do đi lại và thay đổi cách ăn mặc.
P -|Cyclists also left their mark on the ground. {{7:Long before there were many cars, it was cycling clubs that demanded smooth roads, printed the first road maps for travellers and put up warning signs on steep hills.}} When motor cars arrived, they used roads that had been improved for bicycles, and were often built by the same people: the Wright brothers and Henry Ford, among others, had worked with bicycles before turning to other machines. By the 1920s the car had begun to push its older relative aside, at least in wealthy countries. A century later, as cities look for quieter and cleaner ways of moving people around, the baron's idea is once again attracting attention.|Người đi xe đạp vận động làm đường tốt trước cả ô tô. Ngày nay xe đạp lại được quan tâm.
G tf|1-7|Do the following statements agree with the information given in Reading Passage 1?\nTRUE if the statement agrees with the information\nFALSE if the statement contradicts the information\nNOT GIVEN if there is no information on this
Q 1|Poor harvests caused a shortage of horses in Germany.
Q 2|The machine shown by Drais in 1817 was moved by pedals.
Q 3|Historians agree about who first added pedals to the bicycle.
Q 4|The Rover was immediately admired by skilled cyclists.
Q 5|Dunlop was the first person to think of air-filled tyres.
Q 6|The bicycle affected people's choice of husband or wife.
Q 7|Cycling clubs received money from the government to improve roads.
= 1|TRUE|“Harvests failed in Germany, and horses starved or were eaten” → thiếu ngựa.
= 2|FALSE|“It had no pedals”. Người lái đẩy chân xuống đất.
= 3|FALSE|“Several people later claimed the credit… it has never been settled” = chưa ai thống nhất.
= 4|FALSE|“Experienced riders laughed at it at first”: lúc đầu bị chê cười.
= 5|FALSE|“a similar invention had been patented, and forgotten, forty years before” nên ông không phải người đầu tiên.
= 6|TRUE|“more likely to marry someone from outside their own district”.
= 7|NOT GIVEN|Bài nói các câu lạc bộ ĐÒI làm đường tốt (demanded), không nói có nhận tiền của chính phủ hay không.
G gap|8-13|Complete the notes below.\nChoose ONE WORD ONLY from the passage for each answer.
H Development of the bicycle
B 1860s: French machine, uncomfortable, known in England as the [8]
B 1870s: high bicycle; riders could be thrown off if they hit a [9]
B 1885: safety bicycle; back wheel driven by a [10]
B 1888: Dunlop added air-filled [11]
H Effects on society
B Complaints by [12] that people went cycling on Sundays
B Some women gave up long skirts and wore [13]
= 8|boneshaker|“English riders called it the boneshaker” (máy lắc xương). Một từ viết liền.
= 9|stone|“if it hit a stone, the rider was thrown over the front”.
= 10|chain|“a chain that drove the back wheel”: drove → driven by.
= 11|tyres|“fitted air-filled tyres”. Chép đúng chính tả Anh–Anh như trong bài.
= 12|churches|“churches complained…”. Doctors thì tranh luận về sức khỏe.
= 13|bloomers^trousers|“loose trousers known as bloomers”. Cả hai từ đều đúng nghĩa; bloomers là tên riêng của loại quần này.
#R2 How animals sleep
P A|Every animal that has been studied carefully appears to sleep, or at least to do something very like it. {{21:Jellyfish, which have no brain at all, pulse more slowly at night}} and are slow to react if disturbed. {{14:This is puzzling, because sleep looks like a terrible idea. A sleeping animal cannot feed, find a mate or look after its young, and it is an easy meal for others.}} If evolution has never managed to get rid of sleep, scientists reason, it must do something essential. The strange ways in which some animals manage it offer clues to what that might be.|A: Vì sao giấc ngủ là điều khó hiểu: nguy hiểm mà loài nào cũng ngủ.
P B|Dolphins face a particular difficulty. They live in water but breathe air, and, unlike us, they have to decide to take each breath. An unconscious dolphin would drown. {{15:The solution is to let one half of the brain sleep while the other stays awake to control breathing and watch for danger. After an hour or two the halves change places.}} The eye connected to the sleeping half usually closes, while the other remains open. {{23:Mothers with newborn young keep swimming almost without a pause for several weeks}}, since a baby dolphin has too little fat to float well and is carried along in its mother's wake.|B: Cá heo ngủ từng nửa não để vẫn thở được.
P C|Birds can do something similar, and they put it to social use. {{16:When ducks rest in a row, those in the middle tend to sleep with both eyes closed, while the birds at each end keep one eye open, and it is always the eye that faces away from the group.}} In effect they are taking turns as guards. In 1999 the biologist Niels Rattenborg, who made this discovery, wondered whether birds also slept in the air during long flights. The idea was often repeated, but nobody had been able to test it.|C: Vịt ở hai đầu hàng ngủ một mắt để canh gác.
P D|{{17:The test finally came with the great frigatebird, which flies over the ocean for weeks and cannot land on water because its feathers are not waterproof.}} Rattenborg's team caught a number of females on the Galápagos Islands and fitted them with small devices that recorded the activity of the brain. The results, published in 2016, showed that {{17:the birds did sleep while flying}}, sometimes with half the brain and sometimes, to everyone's surprise, with both halves at once. {{24:But they slept for only about 42 minutes a day. On land, the same birds sleep for more than twelve hours.}} How they manage on so little is unknown.|D: Chim cốc biển ngủ khi bay, chỉ 42 phút mỗi ngày.
P E|An even stranger pattern was reported in 2023. {{18:Chinstrap penguins in Antarctica nest in crowded, noisy colonies, and one parent must always guard the egg against thieves. The researchers found that the penguins fell asleep more than ten thousand times a day, for about four seconds at a time.}} {{25:These tiny naps added up to more than eleven hours.}} In people, such “microsleeps” are a sign of dangerous tiredness, particularly in drivers. In the penguins they seem to provide genuine rest, for the parents raised their chicks successfully.|E: Chim cánh cụt chợp mắt hơn 10.000 lần mỗi ngày, mỗi lần 4 giây.
P F|{{19:Size and diet matter as well.}} Large plant-eaters, which must spend most of the day feeding, tend to sleep little. Wild elephants followed by researchers in Botswana slept for only about two hours a night, mostly standing up, and {{26:on some nights, when they were disturbed by lions or by people, they did not sleep at all}}. {{22:Brown bats, by contrast, eat their fill of insects in a short time}} and may sleep for twenty hours out of twenty-four. Since they are safest hidden in a dark cave, there is little reason for them to be awake.|F: Kích thước và thức ăn quyết định ngủ nhiều hay ít: voi 2 tiếng, dơi 20 tiếng.
P G|What, then, is sleep for? {{20:There is probably no single answer.}} In mammals it helps to fix memories, and during deep sleep fluid flows through the brain and appears to wash out waste. In simpler creatures its chief purpose may be to repair cells or merely to save energy. {{20:The lesson from the animal kingdom is that sleep is not one fixed thing but a need that can be met in halves, in seconds or on the wing.}} For those of us who lie awake worrying that we have not had our eight hours, there may be some comfort in that.|G: Giấc ngủ có nhiều chức năng và nhiều hình thức.
G head|14-20|Reading Passage 2 has seven paragraphs, A–G.\nChoose the correct heading for each paragraph from the list of headings below.
O i|How food and body size affect sleep
O ii|Thousands of very short rests
O iii|The risk of sleeping
O iv|Protecting the rest of the group
O v|Why people need eight hours
O vi|Proof of sleep during flight
O vii|One need, many forms and purposes
O viii|How to help tired drivers
O ix|Resting half of the brain at a time
Q 14|Paragraph A
Q 15|Paragraph B
Q 16|Paragraph C
Q 17|Paragraph D
Q 18|Paragraph E
Q 19|Paragraph F
Q 20|Paragraph G
= 14|iii|Đoạn A nhấn mạnh “sleep looks like a terrible idea… an easy meal for others” = rủi ro khi ngủ.
= 15|ix|“let one half of the brain sleep while the other stays awake”.
= 16|iv|Vịt ở hai đầu “taking turns as guards” = bảo vệ cả nhóm. ix là bẫy vì đoạn C cũng có chi tiết một mắt, nhưng ý chính là canh gác.
= 17|vi|“The test finally came… the birds did sleep while flying” = bằng chứng ngủ khi bay.
= 18|ii|“more than ten thousand times a day, for about four seconds” = hàng nghìn lần nghỉ rất ngắn. viii chỉ khớp một chi tiết nhỏ (drivers).
= 19|i|Câu chủ đề: “Size and diet matter as well”.
= 20|vii|“no single answer… not one fixed thing” = nhiều hình thức, nhiều mục đích. v là bẫy từ “eight hours”.
G two|21-22|Choose TWO letters, A–E.
Q 21-22|Which TWO statements about animals are made in the passage?
o Jellyfish become less active at night.
o Ducks sleep better alone than in groups.
o Penguins that sleep in short naps lose their chicks.
o Brown bats need to spend little time feeding.
o Elephants usually lie down to sleep.
= 21|A|Đoạn A: “Jellyfish… pulse more slowly at night” = kém hoạt động hơn vào ban đêm.
= 22|D|Đoạn F: “eat their fill of insects in a short time”. E sai vì voi ngủ “mostly standing up”. C sai vì chúng nuôi con thành công.
G match|23-26|Complete each sentence with the correct ending, A–F, below.
O A|may miss a night's sleep if they are disturbed.
O B|sleep far more on land than when travelling.
O C|lose the ability to float.
O D|get a normal amount of rest in an unusual way.
O E|hardly stop moving for some weeks.
O F|sleep only during the winter.
Q 23|Dolphins with new babies
Q 24|Frigatebirds
Q 25|Chinstrap penguins
Q 26|Wild elephants
= 23|E|“keep swimming almost without a pause for several weeks”.
= 24|B|42 phút khi bay so với hơn 12 tiếng trên đất liền.
= 25|D|Tổng cộng hơn 11 tiếng, chỉ khác là chia thành những giấc 4 giây.
= 26|A|“on some nights, when they were disturbed… they did not sleep at all”.
#R3 Is the sea blue?
P -|In 1858 William Gladstone, who would later be prime minister of Britain four times, published an enormous book about the Greek poet Homer. Towards the end he drew attention to something odd. {{27:In Homer's poems the sea is the colour of wine, honey is green, and the sky, though it is described as starry, broad and even made of iron, is never once called blue.}} Gladstone counted the colour words and found that black and white appeared constantly, red now and then, and blue not at all. {{28:He concluded that the ancient Greeks had not yet developed the ability to see colours as we do.}}|Gladstone nhận thấy Homer không bao giờ gọi trời là xanh, và kết luận sai rằng người Hy Lạp cổ chưa nhìn được màu.
P -|{{28:He was wrong about the Greeks' eyes, which were the same as ours.}} But he had noticed something real about their language, and it was soon found to be true of others. Old texts in Hebrew, Chinese and Icelandic showed the same pattern. In 1969 two American scholars, Brent Berlin and Paul Kay, compared the colour words of nearly a hundred languages and announced that they had found a rule. {{31:Every language has words for dark and light. If it has a third, the word is always for red. Then come yellow and green, in either order, and only after them blue.}} Brown, pink and grey arrive later still. {{36:The details have since been corrected many times, but the broad pattern has held up better than most claims in the study of language.}}|Berlin và Kay: các ngôn ngữ thêm từ chỉ màu theo thứ tự: tối/sáng, đỏ, vàng/xanh lá, rồi mới đến xanh dương.
P -|Why should blue come so late? {{32:One explanation is that people name what they need to talk about.}} Blood is red, and so are ripe fruit and many of the first paints. Blue, on the other hand, is rare among foods and animals, and {{33:blue dye was for a long time difficult to make}}. The objection that the sky has always been blue is less powerful than it seems. The sky is not an object that one can pick up, or that comes in several colours, so there is little need to say which one it is. {{29:The linguist Guy Deutscher tested this on his own small daughter. He took care never to tell her that the sky was blue, and then one day asked what colour it was. At first she did not understand the question. Weeks later she decided that it was white.}}|Vì sao màu xanh dương đến muộn: hiếm trong thức ăn, khó nhuộm; bầu trời không phải vật cần phân biệt màu.
P -|So far, so harmless. The quarrel begins with a different question: if your language lacks a word for a colour, does that change what you see? In the middle of the last century many people were happy to believe so, on the strength of very little evidence, and then the fashion turned and the whole idea was laughed at. {{37:Both reactions seem to me to have been excessive.}} The careful experiments of the last twenty years support something in between.|Tranh luận: ngôn ngữ có thay đổi cái ta nhìn thấy không? Tác giả cho rằng cả hai phía đều quá đà.
P -|Russian, for example, has no single word for blue. {{34:Light blue is goluboy and dark blue is siniy, and to a Russian speaker they are as different as pink and red are to us.}} In 2007 a team led by Jonathan Winawer showed people three blue squares and asked them to say, as fast as possible, which of the two lower squares matched the one above. {{30:Russian speakers were quicker when the two shades fell on opposite sides of the line between goluboy and siniy. English speakers showed no such advantage.}} The most telling detail came next. {{35:When the Russians had to repeat a string of numbers silently in their heads at the same time, so that the language part of the brain was busy, their advantage disappeared.}}|Tiếng Nga có hai từ cho xanh nhạt và xanh đậm; người Nga phân biệt nhanh hơn, nhưng mất lợi thế khi bộ phận ngôn ngữ của não bận.
P -|This is a fascinating result, but we should be clear about how small it is. The differences are measured in thousandths of a second. {{38:Nobody has shown that English speakers cannot tell light blue from dark, and nobody ever will, because they plainly can.}} You may have read on the internet that the Himba people of Namibia are unable to see blue. {{39:It is a wonderful story, and it has been watched by millions, but it does not describe any experiment that was ever published.}} What the Himba do have is a different set of colour words, and, like the Russians, they are a little faster at the borders that their own language draws.|Hiệu ứng có thật nhưng rất nhỏ. Chuyện người Himba không thấy màu xanh là tin sai trên mạng.
P -|What language seems to do, then, is not to put a wall around what we can see but to give us habits. It makes some differences quick and easy, and leaves others for when we have time to look. {{40:To learn another language is therefore not to be given new eyes, as the romantics would have it. It is to be reminded that the lines we draw through the world could have been drawn elsewhere.}} Homer looked at the same sea as we do. He merely had other things to say about it.|Kết: ngôn ngữ tạo thói quen nhìn, không giới hạn khả năng nhìn.
G mc|27-30|Choose the correct letter, A, B, C or D.
Q 27|What did Gladstone find strange about Homer's poems?
o They contained very few descriptions of nature.
o They were written by several different people.
o They used colour words in unexpected ways.
o They described the sea more often than the land.
Q 28|What does the writer say about Gladstone's conclusion?
o It was mistaken about the way the Greeks saw.
o It was based on too few poems.
o It was stolen from another scholar.
o It was accepted because he was famous.
Q 29|The story about Deutscher's daughter suggests that
o children learn colours more slowly than adults think.
o people do not naturally think of the sky as having a colour.
o parents should teach colour words early.
o girls and boys see colours differently.
Q 30|What did the experiment with blue squares show?
o Russian speakers have better eyesight.
o English speakers could not do the task.
o Dark shades are easier to recognise than light ones.
o Having two words helped people to separate two shades quickly.
= 27|C|Biển màu rượu vang, mật ong màu xanh lá, trời không bao giờ xanh = dùng từ chỉ màu khác thường.
= 28|A|“He was wrong about the Greeks' eyes” = nhầm về cách người Hy Lạp nhìn.
= 29|B|Cô bé không hiểu câu hỏi, rồi trả lời “trắng”: con người không tự nhiên nghĩ bầu trời có màu.
= 30|D|Người Nga nhanh hơn khi hai sắc nằm ở hai phía ranh giới goluboy/siniy. B quá mức: người Anh vẫn làm được, chỉ không có lợi thế.
G bank|31-35|Complete the summary using the list of words, A–I, below.
O A|science
O B|produce
O C|useful
O D|identical
O E|numbers
O F|separate
O G|order
O H|squares
O I|describe
H Words for colours
S Berlin and Kay claimed that languages add colour words in a fixed [31]. One theory is that people create words when these are [32]. Words for blue may have come late partly because blue dye was hard to [33]. Speakers of Russian think of light blue and dark blue as [34] colours. However, their advantage in an experiment was lost when they were made to think about [35] at the same time.
= 31|G|Đoạn 2 liệt kê trình tự: tối/sáng → đỏ → vàng, xanh lá → xanh dương = thứ tự cố định.
= 32|C|“people name what they need to talk about” = đặt tên khi cần, tức là hữu ích.
= 33|B|“difficult to make” = hard to produce. Sau “hard to” cần động từ nên chỉ còn produce, separate, describe.
= 34|F|“as different as pink and red” = hai màu riêng biệt. D (identical) là nghĩa ngược.
= 35|E|“repeat a string of numbers silently”.
G yn|36-40|Do the following statements agree with the views of the writer in Reading Passage 3?\nYES if the statement agrees with the views of the writer\nNO if the statement contradicts the views of the writer\nNOT GIVEN if it is impossible to say what the writer thinks about this
Q 36|The main idea of Berlin and Kay's work has been proved wrong.
Q 37|People have reacted too strongly both for and against the idea that language affects sight.
Q 38|English speakers are able to distinguish light blue from dark blue.
Q 39|The well-known story about the Himba is supported by published research.
Q 40|Learning a foreign language improves a person's memory.
= 36|NO|“the broad pattern has held up better than most claims” = ý chính vẫn đứng vững.
= 37|YES|“Both reactions seem to me to have been excessive” (excessive = quá mức).
= 38|YES|“because they plainly can” = rõ ràng là họ phân biệt được.
= 39|NO|“does not describe any experiment that was ever published”.
= 40|NOT GIVEN|Tác giả nói học ngôn ngữ nhắc ta rằng có cách chia thế giới khác, không nói gì về trí nhớ.
#W1 The diagram below shows how paper is recycled.
D {"k":"svg","id":"paper","t":"The paper recycling process"}
K Phân tích đề|• Dạng: quy trình (process). Không có số liệu để so sánh, việc của em là tả các bước theo thứ tự.\n• Dùng thì HIỆN TẠI ĐƠN, chủ yếu câu BỊ ĐỘNG: is collected, are removed.\n• Đếm bước: 8 bước, có vòng quay lại (tái chế tối đa 6 lần). Vòng lặp này phải có trong overview.
K Dàn ý 4 đoạn|1. Mở bài: viết lại đề.\n2. Overview: có mấy bước, bắt đầu và kết thúc ở đâu, là quy trình khép kín.\n3. Thân 1: từ thu gom đến làm sạch (bước 1–4).\n4. Thân 2: từ cán đến sản phẩm mới, và dùng lại (bước 5–8).
K Từ nối cho quy trình|To begin with, → Next, → Once this has been done, → at the following stage, → after which → Finally,\nĐừng dùng “First, second, third…” cho cả 8 bước. Dùng mệnh đề quan hệ để gộp hai bước vào một câu.
M The diagram *illustrates the process by which* used paper is turned into new products.
M *Overall, there are eight main stages,* beginning with the collection of waste paper and ending with the manufacture of items such as newspapers and boxes. *It is a circular process,* since the same material can be recycled up to six times.
M *To begin with,* used paper is collected and *then sorted by hand* into different grades. *At the next stage,* it is mixed with water *in order to form* a soft pulp. This pulp still contains unwanted materials, so it has to be cleaned, and ink, metal and glue *are removed*.
M *Once the pulp is clean,* it is passed through rollers, which press out most of the water. The paper is then dried on hot rollers *at a temperature of* 130°C. *Following this,* it takes the form of large rolls, which are cut into smaller pieces. *Finally,* the recycled paper is used to make new goods, including newspapers and cardboard boxes. When these have been used and thrown away, they can be collected again, and *the whole cycle is repeated*.
#W2 Some people think that governments should spend money on public transport. Others believe that building new roads is a better way to reduce traffic problems.|To what extent do you agree that public transport is the better solution?
K Phân tích đề|• Dạng: To what extent do you agree. Phải nói rõ MỨC ĐỘ đồng ý.\n• Câu hỏi về cách giảm vấn đề GIAO THÔNG, không phải lợi ích chung của xe buýt. Mọi lý do phải quay về tắc đường.\n• Có thể đồng ý phần lớn nhưng thừa nhận trường hợp ngoại lệ (vùng nông thôn).
K Dàn ý|1. Mở bài: bối cảnh + em đồng ý phần lớn.\n2. Thân 1: vì sao làm đường không giảm tắc lâu dài (đường mới kéo thêm xe).\n3. Thân 2: vì sao giao thông công cộng hiệu quả hơn (chở nhiều người, có lợi cho người không có xe).\n4. Thân 3 ngắn: ngoại lệ, nơi vẫn cần đường.\n5. Kết bài.
K Vì sao bài mẫu đạt điểm cao|• Lập luận theo chuỗi nguyên nhân – kết quả, không chỉ liệt kê.\n• Đoạn ngoại lệ làm quan điểm chín chắn mà không mâu thuẫn, vì đã báo trước bằng “largely”.\n• Dùng đa dạng cách nói về tắc đường: traffic jams, congestion, queues of cars.
M *Traffic congestion* wastes time and money in cities all over the world, and governments must decide where to invest. *I largely agree that* money spent on buses and trains does more to solve the problem than money spent on new roads, although there are places where roads are still needed.
M *The main weakness of building roads* is that the improvement rarely lasts. When a wider road opens, journeys become faster for a while. *As a result,* people who used to travel by train, or at quieter times of day, begin to drive, and others move further from their work. Within a few years *the road is as crowded as it was before*, but now with more vehicles on it. Many large cities have followed this pattern, building ever larger motorways that *are still jammed* every morning.
M Public transport, *by contrast,* moves people in far less space. A single full bus can *take the place of* forty or fifty cars, and an underground line can carry a crowd that no road could ever hold. *What is more,* it serves everybody, including students, older people and those who cannot afford a car. *Of course, this only works if* services are frequent, clean and reasonably priced. When my own city introduced a new bus lane, many of my neighbours left their motorbikes at home *simply because* the bus had become quicker.
M *That said, roads cannot be neglected altogether.* In rural areas, where the population is too small to support regular buses, a good road may be *the only link to* hospitals and markets. Existing roads everywhere also need to be repaired, not least because buses use them too.
M *To sum up,* new roads tend to attract new traffic, *whereas* good public transport removes the need for it. I therefore believe that, in cities at least, it should be *given priority* when public money is spent.
#S1 Your hometown; Sleep; Colours
K Cách trả lời Part 1|Câu hỏi về thói quen thì dùng: usually, tend to, hardly ever. Câu hỏi “Has it changed?” thì dùng thì hiện tại hoàn thành: It has grown a lot.
Q Let's talk about your hometown. Where is it?|It's a small town on the coast, *about two hours from* the capital. It's mostly known for its fish market.
Q What do you like about living there?|I like the fact that *everything is within walking distance*. I can finish work and be on the beach ten minutes later.
Q Has your hometown changed much in recent years?|Yes, *it has changed a great deal*. There are far more hotels than when I was a child, so it's livelier, but also noisier in summer.
Q Let's talk about sleep. How many hours do you usually sleep?|*On weekdays* about six and a half, which isn't really enough. I *make up for it* on Sunday, when nobody is allowed to wake me.
Q Do you ever sleep during the day?|*Now and then.* A twenty-minute nap after lunch works wonders. If I sleep for longer, though, I wake up in a terrible mood.
Q Let's talk about colours. What is your favourite colour?|Dark green, I think. It *reminds me of* the forest near my uncle's house. Half of my clothes are that colour, actually.
Q Is there any colour you would never wear?|Probably bright orange. It *doesn't suit me at all*. I look as if I'm working on the railway.
#S2 Describe a form of transport you enjoy using|what it is;how often you use it;where you go with it;and explain why you enjoy using it
K Ghi chú 1 phút|Night train – 3 or 4 times/year – home ↔ university – window, strangers, rhythm – vs plane/bus.\nChọn thứ em có CHUYỆN để kể, không chọn thứ nghe “sang”.
K Mẹo ghi điểm|Tả bằng giác quan (nghe, thấy, ngửi) giúp kéo dài bài nói tự nhiên. So sánh với phương tiện khác để dùng được cấu trúc so sánh.
M The form of transport I enjoy most is the night train. I know *it isn't the fastest way* to travel, but I really love it.
M I take it three or four times a year, because my university is about seven hundred kilometres from my home. It leaves at around seven in the evening and arrives early the next morning, so *in a way* I don't lose any time. I usually book a bed on the top level, *so that nobody disturbs me*.
M The journey always follows the same pattern. First I stand by the window and watch the city slowly disappear. Then I share some fruit with whoever is in the compartment. *I've met all sorts of people that way:* a retired teacher, a couple on their honeymoon, and once a man who was carrying a live chicken in a basket.
M I suppose there are *a couple of reasons why* I enjoy it so much. *For one thing,* it's relaxing. On a bus I feel sick, and at airports I'm always worried about being late, *whereas* on a train there's nothing to do but read and look out. *But the main reason is* the feeling of being between two lives. When I fall asleep I'm a student with exams and housework, and when I wake up I can smell the sea and I know that my mother is making breakfast. *No plane could give me that.*
#S3 Transport and cities
K Cách trả lời Part 3|Câu hỏi “How can governments…?”: đưa 1–2 biện pháp, giải thích vì sao có tác dụng, rồi nói một khó khăn. Dùng could / should, đừng chỉ dùng must.
Q Why do some people prefer their own vehicle to public transport?|*Mostly because of* freedom. You can leave when you like and carry what you like. In cities where buses are slow or crowded, owning a motorbike *isn't really a luxury*. It's the only sensible choice.
Q How can governments encourage people to use public transport?|The key is to make it better, not just cheaper. If a bus comes every five minutes and has its own lane, people will use it. *Another option is to* charge drivers for entering the centre, though *that tends to be unpopular*, so it needs to come after the improvements, not before.
Q Should public transport be free?|*I can see the attraction,* and a few cities have tried it. But I'm not convinced. The money has to come from somewhere, and I'd *rather see it spent on* more frequent services. Free travel for students and older people *seems like a fair compromise*.
Q How does living in a noisy city affect people?|It affects them more than they realise. You get used to the noise, but your body doesn't. *People sleep less deeply,* and they become impatient with each other. I notice it whenever I go back home: after two days, I start speaking more quietly.
Q Do you think people will travel more or less in the future?|*It could go either way.* Working from home means fewer daily journeys. *At the same time,* people are more curious about the world than ever. *My guess is that* we'll make fewer short trips for work and more long ones for pleasure.`);
