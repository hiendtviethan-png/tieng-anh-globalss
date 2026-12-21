/* NỘI DUNG LỚP 5, UNIT 1-10 (giáo viên sửa ở đây, các phần cách nhau bằng dấu | )
 U tên Unit | nghĩa
 W từ | hình | nghĩa | câu ví dụ | nghĩa của câu        (4 từ đầu: buổi 1, 4 từ sau: buổi 2)
 P tên mẫu câu | mẫu (*phần tô vàng*, ;; là xuống dòng) | ghi nhớ        (P thứ nhất: buổi 1, P thứ hai: buổi 2)
 Q câu hỏi | nghĩa | câu trả lời | nghĩa
 G câu trắc nghiệm | đáp án đúng | sai | sai | vì sao
 A câu hỏi để nói | nghĩa | gợi ý | mẫu để máy nhận ra câu trả lời
 D người nói | câu | nghĩa          DQ câu hỏi về hội thoại | đúng | sai | sai | vì sao
 R bài đọc                          RQ câu hỏi bài đọc | đúng | sai | sai | vì sao
 T đề viết | số câu | gợi ý / gợi ý | bài mẫu | yêu cầu | mẫu kiểm tra */
var SPEC=window.SPEC||[];
SPEC.push(`U All about me|Giới thiệu về tớ
W class|🧑‍🏫|lớp học|I'm in Class 5A.|Tớ học lớp 5A.
W city|🌆|thành phố|I live in the city.|Tớ sống ở thành phố.
W countryside|🌾|vùng nông thôn|She lives in the countryside.|Bạn ấy sống ở nông thôn.
W active|🤸|năng động|I'm active and friendly.|Tớ năng động và thân thiện.
P Giới thiệu bản thân|Can you *tell me about yourself*?;;I'm *in* + lớp. / I live *in* + nơi.|yourself là bản thân bạn. Trước lớp và nơi ở đều dùng in: in Class 5A, in the countryside.
Q Can you tell me about yourself?|Bạn giới thiệu về mình được không?|I'm in Class 5A.|Tớ học lớp 5A.
Q Hi, Yuki. Can you tell me about yourself?|Chào Yuki. Bạn giới thiệu về mình được không?|I live in the city.|Tớ sống ở thành phố.
Q Can you tell me more about yourself?|Bạn kể thêm về mình được không?|I'm active and I like sports.|Tớ năng động và thích thể thao.
G Can you tell me ___ yourself?|about|of|with|Cả cụm là “tell me about yourself”.
G I'm ___ Class 5B.|in|at|on|Trước tên lớp dùng “in”.
G I live ___ the countryside.|in|at|to|Nói “in the countryside”.
G Can you tell me about ___?|yourself|you're|your|“yourself” là “bản thân bạn”.
G Can you tell me about yourself?|I'm Hoa. I'm in Class 5A.|Yes, you can.|It's a class.|Bạn mời em giới thiệu về mình.
A Can you tell me about yourself?|Bạn giới thiệu về mình được không?|I'm … I'm in Class … I live in …|(i am \\w+|my name is|i live)
A What class are you in?|Bạn học lớp nào?|I'm in Class …|class
D Miss Lan|Welcome to our class, Jack.|Chào mừng em đến với lớp, Jack.
D Jack|Thank you, Miss Lan.|Em cảm ơn cô Lan ạ.
D Miss Lan|Can you tell us about yourself?|Em giới thiệu về mình cho cả lớp nhé?
D Jack|Hello, everyone. I'm Jack. I'm from America.|Chào các bạn. Tớ là Jack. Tớ đến từ nước Mỹ.
D Jack|I live in the city with my parents. I'm active and I like sports.|Tớ sống ở thành phố với bố mẹ. Tớ năng động và thích thể thao.
D Miss Lan|Great! Nice to meet you, Jack.|Tuyệt! Rất vui được gặp em, Jack.
DQ Jack nói gì về mình?|Năng động, thích thể thao|Thích vẽ tranh|Sống ở nông thôn|Jack nói “I'm active and I like sports.”
W dolphin|🐬|cá heo|My favourite animal is a dolphin.|Con vật yêu thích của tớ là cá heo.
W pink|#f28cb1|màu hồng|My favourite colour is pink.|Màu yêu thích của tớ là màu hồng.
W sandwich|🥪|bánh mì kẹp|I have a sandwich for breakfast.|Tớ ăn một cái bánh mì kẹp vào bữa sáng.
W table tennis|🏓|bóng bàn|I play table tennis after school.|Tớ chơi bóng bàn sau giờ học.
P Hỏi về thứ yêu thích|What's your *favourite* + animal / colour / food / sport?;;*It's* + …|favourite đứng trước danh từ: favourite food, favourite sport.
Q What's your favourite animal?|Con vật yêu thích của bạn là gì?|It's a dolphin.|Đó là cá heo.
Q What's your favourite colour?|Màu yêu thích của bạn là gì?|It's pink.|Đó là màu hồng.
Q What's your favourite sport?|Môn thể thao yêu thích của bạn là gì?|It's table tennis.|Đó là bóng bàn.
G What's your favourite ___? – It's a dolphin.|animal|colour|food|Cá heo là con vật: animal.
G What's your favourite ___? – It's pink.|colour|sport|animal|pink là màu hồng: colour.
G What's your ___ food?|favourite|friendly|active|“favourite food” là “món ăn yêu thích”.
G What's your favourite sport?|It's table tennis.|It's a sandwich.|It's pink.|table tennis là bóng bàn, một môn thể thao.
G What ___ your favourite colour?|is|are|do|Một màu nên dùng “is”.
A What's your favourite food?|Món ăn yêu thích của bạn là gì?|It's …|(it is|favourite food is|i like) \\w+
A What's your favourite sport?|Môn thể thao yêu thích của bạn là gì?|It's …|(football|badminton|swimming|basketball|volleyball|tennis|running|cycling|chess)
D Emma|What do you do in your free time, Huy?|Bạn làm gì khi rảnh, Huy?
D Huy|I play sports.|Tớ chơi thể thao.
D Emma|What's your favourite sport?|Môn yêu thích của bạn là gì?
D Huy|It's table tennis. What's your favourite animal?|Bóng bàn. Còn con vật yêu thích của bạn là gì?
D Emma|It's a dolphin. Dolphins are clever.|Cá heo. Cá heo thông minh lắm.
DQ Vì sao Emma thích cá heo?|Vì chúng thông minh|Vì chúng to|Vì chúng màu hồng|Emma nói “Dolphins are clever.”: clever là thông minh.
R Hi! My name is Linh. I'm ten years old. I'm in Class 5A at Hoa Sen Primary School. I live with my parents and my little brother. I'm active and friendly. My favourite colour is green. My favourite food is noodles. In my free time, I read comics and play basketball. I'm good at maths, but I'm not good at drawing. I want to be a doctor because I want to help sick people.
RQ Linh học lớp nào?|Lớp 5A|Lớp 5B|Lớp 4A|“I'm in Class 5A at Hoa Sen Primary School.”
RQ Linh thích màu gì?|Xanh lá cây|Hồng|Đỏ|“My favourite colour is green.”
RQ Linh chưa giỏi việc gì?|Vẽ|Toán|Bóng rổ|“I'm not good at drawing.”
RQ Vì sao Linh muốn làm bác sĩ?|Để giúp người bệnh|Để kiếm tiền|Để đi du lịch|“because I want to help sick people”.
T Viết 2 câu giới thiệu: tên và lớp của em.|2|I'm /I'm in Class |I'm Linh. I'm in Class 5A.|Có “in Class”|in Class \\w+
T Viết 2 câu: món ăn và con vật em thích nhất.|2|My favourite food is /My favourite animal is |My favourite food is noodles. My favourite animal is a cat.|Có “favourite”|favourite \\w+
T Viết 4 câu giới thiệu về em.|4|I'm /I'm in Class /I live in /My favourite |I'm Linh. I'm in Class 5A. I live in the city. My favourite sport is basketball.|Có “favourite”|favourite \\w+`,

`U Our homes|Ngôi nhà của chúng mình
W flat|🏢|căn hộ|I live in this flat.|Tớ sống trong căn hộ này.
W house|🏡|ngôi nhà|She lives in that house.|Bạn ấy sống trong ngôi nhà kia.
W tower|🗼|tòa tháp|Do you live in that tower?|Bạn sống ở tòa tháp kia à?
W building|🏬|tòa nhà|My flat is in a tall building.|Căn hộ của tớ ở trong một tòa nhà cao.
P Hỏi có sống ở đó không|Do you live in *this* / *that* + nơi ở?;;*Yes, I do*. / *No, I don't*.|this chỉ nơi ở gần, that chỉ nơi ở xa. Hỏi bằng Do thì trả lời bằng do hoặc don't.
Q Do you live in this building?|Bạn sống ở tòa nhà này phải không?|Yes, I do.|Đúng vậy.
Q Do you live in that house?|Bạn sống ở ngôi nhà kia phải không?|No, I don't. I live in a flat.|Không. Tớ sống trong căn hộ.
Q Do you live in that tower, Tom?|Bạn sống ở tòa tháp kia phải không, Tom?|Yes, I do. It's very tall.|Đúng vậy. Nó rất cao.
G ___ you live in this flat?|Do|Are|Does|“you” đi với “Do” khi câu có động từ “live”.
G Do you live in that house? – No, I ___.|don't|do|am not|Trả lời “No” thì dùng “don't”.
G Tòa nhà ở ngay trước mặt: Do you live in ___ building?|this|that|these|Ở gần dùng “this”.
G Do you live in that tower?|Yes, I do.|Yes, I am.|Yes, I live.|Hỏi bằng “Do” thì trả lời bằng “do”.
G I live ___ a flat.|in|at|on|Nói “live in a flat”.
A Do you live in a flat?|Bạn sống trong căn hộ phải không?|Yes, I do. / No, I don't. I live in a …|yes|no
A Do you live near your school?|Bạn sống gần trường không?|Yes, I do. / No, I don't.|yes|no
D Yuki|Is your home near here, Tom?|Nhà bạn gần đây không, Tom?
D Tom|Yes, it is.|Có, gần lắm.
D Yuki|Do you live in that tower?|Bạn sống ở tòa tháp kia à?
D Tom|No, I don't. I live in this building.|Không. Tớ sống ở tòa nhà này.
D Yuki|It's very modern!|Trông hiện đại quá!
DQ Tom sống ở đâu?|Tòa nhà ở gần|Tòa tháp ở xa|Một ngôi nhà|Tom nói “I live in this building.”: this chỉ nơi ở gần.
W twenty-three|#23|hai mươi ba|My house is number twenty-three.|Nhà tớ là số hai mươi ba.
W thirty-eight|#38|ba mươi tám|It's thirty-eight Tran Phu Street.|Đó là số ba mươi tám phố Trần Phú.
W ninety-three|#93|chín mươi ba|Their house is number ninety-three.|Nhà họ là số chín mươi ba.
W address|📮|địa chỉ|This is my address.|Đây là địa chỉ của tớ.
P Hỏi địa chỉ|What's your *address*?;;*It's* + số nhà + tên đường.|Số từ 21 đến 99, trừ số tròn chục, có dấu gạch nối: thirty-eight. 116 đọc là one hundred and sixteen.
Q What's your address?|Địa chỉ của bạn là gì?|It's 38 Tran Phu Street.|Là số 38 phố Trần Phú.
Q What's your address, Huy?|Địa chỉ của bạn là gì, Huy?|It's 23 Le Loi Street.|Là số 23 phố Lê Lợi.
Q What's her address?|Địa chỉ của bạn ấy là gì?|It's 93 Quang Trung Street.|Là số 93 phố Quang Trung.
G What's your ___? – It's 38 Tran Phu Street.|address|name|age|Số nhà và tên đường là địa chỉ.
G 93 viết bằng chữ là gì?|ninety-three|nineteen-three|ninety three hundred|90 là “ninety”, thêm dấu gạch nối rồi đến “three”.
G 116 đọc là gì?|one hundred and sixteen|one hundred and sixty|one and sixteen|16 là “sixteen”, 60 là “sixty”.
G What's your address?|It's 23 Le Loi Street.|It's a tall building.|I'm from Viet Nam.|Câu hỏi hỏi địa chỉ.
G ___ your address?|What's|Where|Who's|Hỏi địa chỉ dùng “What's”.
A What's your address?|Địa chỉ của bạn là gì? (em có thể nói một địa chỉ tưởng tượng)|It's … Street.|it is \\w+
A What's your home like?|Nhà bạn như thế nào?|It's … (big, small, quiet, modern)|it is \\w+
D Hoa|My birthday party is on Sunday, Huy.|Chủ nhật này là tiệc sinh nhật tớ đấy, Huy.
D Huy|Great! What's your address?|Tuyệt! Địa chỉ của bạn là gì?
D Hoa|It's thirty-eight Tran Phu Street.|Số ba mươi tám phố Trần Phú.
D Huy|Thirty-eight or eighty-three?|Ba mươi tám hay tám mươi ba?
D Hoa|Thirty-eight. It's next to the bookshop.|Ba mươi tám. Cạnh hiệu sách.
DQ Nhà Hoa số bao nhiêu?|38|83|30|Hoa nhắc lại “Thirty-eight.”
R Nam and his cousin Mai live in different homes. Nam lives in a flat in a tall tower in Ho Chi Minh City. His flat is on the twelfth floor. It's small but modern. He can see the city from his balcony. Mai lives in a village. Her house is big. It has a large yard with coconut trees. The village is quiet, but the market is two kilometres away. They both love their homes.
RQ Căn hộ của Nam ở tầng mấy?|Tầng 12|Tầng 20|Tầng 2|“on the twelfth floor”: twelfth là thứ 12.
RQ Căn hộ của Nam thế nào?|Nhỏ nhưng hiện đại|To và cũ|Yên tĩnh, có sân|“It's small but modern.”
RQ Sân nhà Mai có cây gì?|Cây dừa|Cây xoài|Hoa hồng|“a large yard with coconut trees”.
RQ Chợ cách nhà Mai bao xa?|2 ki-lô-mét|12 ki-lô-mét|Ngay cạnh nhà|“the market is two kilometres away”.
T Viết 2 câu: em sống trong căn hộ hay ngôi nhà, nó thế nào.|2|I live in a /It's |I live in a flat. It's small but modern.|Có “I live in”|I live in
T Viết 2 câu: hỏi địa chỉ của bạn và trả lời (có thể dùng địa chỉ tưởng tượng).|2|What's your address? /It's |What's your address? It's 38 Tran Phu Street.|Có “address”|address
T Viết 4 câu về ngôi nhà của em.|4|I live in a /It's in /It's /There is |I live in a house. It's in a village. It's quiet. There is a big yard.|Có “I live in”|I live in`,

`U My foreign friends|Những người bạn nước ngoài
W American|🇺🇸|người Mỹ|Jack is American.|Jack là người Mỹ.
W Australian|🇦🇺|người Úc|Tom is Australian.|Tom là người Úc.
W Japanese|🇯🇵|người Nhật|Yuki is Japanese.|Yuki là người Nhật.
W Malaysian|🇲🇾|người Ma-lai-xi-a|My pen friend is Malaysian.|Bạn qua thư của tớ là người Ma-lai-xi-a.
P Hỏi quốc tịch|What *nationality* is he / she?;;*He's* / *She's* + quốc tịch.|Nói from + tên nước: from Japan. Nói is + quốc tịch: is Japanese.
Q What nationality is she?|Bạn ấy (bạn gái) là người nước nào?|She's Japanese.|Bạn ấy là người Nhật.
Q What nationality is he?|Bạn ấy (bạn trai) là người nước nào?|He's American.|Bạn ấy là người Mỹ.
Q What nationality is Tom?|Tom là người nước nào?|He's Australian.|Bạn ấy là người Úc.
G What ___ is she? – She's Japanese.|nationality|country|name|Trả lời bằng quốc tịch nên hỏi “nationality”.
G Yuki is from Japan. She's ___.|Japanese|Japan|from Japanese|Sau “She's” dùng quốc tịch: Japanese.
G He's from ___. (nước Úc)|Australia|Australian|Austria|Sau “from” dùng tên nước: Australia.
G What nationality ___ he?|is|does|are|“he” đi với “is”.
G What nationality is Jack?|He's American.|He's from school.|He's ten.|Câu hỏi hỏi quốc tịch.
A What nationality are you?|Bạn là người nước nào?|I'm Vietnamese.|(vietnamese|viet nam)
A What nationality is your favourite singer?|Ca sĩ bạn thích là người nước nào?|He's … / She's …|(he|she) is \\w+
D Huy|Who's this in the photo, Emma?|Ai trong ảnh đây, Emma?
D Emma|This is my pen friend, Yuki.|Đây là Yuki, bạn qua thư của tớ.
D Huy|What nationality is she?|Bạn ấy là người nước nào?
D Emma|She's Japanese. And this is Jack.|Bạn ấy là người Nhật. Còn đây là Jack.
D Huy|Is he Australian?|Bạn ấy là người Úc à?
D Emma|No, he isn't. He's American.|Không. Bạn ấy là người Mỹ.
DQ Jack là người nước nào?|Mỹ|Úc|Nhật|Emma nói “No, he isn't. He's American.”
W clever|🧠|thông minh|She's very clever.|Bạn ấy rất thông minh.
W friendly|😊|thân thiện|My friends are friendly.|Các bạn tớ rất thân thiện.
W helpful|🤝|hay giúp đỡ|He's helpful in class.|Ở lớp bạn ấy hay giúp đỡ mọi người.
W funny|😂|hài hước|Jack is funny. He tells jokes.|Jack hài hước. Bạn ấy hay kể chuyện cười.
P Hỏi tính cách|What's he / she *like*?;;*He's* / *She's* + tính từ.|What's he like? hỏi tính cách. What does he like? hỏi bạn ấy thích gì. Hai câu khác nhau.
Q What's he like?|Bạn ấy (bạn trai) là người thế nào?|He's active and funny.|Bạn ấy năng động và hài hước.
Q What's she like?|Bạn ấy (bạn gái) là người thế nào?|She's clever and friendly.|Bạn ấy thông minh và thân thiện.
Q What's your teacher like?|Thầy cô của bạn là người thế nào?|She's very helpful.|Cô ấy rất hay giúp đỡ.
G What's she ___? – She's clever.|like|likes|do|Cả cụm là “What's she like?”.
G What's he like?|He's friendly.|He likes football.|He's American.|Câu hỏi hỏi tính cách.
G What does he like?|He likes music.|He's clever.|He's tall.|“does … like” hỏi sở thích.
G Bạn ấy luôn giúp người khác. She's ___.|helpful|funny|tall|helpful là hay giúp đỡ.
G She's clever ___ friendly.|and|but not|or|Hai đức tính tốt nối bằng “and”.
A What's your best friend like?|Bạn thân của bạn là người thế nào?|He's … / She's …|(he|she) is \\w+
A What are you like?|Bạn là người thế nào?|I'm …|i am \\w+
D Tom|Do you have a best friend, Hoa?|Bạn có bạn thân không, Hoa?
D Hoa|Yes, I do. Her name is Mai.|Có. Bạn ấy tên là Mai.
D Tom|What's she like?|Bạn ấy là người thế nào?
D Hoa|She's clever and helpful.|Bạn ấy thông minh và hay giúp đỡ.
D Tom|What does she like?|Bạn ấy thích gì?
D Hoa|She likes comics.|Bạn ấy thích truyện tranh.
DQ Mai là người thế nào?|Thông minh, hay giúp đỡ|Hài hước|Năng động|Hoa nói “She's clever and helpful.” Truyện tranh là thứ Mai thích.
R I have a pen friend. His name is Wei and he lives in Singapore. He is eleven years old. He is Singaporean. We write emails every month. Wei is clever and helpful. He is also very funny. He tells me jokes in every email. He speaks English and Chinese. He wants to learn Vietnamese, so I teach him a new word every week. I love having a foreign friend.
RQ Wei sống ở đâu?|Xin-ga-po|Trung Quốc|Nhật Bản|“he lives in Singapore”.
RQ Hai bạn viết thư điện tử khi nào?|Hằng tháng|Hằng ngày|Hằng năm|“We write emails every month.”
RQ Wei kể gì trong thư?|Chuyện cười|Chuyện ma|Công thức nấu ăn|“He tells me jokes in every email.”: jokes là chuyện cười.
RQ Người viết dạy Wei điều gì?|Từ tiếng Việt|Tiếng Trung|Toán|“He wants to learn Vietnamese, so I teach him a new word”.
T Viết 2 câu: hỏi một bạn là người nước nào và trả lời.|2|What nationality is /He's /She's |What nationality is Yuki? She's Japanese.|Có “nationality”|nationality
T Viết 2 câu: bạn thân của em tên gì, là người thế nào.|2|My best friend is /He's /She's |My best friend is Mai. She's clever and friendly.|Có “He's” hoặc “She's” và tính từ|(He|She)('s| is) \\w+
T Viết 4 câu về một người bạn nước ngoài (có thể tưởng tượng).|4|My friend's name is /He's from /She's from /He's /She's /He likes /She likes |My friend's name is Tom. He's from Australia. He's active and funny. He likes football.|Có “from” và tên nước|from [A-Z]`,

`U Our free-time activities|Hoạt động lúc rảnh
W playing the violin|🎻|chơi vĩ cầm|I like playing the violin.|Tớ thích chơi vĩ cầm.
W surfing the internet|🌐|lướt mạng|He likes surfing the internet.|Bạn ấy thích lướt mạng.
W going for a walk|🚶|đi dạo|We like going for a walk.|Chúng tớ thích đi dạo.
W watering the flowers|🌷|tưới hoa|She likes watering the flowers.|Bạn ấy thích tưới hoa.
P Hỏi thích làm gì khi rảnh|What do you *like doing* in your free time?;;I like + động từ đuôi *-ing*.|free time là thời gian rảnh. Sau like dùng động từ đuôi -ing: like playing, like going.
Q What do you like doing in your free time?|Bạn thích làm gì khi rảnh?|I like playing the violin.|Tớ thích chơi vĩ cầm.
Q What do you like doing after school?|Bạn thích làm gì sau giờ học?|I like watering the flowers.|Tớ thích tưới hoa.
Q What does Tom like doing?|Tom thích làm gì?|He likes surfing the internet.|Bạn ấy thích lướt mạng.
G I like ___ the violin.|playing|plays|played|Sau “like” dùng động từ đuôi -ing.
G What do you like ___ in your free time?|doing|does|did|Sau “like” dùng “doing”.
G He ___ going for a walk.|likes|like|liking|“He” đi với động từ thêm “s”.
G What do you like doing in your ___ time?|free|fun|friend|“free time” là “thời gian rảnh”.
G She likes ___ the internet.|surfing|surfs|surfed|Sau “likes” dùng động từ đuôi -ing.
A What do you like doing in your free time?|Bạn thích làm gì khi rảnh?|I like … (…ing)|i like \\w+ing
A Do you like surfing the internet?|Bạn có thích lướt mạng không?|Yes, I do. / No, I don't.|yes|no
D Emma|I'm bored, Huy. What can we do?|Tớ chán quá, Huy. Mình làm gì được nhỉ?
D Huy|What do you like doing in your free time?|Bạn thích làm gì khi rảnh?
D Emma|I like playing the violin. And you?|Tớ thích chơi vĩ cầm. Còn bạn?
D Huy|I like going for a walk.|Tớ thích đi dạo.
D Emma|Good idea! Let's go for a walk.|Ý hay đấy! Mình đi dạo đi.
DQ Cuối cùng hai bạn làm gì?|Đi dạo|Chơi vĩ cầm|Lướt mạng|Emma nói “Let's go for a walk.”
W always|💯|luôn luôn|I always do my homework.|Tớ luôn luôn làm bài tập.
W usually|📅|thường xuyên|I usually ride my bike on Sundays.|Tớ thường xuyên đạp xe vào Chủ nhật.
W often|🔁|hay, thường|We often play chess at the weekend.|Cuối tuần chúng tớ hay chơi cờ.
W sometimes|🎲|thỉnh thoảng|She sometimes watches TV.|Thỉnh thoảng bạn ấy xem ti vi.
P Hỏi làm gì vào cuối tuần|What do you do *at the weekend*?;;I *always* / *usually* / *often* / *sometimes* + động từ.|Từ nhiều đến ít: always, usually, often, sometimes. Các từ này đứng trước động từ chính.
Q What do you do at the weekend?|Bạn làm gì vào cuối tuần?|I often go for a walk.|Tớ hay đi dạo.
Q What do you do on Sundays?|Bạn làm gì vào Chủ nhật?|I usually ride my bike.|Tớ thường xuyên đạp xe.
Q What do you do in the evening?|Bạn làm gì vào buổi tối?|I always read a book.|Tớ luôn luôn đọc sách.
G What do you do ___ the weekend?|at|in|to|Nói “at the weekend”.
G Câu nào viết đúng?|I often play chess.|I play often chess.|Often I chess play.|“often” đứng trước động từ chính.
G Ngày nào em cũng làm bài tập. I ___ do my homework.|always|sometimes|never|Ngày nào cũng làm là “always”.
G Từ nào chỉ việc làm ít nhất?|sometimes|always|usually|sometimes là thỉnh thoảng.
G She usually ___ TV on Saturdays.|watches|watch|watching|“She” đi với động từ thêm “es”.
A What do you do at the weekend?|Bạn làm gì vào cuối tuần?|I usually … / I often …|i (always|usually|often|sometimes)? ?\\w+
A What do you always do in the evening?|Buổi tối bạn luôn làm gì?|I always …|i always \\w+
D Jack|What do you do at the weekend, Yuki?|Bạn làm gì vào cuối tuần, Yuki?
D Yuki|I usually help my mum in the garden.|Tớ thường xuyên giúp mẹ làm vườn.
D Jack|Do you watch films?|Bạn có xem phim không?
D Yuki|I sometimes watch films with my brother.|Thỉnh thoảng tớ xem phim với anh trai.
D Jack|I often play football on Saturdays.|Tớ hay chơi bóng đá vào thứ Bảy.
DQ Yuki thường xuyên làm gì vào cuối tuần?|Giúp mẹ làm vườn|Xem phim|Chơi bóng đá|Yuki nói “I usually help my mum in the garden.” Xem phim chỉ là thỉnh thoảng.
R Our class did a survey about free time. Most students like watching TV. Some like playing computer games. Many girls like reading, so they often go to the library. Some boys play football three times a week. My friends sometimes go skating at the weekend. I usually go for a walk with my dad. Our teacher says too much screen time is not good for our eyes. Let's go out and play together!
RQ Đa số các bạn thích làm gì?|Xem ti vi|Đọc sách|Trượt patin|“Most students like watching TV.”
RQ Các bạn trai chơi bóng đá mấy lần một tuần?|3 lần|2 lần|Hằng ngày|“three times a week”.
RQ Người viết thường xuyên làm gì?|Đi dạo với bố|Chơi bóng đá|Đến thư viện|“I usually go for a walk with my dad.”
RQ Cô giáo nói điều gì không tốt cho mắt?|Nhìn màn hình quá nhiều|Đọc sách|Đi dạo|“too much screen time is not good for our eyes”.
T Viết 2 câu: hai việc em thích làm khi rảnh.|2|In my free time, I like /I like |In my free time, I like drawing. I like playing chess, too.|Có “like” và từ đuôi -ing|like \\w+ing
T Viết 2 câu về cuối tuần, có dùng usually và sometimes.|2|I usually /I sometimes |I usually help my mum. I sometimes watch films.|Có “usually” hoặc “sometimes”|(usually|sometimes)
T Viết 4 câu về thời gian rảnh của em.|4|In my free time, I like /I always /I often /I sometimes |In my free time, I like reading. I always read in the evening. I often play football. I sometimes go skating.|Có always, often hoặc sometimes|(always|usually|often|sometimes)`,

`U My future job|Nghề nghiệp tương lai
W firefighter|👩‍🚒|lính cứu hỏa|I'd like to be a firefighter.|Tớ muốn làm lính cứu hỏa.
W gardener|🌻|người làm vườn|My grandfather is a gardener.|Ông tớ là người làm vườn.
W reporter|🎤|phóng viên|She would like to be a reporter.|Bạn ấy muốn làm phóng viên.
W writer|✍️|nhà văn|He would like to be a writer.|Bạn ấy muốn làm nhà văn.
P Hỏi muốn làm nghề gì|What *would* you *like to be* in the future?;;*I'd like to be* + a / an + nghề.|I'd like = I would like, nghĩa là tớ muốn. in the future là trong tương lai.
Q What would you like to be in the future?|Tương lai bạn muốn làm nghề gì?|I'd like to be a firefighter.|Tớ muốn làm lính cứu hỏa.
Q What would you like to be, Hoa?|Bạn muốn làm nghề gì, Hoa?|I'd like to be a writer.|Tớ muốn làm nhà văn.
Q What would he like to be?|Bạn ấy muốn làm nghề gì?|He'd like to be a reporter.|Bạn ấy muốn làm phóng viên.
G What ___ you like to be in the future?|would|do|are|Cả cụm là “would you like to be”.
G I'd like ___ a writer.|to be|be|being|Sau “would like” là “to” rồi đến động từ.
G I'd like = ?|I would like|I do like|I did like|'d ở đây là “would” viết tắt.
G What would you like to be in the future?|I'd like to be a gardener.|I like gardens.|I'm in Class 5A.|Câu hỏi hỏi nghề em muốn làm.
G Người dập lửa là ___.|a firefighter|a writer|a reporter|firefighter là lính cứu hỏa.
A What would you like to be in the future?|Tương lai bạn muốn làm nghề gì?|I'd like to be a …|(i would like to be|i want to be) \\w+
A What would your best friend like to be?|Bạn thân của bạn muốn làm nghề gì?|He'd like to be … / She'd like to be …|(would like|wants?) to be \\w+
D Miss Lan|Today we talk about jobs. Hoa, what would you like to be?|Hôm nay chúng ta nói về nghề nghiệp. Hoa, em muốn làm nghề gì?
D Hoa|I'd like to be a writer.|Em muốn làm nhà văn ạ.
D Miss Lan|That's great! What about you, Tom?|Tuyệt quá! Còn em, Tom?
D Tom|I'd like to be a firefighter like my dad.|Em muốn làm lính cứu hỏa như bố em.
D Miss Lan|Very good! Study hard, everyone.|Giỏi lắm! Cả lớp cố gắng học nhé.
DQ Bố của Tom làm nghề gì?|Lính cứu hỏa|Nhà văn|Giáo viên|Tom nói “a firefighter like my dad”: như bố em.
W grow flowers|🌹|trồng hoa|Gardeners grow flowers.|Người làm vườn trồng hoa.
W report the news|📺|đưa tin tức|Reporters report the news.|Phóng viên đưa tin tức.
W teach children|👩‍🏫|dạy trẻ em|I'd like to teach children.|Tớ muốn dạy trẻ em.
W write stories|📖|viết truyện|Writers write stories.|Nhà văn viết truyện.
P Hỏi lý do chọn nghề|*Why* would you like to be a / an + nghề?;;*Because* I'd like *to* + động từ.|Hỏi Why thì trả lời Because. Sau would like là to và động từ giữ nguyên.
Q Why would you like to be a teacher?|Vì sao bạn muốn làm giáo viên?|Because I'd like to teach children.|Vì tớ muốn dạy trẻ em.
Q Why would you like to be a writer?|Vì sao bạn muốn làm nhà văn?|Because I'd like to write stories.|Vì tớ muốn viết truyện.
Q Why would you like to be a gardener?|Vì sao bạn muốn làm người làm vườn?|Because I'd like to grow flowers.|Vì tớ muốn trồng hoa.
G Why would you like to be a teacher? – ___ I'd like to teach children.|Because|So|But|Trả lời “Why” bằng “Because”.
G I'd like to ___ stories.|write|writing|writes|Sau “to” động từ giữ nguyên.
G ___ would you like to be a reporter?|Why|Who|When|Hỏi lý do dùng “Why”.
G I'd like to be a gardener because I'd like to ___.|grow flowers|teach children|report the news|gardener là người làm vườn, trồng hoa.
G Why would you like to be a reporter?|Because I'd like to report the news.|Yes, I would.|I'd like to be a writer.|“Why” hỏi lý do.
A Why would you like to be a teacher?|Vì sao bạn muốn làm giáo viên?|Because I'd like to …|(because|i would like to|i (like|love|want)) ?\\w*
A What job do you like? Why?|Bạn thích nghề gì? Vì sao?|I like … because …|because
D Huy|What would you like to be in the future, Emma?|Tương lai bạn muốn làm gì, Emma?
D Emma|I'd like to be a reporter.|Tớ muốn làm phóng viên.
D Huy|Why would you like to be a reporter?|Vì sao bạn muốn làm phóng viên?
D Emma|Because I'd like to report the news on TV.|Vì tớ muốn đưa tin tức trên ti vi.
D Huy|I'd like to be a teacher. I love children.|Tớ muốn làm giáo viên. Tớ yêu trẻ em.
DQ Vì sao Emma muốn làm phóng viên?|Để đưa tin trên ti vi|Để dạy trẻ em|Để viết truyện|Emma nói “Because I'd like to report the news on TV.”
R Today our teacher asked about our future jobs. Minh would like to be a firefighter because he wants to save people. Hoa would like to be a writer. She loves writing stories for children. Tuan would like to be a pilot. He wants to fly around the world. Lan would like to be a teacher like her mum. I would like to be an architect because I love drawing houses. Every dream is good. We need to study hard.
RQ Vì sao Minh muốn làm lính cứu hỏa?|Để cứu người|Để bay khắp thế giới|Để vẽ nhà|“because he wants to save people”: save là cứu.
RQ Tuấn muốn làm nghề gì?|Phi công|Nhà văn|Giáo viên|“Tuan would like to be a pilot.”
RQ Mẹ của Lan làm nghề gì?|Giáo viên|Bác sĩ|Kiến trúc sư|“a teacher like her mum”: giáo viên như mẹ bạn ấy.
RQ Người viết thích làm gì?|Vẽ nhà|Viết truyện|Bay|“I love drawing houses”.
T Viết 2 câu: hỏi bạn muốn làm nghề gì và trả lời.|2|What would you like to be in the future? /I'd like to be a |What would you like to be in the future? I'd like to be a gardener.|Có “like to be”|like to be
T Viết 2 câu: nghề em muốn làm và lý do.|2|I'd like to be a /Because I'd like to |I'd like to be a teacher. I like this job because I'd like to teach children.|Có “because”|[Bb]ecause
T Viết 4 câu về nghề nghiệp tương lai của em.|4|I'd like to be a /I'd like to /because /I will study hard. |I'd like to be a writer. I like this job because I love books. I'd like to write stories for children. I will study hard.|Có “I'd like to be”|I('d| would) like to be`,

`U Our school rooms|Các phòng ở trường
W library|📚|thư viện|The library is on the first floor.|Thư viện ở tầng một.
W computer room|💻|phòng máy tính|Where's the computer room?|Phòng máy tính ở đâu?
W music room|🎼|phòng âm nhạc|The music room is on the second floor.|Phòng âm nhạc ở tầng hai.
W ground floor|⬇️|tầng trệt|My class is on the ground floor.|Lớp tớ ở tầng trệt.
P Hỏi phòng ở tầng mấy|*Where's* the + phòng?;;It's *on the* + tầng.|Trước tầng dùng on. Theo cách nói của người Anh, ground floor là tầng trệt, first floor là tầng ngay trên tầng trệt.
Q Where's the library?|Thư viện ở đâu?|It's on the first floor.|Nó ở tầng một (trên tầng trệt).
Q Where's the music room?|Phòng âm nhạc ở đâu?|It's on the second floor.|Nó ở tầng hai.
Q Where's your classroom?|Phòng học của bạn ở đâu?|It's on the ground floor.|Nó ở tầng trệt.
G It's ___ the first floor.|on|in|at|Trước tầng dùng “on”.
G ___ the computer room?|Where's|What's|Who's|Hỏi ở đâu dùng “Where's”.
G Tầng ngay trên “ground floor” là ___.|first floor|second floor|third floor|Kiểu Anh: ground floor, first floor, second floor.
G Where's the library?|It's on the second floor.|It's big.|It's two floors.|Câu hỏi hỏi vị trí.
G Nơi mượn sách là ___.|the library|the music room|the canteen|library là thư viện.
A Where's your classroom?|Phòng học của bạn ở đâu?|It's on the … floor.|floor
A Is there a library at your school?|Trường bạn có thư viện không?|Yes, there is. / No, there isn't.|yes|no
D Tom|Hi, Hoa. I'm new here. Where's Class 5B?|Chào Hoa. Tớ mới đến. Lớp 5B ở đâu?
D Hoa|It's on the first floor.|Ở tầng một.
D Tom|And where's the library?|Thế thư viện ở đâu?
D Hoa|It's on the ground floor, next to the canteen.|Ở tầng trệt, cạnh nhà ăn.
D Tom|Thanks. I want to borrow a book.|Cảm ơn. Tớ muốn mượn một quyển sách.
DQ Thư viện ở đâu?|Tầng trệt, cạnh nhà ăn|Tầng một|Tầng hai|Hoa nói “on the ground floor, next to the canteen”.
W go upstairs|⬆️|đi lên tầng trên|You can go upstairs.|Bạn có thể đi lên tầng trên.
W go downstairs|⬇️|đi xuống tầng dưới|Let's go downstairs.|Chúng mình đi xuống tầng dưới đi.
W go along|➡️|đi dọc theo|We go along the corridor.|Chúng tớ đi dọc theo hành lang.
W go past|🚸|đi qua|You go past the art room.|Bạn đi qua phòng Mỹ thuật.
P Hỏi đường trong trường|*Could you tell me the way to* the + phòng, please?;;*Go* upstairs / downstairs / along … / past …|Could you … please? là cách hỏi lịch sự. Câu chỉ đường bắt đầu bằng động từ.
Q Could you tell me the way to the library, please?|Bạn chỉ giúp tớ đường đến thư viện được không?|Go upstairs and turn left.|Đi lên tầng rồi rẽ trái.
Q Could you tell me the way to the art room, please?|Bạn chỉ giúp tớ đường đến phòng Mỹ thuật được không?|Go along the corridor.|Đi dọc theo hành lang.
Q Could you tell me the way to the canteen, please?|Bạn chỉ giúp tớ đường đến nhà ăn được không?|Go downstairs and turn right.|Đi xuống tầng rồi rẽ phải.
G Could you tell me the ___ to the library, please?|way|street|floor|“the way to” là “đường đến”.
G ___ you tell me the way to the art room, please?|Could|Are|Do|Hỏi lịch sự dùng “Could you”.
G Go ___ the corridor.|along|under|up|“go along the corridor” là “đi dọc theo hành lang”.
G Trái nghĩa với “upstairs” là ___.|downstairs|upside|floor|up là lên, down là xuống.
G Could you tell me the way to the canteen, please?|Go past the library and turn left.|Yes, I could.|It's lunchtime.|Bạn hỏi đường nên em chỉ đường.
A Could you tell me the way to your classroom, please?|Bạn chỉ giúp tớ đường đến lớp bạn được không?|Go … and turn …|(go|turn|it is) \\w+
A Could you tell me the way to the library, please?|Bạn chỉ giúp tớ đường đến thư viện được không?|Go … and turn …|(go|turn|it is) \\w+
D Yuki|Excuse me. Could you tell me the way to the music room, please?|Xin lỗi. Bạn chỉ giúp tớ đường đến phòng âm nhạc được không?
D Huy|Sure. Go upstairs and turn right.|Được chứ. Đi lên tầng rồi rẽ phải.
D Yuki|Go upstairs and turn right. And then?|Lên tầng, rẽ phải. Rồi sao nữa?
D Huy|Go past the library. It's on the left.|Đi qua thư viện. Nó ở bên trái.
D Yuki|Thank you so much!|Cảm ơn bạn nhiều!
DQ Phòng âm nhạc ở đâu?|Trên tầng, qua thư viện, bên trái|Dưới tầng, bên phải|Cạnh nhà ăn|“Go upstairs … Go past the library. It's on the left.”
R Last week, some students visited our school. I was their guide. Our school has three floors. The classrooms are on the ground floor and the first floor. The library is on the second floor, next to the computer room. The art room is on the first floor, at the end of the corridor. I also showed them the music room and the canteen. They liked our school garden best. I felt very proud.
RQ Trường có mấy tầng?|3 tầng|2 tầng|4 tầng|“Our school has three floors.”
RQ Thư viện ở cạnh phòng nào?|Phòng máy tính|Phòng Mỹ thuật|Phòng âm nhạc|“next to the computer room”.
RQ Phòng Mỹ thuật ở đâu?|Tầng một, cuối hành lang|Tầng trệt|Tầng hai|“on the first floor, at the end of the corridor”.
RQ Các bạn thích nơi nào nhất?|Vườn trường|Thư viện|Nhà ăn|“They liked our school garden best.”
T Viết 2 câu: hỏi thư viện ở đâu và trả lời.|2|Where's the library? /It's on the |Where's the library? It's on the first floor.|Có “on the … floor”|on the \\w+ floor
T Viết 2 câu: hỏi đường lịch sự và chỉ đường trong trường.|2|Could you tell me the way to the /please? /Go |Could you tell me the way to the art room, please? Go upstairs and turn left.|Có “Could you tell me the way”|Could you tell me the way
T Viết 4 câu tả các phòng ở trường em.|4|Our school has /My classroom is on the /The library is on the /The computer room is |Our school has two floors. My classroom is on the ground floor. The library is on the first floor. The computer room is next to the library.|Có “on the … floor”|on the \\w+ floor`,

`U Our favourite school activities|Hoạt động yêu thích ở trường
W doing projects|📋|làm dự án|She likes doing projects.|Bạn ấy thích làm dự án.
W playing games|🎲|chơi trò chơi|He likes playing games.|Bạn ấy thích chơi trò chơi.
W reading books|📖|đọc sách|Mai likes reading books.|Mai thích đọc sách.
W solving maths problems|🧮|giải toán|Huy likes solving maths problems.|Huy thích giải toán.
P Hỏi bạn ấy thích hoạt động nào|What *school activity* does he / she *like*?;;He / She *likes* + động từ đuôi *-ing*.|Câu hỏi có does thì like giữ nguyên. Câu trả lời dùng likes. solve bỏ e: solving.
Q What school activity does she like?|Bạn ấy (bạn gái) thích hoạt động nào ở trường?|She likes reading books.|Bạn ấy thích đọc sách.
Q What school activity does he like?|Bạn ấy (bạn trai) thích hoạt động nào ở trường?|He likes playing games.|Bạn ấy thích chơi trò chơi.
Q What school activity does Hoa like?|Hoa thích hoạt động nào ở trường?|She likes doing projects.|Bạn ấy thích làm dự án.
G What school activity ___ she like?|does|do|is|“she” đi với “does”.
G He likes ___ maths problems.|solving|solve|solveing|solve bỏ chữ e rồi thêm -ing.
G What school activity does he ___?|like|likes|liking|Có “does” rồi thì động từ giữ nguyên.
G She ___ reading books.|likes|like|is like|“She” đi với động từ thêm “s”.
G What school activity does she like?|She likes doing projects.|She's clever.|She's at school.|Câu hỏi hỏi hoạt động yêu thích.
A What school activity do you like?|Bạn thích hoạt động nào ở trường?|I like … (…ing)|i like \\w+
A What school activity does your best friend like?|Bạn thân của bạn thích hoạt động nào?|He likes … / She likes …|(he|she) likes \\w+
D Jack|Is that your sister, Emma?|Kia là em gái bạn à, Emma?
D Emma|Yes. She's in Class 3A.|Ừ. Em ấy học lớp 3A.
D Jack|What school activity does she like?|Em ấy thích hoạt động nào ở trường?
D Emma|She likes playing games with her friends.|Em ấy thích chơi trò chơi với các bạn.
D Jack|I like solving maths problems.|Tớ thì thích giải toán.
DQ Em gái Emma thích gì?|Chơi trò chơi|Giải toán|Đọc sách|Emma nói “She likes playing games with her friends.” Giải toán là Jack.
W fun|🎉|vui|This game is fun.|Trò chơi này vui.
W interesting|💡|thú vị|The book is interesting.|Quyển sách này thú vị.
W useful|🧰|có ích|Maths is useful.|Môn Toán có ích.
W group work|👥|làm việc nhóm|It's good for group work.|Nó tốt cho việc học nhóm.
P Hỏi vì sao thích|*Why* does he / she like + động từ đuôi -ing?;;*Because* he / she *thinks it's* + tính từ.|thinks có chữ s vì đi với he, she. think là nghĩ rằng.
Q Why does he like playing games?|Vì sao bạn ấy thích chơi trò chơi?|Because he thinks it's fun.|Vì bạn ấy nghĩ nó vui.
Q Why does she like reading books?|Vì sao bạn ấy thích đọc sách?|Because she thinks it's interesting.|Vì bạn ấy nghĩ nó thú vị.
Q Why does she like doing projects?|Vì sao bạn ấy thích làm dự án?|Because she thinks it's good for group work.|Vì bạn ấy nghĩ nó tốt cho việc học nhóm.
G Because he ___ it's fun.|thinks|think|thinking|“he” đi với động từ thêm “s”.
G Why ___ she like reading books?|does|do|is|“she” đi với “does”.
G Why does he like solving maths problems? – ___ he thinks it's useful.|Because|But|And|Trả lời “Why” bằng “Because”.
G Because she thinks ___ interesting.|it's|it|is|“it's” là “nó thì”, đủ chủ ngữ và động từ.
G Why does she like playing games?|Because she thinks it's fun.|Yes, she does.|She likes playing games.|“Why” hỏi lý do.
A Why do you like school?|Vì sao bạn thích trường học?|Because I think it's …|(because|i think|it is) ?\\w*
A Why do you like reading books?|Vì sao bạn thích đọc sách?|Because I think it's …|(because|i think|it is) ?\\w*
D Hoa|What school activity does Huy like?|Huy thích hoạt động nào ở trường?
D Tom|He likes doing projects.|Bạn ấy thích làm dự án.
D Hoa|Why does he like doing projects?|Vì sao bạn ấy thích làm dự án?
D Tom|Because he thinks it's good for group work.|Vì bạn ấy nghĩ nó tốt cho việc học nhóm.
D Hoa|I like it, too. It's very useful.|Tớ cũng thích. Nó rất có ích.
DQ Vì sao Huy thích làm dự án?|Vì tốt cho việc học nhóm|Vì dễ|Vì được chơi|Tom nói “he thinks it's good for group work”.
R There are many activities at my school. My favourite activity is reading in the library. Every Thursday, I borrow a new book. I like adventure stories best. My friend Mai likes acting in the drama club. She thinks it's fun. Nam likes planting trees in the school garden. He thinks it's useful. Books take me to amazing places. I learn many new words, too. School activities make school fun.
RQ Người viết thích hoạt động nào nhất?|Đọc sách ở thư viện|Diễn kịch|Trồng cây|“My favourite activity is reading in the library.”
RQ Người viết mượn sách vào thứ mấy?|Thứ Năm|Thứ Ba|Thứ Sáu|“Every Thursday, I borrow a new book.”
RQ Vì sao Mai thích diễn kịch?|Vì thấy vui|Vì thấy có ích|Vì dễ|“She thinks it's fun.”
RQ Nam làm gì ở vườn trường?|Trồng cây|Đọc sách|Tưới hoa|“Nam likes planting trees in the school garden.”
T Viết 2 câu: hỏi một bạn thích hoạt động nào và trả lời.|2|What school activity does /like? /She likes /He likes |What school activity does Hoa like? She likes reading books.|Có “likes” và từ đuôi -ing|likes \\w+ing
T Viết 2 câu: hỏi vì sao bạn ấy thích và trả lời.|2|Why does she like /Why does he like /Because she thinks it's /Because he thinks it's |Why does he like playing games? Because he thinks it's fun.|Có “thinks it's”|thinks it('s| is)
T Viết 4 câu về hoạt động em và bạn em thích ở trường.|4|I like /I think it's /My friend likes /He thinks it's /She thinks it's |I like solving maths problems. I think it's useful. My friend likes playing games. She thinks it's fun.|Có “think it's” hoặc “thinks it's”|thinks? it('s| is)`,

`U In our classroom|Trong lớp học
W crayons|🖍️|những cây bút sáp màu|Where are the crayons?|Những cây bút sáp màu ở đâu?
W above|⬆️|ở phía trên|The clock is above the board.|Đồng hồ ở phía trên cái bảng.
W beside|👭|ở bên cạnh|The bin is beside the door.|Thùng rác ở bên cạnh cửa.
W under|⬇️|ở dưới|The bag is under the desk.|Cái cặp ở dưới bàn.
P Hỏi vị trí đồ vật|*Where are* the + đồ vật thêm s?;;*They're* above / beside / in front of / under …|Nhiều đồ vật dùng are và They're. in front of là ở phía trước.
Q Where are the crayons?|Những cây bút sáp màu ở đâu?|They're beside the books.|Chúng ở bên cạnh những quyển sách.
Q Where are the pictures?|Những bức tranh ở đâu?|They're above the board.|Chúng ở phía trên cái bảng.
Q Where are the school bags?|Những cái cặp ở đâu?|They're under the desks.|Chúng ở dưới bàn.
G Where ___ the crayons?|are|is|do|“the crayons” là nhiều nên dùng “are”.
G Where are the books? – ___ on the desk.|They're|It's|She's|Nhiều quyển sách nên dùng “They're”.
G Cái cặp nằm bên dưới bàn. It's ___ the desk.|under|above|beside|under là ở dưới.
G Trái nghĩa với “above” là ___.|under|beside|in front of|above là phía trên, under là phía dưới.
G The teacher is in front ___ the board.|of|to|at|Cả cụm là “in front of”.
A Where are your books?|Sách của bạn ở đâu?|They're …|they are (on|in|under|beside|above|next to|behind|near|at)
A Where are your shoes?|Giày của bạn ở đâu?|They're …|they are (on|in|under|beside|above|next to|behind|near|at)
D Miss Lan|Our classroom is messy. Let's tidy up.|Lớp mình bừa bộn quá. Cùng dọn nào.
D Huy|Where are the crayons, Miss Lan?|Bút sáp màu ở đâu ạ, cô Lan?
D Miss Lan|They're under your desk.|Chúng ở dưới bàn em đấy.
D Huy|Oh, I see them. And where are the books?|À, em thấy rồi. Còn sách ở đâu ạ?
D Miss Lan|They're beside the window.|Chúng ở cạnh cửa sổ.
DQ Bút sáp màu ở đâu?|Dưới bàn của Huy|Cạnh cửa sổ|Trên bảng|Cô nói “They're under your desk.” Cạnh cửa sổ là sách.
W glue stick|🧴|thỏi keo dán|This is my glue stick.|Đây là thỏi keo của tớ.
W pencil sharpener|✏️|cái gọt bút chì|Whose pencil sharpener is this?|Cái gọt bút chì này của ai?
W set square|📐|cái ê-ke|I have a set square.|Tớ có một cái ê-ke.
W pencil case|👝|hộp bút|Her pencil case is pink.|Hộp bút của bạn ấy màu hồng.
P Hỏi đồ vật của ai|*Whose* + đồ vật + *is this*?;;It's + tên + *'s*.|Thêm 's sau tên để nói của ai: Mai's là của Mai. Whose là của ai, khác với Who's là ai.
Q Whose set square is this?|Cái ê-ke này của ai?|It's Huy's.|Của Huy.
Q Whose glue stick is this?|Thỏi keo này của ai?|It's Mai's glue stick.|Đó là thỏi keo của Mai.
Q Whose pencil sharpener is this?|Cái gọt bút chì này của ai?|It's my sister's.|Của chị tớ.
G ___ set square is this?|Whose|Who's|Who|Hỏi “của ai” dùng “Whose”.
G It's ___. (của Nam)|Nam's|Nams|Nam|Thêm 's sau tên để nói “của”.
G Whose glue stick is this?|It's Hoa's.|It's a glue stick.|She's Hoa.|Câu hỏi hỏi của ai.
G Whose book ___ this?|is|are|does|Một quyển sách nên dùng “is”.
G Dụng cụ để vẽ góc vuông là ___.|a set square|a glue stick|a pencil case|set square là cái ê-ke.
A Whose pen is this? (em cầm một cái bút)|Cái bút này của ai?|It's my … / It's …'s.|it is \\w+
A What's in your pencil case?|Trong hộp bút của bạn có gì?|A pen, a pencil, …|(pens?|pencils?|rulers?|erasers?|rubbers?|sharpener)
D Emma|Look! There's a set square on the floor.|Nhìn kìa! Có cái ê-ke trên sàn.
D Tom|Whose set square is this?|Cái ê-ke này của ai nhỉ?
D Emma|Is it Huy's?|Của Huy à?
D Tom|No, Huy's set square is blue. This is yellow.|Không, ê-ke của Huy màu xanh. Cái này màu vàng.
D Emma|Oh, it's Yuki's!|À, của Yuki!
DQ Cái ê-ke trên sàn của ai?|Yuki|Huy|Emma|Emma nói “Oh, it's Yuki's!”
R Last month, our classroom was messy. Books were on the floor and rubbish was under the desks. Now every student has a job. Lan puts the books on the shelf. Nam puts the crayons in the boxes. Mai cleans the board. I check under the desks. The map is on the wall, beside the window. Everything is in the right place. Our teacher says our classroom is the tidiest in the school.
RQ Tháng trước lớp học thế nào?|Bừa bộn|Gọn gàng|Mới|“our classroom was messy”: messy là bừa bộn.
RQ Ai lau bảng?|Mai|Lan|Nam|“Mai cleans the board.”
RQ Bản đồ ở đâu?|Trên tường, cạnh cửa sổ|Trên giá sách|Dưới bàn|“The map is on the wall, beside the window.”
RQ Cô giáo nói gì về lớp?|Gọn gàng nhất trường|To nhất trường|Ồn ào nhất trường|“the tidiest in the school”.
T Viết 2 câu: hỏi những quyển sách ở đâu và trả lời.|2|Where are the books? /They're |Where are the books? They're beside the computer.|Có “They're”|They('re| are)
T Viết 2 câu: hỏi một đồ vật của ai và trả lời.|2|Whose /is this? /It's |Whose pencil case is this? It's Hoa's.|Có “Whose”|Whose
T Viết 4 câu tả lớp học của em.|4|My classroom is /The board is /The books are /They're /There is |My classroom is big. The board is on the wall. The books are on the shelf. There is a map beside the window.|Có từ chỉ vị trí|(above|beside|under|in front of|next to|behind|on the|in the)`,

`U Our outdoor activities|Hoạt động ngoài trời
W aquarium|🐠|thủy cung|We were at the aquarium yesterday.|Hôm qua chúng tớ ở thủy cung.
W campsite|🏕️|khu cắm trại|Were you at the campsite?|Các bạn có ở khu cắm trại không?
W funfair|🎡|hội chợ vui chơi|The funfair was great.|Hội chợ vui chơi rất tuyệt.
W theatre|🎭|nhà hát|They were at the theatre.|Họ đã ở nhà hát.
P Hỏi hôm qua có ở đó không|*Were you* at the + nơi + *yesterday*?;;Yes, we *were*. / No, we *weren't*.|we, you, they đi với were. weren't = were not. yesterday là hôm qua.
Q Were you at the campsite yesterday?|Hôm qua các bạn ở khu cắm trại phải không?|Yes, we were.|Đúng vậy.
Q Were you at the aquarium yesterday?|Hôm qua các bạn ở thủy cung phải không?|No, we weren't. We were at the funfair.|Không. Chúng tớ ở hội chợ vui chơi.
Q Were you at the theatre last Sunday?|Chủ nhật trước các bạn ở nhà hát phải không?|Yes, we were. It was great.|Đúng vậy. Tuyệt lắm.
G ___ you at the funfair yesterday?|Were|Was|Are|“you” đi với “were” khi nói việc hôm qua.
G Were you at the theatre? – No, we ___.|weren't|were|wasn't|Trả lời “No” với “we” dùng “weren't”.
G We ___ at the aquarium yesterday.|were|was|are|“We” đi với “were” khi nói việc hôm qua.
G Were you at the campsite yesterday?|Yes, we were.|Yes, we are.|Yes, we did.|Hỏi bằng “Were” thì trả lời bằng “were”.
G Nơi xem cá là ___.|the aquarium|the theatre|the funfair|aquarium là thủy cung.
A Were you at school yesterday?|Hôm qua bạn có ở trường không?|Yes, I was. / No, I wasn't.|yes|no
A Where were you last Sunday?|Chủ nhật trước bạn ở đâu?|I was at …|(i was|we were|at|in) \\w+
D Yuki|Hi, Huy. Were you at home yesterday?|Chào Huy. Hôm qua bạn có ở nhà không?
D Huy|No, I wasn't. I was out with Tom.|Không. Tớ đi chơi với Tom.
D Yuki|Were you at the funfair?|Các bạn ở hội chợ vui chơi à?
D Huy|No, we weren't. We were at the aquarium.|Không. Chúng tớ ở thủy cung.
D Yuki|Oh, I love fish!|Ôi, tớ thích cá lắm!
DQ Hôm qua Huy và Tom ở đâu?|Thủy cung|Hội chợ vui chơi|Ở nhà|Huy nói “We were at the aquarium.”
W played chess|♟️|đã chơi cờ|We played chess after lunch.|Chúng tớ đã chơi cờ sau bữa trưa.
W listened to music|🎧|đã nghe nhạc|I listened to music last night.|Tối qua tớ đã nghe nhạc.
W watched the fish|🐟|đã ngắm cá|They watched the fish for an hour.|Họ đã ngắm cá một tiếng.
W danced around the campfire|🔥|đã nhảy múa quanh lửa trại|We danced around the campfire.|Chúng tớ đã nhảy múa quanh lửa trại.
P Hỏi hôm qua đã làm gì|What *did* you *do* yesterday?;;We + động từ thêm *-ed*.|Việc đã qua: play → played, watch → watched, listen → listened. dance có sẵn e nên chỉ thêm d: danced.
Q What did you do yesterday?|Hôm qua các bạn đã làm gì?|We played chess.|Chúng tớ đã chơi cờ.
Q What did you do at the aquarium?|Các bạn đã làm gì ở thủy cung?|We watched the fish.|Chúng tớ đã ngắm cá.
Q What did you do at the campsite?|Các bạn đã làm gì ở khu cắm trại?|We danced around the campfire.|Chúng tớ đã nhảy múa quanh lửa trại.
G What ___ you do yesterday?|did|do|does|“yesterday” là việc đã qua nên dùng “did”.
G We ___ chess yesterday.|played|play|playing|Việc hôm qua: thêm “ed”.
G What did you ___ at the campsite?|do|did|done|Có “did” rồi thì động từ giữ nguyên.
G dance → ?|danced|danceed|dancing|dance có sẵn chữ e, chỉ thêm d.
G What did you do yesterday?|I listened to music.|I listen to music every day.|I'm listening to music.|Hỏi việc hôm qua nên trả lời “listened”.
A What did you do yesterday?|Hôm qua bạn đã làm gì?|I … (played, watched, …)|i \\w+
A What did you do last Sunday?|Chủ nhật trước bạn đã làm gì?|I … (played, watched, …)|i \\w+
D Tom|You look happy, Hoa.|Trông bạn vui thế, Hoa.
D Hoa|Yes! We were at the campsite yesterday.|Ừ! Hôm qua chúng tớ ở khu cắm trại.
D Tom|What did you do there?|Các bạn đã làm gì ở đó?
D Hoa|We played chess and listened to music.|Chúng tớ đã chơi cờ và nghe nhạc.
D Tom|Did you have a campfire?|Có lửa trại không?
D Hoa|Yes. We danced around it in the evening.|Có. Buổi tối chúng tớ nhảy múa quanh lửa.
DQ Buổi tối Hoa và các bạn làm gì?|Nhảy múa quanh lửa trại|Chơi cờ|Ngắm cá|Hoa nói “We danced around it in the evening.”
R Last Sunday, our class was in Thong Nhat Park. It was a sunny day. In the morning, we played badminton on the grass. Some boys listened to music. Then we had a picnic under the trees. After lunch, we walked around the lake. The girls danced and we watched them. Before we left, we picked up all our rubbish. The park was clean. We were tired but happy.
RQ Buổi sáng các bạn làm gì?|Chơi cầu lông|Đi dạo quanh hồ|Dọn rác|“In the morning, we played badminton”.
RQ Các bạn ăn trưa ở đâu?|Dưới những cái cây|Ở nhà hàng|Cạnh hồ|“we had a picnic under the trees”.
RQ Trước khi về các bạn làm gì?|Nhặt hết rác|Nhảy múa|Nghe nhạc|“Before we left, we picked up all our rubbish.”
RQ Cuối ngày các bạn thấy thế nào?|Mệt nhưng vui|Buồn|Chán|“We were tired but happy.”
T Viết 2 câu: hôm qua em ở đâu và làm gì.|2|I was at /I played /I watched |I was at home yesterday. I watched TV.|Có động từ thêm -ed|\\w+ed\\b
T Viết 2 câu: hỏi bạn hôm qua đã làm gì và trả lời.|2|What did you do yesterday? /We |What did you do yesterday? We played chess.|Có “did”|\\bdid\\b
T Viết 4 câu về một ngày đi chơi với lớp.|4|Last Sunday, we were at /We played /We listened /It was |Last Sunday, we were at the campsite. We played games. We listened to music. It was a great day.|Có “were” và động từ thêm -ed|were[\\s\\S]*\\w+ed\\b`,

`U Our school trip|Chuyến tham quan của trường
W pagoda|🛕|ngôi chùa|They went to Bai Dinh Pagoda.|Họ đã đi chùa Bái Đính.
W hills|⛰️|những ngọn đồi|We went to Ba Na Hills.|Chúng tớ đã đi Bà Nà Hills.
W lake|🏞️|cái hồ|She went to Hoan Kiem Lake.|Bạn ấy đã đi Hồ Hoàn Kiếm.
W theme park|🎢|công viên giải trí|They went to the theme park.|Họ đã đi công viên giải trí.
P Hỏi có đi đến đó không|*Did* they *go* to + nơi?;;Yes, they *did*. / No, they *didn't*.|Có did thì động từ về dạng gốc: Did they go? Câu kể dùng went: They went there. didn't = did not.
Q Did they go to Ba Na Hills?|Các bạn ấy có đi Bà Nà Hills không?|Yes, they did.|Có.
Q Did they go to Hoan Kiem Lake?|Các bạn ấy có đi Hồ Hoàn Kiếm không?|No, they didn't.|Không.
Q Did Hoa go to the theme park?|Hoa có đi công viên giải trí không?|Yes, she did. She went with her dad.|Có. Bạn ấy đi với bố.
G ___ they go to the pagoda?|Did|Were|Are|Câu có động từ “go” và nói việc đã qua nên dùng “Did”.
G Did they ___ to Ba Na Hills?|go|went|going|Có “Did” rồi thì động từ về dạng gốc: go.
G Did they go to the theme park? – No, they ___.|didn't|don't|weren't|Hỏi bằng “Did” thì trả lời “didn't”.
G They ___ to the lake last week.|went|go|goed|Quá khứ của “go” là “went”.
G Did they go to Bai Dinh Pagoda?|Yes, they did.|Yes, they were.|Yes, they do.|Hỏi bằng “Did” thì trả lời bằng “did”.
A Did you go to school yesterday?|Hôm qua bạn có đi học không?|Yes, I did. / No, I didn't.|yes|no
A Did you go on a school trip last year?|Năm ngoái bạn có đi tham quan với trường không?|Yes, I did. / No, I didn't.|yes|no
D Emma|Where are your brother and sister, Huy?|Anh và chị bạn đâu, Huy?
D Huy|They're on a school trip.|Anh chị đi tham quan với trường.
D Emma|Did they go to Ba Na Hills?|Anh chị ấy đi Bà Nà Hills à?
D Huy|No, they didn't. They went to Bai Dinh Pagoda.|Không. Anh chị đi chùa Bái Đính.
D Emma|That's a beautiful place.|Chỗ đó đẹp lắm.
DQ Anh chị của Huy đi đâu?|Chùa Bái Đính|Bà Nà Hills|Hồ Hoàn Kiếm|Huy nói “They went to Bai Dinh Pagoda.”
W planted trees|🌳|đã trồng cây|They planted trees in the park.|Các bạn ấy đã trồng cây trong công viên.
W visited the buildings|🏛️|đã tham quan các tòa nhà|We visited the buildings in the morning.|Buổi sáng chúng tớ đã tham quan các tòa nhà.
W walked around the lake|🚶|đã đi bộ quanh hồ|They walked around the lake.|Họ đã đi bộ quanh hồ.
W played games|🤾|đã chơi trò chơi|We played games after lunch.|Chúng tớ đã chơi trò chơi sau bữa trưa.
P Hỏi đã làm gì ở đó|What *did* they *do* there?;;They + động từ *quá khứ*.|there là ở đó. Câu trả lời kể việc đã qua: planted, visited, walked, played, went.
Q What did they do there?|Các bạn ấy đã làm gì ở đó?|They planted trees.|Các bạn ấy đã trồng cây.
Q What did they do at the lake?|Các bạn ấy đã làm gì ở hồ?|They walked around the lake.|Các bạn ấy đã đi bộ quanh hồ.
Q What did they do at the university?|Các bạn ấy đã làm gì ở trường đại học?|They visited the buildings.|Các bạn ấy đã tham quan các tòa nhà.
G What did they ___ there?|do|did|does|Có “did” rồi thì động từ về dạng gốc.
G They ___ trees last week.|planted|plant|planting|“last week” là việc đã qua nên thêm “ed”.
G They didn't ___ the buildings.|visit|visited|visits|Sau “didn't” động từ về dạng gốc.
G What did they do at the park?|They played games.|They play games every day.|They're playing games.|Hỏi việc đã qua nên trả lời “played”.
G Câu nào viết đúng?|Did they walk around the lake?|Did they walked around the lake?|They did walked around the lake?|Có “Did” rồi thì dùng “walk”.
A What did you do on your last school trip?|Bạn đã làm gì trong chuyến tham quan gần nhất?|I … / We … (played, visited, …)|(i|we) \\w+
A What did you do last weekend?|Cuối tuần trước bạn đã làm gì?|I …|(i|we) \\w+
D Jack|Did your class go to Hoan Kiem Lake, Hoa?|Lớp bạn có đi Hồ Hoàn Kiếm không, Hoa?
D Hoa|Yes, we did. We went there on Friday.|Có. Chúng tớ đi hôm thứ Sáu.
D Jack|What did you do there?|Các bạn làm gì ở đó?
D Hoa|We walked around the lake and took photos.|Chúng tớ đi bộ quanh hồ và chụp ảnh.
D Jack|Did you eat ice cream?|Có ăn kem không?
D Hoa|Yes, of course!|Có chứ!
DQ Lớp Hoa không làm gì ở Hồ Hoàn Kiếm?|Trồng cây|Đi bộ|Ăn kem|Hoa kể đi bộ, chụp ảnh và ăn kem, không kể trồng cây.
R Last month, our class went to Cuc Phuong National Park in Ninh Binh. We left school at six in the morning. The trip took three hours. We walked in the forest and looked at the old trees. We visited a centre for monkeys. After lunch, we played games and planted some trees. I learnt a lot about animals. We didn't pick any flowers. Forests are very important, so we must protect them.
RQ Lớp đi tham quan ở đâu?|Vườn quốc gia Cúc Phương|Bà Nà Hills|Hồ Hoàn Kiếm|“our class went to Cuc Phuong National Park”.
RQ Chuyến đi mất bao lâu?|3 tiếng|6 tiếng|1 tiếng|“The trip took three hours.” Sáu là giờ xuất phát.
RQ Sau bữa trưa các bạn làm gì?|Chơi trò chơi và trồng cây|Ngủ|Hái hoa|“we played games and planted some trees”.
RQ Các bạn không làm gì?|Hái hoa|Đi bộ trong rừng|Ngắm cây cổ thụ|“We didn't pick any flowers.”
T Viết 2 câu: hỏi các bạn ấy có đi hồ không và trả lời.|2|Did they go to /Yes, they did. /No, they didn't. |Did they go to Hoan Kiem Lake? Yes, they did.|Có “Did they go”|Did they go
T Viết 2 câu: lớp em đã đi đâu và làm gì ở đó.|2|We went to /We |We went to Ba Na Hills. We played games.|Có “went”|\\bwent\\b
T Viết 4 câu về một chuyến tham quan của lớp em.|4|Last month, we went to /We visited /We played /It was |Last month, we went to the zoo. We visited the birds. We played games. It was fun.|Có “went”|\\bwent\\b`);
