/* NỘI DUNG LỚP 4, UNIT 11-20 (cách viết giống noi-dung-1.js) */
SPEC.push(`U My home|Nơi tớ sống
W live|🏠|sống, ở|I live in Ha Noi.|Tớ sống ở Hà Nội.
W street|🛣️|đường phố|I live in Tran Phu Street.|Tớ sống ở phố Trần Phú.
W flat|🏢|căn hộ|We live in a flat.|Chúng tớ sống trong một căn hộ.
W house|🏡|ngôi nhà|My grandparents live in a big house.|Ông bà tớ sống trong một ngôi nhà to.
P Hỏi sống ở đâu|Where do you *live*?;;I live *at* + số nhà, tên đường. / I live *in* + tên đường.|Có số nhà dùng at: at 25 Tran Phu Street. Chỉ có tên đường dùng in: in Tran Phu Street.
Q Where do you live?|Bạn sống ở đâu?|I live in Tran Phu Street.|Tớ sống ở phố Trần Phú.
Q Where do you live, Emma?|Bạn sống ở đâu, Emma?|I live in a flat in Ha Noi.|Tớ sống trong một căn hộ ở Hà Nội.
Q Do you live in this street?|Bạn sống ở phố này à?|Yes. I live in a big house.|Ừ. Tớ sống trong một ngôi nhà to.
G I live ___ 25 Tran Phu Street.|at|in|to|Có số nhà 25 nên dùng “at”.
G I live ___ Tran Phu Street.|in|at|to|Chỉ có tên đường, không có số nhà nên dùng “in”.
G Where ___ you live?|do|are|is|Câu có động từ “live” nên hỏi bằng “do”.
G Where do you live?|I live in a flat in Ha Noi.|I'm from Viet Nam.|It's a street.|Câu hỏi hỏi nơi bạn sống.
G I ___ in a big house.|live|lives|living|“I” đi với động từ giữ nguyên.
A Where do you live?|Bạn sống ở đâu?|I live in …|i live (in|at) \\w+
A Do you live in a flat or a house?|Bạn sống trong căn hộ hay ngôi nhà?|I live in a …|(flat|house)
D Tom|Hi, Hoa. Where do you live?|Chào Hoa. Bạn sống ở đâu?
D Hoa|I live in Tran Phu Street.|Tớ sống ở phố Trần Phú.
D Tom|Do you live in a house?|Bạn sống trong một ngôi nhà à?
D Hoa|No, I live in a flat. Where do you live?|Không, tớ sống trong một căn hộ. Còn bạn?
D Tom|I live in a house near the park.|Tớ sống trong một ngôi nhà gần công viên.
DQ Tom sống ở đâu?|Ngôi nhà gần công viên|Căn hộ ở phố Trần Phú|Gần trường học|Tom nói “I live in a house near the park.”
W busy|🚗|đông đúc|It's a busy street.|Đó là một con phố đông đúc.
W quiet|🤫|yên tĩnh|The village is quiet.|Ngôi làng yên tĩnh.
W noisy|📢|ồn ào|My street is noisy.|Phố tớ rất ồn ào.
W big|🐘|to, lớn|It's a big city.|Đó là một thành phố lớn.
P Hỏi con phố như thế nào|What's the street *like*?;;It's + *tính từ*. / It's a + *tính từ* + street.|What's … like? hỏi một nơi như thế nào. noisy trái nghĩa với quiet.
Q What's the street like?|Con phố như thế nào?|It's a busy street.|Đó là một con phố đông đúc.
Q What's your street like?|Phố nhà bạn như thế nào?|It's quiet.|Nó yên tĩnh.
Q What's the city like?|Thành phố đó như thế nào?|It's big and noisy.|Nó rộng lớn và ồn ào.
G What's the street ___?|like|live|do|Hỏi như thế nào dùng “What's … like?”.
G Trái nghĩa với “noisy” là ___.|quiet|busy|big|noisy là ồn ào, quiet là yên tĩnh.
G It's a ___ street. There are many cars.|busy|quiet|small|Nhiều ô tô nên phố đông đúc: busy.
G What's your street like?|It's quiet.|I like it.|It's Tran Phu Street.|Câu hỏi hỏi con phố như thế nào.
G Câu nào viết đúng?|It's a quiet street.|It's a street quiet.|It's quiet a street.|Từ chỉ đặc điểm đứng trước “street”.
A What's your street like?|Phố nhà bạn như thế nào?|It's … / It's a … street.|it is (a |very |big|small|quiet|noisy|busy|long|clean|beautiful)\\w*
A Is your street noisy?|Phố nhà bạn có ồn không?|Yes, it is. / No, it isn't.|yes|no
D Huy|Where do you live, Yuki?|Bạn sống ở đâu, Yuki?
D Yuki|I live in Le Loi Street.|Tớ sống ở phố Lê Lợi.
D Huy|What's the street like?|Con phố đó như thế nào?
D Yuki|It's busy and noisy. What's your street like?|Đông đúc và ồn ào. Phố bạn thì sao?
D Huy|It's quiet. There are many trees.|Yên tĩnh. Có nhiều cây lắm.
DQ Phố của Yuki như thế nào?|Đông đúc và ồn ào|Yên tĩnh|Có nhiều cây|Yuki nói “It's busy and noisy.”
R I live in a flat in Ha Noi. It is in a tall building. I live at 25 Tran Phu Street. My street is busy and noisy. There are many cars and motorbikes. My grandparents live in a big house in the countryside. Their village is quiet. There is a river near their house. I like both places.
RQ Bạn nhỏ sống trong gì?|Một căn hộ|Một ngôi nhà to|Một trang trại|“I live in a flat in Ha Noi.”
RQ Số nhà của bạn nhỏ là bao nhiêu?|25|52|15|“I live at 25 Tran Phu Street.”
RQ Làng của ông bà thế nào?|Yên tĩnh|Ồn ào|Đông đúc|“Their village is quiet.”
RQ Gần nhà ông bà có gì?|Một dòng sông|Một công viên|Một siêu thị|“There is a river near their house.”
T Viết 2 câu: hỏi bạn sống ở đâu và trả lời.|2|Where do you live? /I live in |Where do you live? I live in Le Loi Street.|Có “I live”|I live (in|at)
T Viết 2 câu: em sống ở phố nào (hoặc làng nào), nơi đó thế nào.|2|I live in /It's |I live in Tran Phu Street. It's busy.|Có “I live in”|I live (in|at)
T Viết 3 câu về nơi em sống.|3|I live in /It's a /There are |I live in a small village. It's quiet. There are many trees.|Có “I live”|I live (in|at)`,

`U Jobs|Nghề nghiệp
W farmer|👨‍🌾|nông dân|My uncle is a farmer.|Chú tớ là nông dân.
W nurse|👩‍⚕️|y tá|My mother is a nurse.|Mẹ tớ là y tá.
W policeman|👮|cảnh sát|He's a policeman.|Chú ấy là cảnh sát.
W office worker|👩‍💼|nhân viên văn phòng|She's an office worker.|Cô ấy là nhân viên văn phòng.
P Hỏi nghề nghiệp|What *does* he / she *do*?;;*He's* / *She's* + *a* / *an* + nghề.|Câu này hỏi làm nghề gì, không phải đang làm gì. Nói a nurse nhưng an office worker.
Q What does your mother do?|Mẹ bạn làm nghề gì?|She's a nurse.|Mẹ tớ là y tá.
Q What does your father do?|Bố bạn làm nghề gì?|He's a policeman.|Bố tớ là cảnh sát.
Q What does she do?|Cô ấy làm nghề gì?|She's an office worker.|Cô ấy là nhân viên văn phòng.
G What ___ your father do?|does|do|is|“your father” là một người nên dùng “does”.
G She's ___ office worker.|an|a|the|“office” bắt đầu bằng nguyên âm nên dùng “an”.
G What does he do?|He's a farmer.|He's tall.|He's ten.|Câu hỏi hỏi nghề nghiệp.
G Người chăm sóc người bệnh là ___.|a nurse|a farmer|an actor|nurse là y tá.
G My father is a farmer. ___ works hard.|He|She|They|“My father” thay bằng “He”.
A What does your father do?|Bố bạn làm nghề gì?|He's a …|(he is|is) an? \\w+
A What does your mother do?|Mẹ bạn làm nghề gì?|She's a …|(she is|is) an? \\w+
D Jack|Is this your family, Hoa?|Đây là gia đình bạn à, Hoa?
D Hoa|Yes. This is my father.|Ừ. Đây là bố tớ.
D Jack|What does he do?|Bác ấy làm nghề gì?
D Hoa|He's a policeman. And this is my mother.|Bố tớ là cảnh sát. Còn đây là mẹ tớ.
D Jack|What does she do?|Bác ấy làm nghề gì?
D Hoa|She's a nurse.|Mẹ tớ là y tá.
DQ Bố của Hoa làm nghề gì?|Cảnh sát|Y tá|Nông dân|Hoa nói “He's a policeman.” Y tá là nghề của mẹ.
W factory|🏭|nhà máy|He works in a factory.|Chú ấy làm việc trong nhà máy.
W farm|🚜|trang trại|She works on a farm.|Cô ấy làm việc ở trang trại.
W hospital|🏥|bệnh viện|The nurse works at a hospital.|Cô y tá làm việc ở bệnh viện.
W office|🖥️|văn phòng|My dad works in an office.|Bố tớ làm việc trong văn phòng.
P Hỏi nơi làm việc|Where *does* he / she *work*?;;He / She *works* + nơi làm việc.|Câu hỏi có does thì work giữ nguyên. Câu trả lời thêm s: works. Nói in a factory, at a hospital, on a farm.
Q Where does he work?|Chú ấy làm việc ở đâu?|He works in a factory.|Chú ấy làm việc trong nhà máy.
Q Where does she work?|Cô ấy làm việc ở đâu?|She works at a hospital.|Cô ấy làm việc ở bệnh viện.
Q Where does your uncle work?|Chú bạn làm việc ở đâu?|He works on a farm.|Chú tớ làm việc ở trang trại.
G Where does he ___?|work|works|working|Có “does” rồi thì động từ giữ nguyên.
G She ___ at a hospital.|works|work|working|“She” đi với động từ thêm “s”.
G He works ___ a farm.|on|in|to|Nói “on a farm”.
G Where does the farmer work?|On a farm.|At a hospital.|In an office.|farmer là nông dân, làm việc ở trang trại.
G Where ___ your mother work?|does|do|is|“your mother” là một người nên dùng “does”.
A Where does your father work?|Bố bạn làm việc ở đâu?|He works in … / He works at …|works? (in|at|on) \\w+
A Where does your teacher work?|Thầy cô của bạn làm việc ở đâu?|She works at a school.|(works? (in|at)|school)
D Emma|What does your uncle do, Huy?|Chú bạn làm nghề gì, Huy?
D Huy|He's a worker.|Chú tớ là công nhân.
D Emma|Where does he work?|Chú ấy làm việc ở đâu?
D Huy|He works in a factory. They make shoes.|Chú làm việc trong nhà máy. Họ làm giày.
D Emma|My aunt works on a farm. She grows vegetables.|Cô tớ làm ở trang trại. Cô trồng rau.
DQ Nhà máy của chú Huy làm ra gì?|Giày|Rau|Đồ chơi|Huy nói “They make shoes.” Rau là ở trang trại của cô Emma.
R People in my family have different jobs. My father is an office worker. He works in an office in the city. My mother is a nurse. She works at a hospital. My uncle works in a factory. My aunt is a farmer. She works on a farm and grows vegetables. They all work hard. I want to be a driver because I love cars.
RQ Bố làm nghề gì?|Nhân viên văn phòng|Nông dân|Tài xế|“My father is an office worker.”
RQ Mẹ làm việc ở đâu?|Bệnh viện|Nhà máy|Trang trại|“She works at a hospital.”
RQ Ai trồng rau?|Cô|Chú|Mẹ|“My aunt is a farmer. She … grows vegetables.”
RQ Vì sao bạn nhỏ muốn làm tài xế?|Vì thích ô tô|Vì thích rau|Vì thích bệnh viện|“because I love cars”.
T Viết 2 câu: hỏi mẹ bạn làm nghề gì và trả lời.|2|What does your mother do? /She's a |What does your mother do? She's a nurse.|Có “She's a” hoặc “She's an”|She('s| is) an? \\w+
T Viết 2 câu: bố hoặc mẹ em làm nghề gì, làm ở đâu.|2|My father is a /My mother is a /He works /She works |My father is a farmer. He works on a farm.|Có “works”|works
T Viết 3 câu về nghề của người trong nhà và nghề em thích.|3|My mother is a /She works /I want to be a |My mother is a nurse. She works at a hospital. I want to be a teacher.|Có “I want to be”|I want to be an? \\w+`,

`U Appearance|Ngoại hình
W tall|🦒|cao|My brother is tall.|Anh trai tớ cao.
W short|🐧|thấp|She's short.|Bạn ấy thấp.
W big|🐻|to, cao lớn|He's big.|Chú ấy to lớn.
W slim|🎋|mảnh mai|My sister is slim.|Chị tớ mảnh mai.
P Hỏi trông như thế nào|What does he / she *look like*?;;*He's* / *She's* + tính từ.|look like là trông như thế nào. Tả dáng người dùng is: She is tall.
Q What does he look like?|Bạn ấy (bạn trai) trông như thế nào?|He's tall.|Bạn ấy cao.
Q What does she look like?|Bạn ấy (bạn gái) trông như thế nào?|She's tall and slim.|Bạn ấy cao và mảnh mai.
Q What does your father look like?|Bố bạn trông như thế nào?|He's big and tall.|Bố tớ to và cao.
G What does she look ___?|like|likes|at|Cả cụm là “look like”.
G What ___ he look like?|does|do|is|“he” đi với “does”.
G He ___ tall.|is|has|does|Tả dáng người dùng “is”.
G What does she look like?|She's tall.|She likes cats.|She's a nurse.|Câu hỏi hỏi ngoại hình.
G Trái nghĩa với “tall” là ___.|short|big|slim|tall là cao, short là thấp.
A What does your mother look like?|Mẹ bạn trông như thế nào?|She's …|(she is|is) \\w+
A What does your friend look like?|Bạn của bạn trông như thế nào?|He's … / She's …|(he|she) (is|has) \\w+
D Tom|Who's that, Yuki?|Ai kia, Yuki?
D Yuki|That's my brother.|Đó là anh trai tớ.
D Tom|The short boy?|Bạn thấp thấp kia à?
D Yuki|No. My brother is tall and slim.|Không. Anh tớ cao và mảnh mai.
D Tom|Oh, I can see him now.|À, tớ thấy anh ấy rồi.
DQ Anh trai Yuki trông thế nào?|Cao và mảnh mai|Thấp và to|Thấp|Yuki nói “My brother is tall and slim.”
W eyes|👀|đôi mắt|She has big eyes.|Bạn ấy có đôi mắt to.
W hair|💇|mái tóc|He has short hair.|Bạn ấy có mái tóc ngắn.
W round face|🙂|khuôn mặt tròn|She has a round face.|Bạn ấy có khuôn mặt tròn.
W long|📏|dài|My sister has long hair.|Chị tớ có mái tóc dài.
P Tả mắt, tóc, khuôn mặt|He / She *has* + tính từ + eyes / hair.;;He / She *has a* + tính từ + face.|Tả mắt, tóc, mặt dùng has. Nói a round face nhưng long hair, big eyes, không có a.
Q What does she look like?|Bạn ấy (bạn gái) trông như thế nào?|She has long hair.|Bạn ấy có mái tóc dài.
Q What does he look like?|Bạn ấy (bạn trai) trông như thế nào?|He has a round face.|Bạn ấy có khuôn mặt tròn.
Q What does Hoa look like?|Hoa trông như thế nào?|She has big brown eyes.|Bạn ấy có đôi mắt to màu nâu.
G She ___ long hair.|has|have|is|Tả mái tóc với “she” dùng “has”.
G He has a ___ face.|round|long hair|eyes|“a round face” là “khuôn mặt tròn”.
G She has big ___.|eyes|eye|a eyes|Hai mắt nên thêm “s”.
G Câu nào viết đúng?|She has short hair.|She has a short hair.|She is short hair.|Tả tóc dùng “has” và không có “a”.
G He ___ tall and he has black hair.|is|has|have|Tả dáng người dùng “is”.
A Do you have long hair?|Bạn có tóc dài không?|Yes, I do. / No, I have short hair.|yes|no
A What does your teacher look like?|Thầy cô của bạn trông như thế nào?|She has … / He has …|(he|she) (has|is) \\w+
D Huy|I have a new friend, Emma.|Tớ có bạn mới đấy, Emma.
D Emma|Really? What does she look like?|Thật à? Bạn ấy trông thế nào?
D Huy|She has long black hair.|Bạn ấy có mái tóc đen dài.
D Emma|Does she have a round face?|Bạn ấy có khuôn mặt tròn không?
D Huy|Yes, she does. And she has big eyes.|Có. Và bạn ấy có đôi mắt to.
D Emma|That's Mai! She's my friend, too.|Đó là Mai! Bạn ấy cũng là bạn tớ.
DQ Bạn mới của Huy có mái tóc thế nào?|Đen và dài|Đen và ngắn|Nâu và dài|Huy nói “She has long black hair.”
R Let's play a game. Can you guess this girl? She is in our class. She is tall and slim. She has long black hair. She has big brown eyes and a round face. She is friendly and helps her friends. She is good at English. Who is she? It's Hoa. She is my best friend.
RQ Đây là trò chơi gì?|Đoán người|Trốn tìm|Nhảy dây|“Can you guess this girl?”: guess là đoán.
RQ Mắt của Hoa thế nào?|To, màu nâu|Nhỏ, màu đen|Xanh|“She has big brown eyes.”
RQ Hoa học tốt môn gì?|Tiếng Anh|Toán|Mỹ thuật|“She is good at English.”
RQ Câu nào đúng về Hoa?|Cao và mảnh mai|Thấp|Có tóc ngắn|“She is tall and slim.”
T Viết 2 câu: hỏi bạn Huy trông thế nào và trả lời.|2|What does Huy look like? /He's |What does Huy look like? He's tall and slim.|Có “He's” hoặc “He is”|He('s| is) \\w+
T Viết 2 câu tả tóc và mắt của một người.|2|She has /He has |She has long hair. She has big eyes.|Có “has”|\\bhas\\b
T Viết 3 câu tả một người bạn của em.|3|My friend is /He has /She has |My friend is tall. She has short hair. She has a round face.|Có “has”|\\bhas\\b`,

`U Daily activities|Hoạt động hằng ngày
W in the morning|🌅|vào buổi sáng|I go to school in the morning.|Tớ đi học vào buổi sáng.
W at noon|🕛|vào buổi trưa|I have lunch at noon.|Tớ ăn trưa vào buổi trưa.
W in the evening|🌙|vào buổi tối|I do my homework in the evening.|Tớ làm bài tập vào buổi tối.
W wash the dishes|🍽️|rửa bát|I wash the dishes after dinner.|Tớ rửa bát sau bữa tối.
P Hỏi khi nào làm việc gì|*When* do you + hoạt động?;;I + hoạt động + *in the* + buổi.|Nói in the morning, in the afternoon, in the evening, riêng buổi trưa là at noon.
Q When do you wash the dishes?|Khi nào bạn rửa bát?|I wash the dishes in the evening.|Tớ rửa bát vào buổi tối.
Q When do you have lunch?|Khi nào bạn ăn trưa?|I have lunch at noon.|Tớ ăn trưa vào buổi trưa.
Q When do you water the flowers?|Khi nào bạn tưới hoa?|I water the flowers in the morning.|Tớ tưới hoa vào buổi sáng.
G I get up ___ the morning.|in|at|on|Nói “in the morning”.
G I have lunch ___ noon.|at|in|on|Riêng buổi trưa nói “at noon”.
G ___ do you wash the dishes?|When|Who|Where is|Hỏi khi nào dùng “When”.
G When do you go to school?|In the morning.|In the garden.|With my friends.|“When” hỏi khi nào nên trả lời buổi.
G I ___ the dishes in the evening.|wash|play|ride|“wash the dishes” là “rửa bát”.
A When do you do your homework?|Khi nào bạn làm bài tập?|In the …|(in the (morning|afternoon|evening)|at (noon|night)|after)
A When do you watch TV?|Khi nào bạn xem ti vi?|In the …|(in the (morning|afternoon|evening)|at (noon|night|the weekend)|on \\w+)
D Emma|Do you help your parents, Huy?|Bạn có giúp bố mẹ không, Huy?
D Huy|Yes, I do. I wash the dishes.|Có. Tớ rửa bát.
D Emma|When do you wash the dishes?|Khi nào bạn rửa bát?
D Huy|In the evening. What about you?|Vào buổi tối. Còn bạn?
D Emma|I water the flowers in the morning.|Tớ tưới hoa vào buổi sáng.
DQ Huy rửa bát khi nào?|Buổi tối|Buổi sáng|Buổi trưa|Huy nói “In the evening.” Buổi sáng là lúc Emma tưới hoa.
W clean the floor|🧹|lau sàn nhà|I clean the floor on Sundays.|Tớ lau sàn nhà vào Chủ nhật.
W wash the clothes|🧺|giặt quần áo|My mum can wash the clothes.|Mẹ tớ giặt quần áo được.
W help with the cooking|🍲|phụ nấu ăn|I help with the cooking every day.|Ngày nào tớ cũng phụ nấu ăn.
W in the afternoon|🌤️|vào buổi chiều|I play football in the afternoon.|Tớ chơi bóng đá vào buổi chiều.
P Hỏi làm gì vào buổi nào đó|*What do you do* in the + buổi?;;*I* + hoạt động.|When hỏi khi nào, What hỏi làm gì. Hai câu hỏi này khác nhau.
Q What do you do in the morning?|Bạn làm gì vào buổi sáng?|I clean the floor.|Tớ lau sàn nhà.
Q What do you do in the afternoon?|Bạn làm gì vào buổi chiều?|I wash the clothes.|Tớ giặt quần áo.
Q What do you do in the evening?|Bạn làm gì vào buổi tối?|I help with the cooking.|Tớ phụ nấu ăn.
G What ___ you do in the afternoon?|do|are|is|Câu có động từ “do” nên hỏi bằng “do”.
G What do you do in the morning?|I clean the floor.|In the morning.|I'm fine.|“What” hỏi làm gì nên trả lời việc làm.
G I ___ the floor every day.|clean|cook|listen|“clean the floor” là “lau sàn nhà”.
G I help ___ the cooking.|with|at|on|Cả cụm là “help with the cooking”.
G Câu nào hỏi “khi nào”?|When do you clean the floor?|What do you do in the morning?|Where do you live?|“When” là “khi nào”.
A What do you do in the evening?|Bạn làm gì vào buổi tối?|I …|i \\w+
A What housework do you do?|Bạn làm việc nhà gì?|I clean … / I wash …|i (clean|wash|help|cook|water|make|sweep|do) \\w*
D Jack|What do you do in the afternoon, Yuki?|Bạn làm gì vào buổi chiều, Yuki?
D Yuki|I clean the floor.|Tớ lau sàn nhà.
D Jack|Do you help with the cooking?|Bạn có phụ nấu ăn không?
D Yuki|Yes, I do. I help my mum in the evening.|Có. Buổi tối tớ giúp mẹ.
D Jack|You are very helpful!|Bạn chăm giúp đỡ thật!
DQ Buổi tối Yuki làm gì?|Giúp mẹ nấu ăn|Lau nhà|Giặt quần áo|Yuki phụ nấu ăn: “I help my mum in the evening.”
R Everyone in my family helps with the housework. In the morning, I make my bed and water the flowers. In the afternoon, my sister cleans the floor. My brother washes the clothes on Sundays. My dad cooks at the weekend. In the evening, I wash the dishes. We work together and finish quickly. Then we have time to play.
RQ Buổi sáng bạn nhỏ làm gì?|Dọn giường và tưới hoa|Lau nhà|Rửa bát|“I make my bed and water the flowers.”
RQ Ai giặt quần áo?|Anh trai|Chị gái|Bố|“My brother washes the clothes on Sundays.”
RQ Bố nấu ăn khi nào?|Cuối tuần|Hằng ngày|Buổi sáng|“My dad cooks at the weekend.”
RQ Vì sao cả nhà làm xong nhanh?|Vì cùng nhau làm|Vì nhà nhỏ|Vì có ít việc|“We work together and finish quickly.”
T Viết 2 câu: hỏi khi nào bạn làm bài tập và trả lời.|2|When do you do your homework? /In the |When do you do your homework? I do it in the evening.|Có tên một buổi|(morning|noon|afternoon|evening)
T Viết 2 câu: em làm gì vào buổi sáng và buổi tối.|2|In the morning, I /In the evening, I |In the morning, I clean the floor. In the evening, I wash the dishes.|Có tên một buổi|(morning|noon|afternoon|evening)
T Viết 3 câu về việc nhà của gia đình em.|3|I /in the evening. /My mother /My father |I wash the dishes in the evening. My mother cooks dinner. My father cleans the floor.|Có tên một việc nhà|(wash|clean|cook|water|make|help)`,

`U My family's weekends|Cuối tuần của gia đình tớ
W cinema|🎬|rạp chiếu phim|She goes to the cinema.|Chị ấy đi xem phim.
W shopping centre|🛍️|trung tâm mua sắm|My mum goes to the shopping centre.|Mẹ tớ đi trung tâm mua sắm.
W sports centre|🏸|trung tâm thể thao|He goes to the sports centre.|Anh ấy đi trung tâm thể thao.
W swimming pool|🏊|bể bơi|My dad goes to the swimming pool.|Bố tớ đi bể bơi.
P Hỏi ai đó đi đâu cuối tuần|Where *does* he / she *go* on + thứ?;;He / She *goes* to the + nơi.|Câu hỏi có does thì go giữ nguyên. Câu trả lời dùng goes.
Q Where does she go on Saturdays?|Chị ấy đi đâu vào thứ Bảy?|She goes to the cinema.|Chị ấy đi xem phim.
Q Where does he go on Sundays?|Anh ấy đi đâu vào Chủ nhật?|He goes to the sports centre.|Anh ấy đi trung tâm thể thao.
Q Where does your mother go on Saturdays?|Mẹ bạn đi đâu vào thứ Bảy?|She goes to the shopping centre.|Mẹ tớ đi trung tâm mua sắm.
G Where ___ she go on Saturdays?|does|do|is|“she” đi với “does”.
G He ___ to the swimming pool.|goes|go|going|“He” đi với “goes”.
G Where does he ___ on Sundays?|go|goes|going|Có “does” rồi thì động từ giữ nguyên.
G Where does she go on Sundays?|She goes to the cinema.|She plays tennis.|It's Sunday.|“Where” hỏi nơi chốn.
G She goes ___ the shopping centre.|to|on|with|“go to” là “đi đến”.
A Where does your mother go on Sundays?|Mẹ bạn đi đâu vào Chủ nhật?|She goes to …|goes to \\w+
A Where do you go on Saturdays?|Bạn đi đâu vào thứ Bảy?|I go to …|i go to \\w+
D Hoa|What day do you like, Tom?|Bạn thích thứ nào, Tom?
D Tom|I like Saturdays. My family goes out.|Tớ thích thứ Bảy. Cả nhà tớ đi chơi.
D Hoa|Where does your father go?|Bố bạn đi đâu?
D Tom|He goes to the sports centre.|Bố tớ đi trung tâm thể thao.
D Hoa|And your mother?|Thế còn mẹ bạn?
D Tom|She goes to the swimming pool with me.|Mẹ tớ đi bể bơi với tớ.
DQ Mẹ Tom đi đâu vào thứ Bảy?|Bể bơi|Trung tâm thể thao|Rạp chiếu phim|Tom nói “She goes to the swimming pool with me.”
W cook meals|🍲|nấu ăn|My mum can cook meals.|Mẹ tớ biết nấu ăn.
W do yoga|🧘|tập yoga|I do yoga with my sister.|Tớ tập yoga với chị.
W play tennis|🎾|chơi quần vợt|They play tennis on Sundays.|Họ chơi quần vợt vào Chủ nhật.
W watch films|🎞️|xem phim|We watch films at home.|Chúng tớ xem phim ở nhà.
P Hỏi ai đó làm gì cuối tuần|What *does* he / she *do* on + thứ?;;He / She + động từ thêm *s* / *es*.|he, she, tên một người: cook → cooks, play → plays, do → does, watch → watches.
Q What does he do on Sundays?|Anh ấy làm gì vào Chủ nhật?|He plays tennis.|Anh ấy chơi quần vợt.
Q What does she do on Saturdays?|Chị ấy làm gì vào thứ Bảy?|She does yoga.|Chị ấy tập yoga.
Q What does your father do on Sundays?|Bố bạn làm gì vào Chủ nhật?|He cooks meals for us.|Bố tớ nấu ăn cho cả nhà.
G He ___ tennis on Sundays.|plays|play|playing|“He” đi với động từ thêm “s”.
G She ___ films at home.|watches|watch|watchs|watch thêm “es”: watches.
G What does she ___ on Saturdays?|do|does|doing|Có “does” rồi thì động từ giữ nguyên.
G My sister ___ yoga.|does|do|doing|“My sister” là một người nên dùng “does”.
G What does he do on Sundays?|He cooks meals.|He goes to work in a factory.|He's tall.|Câu hỏi hỏi việc làm vào Chủ nhật.
A What does your father do on Sundays?|Bố bạn làm gì vào Chủ nhật?|He …|he \\w+s
A What does your mother do at the weekend?|Mẹ bạn làm gì vào cuối tuần?|She …|she \\w+s
D Emma|What does your brother do on Sundays, Huy?|Anh trai bạn làm gì vào Chủ nhật, Huy?
D Huy|He plays tennis with his friends.|Anh ấy chơi quần vợt với các bạn.
D Emma|Does he watch films, too?|Anh ấy có xem phim nữa không?
D Huy|Yes. He watches films in the evening.|Có. Buổi tối anh ấy xem phim.
D Emma|My sister does yoga on Sundays.|Chị tớ tập yoga vào Chủ nhật.
DQ Buổi tối Chủ nhật anh trai Huy làm gì?|Xem phim|Chơi quần vợt|Tập yoga|Huy nói “He watches films in the evening.”
R My family is busy from Monday to Friday. We love the weekend. On Saturdays, my mum goes to the shopping centre. My dad plays tennis at the sports centre. My sister goes to the swimming pool. On Sundays, my dad cooks meals and my mum does yoga. In the evening, we watch films together. We talk and laugh a lot.
RQ Thứ Bảy mẹ đi đâu?|Trung tâm mua sắm|Bể bơi|Rạp chiếu phim|“my mum goes to the shopping centre”.
RQ Bố chơi môn gì?|Quần vợt|Bóng đá|Bơi|“My dad plays tennis at the sports centre.”
RQ Chủ nhật ai nấu ăn?|Bố|Mẹ|Chị gái|“On Sundays, my dad cooks meals.”
RQ Buổi tối cả nhà làm gì cùng nhau?|Xem phim|Tập yoga|Đi mua sắm|“In the evening, we watch films together.”
T Viết 2 câu: hỏi mẹ bạn đi đâu vào Chủ nhật và trả lời.|2|Where does your mother go on Sundays? /She goes to the |Where does your mother go on Sundays? She goes to the cinema.|Có “goes to”|goes to
T Viết 2 câu: bố và mẹ em làm gì vào cuối tuần.|2|My father /My mother /on Sundays. |My father plays tennis on Sundays. My mother does yoga.|Có động từ thêm s|(goes|plays|does|cooks|watches|works|reads|cleans|helps|visits|listens|washes|waters|rides|swims)
T Viết 3 câu về cuối tuần của gia đình em.|3|On Saturdays, my mother /On Sundays, my father /We |On Saturdays, my mother goes to the shopping centre. On Sundays, my father cooks meals. We watch films together.|Có “On” và tên thứ|On (Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day`,

`U Weather|Thời tiết
W sunny|☀️|có nắng|It was sunny yesterday.|Hôm qua trời nắng.
W rainy|🌧️|có mưa|It was rainy last weekend.|Cuối tuần trước trời mưa.
W cloudy|☁️|nhiều mây|It was cloudy in the morning.|Buổi sáng trời nhiều mây.
W windy|🌬️|có gió|It's windy today.|Hôm nay trời có gió.
P Hỏi thời tiết đã qua|What *was* the weather *like* + thời gian?;;It *was* + tính từ.|yesterday, last weekend là việc đã qua nên dùng was. Hôm nay thì dùng is.
Q What was the weather like last weekend?|Cuối tuần trước thời tiết thế nào?|It was sunny.|Trời nắng.
Q What was the weather like yesterday?|Hôm qua thời tiết thế nào?|It was cloudy and windy.|Trời nhiều mây và có gió.
Q What's the weather like today?|Hôm nay thời tiết thế nào?|It's rainy.|Trời mưa.
G What ___ the weather like yesterday?|was|is|were|“yesterday” là hôm qua nên dùng “was”.
G It ___ sunny last weekend.|was|is|are|“last weekend” là việc đã qua nên dùng “was”.
G What was the weather ___?|like|likes|look|Cả cụm là “What was the weather like?”.
G I need my raincoat. It's ___.|rainy|sunny|windy|Trời mưa mới cần áo mưa.
G What's the weather like today?|It's windy.|It was Monday.|I like it.|Câu hỏi hỏi thời tiết hôm nay.
A What's the weather like today?|Hôm nay thời tiết thế nào?|It's …|(sunny|rainy|cloudy|windy|hot|cold|cool|warm)
A What was the weather like yesterday?|Hôm qua thời tiết thế nào?|It was …|(sunny|rainy|cloudy|windy|hot|cold|cool|warm)
D Huy|Hi, Emma. Were you at the beach last weekend?|Chào Emma. Cuối tuần trước bạn ở bãi biển à?
D Emma|Yes, I was.|Đúng rồi.
D Huy|What was the weather like?|Thời tiết thế nào?
D Emma|It was sunny on Saturday, but it was rainy on Sunday.|Thứ Bảy trời nắng, nhưng Chủ nhật trời mưa.
D Huy|Oh no! It was sunny here.|Ôi! Ở đây thì trời nắng.
DQ Chủ nhật ở bãi biển thời tiết thế nào?|Mưa|Nắng|Nhiều mây|Emma nói “it was rainy on Sunday”.
W bakery|🥐|tiệm bánh|Do you want to go to the bakery?|Bạn có muốn đi tiệm bánh không?
W bookshop|📚|hiệu sách|I'm at the bookshop.|Tớ đang ở hiệu sách.
W supermarket|🛒|siêu thị|We go to the supermarket on Sundays.|Chúng tớ đi siêu thị vào Chủ nhật.
W water park|🌊|công viên nước|The water park is fun.|Công viên nước rất vui.
P Rủ bạn đi đâu đó|Do you *want to go* to the + nơi?;;*Great! Let's go.* / *Sorry, I can't.*|Let's = Let us, dùng để rủ cùng làm. Từ chối thì nói Sorry trước cho lịch sự.
Q Do you want to go to the water park?|Bạn có muốn đi công viên nước không?|Great! Let's go.|Tuyệt quá! Đi thôi.
Q Do you want to go to the bookshop?|Bạn có muốn đi hiệu sách không?|Sorry, I can't.|Tiếc quá, tớ không đi được.
Q Do you want to go to the bakery with me?|Bạn có muốn đi tiệm bánh với tớ không?|Yes, I do. Let's go.|Có. Đi thôi.
G Do you want ___ go to the bakery?|to|at|on|Sau “want” là “to” rồi đến động từ.
G Do you want to go to the water park?|Great! Let's go.|It was sunny.|I'm a student.|Bạn rủ đi chơi, em nhận lời.
G ___ go! (Đi thôi!)|Let's|Do|Want|“Let's go” là “Đi thôi”.
G Em muốn từ chối lịch sự. Em nói gì?|Sorry, I can't.|Great! Let's go.|Yes, I do.|“Sorry, I can't.” là “Tiếc quá, tớ không đi được”.
G Mua bánh mì ở đâu?|At the bakery.|At the bookshop.|At the water park.|bakery là tiệm bánh.
A Do you want to go to the water park?|Bạn có muốn đi công viên nước không?|Great! Let's go. / Sorry, I can't.|yes|no|great|let us|lets|sorry
A Do you want to go to the bookshop?|Bạn có muốn đi hiệu sách không?|Great! Let's go. / Sorry, I can't.|yes|no|great|let us|lets|sorry
D Tom|It's hot today.|Hôm nay nóng quá.
D Yuki|Yes, it is. What can we do?|Ừ. Mình làm gì được nhỉ?
D Tom|Do you want to go to the water park?|Bạn có muốn đi công viên nước không?
D Yuki|Great! Let's go.|Tuyệt! Đi thôi.
D Tom|Wait! Don't forget your hat.|Khoan! Đừng quên mũ nhé.
DQ Hai bạn đi đâu?|Công viên nước|Siêu thị|Hiệu sách|Tom rủ “the water park”, Yuki đáp “Great! Let's go.”
R Last Saturday, it was sunny and hot. I was at the water park with my friends. It was fun. On Sunday, it was cloudy and windy. Then it was rainy in the afternoon. I was at home with my family. Today is Monday. It is cool and sunny. I want to go to the bookshop after school.
RQ Thứ Bảy thời tiết thế nào?|Nắng nóng|Mưa|Nhiều mây|“Last Saturday, it was sunny and hot.”
RQ Thứ Bảy bạn nhỏ ở đâu?|Công viên nước|Ở nhà|Hiệu sách|“I was at the water park with my friends.”
RQ Chiều Chủ nhật trời thế nào?|Mưa|Nắng|Lạnh|“it was rainy in the afternoon”.
RQ Hôm nay bạn nhỏ muốn đi đâu?|Hiệu sách|Siêu thị|Bãi biển|“I want to go to the bookshop after school.”
T Viết 2 câu: thời tiết hôm qua và hôm nay.|2|It was /yesterday. /It's /today. |It was rainy yesterday. It's sunny today.|Có “was”|\\bwas\\b
T Viết 2 câu: rủ bạn đi một nơi và câu trả lời.|2|Do you want to go to the /Great! Let's go. /Sorry, I can't. |Do you want to go to the bakery? Great! Let's go.|Có “Do you want to go”|Do you want to go
T Viết 3 câu về cuối tuần trước: thời tiết và nơi em ở.|3|Last weekend, it was /I was at /It was |Last weekend, it was sunny. I was at the beach. It was fun.|Có “was”|\\bwas\\b`,

`U In the city|Trong thành phố
W stop|🛑|dừng lại|The sign says stop.|Biển báo ghi là dừng lại.
W turn left|⬅️|rẽ trái|We can turn left here.|Chúng ta có thể rẽ trái ở đây.
W turn right|➡️|rẽ phải|You can't turn right.|Bạn không được rẽ phải.
W turn round|↩️|quay lại|Let's turn round.|Chúng mình quay lại đi.
P Hỏi biển báo nói gì|What does it *say*?;;It *says* + nội dung biển báo.|it đi với says, có chữ s. left là bên trái, right là bên phải.
Q What does it say?|Biển báo ghi gì?|It says stop.|Biển báo ghi là dừng lại.
Q Look at that sign. What does it say?|Nhìn biển báo kia kìa. Nó ghi gì?|It says turn left.|Nó ghi là rẽ trái.
Q What does this sign say?|Biển báo này ghi gì?|It says turn right.|Nó ghi là rẽ phải.
G What ___ it say?|does|do|is|“it” đi với “does”.
G It ___ stop.|says|say|saying|“It” đi với động từ thêm “s”.
G Biển báo có mũi tên sang trái. It says ___.|turn left|turn right|stop|left là bên trái.
G What does it ___?|say|says|saying|Có “does” rồi thì động từ giữ nguyên.
G Em đi quá nơi cần đến. Em phải ___.|turn round|stop|go straight|turn round là quay lại.
A Look at the red sign. What does it say? (biển đỏ: dừng lại)|Nhìn biển màu đỏ. Nó ghi gì?|It says stop.|stop
A Can you turn left here? (em đoán: có hoặc không)|Có rẽ trái ở đây được không?|Yes, I can. / No, I can't.|yes|no
D Hoa|Look at that sign, Dad.|Bố nhìn biển báo kia kìa.
D Dad|What does it say?|Nó ghi gì hả con?
D Hoa|It says stop.|Biển ghi là dừng lại ạ.
D Dad|Good. Let's stop here.|Giỏi lắm. Mình dừng ở đây nào.
D Hoa|Now we can turn right.|Bây giờ mình rẽ phải được rồi ạ.
DQ Biển báo ghi gì?|Dừng lại|Rẽ phải|Quay lại|Hoa nói “It says stop.”
W go straight|⬆️|đi thẳng|You can go straight.|Bạn có thể đi thẳng.
W bookshop|📚|hiệu sách|How can I get to the bookshop?|Làm sao để đến hiệu sách?
W post office|🏤|bưu điện|The post office is near the park.|Bưu điện ở gần công viên.
W park|🌳|công viên|Let's go to the park.|Chúng mình ra công viên đi.
P Hỏi đường và chỉ đường|*How can I get to* the + nơi?;;*Go straight*. / *Turn left*. / *Turn right*.|get to là đến nơi nào đó. Câu chỉ đường bắt đầu ngay bằng động từ. Nhớ nói Excuse me trước khi hỏi.
Q How can I get to the bookshop?|Làm sao để đến hiệu sách?|Go straight and turn left.|Đi thẳng rồi rẽ trái.
Q Excuse me. How can I get to the park?|Xin lỗi. Làm sao để đến công viên ạ?|Turn right at the bakery.|Rẽ phải ở tiệm bánh.
Q How can I get to the post office?|Làm sao để đến bưu điện?|Go straight. It's on the left.|Đi thẳng. Nó ở bên trái.
G ___ can I get to the bookshop?|How|What|Who|Hỏi cách đến nơi dùng “How”.
G How can I ___ to the park?|get|gets|getting|Sau “can” động từ giữ nguyên.
G Go ___ and turn left.|straight|stop|round|“Go straight” là “đi thẳng”.
G How can I get to the post office?|Go straight and turn right.|It says stop.|I like the post office.|Bạn hỏi đường nên em chỉ đường.
G Trước khi hỏi đường người lạ, em nói gì?|Excuse me.|Goodbye.|Good night.|“Excuse me” là “Xin lỗi, cho hỏi”.
A How can I get to your school?|Làm sao để đến trường bạn?|Go straight. Turn …|(go straight|turn (left|right))
A How can I get to the park?|Làm sao để đến công viên?|Go straight and turn …|(go straight|turn (left|right))
D Tom|Excuse me. How can I get to the bookshop?|Xin lỗi. Làm sao để đến hiệu sách ạ?
D Mum|Go straight and turn left at the bakery.|Cháu đi thẳng rồi rẽ trái ở tiệm bánh.
D Tom|Turn left at the bakery?|Rẽ trái ở tiệm bánh ạ?
D Mum|Yes. The bookshop is next to the park.|Đúng rồi. Hiệu sách ở cạnh công viên.
D Tom|Thank you very much.|Cháu cảm ơn cô nhiều ạ.
DQ Tom phải rẽ ở đâu?|Tiệm bánh|Bưu điện|Siêu thị|“turn left at the bakery”.
R Last Sunday, I was in the city with my mum. We wanted to go to the bookshop, but we were lost. My mum asked a policeman for help. He was very friendly. He told us to go straight and turn left at the supermarket. The bookshop is near the post office. It was easy to find. We said thank you to him.
RQ Hai mẹ con muốn đến đâu?|Hiệu sách|Bưu điện|Siêu thị|“We wanted to go to the bookshop”.
RQ Mẹ hỏi đường ai?|Chú cảnh sát|Cô giáo|Một bạn nhỏ|“My mum asked a policeman for help.”
RQ Phải rẽ trái ở đâu?|Siêu thị|Bưu điện|Công viên|“turn left at the supermarket”.
RQ Hiệu sách ở gần đâu?|Bưu điện|Trường học|Bể bơi|“The bookshop is near the post office.”
T Viết 2 câu: hỏi biển báo ghi gì và trả lời.|2|What does it say? /It says |What does it say? It says stop.|Có “It says”|It says
T Viết 2 câu: hỏi đường đến công viên và chỉ đường.|2|How can I get to the park? /Go straight /Turn |How can I get to the park? Go straight and turn left.|Có lời chỉ đường|([Gg]o straight|[Tt]urn (left|right))
T Viết 3 câu chỉ đường từ trường đến nhà em.|3|Go straight. /Turn left at the /Turn right at the /My house is near |Go straight. Turn left at the bakery. My house is near the park.|Có “left” hoặc “right”|(left|right)`,

`U At the shopping centre|Ở trung tâm mua sắm
W near|📍|gần|The bookshop is near the park.|Hiệu sách ở gần công viên.
W behind|🐈|phía sau|The cat is behind the box.|Con mèo ở phía sau cái hộp.
W opposite|↔️|đối diện|The bakery is opposite the school.|Tiệm bánh đối diện trường học.
W between|🥪|ở giữa (hai vật)|It's between the bank and the park.|Nó ở giữa ngân hàng và công viên.
P Hỏi vị trí cửa hàng|*Where's* the + cửa hàng?;;It's *near* / *behind* / *opposite* + nơi. / It's *between* A *and* B.|between luôn đi với and: between the bank and the park là giữa ngân hàng và công viên.
Q Where's the bookshop?|Hiệu sách ở đâu?|It's near the bakery.|Nó ở gần tiệm bánh.
Q Where's the gift shop?|Cửa hàng quà tặng ở đâu?|It's behind the cinema.|Nó ở phía sau rạp chiếu phim.
Q Where's the toy shop?|Cửa hàng đồ chơi ở đâu?|It's between the bookshop and the bakery.|Nó ở giữa hiệu sách và tiệm bánh.
G It's between the bank ___ the park.|and|or|but|“between … and …” là “ở giữa … và …”.
G ___ the bookshop?|Where's|What's|Who's|Hỏi vị trí dùng “Where's”.
G Hai cửa hàng nhìn thẳng sang nhau. The bakery is ___ the bookshop.|opposite|behind|between|opposite là đối diện.
G Where's the gift shop?|It's near the cinema.|It's fifty thousand dong.|It's red.|Câu hỏi hỏi vị trí.
G The toy shop is ___ the bakery and the cinema.|between|near|opposite|Có hai nơi nối bằng “and” nên dùng “between”.
A Where's your school?|Trường bạn ở đâu?|It's near … / It's opposite …|(near|behind|opposite|between|next to|in|on) \\w+
A What's near your house?|Gần nhà bạn có gì?|There is a … / A …|(a|an|the|my) \\w+
D Emma|Excuse me, where's the bookshop?|Xin lỗi cô, hiệu sách ở đâu ạ?
D Miss Lan|It's opposite the bakery.|Nó đối diện tiệm bánh.
D Emma|And where's the gift shop?|Thế cửa hàng quà tặng ở đâu ạ?
D Miss Lan|It's behind the bookshop.|Nó ở phía sau hiệu sách.
D Emma|Thank you, Miss Lan.|Em cảm ơn cô Lan ạ.
DQ Cửa hàng quà tặng ở đâu?|Phía sau hiệu sách|Đối diện tiệm bánh|Gần công viên|“It's behind the bookshop.” Đối diện tiệm bánh là hiệu sách.
W T-shirt|👕|áo phông|I like this T-shirt.|Tớ thích cái áo phông này.
W skirt|👗|chân váy|The skirt is nice.|Cái chân váy đẹp.
W shoes|👟|đôi giày|I want some new shoes.|Tớ muốn mua giày mới.
W dong|💵|đồng (tiền Việt Nam)|It's fifty thousand dong.|Giá năm mươi nghìn đồng.
P Hỏi giá tiền|*How much* is the + đồ vật?;;*It's* + số tiền + *dong*.|thousand là nghìn. 80,000 dong đọc là eighty thousand dong.
Q How much is the T-shirt?|Cái áo phông giá bao nhiêu?|It's eighty thousand dong.|Giá tám mươi nghìn đồng.
Q How much is the skirt?|Cái chân váy giá bao nhiêu?|It's ninety thousand dong.|Giá chín mươi nghìn đồng.
Q How much is this book?|Quyển sách này giá bao nhiêu?|It's fifty thousand dong.|Giá năm mươi nghìn đồng.
G How ___ is the T-shirt?|much|many|old|Hỏi giá tiền dùng “How much”.
G How much is the skirt?|It's sixty thousand dong.|It's in the shop.|There are two.|“How much” hỏi giá tiền.
G 70,000 dong đọc là gì?|seventy thousand dong|seventeen thousand dong|seven thousand dong|70 là “seventy”, 17 là “seventeen”.
G How much ___ the T-shirt?|is|are|do|Một cái áo nên dùng “is”.
G 80,000: eighty ___ dong|thousand|hundred|ten|thousand là nghìn.
A How much is your schoolbook? (em đoán giá)|Sách học của bạn giá bao nhiêu?|It's … thousand dong.|(thousand|dong)
A Do you like shopping?|Bạn có thích đi mua sắm không?|Yes, I do. / No, I don't.|yes|no
D Mum|Do you like this T-shirt, Huy?|Con có thích cái áo này không, Huy?
D Huy|Yes, I do. It's blue. I like blue.|Có ạ. Nó màu xanh. Con thích màu xanh.
D Mum|Excuse me. How much is the T-shirt?|Xin lỗi. Cái áo phông giá bao nhiêu?
D Miss Lan|It's eighty thousand dong.|Tám mươi nghìn đồng ạ.
D Mum|OK. We want this one, please.|Vâng. Cho tôi cái này.
DQ Cái áo phông giá bao nhiêu?|80.000 đồng|18.000 đồng|50.000 đồng|“eighty thousand dong”: eighty là 80, eighteen là 18.
R Tet is coming. My mum and I are at the shopping centre. The clothes shop is opposite the bookshop. I like a blue T-shirt. It's eighty thousand dong. My mum likes a red skirt. It's ninety thousand dong. I want new shoes, too, but my old shoes are still good. We only buy things we need.
RQ Cửa hàng quần áo ở đâu?|Đối diện hiệu sách|Phía sau hiệu sách|Gần tiệm bánh|“The clothes shop is opposite the bookshop.”
RQ Áo phông màu gì?|Xanh|Đỏ|Vàng|“I like a blue T-shirt.”
RQ Chân váy giá bao nhiêu?|90.000 đồng|80.000 đồng|19.000 đồng|“It's ninety thousand dong.”: ninety là 90.
RQ Vì sao bạn nhỏ không mua giày mới?|Giày cũ vẫn tốt|Giày quá đắt|Không có giày đẹp|“my old shoes are still good”.
T Viết 2 câu: hỏi hiệu sách ở đâu và trả lời.|2|Where's the bookshop? /It's near /It's opposite |Where's the bookshop? It's opposite the bakery.|Có từ chỉ vị trí|(near|behind|opposite|between|next to)
T Viết 2 câu: hỏi giá một món đồ và trả lời.|2|How much is the /It's /thousand dong. |How much is the skirt? It's sixty thousand dong.|Có “How much”|How much
T Viết 3 câu về một lần em đi mua đồ.|3|I want /The shop is near /It's /thousand dong. |I want a new T-shirt. The shop is near my house. It's seventy thousand dong.|Có “dong”|dong`,

`U The animal world|Thế giới động vật
W crocodile|🐊|cá sấu|This is a crocodile.|Đây là một con cá sấu.
W giraffe|🦒|hươu cao cổ|The giraffe is tall.|Con hươu cao cổ rất cao.
W hippo|🦛|hà mã|That hippo is big.|Con hà mã kia rất to.
W lion|🦁|sư tử|I can see a lion.|Tớ nhìn thấy một con sư tử.
P Hỏi đây, kia là những con gì|What are *these* / *those* animals?;;*They're* + con vật thêm *s*.|these là những con ở gần, those là những con ở xa. Từ hai con trở lên tên con vật thêm s.
Q What are these animals?|Đây là những con gì?|They're giraffes.|Chúng là hươu cao cổ.
Q What are those animals?|Kia là những con gì?|They're lions.|Chúng là sư tử.
Q What are those big animals?|Những con vật to kia là con gì?|They're hippos.|Chúng là hà mã.
G What ___ these animals?|are|is|do|“these animals” là nhiều con nên dùng “are”.
G They're ___.|lions|lion|a lion|“They're” nói nhiều con nên thêm “s”.
G Các con vật ở đằng xa: What are ___ animals?|those|these|this|Ở xa, nhiều con dùng “those”.
G What are these animals?|They're crocodiles.|It's a crocodile.|She's a crocodile.|Câu hỏi có “these” nên trả lời “They're”.
G Con nào có cổ rất dài?|The giraffe.|The hippo.|The crocodile.|giraffe là hươu cao cổ.
A What animals do you like?|Bạn thích con vật nào?|I like …|(i like \\w+|lions?|giraffes?|hippos?|cats?|dogs?)
A What animals can you see at the zoo?|Bạn thấy con vật gì ở sở thú?|I can see …|(i can see \\w+|lions?|giraffes?|hippos?|monkeys?)
D Yuki|Wow! The zoo is big.|Ồ! Sở thú rộng quá.
D Tom|What are these animals?|Đây là những con gì nhỉ?
D Yuki|They're hippos.|Chúng là hà mã.
D Tom|And what are those animals?|Thế kia là những con gì?
D Yuki|They're giraffes. They're very tall!|Chúng là hươu cao cổ. Chúng cao thật!
DQ Các con vật ở đằng xa là con gì?|Hươu cao cổ|Hà mã|Sư tử|Tom hỏi “those animals”, Yuki đáp “They're giraffes.”
W roar loudly|🦁|gầm to|Lions roar loudly.|Sư tử gầm rất to.
W run quickly|🐆|chạy nhanh|These animals run quickly.|Những con vật này chạy nhanh.
W sing merrily|🐦|hót vui vẻ|The birds sing merrily.|Những con chim hót vui vẻ.
W dance beautifully|🦚|múa đẹp|Peacocks dance beautifully.|Những con công múa rất đẹp.
P Hỏi vì sao thích con vật|*Why* do you like + con vật?;;*Because they* + động từ + từ có đuôi *-ly*.|Từ tả cách làm thường có đuôi -ly: loud → loudly, quick → quickly, beautiful → beautifully.
Q Why do you like lions?|Vì sao bạn thích sư tử?|Because they roar loudly.|Vì chúng gầm rất to.
Q Why do you like peacocks?|Vì sao bạn thích con công?|Because they dance beautifully.|Vì chúng múa rất đẹp.
Q Why do you like birds?|Vì sao bạn thích chim?|Because they sing merrily.|Vì chúng hót vui vẻ.
G Lions roar ___.|loudly|loud|louds|Tả cách gầm dùng từ có đuôi -ly.
G ___ do you like peacocks?|Why|Who|When|Hỏi vì sao dùng “Why”.
G ___ they run quickly.|Because|But|Why|Trả lời “Why” bằng “Because”.
G They dance ___.|beautifully|beautiful|beauty|Tả cách múa dùng từ có đuôi -ly.
G Birds ___ merrily.|sing|sings|singing|“Birds” là nhiều con nên động từ giữ nguyên.
A Why do you like dogs?|Vì sao bạn thích chó?|Because they …|(because|they) \\w+
A Why do you like birds?|Vì sao bạn thích chim?|Because they …|(because|they) \\w+
D Huy|What's your favourite animal, Emma?|Con vật yêu thích của bạn là gì, Emma?
D Emma|I like peacocks.|Tớ thích con công.
D Huy|Why do you like peacocks?|Vì sao bạn thích con công?
D Emma|Because they dance beautifully. What about you?|Vì chúng múa rất đẹp. Còn bạn?
D Huy|I like lions because they roar loudly.|Tớ thích sư tử vì chúng gầm rất to.
DQ Vì sao Huy thích sư tử?|Vì chúng gầm to|Vì chúng múa đẹp|Vì chúng chạy nhanh|Huy nói “because they roar loudly”.
R My class is at the zoo today. Nam likes the crocodiles. They are scary but interesting. Hoa likes the giraffes because they have long necks. I like the hippos. They are big and funny. Lan likes the lions because they roar loudly. The birds sing merrily in the trees. We love animals. We should protect their homes.
RQ Nam thấy cá sấu thế nào?|Đáng sợ nhưng thú vị|To và ngộ nghĩnh|Hiền lành|“They are scary but interesting.”
RQ Vì sao Hoa thích hươu cao cổ?|Vì cổ dài|Vì chạy nhanh|Vì gầm to|“because they have long necks”.
RQ Ai thích sư tử?|Lan|Nam|Hoa|“Lan likes the lions”.
RQ Cuối bài, các bạn nói nên làm gì?|Bảo vệ nơi sống của con vật|Cho con vật ăn bánh|Bắt chim về nuôi|“We should protect their homes.”: protect là bảo vệ.
T Viết 2 câu: hỏi đây là những con gì và trả lời.|2|What are these animals? /They're |What are these animals? They're lions.|Có “They're”|They('re| are)
T Viết 2 câu: con vật em thích và vì sao.|2|I like /Because they |I like birds. I like them because they sing merrily.|Có “because”|[Bb]ecause
T Viết 3 câu về một ngày ở sở thú.|3|We are at the zoo. /These are /I like /because they |We are at the zoo. These are giraffes. I like the lions because they roar loudly.|Có tên con vật thêm s|(lions|giraffes|hippos|crocodiles|birds|monkeys|tigers|elephants|peacocks)`,

`U At summer camp|Ở trại hè
W taking a photo|📸|đang chụp ảnh|She's taking a photo.|Bạn ấy (bạn gái) đang chụp ảnh.
W telling a story|📖|đang kể chuyện|He's telling a story.|Bạn ấy (bạn trai) đang kể chuyện.
W singing songs|🎶|đang hát|She's singing songs.|Bạn ấy (bạn gái) đang hát.
W cooking|🍳|đang nấu ăn|He's cooking for the camp.|Bạn ấy (bạn trai) đang nấu ăn cho cả trại.
P Hỏi một người đang làm gì|*What's* he / she *doing*?;;*He's* / *She's* + động từ đuôi *-ing*.|Việc đang xảy ra dùng is và đuôi -ing. take bỏ e: taking.
Q What's she doing?|Bạn ấy (bạn gái) đang làm gì?|She's taking a photo.|Bạn ấy đang chụp ảnh.
Q What's he doing?|Bạn ấy (bạn trai) đang làm gì?|He's telling a story.|Bạn ấy đang kể chuyện.
Q What's Yuki doing?|Yuki đang làm gì?|She's singing songs.|Bạn ấy đang hát.
G What's he ___?|doing|do|does|Hỏi việc đang làm dùng “doing”.
G She's ___ a photo.|taking|take|takeing|take bỏ chữ e rồi thêm -ing.
G What's she doing? – ___ singing songs.|She's|He's|They're|Hỏi “she” thì trả lời “She's”.
G He ___ telling a story.|is|are|does|“He” đi với “is” và từ đuôi -ing.
G What's he doing?|He's cooking.|He cooks meals on Sundays.|He's a cook.|Câu hỏi hỏi việc đang làm ngay lúc này.
A What's your father doing now?|Bây giờ bố bạn đang làm gì?|He's …|he is \\w+ing
A What are you doing now?|Bây giờ bạn đang làm gì?|I'm …|i am \\w+ing
D Mum|Is this a photo of your summer camp, Hoa?|Đây là ảnh trại hè của con à, Hoa?
D Hoa|Yes, Mum. Look! This is Tom.|Vâng ạ. Mẹ nhìn này! Đây là Tom.
D Mum|What's he doing?|Bạn ấy đang làm gì thế?
D Hoa|He's telling a story.|Bạn ấy đang kể chuyện ạ.
D Mum|And who's this girl?|Còn bạn gái này là ai?
D Hoa|It's Yuki. She's singing songs.|Là Yuki ạ. Bạn ấy đang hát.
DQ Trong ảnh, Tom đang làm gì?|Kể chuyện|Hát|Nấu ăn|Hoa nói “He's telling a story.” Hát là Yuki.
W putting up a tent|⛺|đang dựng lều|They're putting up a tent.|Các bạn ấy đang dựng lều.
W building a campfire|🔥|đang nhóm lửa trại|They're building a campfire.|Các bạn ấy đang nhóm lửa trại.
W playing card games|🃏|đang chơi bài|We're playing card games.|Chúng tớ đang chơi bài.
W dancing|💃|đang nhảy múa|They're dancing around the fire.|Các bạn ấy đang nhảy múa quanh đống lửa.
P Hỏi nhiều người đang làm gì|What *are they* doing?;;*They're* + động từ đuôi *-ing*.|Từ hai người trở lên dùng they và are. put gấp đôi t: putting.
Q What are they doing?|Các bạn ấy đang làm gì?|They're putting up a tent.|Các bạn ấy đang dựng lều.
Q What are the boys doing?|Các bạn trai đang làm gì?|They're building a campfire.|Các bạn ấy đang nhóm lửa trại.
Q What are Emma and Huy doing?|Emma và Huy đang làm gì?|They're playing card games.|Các bạn ấy đang chơi bài.
G What ___ they doing?|are|is|do|“they” đi với “are”.
G They're ___ up a tent.|putting|puting|put|put gấp đôi chữ t rồi thêm -ing.
G What are the girls doing? – ___ dancing.|They're|She's|He's|Nhiều bạn nên dùng “They're”.
G Tom and Hoa ___ building a campfire.|are|is|am|Hai bạn nên dùng “are”.
G What are they doing?|They're singing songs.|They sing songs on Sundays.|They're ten.|Câu hỏi hỏi việc đang làm ngay lúc này.
A What are your friends doing now? (em tưởng tượng)|Bây giờ các bạn của bạn đang làm gì?|They're …|they are \\w+ing
A Do you like summer camp?|Bạn có thích trại hè không?|Yes, I do. / No, I don't.|yes|no
D Jack|Hi, Emma. I'm at summer camp!|Chào Emma. Tớ đang ở trại hè này!
D Emma|Great! What are you doing?|Tuyệt! Bạn đang làm gì thế?
D Jack|I'm cooking with Huy.|Tớ đang nấu ăn với Huy.
D Emma|What are the girls doing?|Các bạn gái đang làm gì?
D Jack|They're putting up a tent.|Các bạn ấy đang dựng lều.
D Emma|Have fun!|Chơi vui nhé!
DQ Các bạn gái đang làm gì?|Dựng lều|Nấu ăn|Nhóm lửa trại|Jack nói “They're putting up a tent.” Nấu ăn là Jack và Huy.
R We are at summer camp in the mountains. It is a sunny day. Two boys are putting up a tent. My teacher is cooking. Hoa is taking a photo of the lake. Some girls are singing songs. In the evening, we build a campfire and tell stories. I have many new friends here. I love summer camp.
RQ Trại hè ở đâu?|Trên núi|Ở bãi biển|Trong thành phố|“summer camp in the mountains”.
RQ Ai đang nấu ăn?|Cô giáo|Hoa|Hai bạn trai|“My teacher is cooking.”
RQ Hoa đang làm gì?|Chụp ảnh cái hồ|Hát|Dựng lều|“Hoa is taking a photo of the lake.”
RQ Buổi tối các bạn làm gì?|Nhóm lửa trại và kể chuyện|Đi bơi|Xem phim|“we build a campfire and tell stories”.
T Viết 2 câu: hỏi Hoa đang làm gì và trả lời.|2|What's Hoa doing? /She's |What's Hoa doing? She's taking a photo.|Có từ đuôi -ing sau “She's”|She('s| is) \\w+ing
T Viết 2 câu: hỏi các bạn ấy đang làm gì và trả lời.|2|What are they doing? /They're |What are they doing? They're putting up a tent.|Có “They're” và từ đuôi -ing|They('re| are) \\w+ing
T Viết 3 câu về một ngày ở trại hè.|3|We're at summer camp. /Tom is /They're |We're at summer camp. Tom is telling a story. They're building a campfire.|Có từ đuôi -ing|\\w+ing\\b`);
