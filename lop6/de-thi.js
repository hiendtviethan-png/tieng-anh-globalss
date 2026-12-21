/* 4 ĐỀ THI THỬ CUỐI KỲ. Mỗi đề 40 câu x 0,25 điểm = 10 điểm, kèm một bài viết đoạn không tính điểm.
 X kỳ | tên đề
 LD người nói | câu (bài nghe 1)      LT câu nhận định | T hoặc F | vì sao
 MN bài nghe 2                        LQ câu hỏi | đúng | sai | sai | vì sao
 P từ phát âm khác | từ | từ | từ | vì sao
 G câu | đúng | sai | sai | sai | vì sao
 CT bài điền từ, chỗ trống ghi (1) đến (5)         CG đúng | sai | sai | vì sao
 RT bài đọc                                        RQ câu hỏi | đúng | sai | sai | vì sao
 WQ câu gốc | phần mở đầu | câu đúng ^ cách viết khác | vì sao
 WO từ / từ / từ | câu đúng | nghĩa
 T đề viết đoạn | gợi ý */
var EXAM=[];
EXAM.push(`X 1|Đề số 1
LD Hoa|Hi, Tom. Do you like your new school?
LD Tom|Yes, I do. It's bigger than my old school.
LD Hoa|What class are you in?
LD Tom|I'm in Class 6C. There are thirty-five students in my class.
LD Hoa|What do you usually do at break time?
LD Tom|I usually play basketball with my friends. And you?
LD Hoa|I read books in the library. What are you doing this afternoon?
LD Tom|I'm meeting the school football team at four o'clock.
LT Tom's new school is bigger than his old one.|T|“It's bigger than my old school.”
LT There are forty-five students in Tom's class.|F|Lớp Tom có 35 học sinh: “thirty-five students”.
LT Hoa reads books at break time.|T|Hoa nói “I read books in the library.”
LT Tom is meeting the team at five o'clock.|F|Tom hẹn lúc bốn giờ: “at four o'clock”.
MN My name is Emma. I live in a small house near the beach with my parents and my brother. There are five rooms in our house. My favourite room is the kitchen because it is big and sunny. There is a round table next to the window. My bedroom is on the first floor, opposite my brother's room. There is a desk, a bed and a blue lamp in it. Behind the house, there is a garden with three orange trees.
LQ Where does Emma live?|Near the beach|In the city centre|In the mountains|“I live in a small house near the beach…”
LQ What is her favourite room?|The kitchen|Her bedroom|The living room|“My favourite room is the kitchen…”
LQ What colour is her lamp?|Blue|Green|Yellow|“…a desk, a bed and a blue lamp in it.”
LQ How many orange trees are there?|Three|Five|Two|“…a garden with three orange trees.”
P cook{s}|play{s}|read{s}|clean{s}|“cooks” đọc /s/ vì đứng sau /k/, ba từ kia đọc /z/.
P {s}ure|{s}ummer|{s}and|{s}ister|“sure” đọc /ʃ/, ba từ kia đọc /s/.
P str{ee}t|v{i}llage|c{i}ty|k{i}tchen|“street” đọc /iː/, ba từ kia đọc /ɪ/.
P sm{a}rt|m{o}ther|l{u}nch|s{u}bject|“smart” đọc /ɑː/, ba từ kia đọc /ʌ/.
G My brother ___ his teeth twice a day.|brushes|brush|is brushing|brushing|twice a day là thói quen, dùng hiện tại đơn; chủ ngữ số ít thêm -es.
G Listen! Someone ___ the piano.|is playing|plays|play|are playing|Listen! báo hiệu việc đang xảy ra; someone là số ít.
G This is my ___ car. Their names are Minh and Lan.|parents'|parent's|parents|parents's|Danh từ số nhiều có -s chỉ thêm dấu '.
G The cat is hiding ___ the bed and the desk.|between|behind|under|next|between … and … là “ở giữa … và …”.
G What ___ you doing this Sunday?|are|do|is|did|Hỏi kế hoạch: are + you + V-ing.
G My sister ___ long black hair.|has|is|have|does|Tả tóc dùng has với chủ ngữ số ít.
G The streets here are ___ than in my village.|busier|busy|more busy|busiest|busy đổi y thành -ier: busier.
G This temple is ___ than that one.|more beautiful|beautifuller|most beautiful|beautiful|Tính từ dài dùng more.
G How ___ water do we need for the trip?|much|many|any|a few|water không đếm được nên dùng much.
G You ___ touch the rocks in the cave. It's not allowed.|mustn't|must|should|can|not allowed là “không được phép”: mustn't.
G There aren't ___ sweets in the box.|any|some|much|a|Câu phủ định dùng any.
G – Would you like some tea? – ___|Yes, please.|Yes, I do.|No, I'm not.|You're welcome.|Nhận lời mời thì nói “Yes, please.”
CT Dear Anna, My name is Nam and I am in Class 6A. My school is near my house, so I (1)___ to school every day. We have English three times (2)___ week. My best friend is Duc. He is tall and he (3)___ short hair. He is very kind. Right now, Duc and I (4)___ a picture of our school for you. Our school is small, but it is (5)___ than other schools in the city. Please write to me soon!
CG walk|walks|walking|Chủ ngữ I, every day: dùng walk.
CG a|the|in|three times a week là “ba lần một tuần”.
CG has|is|have|he has short hair: tả tóc dùng has.
CG are drawing|draw|drew|Right now báo hiệu hiện tại tiếp diễn.
CG quieter|quiet|quietest|Có than nên dùng so sánh hơn.
RT Last week, my family went to Cat Ba Island. It is the largest island in Ha Long Bay. We took a bus to Hai Phong, and then we went by boat for forty minutes. On the first day, we swam in the sea and ate seafood. On the second day, we walked in the national park with a tour guide. He told us that we must stay on the path and we mustn't feed the monkeys. I saw many birds and took a lot of photos. The island was hotter than Ha Noi, but the air was much fresher. I want to go back there next year.
RQ How did the family get to the island from Hai Phong?|By boat|By bus|By train|“…and then we went by boat for forty minutes.”
RQ What did they do on the first day?|They swam in the sea.|They walked in the park.|They fed the monkeys.|“On the first day, we swam in the sea and ate seafood.”
RQ What mustn't visitors do?|Feed the monkeys|Take photos|Stay on the path|“…we mustn't feed the monkeys.”
RQ What did the writer see?|Many birds|A big cave|A temple|“I saw many birds and took a lot of photos.”
RQ How was Cat Ba different from Ha Noi?|The air was fresher.|It was colder.|It was noisier.|“…but the air was much fresher.”
WQ My school has a big garden.|There is|There is a big garden in my school.^There is a big garden at my school.|S + has + N đổi thành There is + N + in + nơi chốn.
WQ The village is quieter than the city.|The city is|The city is noisier than the village.|quiet trái nghĩa với noisy; đổi chỗ hai vế thì dùng noisier.
WQ Don't swim here.|You mustn't|You mustn't swim here.|Don't + V có nghĩa như You mustn't + V.
WQ It's a good idea to visit your grandparents at Tet.|You should|You should visit your grandparents at Tet.|Lời khuyên: should + V nguyên mẫu.
WO My friends / a picnic / are / this Saturday / having|My friends are having a picnic this Saturday.|Thứ Bảy này các bạn tôi đi dã ngoại.
WO the living room / The TV / is / of / in front / the sofa / in|The TV is in front of the sofa in the living room.|Ti vi ở trước ghế sofa trong phòng khách.
T Viết đoạn văn 40–50 từ về ngôi nhà hoặc người bạn thân của em.|Ở đâu, là ai? Trông thế nào? Có gì đặc biệt? Vì sao em yêu quý?`,
`X 1|Đề số 2
LD Emma|Mum, what should we do before Tet?
LD Mum|First, we should clean the house. Then we should buy some flowers.
LD Emma|Can I decorate the living room?
LD Mum|Of course. There are some red lanterns in the box under the stairs.
LD Emma|Do we have any sweets for the children?
LD Mum|No, we don't. We need two boxes of sweets and some fruit.
LD Emma|I'm going to the market with Hoa tomorrow morning. I can buy them.
LD Mum|Thank you, dear. You mustn't forget your raincoat. It may rain.
LT Emma is going to decorate the kitchen.|F|Emma trang trí phòng khách: “decorate the living room”.
LT The lanterns are in a box under the stairs.|T|“…in the box under the stairs.”
LT They need two boxes of sweets.|T|“We need two boxes of sweets and some fruit.”
LT Emma is going to the market this evening.|F|Emma đi vào sáng mai: “tomorrow morning”.
MN Hello, I'm Jack. I want to tell you about my neighbourhood. I live in a town near Da Nang. There is a market, a cinema and a beautiful park near my house. The park is bigger than the school garden, and I often ride my bike there with Huy. The market opens at five in the morning, so it is noisy early in the day. My favourite place is the bakery next to the post office. The cakes there are cheap and delicious. The people are very friendly, and I know all my neighbours.
LQ Who does Jack ride his bike with?|Huy|His brother|His neighbours|“…I often ride my bike there with Huy.”
LQ What time does the market open?|At five|At nine|At six|“The market opens at five in the morning…”
LQ What is Jack's favourite place?|The bakery|The cinema|The park|“My favourite place is the bakery…”
LQ What are the people like?|Friendly|Noisy|Shy|“The people are very friendly…”
P {c}ity|{c}lass|{c}ompass|{c}ook|“city” đọc /s/, ba từ kia đọc /k/.
P n{i}ce|b{i}g|f{i}sh|s{i}t|“nice” đọc /aɪ/, ba từ kia đọc /ɪ/.
P {h}onest|{h}appy|{h}ouse|{h}elpful|Chữ h trong “honest” không đọc.
P lamp{s}|bed{s}|room{s}|chair{s}|“lamps” đọc /s/ vì đứng sau /p/, ba từ kia đọc /z/.
G We ___ science on Tuesdays and Fridays.|have|has|are having|having|Lịch học dùng hiện tại đơn; We đi với have.
G Where is Huy? – He ___ his bike in the yard.|is cleaning|cleans|clean|cleaned|Hỏi người đang ở đâu, làm gì nên dùng hiện tại tiếp diễn.
G There ___ a sofa and two chairs in the living room.|is|are|has|have|Danh từ đứng ngay sau là a sofa (số ít) nên dùng There is.
G The children's bedroom is ___ the second floor.|on|in|at|under|Ở tầng mấy dùng on.
G What ___ your new friend like? – He's clever and funny.|is|does|are|do|What is … like? hỏi tính cách.
G Lan is very ___. She always has new ideas.|creative|shy|lazy|kind|Luôn có ý tưởng mới là sáng tạo: creative.
G My house is ___ from the school than yours.|farther|far|more far|the far|far có dạng so sánh hơn là farther.
G Ha Noi is hot today, but Hue is ___.|hotter|hot|more hot|hottest|So sánh hai nơi: hot thành hotter.
G We need ___ information about the cave.|some|many|an|a|information không đếm được, câu khẳng định dùng some.
G You must ___ a life jacket on the boat.|wear|to wear|wearing|wears|Sau must là động từ nguyên mẫu, không có to.
G Children ___ stay up too late. It's bad for them.|shouldn't|should|must|can|Điều không tốt thì khuyên không nên: shouldn't.
G – Happy New Year! – ___|The same to you!|Yes, I am.|It's January.|I'm fine, thanks.|Đáp lại lời chúc: “The same to you!”
CT Ha Long Bay is one of the natural (1)___ of Viet Nam. It has (2)___ beautiful islands. You can visit them by boat. You (3)___ bring a hat because it is very sunny in summer. You mustn't throw (4)___ rubbish into the water. In my opinion, the bay is more beautiful (5)___ any beach in the country.
CG wonders|schools|houses|natural wonders là “kỳ quan thiên nhiên”.
CG many|much|any|islands đếm được số nhiều nên dùng many.
CG should|shouldn't|mustn't|Trời nắng thì nên mang mũ.
CG any|some|many|Câu phủ định dùng any.
CG than|as|from|more beautiful than.
RT Mai is my best friend. She is eleven years old, and she is in the same class as me. Mai has short brown hair and a round face. She is very hard-working. Every evening, she does her homework and then helps her mother in the kitchen. She is also good at music. She plays the guitar in the school music club on Thursdays. This weekend, we are going to a book fair together. After that, we are having dinner at her house. Her mother's noodle soup is the best in our town. I am lucky to have a friend like Mai.
RQ What does Mai look like?|She has short brown hair.|She has long black hair.|She has big eyes.|“Mai has short brown hair and a round face.”
RQ What does Mai do every evening?|Her homework|Her shopping|Yoga|“Every evening, she does her homework…”
RQ When does Mai play the guitar at school?|On Thursdays|On Tuesdays|At the weekend|“She plays the guitar in the school music club on Thursdays.”
RQ Where are they going this weekend?|To a book fair|To a concert|To a park|“This weekend, we are going to a book fair together.”
RQ Where are they having dinner?|At Mai's house|At a restaurant|At school|“…we are having dinner at her house.”
WQ Huong has a brother. His name is Nam.|Huong's|Huong's brother is Nam.^Huong's brother's name is Nam.|Sở hữu cách: tên người + 's + danh từ.
WQ I have no money.|I don't|I don't have any money.|no đổi thành don't … any.
WQ The new library is more modern than the old one.|The old library is not|The old library is not as modern as the new one.|A is more … than B nghĩa là B is not as … as A.
WQ Nam goes to school on foot every day.|Nam walks|Nam walks to school every day.|go to school on foot nghĩa là walk to school.
WO the museum / Can / tell me / you / the way to / ?|Can you tell me the way to the museum?|Bạn chỉ cho tôi đường đến bảo tàng được không?
WO lucky money / Children / their grandparents / get / from|Children get lucky money from their grandparents.|Trẻ em nhận tiền lì xì từ ông bà.
T Viết đoạn văn 40–50 từ về khu phố của em hoặc về ngày Tết.|Có gì đặc biệt? Mọi người làm gì? Nên và không nên làm gì? Vì sao em thích?`,
`X 2|Đề số 1
LD Jack|Hi, Yuki. Did you have a good weekend?
LD Yuki|Yes, I did. I went to the stadium with my dad.
LD Jack|What did you watch?
LD Yuki|A volleyball match. Our city's team won three sets to one.
LD Jack|Great! Was the stadium crowded?
LD Yuki|Yes, there were about two thousand people. What did you do, Jack?
LD Jack|I stayed at home because I was ill. I watched a film about robots.
LD Yuki|Oh, I hope you feel better now.
LT Yuki went to the stadium with her mum.|F|Yuki đi với bố: “with my dad”.
LT Yuki watched a volleyball match.|T|“A volleyball match.”
LT There were about two thousand people at the stadium.|T|“…there were about two thousand people.”
LT Jack went out at the weekend.|F|Jack ở nhà vì ốm: “I stayed at home because I was ill.”
MN Good evening, and welcome to Kids' Channel. Here are our programmes for tonight. At six thirty, there is a cartoon called The Little Robot. At seven o'clock, you can watch Animal World. Tonight, it is about elephants in Thailand. At eight, don't miss our game show, Who Is the Cleverest. Two teams from Hue will answer questions about science. At nine fifteen, the weather forecast will tell you about tomorrow. Have a nice evening with us!
LQ What time is the cartoon?|6.30|7.00|6.13|“At six thirty, there is a cartoon…”
LQ What is Animal World about tonight?|Elephants|Robots|Lions|“Tonight, it is about elephants in Thailand.”
LQ Where are the two teams from?|Hue|Thailand|Ha Noi|“Two teams from Hue will answer questions…”
LQ What is on at 9.15?|The weather forecast|The news|The game show|“At nine fifteen, the weather forecast…”
P {th}ey|{th}ink|{th}ree|{th}eatre|“they” đọc /ð/, ba từ kia đọc /θ/.
P m{a}tch|m{a}ny|t{e}nnis|ch{e}ss|“match” đọc /æ/, ba từ kia đọc /e/.
P h{ou}se|b{oa}t|c{oa}t|ph{o}ne|“house” đọc /aʊ/, ba từ kia đọc /əʊ/.
P play{ed}|watch{ed}|kick{ed}|help{ed}|“played” đọc /d/, ba từ kia đọc /t/.
G ___ do you watch cartoons? – Because they are funny.|Why|What|When|How|Trả lời Because nên hỏi Why.
G ___ the film was long, we enjoyed it.|Although|Because|But|So|Hai vế trái ngược nhau, đứng đầu câu: Although.
G Our team ___ the match last Sunday.|won|wins|win|winning|last Sunday là quá khứ: win thành won.
G They ___ go to the gym yesterday.|didn't|don't|weren't|aren't|Phủ định quá khứ với động từ go: didn't go.
G ___ near the pool! The floor is wet.|Don't run|Not run|You run|No run|Câu mệnh lệnh phủ định: Don't + V.
G This isn't my ticket. ___ is in my bag.|Mine|My|Me|I|Đứng một mình, không có danh từ: mine.
G Singapore is famous for ___ clean streets.|its|it's|their|her|Trước danh từ, nói về thành phố dùng its.
G In 2050, people ___ in houses under the sea.|will live|lived|are living|lives|In 2050 là tương lai: will + V.
G I'm not sure, but I ___ visit my aunt next week.|might|will|must|won't|I'm not sure nên dùng might.
G If we ___ more trees, the air will be cleaner.|plant|will plant|planted|planting|Mệnh đề if dùng hiện tại đơn.
G This is ___ robot in the world.|the smallest|smallest|smaller|the most small|So sánh nhất phải có the: the smallest.
G – I'm sorry I'm late. – ___|That's all right.|You're welcome.|Yes, please.|Good idea!|Đáp lại lời xin lỗi: “That's all right.”
CT Last summer, I (1)___ Singapore with my parents. It is a small country, (2)___ it is very modern. The streets were the (3)___ I have ever seen. We went to the zoo and (4)___ a lot of animals. My mum bought a hat for me, and Dad bought one for himself. Mine was blue and (5)___ was white. I hope I will go back there one day.
CG visited|visit|will visit|Last summer là quá khứ: visited.
CG but|because|so|small và very modern là hai ý đối lập: but.
CG cleanest|cleaner|clean|the … I have ever seen: so sánh nhất.
CG saw|see|seen|Kể việc đã qua: see thành saw.
CG his|he|him|Của bố, không có danh từ theo sau: his.
RT Our school has a Green Club. Last month, we collected two hundred plastic bottles in one week. We didn't throw them away. We cut them and used them as flower pots. Now there are small gardens outside every classroom. Next month, we are going to swap old clothes and books. If students bring three old books, they will get one free notebook. Our teacher says that if everyone does one small thing every day, our town will be much greener. I think the Green Club is the best club in our school because it helps us learn and have fun together.
RQ How many bottles did the club collect?|200|100|300|“…we collected two hundred plastic bottles…”
RQ What did they make from the bottles?|Flower pots|Toys|Bags|“We cut them and used them as flower pots.”
RQ What are they going to do next month?|Swap old clothes and books|Plant trees|Collect bottles|“Next month, we are going to swap old clothes and books.”
RQ What will students get if they bring three old books?|A free notebook|Three new books|A flower pot|“If students bring three old books, they will get one free notebook.”
RQ Why does the writer like the club?|They learn and have fun together.|It is the biggest club.|It is easy to join.|“…because it helps us learn and have fun together.”
WQ This map is hers.|This is|This is her map.|hers đổi thành her + danh từ.
WQ Perhaps robots will teach us in the future.|Robots might|Robots might teach us in the future.|Perhaps … will có nghĩa như might.
WQ The film was funny. I watched it twice. (dùng so)|The film was funny, so|The film was funny, so I watched it twice.|so nối nguyên nhân với kết quả.
WQ They visited Paris last year. (câu hỏi Yes/No)|Did|Did they visit Paris last year?|Sau did động từ về nguyên mẫu: visit.
WO is / student / the tallest / in / my class / Nam|Nam is the tallest student in my class.|Nam là học sinh cao nhất lớp tôi.
WO save / If / cycle to school / we / fuel / we will / ,|If we cycle to school, we will save fuel.|Nếu chúng ta đạp xe đến trường, chúng ta sẽ tiết kiệm nhiên liệu.
T Viết đoạn văn 40–50 từ về một môn thể thao em thích hoặc về ngôi nhà tương lai của em.|Đó là gì? Có gì đặc biệt? Em làm gì? Vì sao em thích?`,
`X 2|Đề số 2
LD Huy|Look at my picture, Emma. This is my dream house.
LD Emma|Wow! Where will it be?
LD Huy|It will be on a mountain. It will have ten rooms.
LD Emma|That's very big! Who will clean it?
LD Huy|My robots will. I'll have three robots. One of them will cook, too.
LD Emma|Will there be a swimming pool?
LD Huy|No, but there might be a small lake in the garden.
LD Emma|I love it! Can I visit you there?
LT Huy's dream house will be by the sea.|F|Nhà của Huy ở trên núi: “It will be on a mountain.”
LT Huy's house will have ten rooms.|T|“It will have ten rooms.”
LT Huy will have three robots.|T|“I'll have three robots.”
LT There will be a swimming pool.|F|Huy nói “No, but there might be a small lake in the garden.”
MN My name is Hoa. Last Saturday, my class visited a robot show in Ha Noi. We left school at seven thirty and arrived at nine. There were more than fifty robots. The tallest robot was three metres tall. It could lift heavy boxes. The smallest robot was as small as a mouse. My favourite was a teaching robot. It could speak four languages, and it asked me a question in English. We had lunch there and came home at three o'clock. It was the best school trip of the year.
LQ What time did they arrive?|At nine|At seven thirty|At three|“…and arrived at nine.”
LQ What could the tallest robot do?|Lift heavy boxes|Speak English|Cook lunch|“It could lift heavy boxes.”
LQ How many languages could the teaching robot speak?|Four|Five|Three|“It could speak four languages…”
LQ What did the robot do to Hoa?|It asked her a question.|It sang a song.|It gave her a book.|“…it asked me a question in English.”
P wea{th}er|heal{th}y|{th}ousand|bo{th}|“weather” đọc /ð/, ba từ kia đọc /θ/.
P start{ed}|clean{ed}|enjoy{ed}|play{ed}|“started” đọc /ɪd/, ba từ kia đọc /d/.
P t{ow}er|sn{ow}|sh{ow}|b{ow}l|“tower” đọc /aʊ/, ba từ kia đọc /əʊ/.
P pl{a}ce|b{a}dminton|r{a}cket|pl{a}stic|“place” đọc /eɪ/, ba từ kia đọc /æ/.
G ___ do you go swimming? – Twice a week.|How often|How many|What time|How long|Twice a week trả lời cho How often.
G I was tired, ___ I went to bed early.|so|because|although|but|Vế sau là kết quả nên dùng so.
G ___ you watch the film on TV last night?|Did|Do|Were|Are|last night là quá khứ, có động từ watch nên dùng Did.
G We ___ very happy after the match yesterday.|were|was|are|did|We đi với were ở quá khứ.
G ___ up before you play any sport.|Warm|Warming|To warm|Warms|Câu mệnh lệnh bắt đầu bằng động từ nguyên mẫu.
G Is this camera yours or ___?|hers|her|she|she's|Đứng một mình, không có danh từ: hers.
G We love ___ city because it is green and clean.|our|ours|we|us|Trước danh từ dùng tính từ sở hữu our.
G My future house ___ a big garden. I'm sure about that.|will have|might have|has|had|Chắc chắn về tương lai: will have.
G It takes ___ hour to get there by bus.|an|a|the|some|hour bắt đầu bằng âm nguyên âm nên dùng an.
G The river will be dirty if people ___ rubbish into it.|throw|will throw|threw|throwing|Mệnh đề if dùng hiện tại đơn.
G My grandfather ___ swim very fast when he was young.|could|can|will|might|Khả năng trong quá khứ: could.
G – Let's recycle these bottles. – ___|That's a good idea!|You're welcome.|Yes, I am.|No, thanks to you.|Đồng ý với lời rủ: “That's a good idea!”
CT Robots are becoming more useful every day. In the past, robots (1)___ talk, but now some of them can answer our questions. Last week, I (2)___ a programme about a home robot. It can clean the floor (3)___ water the plants. I think it is the (4)___ intelligent robot in the world. If I have enough money in the future, I (5)___ buy one for my mother.
CG couldn't|can't|won't|In the past: couldn't.
CG watched|watch|am watching|Last week là quá khứ: watched.
CG and|but|because|Nối hai việc cùng loại bằng and.
CG most|more|best|So sánh nhất của tính từ dài: the most intelligent.
CG will|did|am|Mệnh đề chính câu điều kiện loại 1 dùng will.
RT My favourite sport is swimming. I started swimming when I was seven. My father taught me in the river near my grandparents' house. At first, I was afraid of the water, so I only stood near the bank. After two weeks, I could swim ten metres. Last year, I joined the swimming club at my school. We practise every Wednesday and Saturday. In May, I took part in a competition. I didn't win a medal, but I was the fastest swimmer in my class. Next summer, I will teach my little sister to swim because it can keep her safe.
RQ Who taught the writer to swim?|The father|The teacher|The grandfather|“My father taught me in the river…”
RQ How did the writer feel at first?|Afraid|Happy|Bored|“At first, I was afraid of the water…”
RQ How often does the club practise?|Twice a week|Once a week|Every day|“We practise every Wednesday and Saturday.”
RQ What happened in May?|The writer took part in a competition.|The writer won a medal.|The writer joined the club.|“In May, I took part in a competition.”
RQ Why will the writer teach the little sister to swim?|To keep her safe|To win a medal|To make her tall|“…because it can keep her safe.”
WQ Turn off the lights, and we will save electricity.|If we|If we turn off the lights, we will save electricity.|Mệnh lệnh + and … will đổi thành câu với If.
WQ No student in my class is taller than Minh.|Minh is|Minh is the tallest student in my class.^Minh is the tallest in my class.|Không ai cao hơn Minh nghĩa là Minh cao nhất.
WQ Those books are theirs.|Those are|Those are their books.|theirs đổi thành their + danh từ.
WQ You shouldn't eat before swimming.|Don't|Don't eat before swimming.|Lời khuyên không nên đổi thành câu mệnh lệnh Don't + V.
WO does / the cartoon / What time / start / ?|What time does the cartoon start?|Phim hoạt hình bắt đầu lúc mấy giờ?
WO can / the dishes / My robot / and / the floor / do / clean|My robot can do the dishes and clean the floor.|Rô-bốt của tôi có thể rửa bát và lau nhà.
T Viết đoạn văn 40–50 từ về con rô-bốt em muốn có hoặc cách em bảo vệ môi trường.|Đó là gì? Nó làm được gì hoặc em làm gì? Ích lợi là gì?`);
