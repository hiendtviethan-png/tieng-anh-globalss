/* NỘI DUNG LỚP 6, HỌC KỲ 1: UNIT 1-6 (giáo viên sửa ở đây, các phần cách nhau bằng dấu | )
 U tên Unit | nghĩa
 D người nói | câu | nghĩa                    DQ câu hỏi về hội thoại | đúng | sai | sai | vì sao
 K tên ngữ pháp | mẫu (*phần tô màu*, ;; là xuống dòng) | ghi nhớ        E câu ví dụ | nghĩa (thuộc K ngay trên)
 F âm hoặc chủ điểm phát âm | mẹo | từ ví dụ    FQ câu hỏi | từ khác | từ | từ | từ | vì sao   ({..} là phần gạch chân)
 B số bài đọc                                 RQ câu hỏi bài đọc | đúng | sai | sai | vì sao
 A câu hỏi để nói | nghĩa | gợi ý | mẫu để máy nhận ra câu trả lời
 T đề viết | số từ ít nhất | gợi ý / gợi ý | bài mẫu | yêu cầu | mẫu kiểm tra
 Từ vựng, bài đọc và 55 câu bài tập của mỗi Unit nằm trong tai-lieu.js */
var SPEC=window.SPEC||[];
SPEC.push(`U My new school|Ngôi trường mới của em
D Emma|Hi, Huy! Is this your new school?|Chào Huy! Đây là trường mới của cậu à?
D Huy|Yes, it is. I'm in Class 6A now.|Ừ. Giờ tớ học lớp 6A.
D Emma|It looks big. How many students are there in your class?|Trông rộng quá. Lớp cậu có bao nhiêu học sinh?
D Huy|There are forty students. They are very friendly.|Có bốn mươi học sinh. Các bạn rất thân thiện.
D Emma|What subjects do you like?|Cậu thích những môn nào?
D Huy|I like maths and English. We have English three times a week.|Tớ thích toán và tiếng Anh. Chúng tớ học tiếng Anh ba buổi một tuần.
D Emma|Look! What are those students doing in the garden?|Nhìn kìa! Các bạn kia đang làm gì trong vườn thế?
D Huy|They're watering the vegetables. They are in the gardening club.|Họ đang tưới rau. Họ ở câu lạc bộ làm vườn.
D Emma|Great! I want to join a club, too.|Hay quá! Tớ cũng muốn tham gia một câu lạc bộ.
DQ What class is Huy in?|Class 6A|Class 6B|Class 5A|Huy nói “I'm in Class 6A now.”
DQ How many students are there in his class?|Forty|Fourteen|Thirty|“There are forty students.” Forty là 40, fourteen là 14.
DQ How often does Huy have English?|Three times a week|Every day|Twice a week|“We have English three times a week.”
DQ What are the students doing in the garden?|Watering the vegetables|Playing football|Reading books|“They're watering the vegetables.”
K Thì hiện tại đơn|I / You / We / They + *V*;;He / She / It + *V-s/es*;;Phủ định: *don't / doesn't* + V;;Câu hỏi: *Do / Does* + S + V?|Dùng cho thói quen, lịch học, sự thật. Dấu hiệu: always, usually, often, every day, on Mondays. Sau doesn't và Does, động từ về nguyên mẫu.
E She has a new bike.|Bạn ấy có một chiếc xe đạp mới.
E He doesn't wear glasses.|Bạn ấy không đeo kính.
E Do you study science?|Bạn có học môn khoa học không?
K Thì hiện tại tiếp diễn|S + *am / is / are + V-ing*;;Phủ định: *am not / isn't / aren't* + V-ing;;Câu hỏi: *Am / Is / Are* + S + V-ing?|Dùng cho việc đang xảy ra. Dấu hiệu: now, at the moment, Look!, Listen! Các từ like, love, know, want không dùng ở thì này.
E They are playing football now.|Bây giờ họ đang chơi bóng đá.
E Are you doing your homework?|Bạn đang làm bài tập à?
F /ɑː/ và /ʌ/|/ɑː/ dài, miệng mở rộng: smart, class. /ʌ/ ngắn, gần giống “ă” trong tiếng Việt: subject, lunch.|smart, class, subject, lunch
FQ Phần gạch chân của từ nào đọc khác ba từ còn lại?|cl{a}ssmate|c{o}mpass|st{u}dy|l{u}nch|“classmate” đọc /ɑː/, ba từ kia đọc /ʌ/.
FQ Phần gạch chân của từ nào đọc khác ba từ còn lại?|s{u}bject|{ar}t|sm{ar}t|p{ar}k|“subject” đọc /ʌ/, ba từ kia đọc /ɑː/.
B 1
RQ How did the writer feel on the first day?|Nervous|Angry|Bored|“On the first day, I felt nervous…”
RQ Which subject does the writer like best?|IT|History|Maths|“…IT is my favourite.”
RQ What did Vy lend the writer?|A compass|A book|A pen|“She smiled and lent me her compass…”
RQ What does the writer tell new students to do?|Smile and say hello|Sit alone|Change schools|“…smile, say hello and be yourself.”
B 2
RQ Where do students at a boarding school live during the term?|At school|At home|In a hotel|“They live and study at school during the term…”
RQ How many boys share a room with Harry?|Three|Two|Four|“He shares a room with three other boys.”
RQ What time do lessons start?|At 8.30|At 7.00|At 4.00|“Lessons start at eight thirty…”
RQ What is sometimes difficult for Harry?|He misses his family.|He can't play rugby.|He gets up late.|“But sometimes he misses his family.”
A What school do you go to?|Em học trường nào?|I go to … Secondary School.|school|i (go|study|am)
A What is your favourite subject?|Môn học em thích nhất là gì?|My favourite subject is … / I like … best.|subject|i like|is (math|english|art|music|history|geography|science|pe|it)
A How do you go to school every day?|Hằng ngày em đến trường bằng gì?|I go to school by … / I walk to school.|(by|on foot|walk|ride|take|drive)
A What are you doing now?|Bây giờ em đang làm gì?|I am learning English now.|i am \\w+ing
T Viết đoạn văn 40–50 từ về ngôi trường mới của em.|35|My school is /It has /There are /My favourite subject is /I like my school because |My school is in the town centre. It is big and beautiful. It has a library, a computer room and a school garden. There are thirty-eight students in my class. My favourite subject is English. I often play badminton with my friends at break time. I like my school because my teachers are kind.|Có nói về môn học hoặc phòng học (subject, library, classroom …)|subject|library|classroom|room|garden|building`,
`U My house|Ngôi nhà của em
D Tom|Hello, Hoa. Is this your new house?|Chào Hoa. Đây là nhà mới của cậu à?
D Hoa|Yes. It's a country house. Come in!|Ừ. Đó là một ngôi nhà ở nông thôn. Vào đi!
D Tom|Wow, it's lovely. How many rooms are there?|Ồ, đẹp quá. Có bao nhiêu phòng?
D Hoa|There are six rooms. This is the living room, and the kitchen is next to it.|Có sáu phòng. Đây là phòng khách, còn bếp ở bên cạnh.
D Tom|Where's your bedroom?|Phòng ngủ của cậu ở đâu?
D Hoa|It's on the first floor, opposite my parents' room.|Ở tầng trên, đối diện phòng bố mẹ tớ.
D Tom|I can hear a dog. Where is it?|Tớ nghe thấy tiếng chó. Nó ở đâu vậy?
D Hoa|That's my brother's dog. It's sleeping behind the sofa.|Chó của anh tớ đấy. Nó đang ngủ sau ghế sofa.
DQ What kind of house does Hoa live in?|A country house|A flat|A town house|Hoa nói “It's a country house.”
DQ How many rooms are there?|Six|Five|Four|“There are six rooms.”
DQ Where is Hoa's bedroom?|Opposite her parents' room|Next to the kitchen|Behind the living room|“…opposite my parents' room.”
DQ Whose dog is it?|Hoa's brother's|Tom's|Hoa's parents'|“That's my brother's dog.”
K Sở hữu cách|N số ít + *'s* + N: my mother's room;;N số nhiều có -s + *'* + N: my parents' room;;N số nhiều đặc biệt + *'s* + N: the children's toys|Phân biệt 's chỉ sở hữu (Nam's room) với 's là is (Nam's tall).
E This is Lan's lamp.|Đây là cái đèn của Lan.
E My parents' bedroom is big.|Phòng ngủ của bố mẹ tôi rộng.
K Giới từ chỉ nơi chốn|*in* trong, *on* trên, *under* dưới;;*next to* bên cạnh, *behind* phía sau, *in front of* phía trước;;*between* A *and* B: ở giữa hai vật|Ở một tầng nhà dùng on: on the second floor. Ở trong phòng dùng in: in the kitchen. There is + số ít, There are + số nhiều.
E The lamp is between the bed and the wardrobe.|Cái đèn ở giữa giường và tủ quần áo.
E There are two lamps on the desk.|Có hai cái đèn trên bàn.
F Đuôi -s: /s/ và /z/|Sau âm /p/, /t/, /k/, /f/, /θ/ đọc là /s/. Sau các âm còn lại và nguyên âm đọc là /z/.|lamps, sinks, rooms, beds
FQ Phần gạch chân của từ nào đọc khác ba từ còn lại?|sink{s}|kitchen{s}|sofa{s}|bedroom{s}|“sinks” đọc /s/ vì đứng sau /k/, ba từ kia đọc /z/.
FQ Phần gạch chân của từ nào đọc khác ba từ còn lại?|table{s}|flat{s}|desk{s}|lamp{s}|“tables” đọc /z/, ba từ kia đọc /s/.
B 3
RQ Where is the grandparents' house?|In Bac Ninh|In Ha Noi|By the sea|“My grandparents live in a country house in Bac Ninh.”
RQ What is behind the house?|A garden and a pond|A market|A garage|“Behind the house, there is a garden with fruit trees and a small pond.”
RQ What is the writer's favourite place?|The attic|The kitchen|The living room|“My favourite place is the attic.”
RQ Where does the dog sleep?|Under a big tree|On the sofa|In the attic|“…my grandpa's dog sleeps under a big tree.”
B 4
RQ What are igloos made from?|Ice and snow|Wood|Rock|“…igloos from blocks of ice and snow.”
RQ Where can you find floating houses?|In the Mekong Delta|In Turkey|In the Arctic|“In the Mekong Delta of Viet Nam, some families live on floating houses.”
RQ What can people in tree houses see?|The whole forest|The sea|The city|“They can see the whole forest from their windows.”
RQ Where did people in Cappadocia make homes?|Inside caves|On boats|In tall towers|“…people made homes inside caves in the soft rock.”
A Do you live in a house or a flat?|Em sống trong nhà riêng hay căn hộ?|I live in a …|i live in|house|flat
A How many rooms are there in your house?|Nhà em có bao nhiêu phòng?|There are … rooms in my house.|there (is|are)|room|\\d|two|three|four|five|six
A What is there in your bedroom?|Phòng ngủ của em có gì?|There is a bed, a desk and a lamp.|there (is|are)|bed|desk|lamp|wardrobe
A What is your favourite room? Why?|Em thích phòng nào nhất? Vì sao?|My favourite room is … because …|because|favourite|room
T Viết đoạn văn 40–50 từ tả ngôi nhà của em.|35|I live in /There are … rooms /My bedroom is /There is /next to / I love my house because |I live in a small town house with my parents and my sister. There are five rooms in our house. My bedroom is on the second floor. There is a bed, a desk and a bookshelf in it. My desk is next to the window. I love my house because it is quiet and cosy.|Có “There is” hoặc “There are”|there (is|are|'s)`,
`U My friends|Những người bạn của em
D Yuki|Hi, Emma. What are you doing this weekend?|Chào Emma. Cuối tuần này cậu định làm gì?
D Emma|I'm having a picnic with my new friends on Saturday. Do you want to come?|Thứ Bảy tớ đi dã ngoại với mấy người bạn mới. Cậu có muốn đi không?
D Yuki|I'd love to! Who is coming?|Tớ thích lắm! Có những ai đi?
D Emma|Jack and Mai. Look, this is a photo of Mai.|Jack và Mai. Nhìn này, đây là ảnh của Mai.
D Yuki|She has long black hair and big eyes. What is she like?|Cô ấy có mái tóc đen dài và đôi mắt to. Cô ấy là người thế nào?
D Emma|She's kind and creative. She draws very well.|Cậu ấy tốt bụng và sáng tạo. Cậu ấy vẽ rất đẹp.
D Yuki|And Jack?|Còn Jack?
D Emma|He's funny. He's bringing his guitar.|Cậu ấy hài hước. Cậu ấy sẽ mang đàn ghi-ta theo.
D Yuki|Great! I'm making some sandwiches for everyone.|Tuyệt! Tớ sẽ làm ít bánh mì kẹp cho mọi người.
DQ When are they having a picnic?|On Saturday|On Sunday|On Friday|“I'm having a picnic with my new friends on Saturday.”
DQ What does Mai look like?|She has long black hair.|She has short hair.|She has small eyes.|“She has long black hair and big eyes.”
DQ What is Jack like?|Funny|Shy|Creative|Emma nói về Jack: “He's funny.”
DQ What is Yuki making?|Sandwiches|A cake|A guitar|“I'm making some sandwiches for everyone.”
K Hiện tại tiếp diễn nói về kế hoạch|S + *am / is / are + V-ing* + thời gian tương lai;;*What are you doing* this weekend?|Dùng cho kế hoạch đã sắp xếp xong. Cần có từ chỉ thời gian: tonight, tomorrow, this Sunday, next week.
E We are visiting the museum this Sunday.|Chủ nhật này chúng tôi sẽ đến thăm bảo tàng.
E She isn't coming to the party tomorrow.|Ngày mai cô ấy không đến bữa tiệc.
K Tả ngoại hình và tính cách|S + *is / are* + tính từ tính cách;;S + *have / has* + tính từ + bộ phận cơ thể;;*What is he like?* hỏi tính cách. *What does he look like?* hỏi ngoại hình.|Nói She has long hair, không nói She is long hair.
E Mai is kind and friendly.|Mai tốt bụng và thân thiện.
E He has short black hair.|Cậu ấy có mái tóc đen ngắn.
F /b/ và /p/|Hai môi mím lại rồi bật ra. /p/ bật hơi mạnh, cổ họng không rung. /b/ thì cổ họng rung.|big, best, picnic, party
FQ Từ nào KHÔNG có âm /p/?|neighbour|picnic|sporty|help|“neighbour” có âm /b/, không có /p/.
FQ Phần gạch chân của từ nào đọc khác ba từ còn lại?|clim{b}|{b}ig|{b}lack|no{b}ody|Chữ b trong “climb” không đọc, ba từ kia đọc /b/.
B 5
RQ What is the survey about?|A good friend|A good teacher|A good school|“What makes a good friend?”
RQ What does an honest friend do?|Tells you the truth|Gives you money|Does your homework|“…a good friend is honest. They tell you the truth…”
RQ Who doesn't talk about you behind your back?|A loyal friend|A funny friend|A shy friend|“…a good friend is loyal. They don't talk about you behind your back.”
RQ What is the best way to have a good friend?|Be a good friend|Buy many gifts|Talk a lot|“…the best way to have a good friend is to be a good friend.”
B 6
RQ Where are they going camping?|By a lake|On a beach|In the mountains|“…going camping by a lake.”
RQ Why is Minh making the list?|He is organised.|He is funny.|He is shy.|“Minh is very organised, so he is making a list…”
RQ Who is going to teach them to put up the tent?|Duc|Lan|Minh|“Duc is sporty. He is going to teach us how to put up the tent.”
RQ When are they coming back?|On Sunday afternoon|On Saturday evening|On Sunday morning|“…we are coming back on Sunday afternoon.”
A What does your best friend look like?|Bạn thân của em trông thế nào?|She has long hair / He is tall.|has|is
A What is your best friend like?|Bạn thân của em là người thế nào?|She is kind and funny.|(he|she) is|(kind|funny|clever|friendly|creative|helpful|shy|honest|hard)
A What are you doing this weekend?|Cuối tuần này em định làm gì?|I'm visiting my aunt this weekend.|i am \\w+ing
A What do you often do with your friends?|Em thường làm gì với các bạn?|We often … together.|(we|i) (often|usually|always|sometimes|play|go|talk|do|read|watch|ride)
T Viết đoạn văn 40–50 từ về bạn thân của em.|35|My best friend is /He has /She has /He is /She is /We often /This weekend, we are |My best friend is Mai. She has long black hair and big brown eyes. She is kind and creative. She always helps me with my homework. We often ride our bikes together after school. This weekend, we are making a cake for her mother's birthday. I am happy to have a friend like her.|Có tả ngoại hình (has … hair / eyes) hoặc tính cách|has|kind|friendly|funny|clever|creative|helpful`,
`U My neighbourhood|Khu phố của em
D Jack|Excuse me. Can you tell me the way to the art gallery?|Xin lỗi. Cậu chỉ cho tớ đường đến phòng tranh được không?
D Hoa|Sure. Go straight, then take the first turning on the left.|Được chứ. Đi thẳng, rồi rẽ trái ở ngã rẽ đầu tiên.
D Jack|First turning on the left. Is it far?|Ngã rẽ đầu tiên bên trái. Có xa không?
D Hoa|No, it's about five minutes on foot. It's next to the post office.|Không, đi bộ khoảng năm phút. Nó ở cạnh bưu điện.
D Jack|Thanks. This is a nice neighbourhood. Is it quieter than the city centre?|Cảm ơn. Khu phố này đẹp nhỉ. Có yên tĩnh hơn trung tâm thành phố không?
D Hoa|Yes, it is. And the food is cheaper here.|Có. Đồ ăn ở đây cũng rẻ hơn nữa.
D Jack|Is there anything you don't like?|Có điều gì cậu không thích không?
D Hoa|Well, the streets are narrower, so it's busy in the morning.|À, đường hẹp hơn, nên buổi sáng hơi đông.
DQ Where does Jack want to go?|To the art gallery|To the post office|To the city centre|“Can you tell me the way to the art gallery?”
DQ How far is it?|Five minutes on foot|Five minutes by bus|Fifteen minutes on foot|“…it's about five minutes on foot.”
DQ What is cheaper in Hoa's neighbourhood?|The food|The houses|The buses|“And the food is cheaper here.”
DQ Why is it busy in the morning?|The streets are narrower.|There is a market.|There are many schools.|“…the streets are narrower, so it's busy in the morning.”
K So sánh hơn với tính từ ngắn|S1 + be + *adj-er + than* + S2;;big → *bigger*, hot → *hotter*;;noisy → *noisier*, busy → *busier*|Tính từ một âm tiết thêm -er. Tận cùng y đổi thành -ier. Không nói more bigger.
E My street is quieter than your street.|Phố của tôi yên tĩnh hơn phố của bạn.
E This road is noisier than that one.|Con đường này ồn hơn con đường kia.
K So sánh hơn với tính từ dài và đặc biệt|S1 + be + *more + adj + than* + S2;;good → *better*, bad → *worse*, far → *farther / further*|Tính từ từ hai âm tiết trở lên, không tận cùng bằng y, thường dùng more.
E The city is more exciting than the village.|Thành phố sôi động hơn ngôi làng.
E The weather here is better than in Ha Noi.|Thời tiết ở đây đẹp hơn ở Hà Nội.
F /ɪ/ và /iː/|/ɪ/ ngắn, môi thả lỏng: noisy, historic. /iː/ dài, miệng như mỉm cười: street, clean, peaceful.|clinic, village, street, clean
FQ Phần gạch chân của từ nào đọc khác ba từ còn lại?|v{i}llage|str{ee}t|ch{ea}p|p{eo}ple|“village” đọc /ɪ/, ba từ kia đọc /iː/.
FQ Phần gạch chân của từ nào đọc khác ba từ còn lại?|cl{ea}n|b{ui}ld|g{i}ft|c{i}ty|“clean” đọc /iː/, ba từ kia đọc /ɪ/.
B 7
RQ Where does the writer live?|In Hoi An|In Ha Noi|In Ho Chi Minh City|“I live in Hoi An, an old town in central Viet Nam.”
RQ What do people hang in the evening?|Lanterns|Pictures|Flowers|“In the evening, people hang colourful lanterns…”
RQ When is the town very crowded?|In the summer|In the winter|In the morning|“In the summer, it is very crowded with tourists…”
RQ What does the writer say about Hoi An and Ho Chi Minh City?|Hoi An is more peaceful.|Hoi An is bigger.|Hoi An is more modern.|“It is more peaceful than a big city like Ho Chi Minh City.”
B 8
RQ Where was the tourist from?|Australia|England|America|“…a tourist from Australia stopped me in the street.”
RQ Which turning should he take?|The second on the left|The first on the left|The second on the right|“Take the second turning on the left.”
RQ Where is the museum?|Between the bank and the art gallery|Next to the post office|Behind the bank|“…between the bank and the art gallery.”
RQ What did the tourist give the writer?|A koala keyring|A map|Some money|“He thanked me and gave me a small koala keyring.”
A What is your neighbourhood like?|Khu phố của em thế nào?|It is quiet and peaceful.|it is|quiet|noisy|busy|friendly|peaceful|beautiful|crowded
A What is there in your neighbourhood?|Khu phố của em có gì?|There is a market, a school and a park.|there (is|are)|market|school|park
A What do you like about it?|Em thích điều gì ở đó?|I like the people. They are friendly.|i like|friendly|because
A Is your neighbourhood quieter than the city centre?|Khu phố của em có yên tĩnh hơn trung tâm thành phố không?|Yes, it is quieter. / No, it is noisier.|yes|no
T Viết đoạn văn 40–50 từ về khu phố của em, có ít nhất một câu so sánh hơn.|35|I live in /There is /The streets are /It is … than /I like it because /However, |I live in a small neighbourhood near the river. There is a market, a school and an old temple. The streets are narrow but clean. It is quieter than the city centre, and the food is cheaper. However, there are not many places to play. I like it because the people are friendly.|Có câu so sánh hơn với “than”|\\bthan\\b`,
`U Natural wonders of Viet Nam|Kỳ quan thiên nhiên Việt Nam
D Dad|Tom, our trip to Phong Nha is on Friday. Are you ready?|Tom, thứ Sáu là chuyến đi Phong Nha rồi. Con chuẩn bị xong chưa?
D Tom|Not yet, Dad. What must I bring?|Chưa ạ. Con phải mang gì hả bố?
D Dad|You must bring walking boots and a raincoat.|Con phải mang giày đi bộ và áo mưa.
D Tom|How many T-shirts do I need?|Con cần mấy cái áo phông ạ?
D Dad|Four. And don't forget some sun cream.|Bốn cái. Và đừng quên kem chống nắng.
D Tom|Can I touch the rocks in the cave?|Con có được chạm vào đá trong hang không?
D Dad|No, you mustn't. And you mustn't leave any rubbish there.|Không, con không được chạm. Và cũng không được vứt rác ở đó.
D Tom|OK. How much water do we need?|Vâng. Nhà mình cần bao nhiêu nước ạ?
D Dad|A lot of water. I'll carry it in my backpack.|Nhiều nước đấy. Bố sẽ mang trong ba lô của bố.
DQ When is their trip?|On Friday|On Saturday|On Thursday|“…our trip to Phong Nha is on Friday.”
DQ How many T-shirts does Tom need?|Four|Five|Two|Bố trả lời “Four.”
DQ What mustn't Tom touch?|The rocks in the cave|The raincoat|The backpack|“Can I touch the rocks in the cave?” và bố trả lời “No, you mustn't.”
DQ Who will carry the water?|Tom's dad|Tom|The tour guide|“I'll carry it in my backpack.”
K Danh từ đếm được và không đếm được|*a / an* + số ít;;*some / many / a few* + số nhiều;;*some / much / a little* + không đếm được;;*How many* + số nhiều? *How much* + không đếm được?|Không đếm được: water, rain, sand, food, money, information, advice. Các từ này không thêm s.
E There are many mountains in the north.|Ở miền Bắc có nhiều núi.
E How much water do we need?|Chúng ta cần bao nhiêu nước?
K Must và mustn't|S + *must* + V: phải làm;;S + *mustn't* + V: không được làm|Sau must và mustn't là động từ nguyên mẫu, không có to.
E You must take a map.|Bạn phải mang theo bản đồ.
E You mustn't litter on the beach.|Bạn không được xả rác trên bãi biển.
F /t/ và /d/|Đầu lưỡi chạm sau răng trên rồi bật ra. /t/ bật hơi, cổ họng không rung. /d/ thì cổ họng rung.|tent, mountain, desert, island
FQ Từ nào có chữ t KHÔNG đọc?|castle|waterfall|forest|tent|Chữ t trong “castle” không đọc.
FQ Từ nào có chữ d KHÔNG đọc?|handsome|island|desert|wonder|Chữ d trong “handsome” thường không đọc, ba từ kia đọc /d/.
B 9
RQ Where is Son Doong?|In Quang Binh|In Quang Ninh|In Ninh Binh|“…Phong Nha – Ke Bang National Park, Quang Binh Province.”
RQ Who found the cave in 1990?|Ho Khanh|British explorers|A tour guide|“A local man named Ho Khanh found the cave in 1990.”
RQ What is inside the cave?|A jungle and a river|A village|A museum|“Inside the cave, there is a jungle, a river and even clouds!”
RQ Who must visitors go with?|A tour guide|Their teacher|Their parents|“…they must go with a tour guide.”
B 10
RQ Why must you bring sun cream and a hat?|The sun can be very strong.|The water is cold.|It always rains.|“The sun can be very strong in summer.”
RQ What can you see on a boat trip?|Islands and caves|Deserts|Temples|“…take a boat trip to see the islands and caves.”
RQ What mustn't you do in the caves?|Touch the stalactites|Take a map|Wear a hat|“You mustn't touch or break the stalactites in the caves.”
RQ When must you wear a life jacket?|When you go kayaking|When you eat|When you visit a cave|“…always wear a life jacket when you go kayaking.”
A What natural wonder of Viet Nam do you know?|Em biết kỳ quan thiên nhiên nào của Việt Nam?|I know Ha Long Bay.|i know|ha long|phong nha|son doong|\\w+ (bay|cave|beach|mountain|waterfall)
A What must you bring when you go to the beach?|Đi biển em phải mang theo gì?|I must bring a hat and sun cream.|must|bring|hat|sun
A What mustn't you do there?|Ở đó em không được làm gì?|I mustn't leave rubbish on the beach.|must ?n.?t|must not|rubbish|litter
A How many islands or beaches do you know?|Em biết bao nhiêu hòn đảo hoặc bãi biển?|I know three beaches.|know|\\d|one|two|three|four|five|many
T Viết đoạn văn 40–50 từ về một cảnh đẹp của Việt Nam và điều phải làm khi đến đó.|35|… is a natural wonder of Viet Nam. /It is in /There are many /You can /You must /You mustn't |Ha Long Bay is a natural wonder of Viet Nam. It is in Quang Ninh Province. There are many beautiful islands and caves. You can take a boat trip and go swimming. You must bring a hat and some sun cream. You mustn't throw rubbish into the water. I want to go there again.|Có “must” hoặc “mustn't”|must`,
`U Our Tet holiday|Ngày Tết của chúng em
D Emma|Tet is coming, Huy. What should people do before Tet?|Tết sắp đến rồi, Huy. Trước Tết mọi người nên làm gì?
D Huy|We should clean and decorate the house.|Nên dọn dẹp và trang trí nhà cửa.
D Emma|Do you buy any flowers?|Nhà cậu có mua hoa không?
D Huy|Yes, we buy some peach blossoms at the market.|Có, nhà tớ mua hoa đào ở chợ.
D Emma|I'm visiting Hoa's family on the first day of Tet. What should I bring?|Mùng một Tết tớ sẽ đến thăm nhà Hoa. Tớ nên mang gì?
D Huy|You should bring some sweets or fruit.|Cậu nên mang ít kẹo hoặc trái cây.
D Emma|Is there anything I shouldn't do?|Có điều gì tớ không nên làm không?
D Huy|You shouldn't break anything. And don't sweep the floor on that day.|Cậu không nên làm vỡ thứ gì. Và đừng quét nhà vào ngày đó.
D Emma|Thanks, Huy. Happy New Year!|Cảm ơn Huy. Chúc mừng năm mới!
DQ What do people do before Tet?|Clean and decorate the house|Sweep the floor all day|Visit a museum|“We should clean and decorate the house.”
DQ What does Huy's family buy at the market?|Peach blossoms|Apricot blossoms|Roses|“…we buy some peach blossoms at the market.”
DQ Who is Emma visiting on the first day of Tet?|Hoa's family|Huy's family|Her teacher|“I'm visiting Hoa's family on the first day of Tet.”
DQ What shouldn't Emma do?|Break things|Bring fruit|Say Happy New Year|“You shouldn't break anything.”
K Should và shouldn't|S + *should* + V: nên làm;;S + *shouldn't* + V: không nên làm;;*Should* + S + V?|Dùng để khuyên. Sau should là động từ nguyên mẫu, không có to. Should nhẹ hơn must.
E You should help your mum clean the house.|Bạn nên giúp mẹ dọn nhà.
E You shouldn't break things at Tet.|Ngày Tết không nên làm vỡ đồ.
K Some và any|*some*: câu khẳng định, lời mời;;*any*: câu phủ định, câu hỏi|Cả hai đi với danh từ số nhiều hoặc không đếm được. Lời mời Would you like …? dùng some.
E We buy some flowers.|Nhà tôi mua vài bông hoa.
E We don't have any peach blossoms.|Nhà tôi không có hoa đào.
F /s/ và /ʃ/|/s/: môi dẹt, hơi ra nhẹ: rice, sweep. /ʃ/: môi tròn, đẩy ra trước: wish, should, special.|sweep, rice, wish, should
FQ Phần gạch chân của từ nào đọc khác ba từ còn lại?|{s}ugar|{s}weep|{s}pring|{s}ummer|“sugar” đọc /ʃ/, ba từ kia đọc /s/.
FQ Phần gạch chân của từ nào đọc khác ba từ còn lại?|ri{c}e|spe{c}ial|o{c}ean|deli{c}ious|“rice” đọc /s/, ba từ kia đọc /ʃ/.
B 11
RQ Why does the family clean the house before Tet?|To sweep away bad luck|To sell it|To find money|“…cleans the house to sweep away bad luck.”
RQ When do they watch fireworks?|On New Year's Eve|On the first day of Tet|A week before Tet|“On New Year's Eve, we gather together and watch fireworks on TV.”
RQ What do the grandparents give the writer?|Lucky money|New clothes|A kumquat tree|“My grandparents give me lucky money…”
RQ What shouldn't people do at Tet?|Argue|Smile|Say kind words|“We shouldn't argue or break things.”
B 12
RQ What do people in Spain eat at midnight?|Twelve grapes|Noodles|Twelve cakes|“In Spain, people eat twelve grapes at midnight…”
RQ What should the first person bring in Scotland?|A small gift|A clock|A shrine|“The first person to enter a house after midnight should bring a small gift.”
RQ Where do people visit shrines on New Year's Day?|In Japan|In Spain|In China|“In Japan, people clean their houses, eat special noodles and visit shrines…”
RQ What do people everywhere hope for?|A happy and healthy new year|Twelve gifts|A long holiday|“…the same hope: a happy and healthy new year.”
A What do you do before Tet?|Trước Tết em làm gì?|I clean my room and help my mum.|(clean|help|buy|decorate|make|go)
A What food do you eat at Tet?|Tết em ăn món gì?|I eat banh chung and spring rolls.|eat|have|banh|roll|rice|chicken
A What should people do at Tet?|Ngày Tết nên làm gì?|People should visit their relatives.|should|visit|say|wish
A What shouldn't people do at Tet?|Ngày Tết không nên làm gì?|People shouldn't argue.|should ?n.?t|should not|argue|break|sweep
T Viết đoạn văn 40–50 từ về Tết của gia đình em.|35|Tet is /Before Tet, /We buy some /At Tet, we should /We shouldn't /I love Tet because |Tet is my favourite holiday. Before Tet, my family cleans and decorates the house. We buy some peach blossoms and make banh chung. On the first day, we visit our grandparents and wish them good health. At Tet, we should say kind words. We shouldn't argue. I love Tet because my family is together.|Có “should” hoặc “shouldn't”|should`);
