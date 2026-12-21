/* NỘI DUNG LỚP 4, UNIT 1-10 (giáo viên sửa ở đây, các phần cách nhau bằng dấu | )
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
SPEC.push(`U My friends|Những người bạn của tớ
W Viet Nam|🇻🇳|nước Việt Nam|I'm from Viet Nam.|Tớ đến từ Việt Nam.
W Australia|🇦🇺|nước Úc|Tom is from Australia.|Tom đến từ nước Úc.
W Britain|🇬🇧|nước Anh|Emma is from Britain.|Emma đến từ nước Anh.
W Japan|🇯🇵|nước Nhật Bản|Yuki is from Japan.|Yuki đến từ Nhật Bản.
P Hỏi bạn đến từ đâu|Where *are you* from?;;*I'm from* + tên nước.|I'm = I am. Tên nước luôn viết hoa chữ cái đầu: Viet Nam, Japan.
Q Where are you from?|Bạn đến từ đâu?|I'm from Viet Nam.|Tớ đến từ Việt Nam.
Q Hi, Tom. Where are you from?|Chào Tom. Bạn đến từ đâu?|I'm from Australia.|Tớ đến từ nước Úc.
Q Nice to meet you. Where are you from?|Rất vui được gặp bạn. Bạn đến từ đâu?|I'm from Japan.|Tớ đến từ Nhật Bản.
G Where ___ you from?|are|is|am|“you” luôn đi với “are”.
G I'm ___ Viet Nam.|from|to|at|“be from” là “đến từ”.
G ___ are you from?|Where|What|Who|Hỏi nơi chốn dùng “Where”.
G Where are you from?|I'm from Britain.|I'm ten years old.|I'm fine, thank you.|Câu hỏi hỏi đến từ đâu nên trả lời tên nước.
G Câu nào viết đúng?|I'm from Japan.|I'm from japan.|i'm from Japan.|Tên nước và chữ “I” luôn viết hoa.
A Where are you from?|Bạn đến từ đâu?|I'm from …|i am from \\w+
A Hello. What's your name? Where are you from?|Xin chào. Bạn tên là gì? Bạn đến từ đâu?|My name's … I'm from …|from \\w+
D Hoa|Hi. I'm Hoa. What's your name?|Chào bạn. Tớ là Hoa. Bạn tên là gì?
D Tom|My name's Tom. Nice to meet you, Hoa.|Tớ tên là Tom. Rất vui được gặp bạn, Hoa.
D Hoa|Nice to meet you, too. Where are you from?|Tớ cũng rất vui được gặp bạn. Bạn đến từ đâu?
D Tom|I'm from Australia. And you?|Tớ đến từ nước Úc. Còn bạn?
D Hoa|I'm from Viet Nam.|Tớ đến từ Việt Nam.
DQ Tom đến từ nước nào?|Nước Úc|Nước Anh|Nhật Bản|Tom nói “I'm from Australia.”
W America|🇺🇸|nước Mỹ|He's from America.|Bạn ấy đến từ nước Mỹ.
W Malaysia|🇲🇾|nước Ma-lai-xi-a|She's from Malaysia.|Bạn ấy đến từ Ma-lai-xi-a.
W Singapore|🇸🇬|nước Xin-ga-po|My friend is from Singapore.|Bạn tớ đến từ Xin-ga-po.
W Thailand|🇹🇭|nước Thái Lan|Is he from Thailand?|Bạn ấy đến từ Thái Lan phải không?
P Hỏi một bạn khác đến từ đâu|Where's *he* / *she* from?;;*He's* / *She's* from + tên nước.|Where's = Where is. Bạn trai dùng he, bạn gái dùng she.
Q Where's he from?|Bạn ấy (bạn trai) đến từ đâu?|He's from America.|Bạn ấy đến từ nước Mỹ.
Q Where's she from?|Bạn ấy (bạn gái) đến từ đâu?|She's from Japan.|Bạn ấy đến từ Nhật Bản.
Q Where's Emma from?|Emma đến từ đâu?|She's from Britain.|Bạn ấy đến từ nước Anh.
G Where's Emma from? – ___ from Britain.|She's|He's|I'm|Emma là bạn gái nên dùng “She's”.
G Where's Jack from? – ___ from America.|He's|She's|They're|Jack là bạn trai nên dùng “He's”.
G Where's = ?|Where is|Where are|Where am|'s ở đây là “is” viết tắt.
G ___ she from?|Where's|Where are|What's|“she” đi với “is”, hỏi nơi chốn dùng “Where”.
G He ___ from Singapore.|is|are|am|“He” đi với “is”.
A Where's your friend from?|Bạn của bạn đến từ đâu?|He's from … / She's from …|(he|she) is from \\w+
A Where's your teacher from?|Thầy cô của bạn đến từ đâu?|She's from … / He's from …|(he|she) is from \\w+
D Emma|Who's that boy, Huy?|Bạn trai kia là ai thế, Huy?
D Huy|He's Jack. He's my new friend.|Đó là Jack. Bạn ấy là bạn mới của tớ.
D Emma|Where's he from?|Bạn ấy đến từ đâu?
D Huy|He's from America.|Bạn ấy đến từ nước Mỹ.
D Emma|And where's Yuki from?|Thế còn Yuki đến từ đâu?
D Huy|She's from Japan.|Bạn ấy đến từ Nhật Bản.
DQ Jack đến từ đâu?|Nước Mỹ|Nhật Bản|Nước Anh|Huy nói “He's from America.”
R My name is An. I'm from Viet Nam. I have many friends in my online English class. Tom is from Australia. Yuki is from Japan. Ali is from Malaysia and Lucy is from Britain. We speak English together. My friends are different, but they are all friendly.
RQ An đến từ đâu?|Việt Nam|Nước Úc|Nước Anh|“I'm from Viet Nam.”
RQ Ai đến từ Ma-lai-xi-a?|Ali|Lucy|Yuki|“Ali is from Malaysia.”
RQ Các bạn nói với nhau bằng tiếng gì?|Tiếng Anh|Tiếng Nhật|Tiếng Việt|“We speak English together.”
RQ An thấy các bạn thế nào?|Thân thiện|Ồn ào|Buồn bã|“they are all friendly”: friendly là thân thiện.
T Viết 2 câu: tên em và em đến từ đâu.|2|My name's /I'm from |My name's Hoa. I'm from Viet Nam.|Có “I'm from”|I('m| am) from [A-Z]
T Viết 2 câu về một người bạn nước ngoài: tên và đến từ đâu.|2|This is my friend, /He's from /She's from |This is my friend, Emma. She's from Britain.|Có “He's from” hoặc “She's from”|(He|She)('s| is) from [A-Z]
T Viết 3 câu: giới thiệu em và một người bạn.|3|My name's /I'm from /My friend is from |My name's Hoa. I'm from Viet Nam. My friend Tom is from Australia.|Có “from” và tên nước|from [A-Z]`,

`U Time and daily routines|Thời gian và sinh hoạt hằng ngày
W six o'clock|🕕|sáu giờ|It's six o'clock.|Bây giờ là sáu giờ.
W six thirty|🕡|sáu giờ ba mươi|It's six thirty.|Bây giờ là sáu giờ ba mươi.
W seven o'clock|🕖|bảy giờ|It's seven o'clock.|Bây giờ là bảy giờ.
W nine thirty|🕤|chín giờ ba mươi|It's nine thirty.|Bây giờ là chín giờ ba mươi.
P Hỏi mấy giờ rồi|What *time* is it?;;*It's* + giờ.|Giờ đúng thêm o'clock: seven o'clock. Giờ lẻ đọc giờ trước, phút sau: seven fifteen là 7 giờ 15.
Q What time is it?|Mấy giờ rồi?|It's six o'clock.|Bây giờ là sáu giờ.
Q What time is it, Mum?|Mấy giờ rồi hả mẹ?|It's seven fifteen.|Bây giờ là bảy giờ mười lăm.
Q Excuse me. What time is it?|Xin lỗi. Mấy giờ rồi ạ?|It's nine thirty.|Bây giờ là chín giờ ba mươi.
G What ___ is it? – It's six o'clock.|time|day|colour|Hỏi giờ dùng “What time”.
G 7:45 đọc là gì?|seven forty-five|seven fifty-four|seven thirty|Đọc giờ trước, phút sau: 45 là “forty-five”.
G It's ten ___. (10 giờ đúng)|o'clock|thirty|time|Giờ đúng thêm “o'clock”.
G What time is it?|It's seven fifteen.|It's Monday.|It's blue.|“What time” hỏi giờ.
G What time ___ it?|is|are|am|“it” đi với “is”.
A What time is it now?|Bây giờ là mấy giờ?|It's … o'clock. / It's … thirty.|it is \\w+
A What time is it? (em nhìn đồng hồ trong nhà)|Mấy giờ rồi?|It's …|it is \\w+
D Mum|Wake up, Huy! It's time for school.|Dậy đi Huy! Đến giờ đi học rồi.
D Huy|What time is it, Mum?|Mấy giờ rồi hả mẹ?
D Mum|It's six fifteen.|Sáu giờ mười lăm rồi.
D Huy|Oh no! I'm late!|Ôi không! Con muộn rồi!
D Mum|No, you aren't. Have your breakfast first.|Chưa đâu con. Ăn sáng trước đã.
DQ Bây giờ là mấy giờ?|6 giờ 15|6 giờ 45|7 giờ|Mẹ nói “It's six fifteen.”: fifteen là 15.
W get up|⏰|thức dậy|I get up at six o'clock.|Tớ thức dậy lúc sáu giờ.
W have breakfast|🍳|ăn sáng|I have breakfast at six thirty.|Tớ ăn sáng lúc sáu giờ ba mươi.
W go to school|🏫|đi học|I go to school at seven o'clock.|Tớ đi học lúc bảy giờ.
W go to bed|🛏️|đi ngủ|I go to bed at nine thirty.|Tớ đi ngủ lúc chín giờ ba mươi.
P Hỏi làm việc gì lúc mấy giờ|What time *do you* + hoạt động?;;I + hoạt động + *at* + giờ.|Trước giờ dùng at: at six thirty. Câu hỏi có do, câu trả lời không có do.
Q What time do you get up?|Bạn thức dậy lúc mấy giờ?|I get up at six o'clock.|Tớ thức dậy lúc sáu giờ.
Q What time do you have breakfast?|Bạn ăn sáng lúc mấy giờ?|I have breakfast at six thirty.|Tớ ăn sáng lúc sáu giờ ba mươi.
Q What time do you go to bed?|Bạn đi ngủ lúc mấy giờ?|I go to bed at nine o'clock.|Tớ đi ngủ lúc chín giờ.
G I get up ___ six thirty.|at|on|in|Trước giờ dùng “at”.
G What time ___ you go to school?|do|are|is|Câu có động từ “go” nên dùng “do” để hỏi.
G What time do you get up?|At six o'clock.|In the garden.|Yes, I do.|“What time” hỏi giờ nên trả lời giờ.
G I ___ breakfast at seven o'clock.|have|go|get|“have breakfast” là “ăn sáng”.
G Buổi tối, em nói câu nào?|I go to bed at nine thirty.|I have breakfast at nine thirty.|I go to school at nine thirty.|Buổi tối là lúc đi ngủ: go to bed.
A What time do you get up?|Bạn thức dậy lúc mấy giờ?|I get up at …|get up at \\w+|at (five|six|seven)
A What time do you go to bed?|Bạn đi ngủ lúc mấy giờ?|I go to bed at …|go to bed at \\w+|at (eight|nine|ten)
D Emma|What time do you get up, Huy?|Bạn thức dậy lúc mấy giờ, Huy?
D Huy|I get up at six o'clock.|Tớ thức dậy lúc sáu giờ.
D Emma|That's early! What time do you go to school?|Sớm thế! Bạn đi học lúc mấy giờ?
D Huy|At six forty-five. And you?|Sáu giờ bốn mươi lăm. Còn bạn?
D Emma|I go to school at seven fifteen.|Tớ đi học lúc bảy giờ mười lăm.
DQ Huy đi học lúc mấy giờ?|6 giờ 45|7 giờ 15|6 giờ đúng|Huy nói “At six forty-five.” Còn 7 giờ 15 là giờ của Emma.
R Mai is a busy girl. She gets up at six o'clock every morning. She has breakfast with her family. At six thirty, she goes to school. She has lunch at school. She comes home at four fifteen in the afternoon. In the evening, she does her homework and helps her mother. She goes to bed at nine thirty.
RQ Mai thức dậy lúc mấy giờ?|6 giờ|6 giờ 30|9 giờ 30|“She gets up at six o'clock every morning.”
RQ Mai ăn trưa ở đâu?|Ở trường|Ở nhà|Ở công viên|“She has lunch at school.”
RQ Mai về nhà lúc mấy giờ?|4 giờ 15 chiều|4 giờ 50 chiều|6 giờ 30 tối|“four fifteen in the afternoon”: fifteen là 15.
RQ Buổi tối Mai làm gì?|Làm bài tập và giúp mẹ|Chơi bóng|Đi mua sắm|“she does her homework and helps her mother”.
T Viết 2 câu: hỏi mấy giờ rồi và trả lời.|2|What time is it? /It's |What time is it? It's seven o'clock.|Có “It's”|It('s| is) \\w+
T Viết 2 câu: giờ em thức dậy và giờ em đi học.|2|I get up at /I go to school at |I get up at six o'clock. I go to school at seven o'clock.|Có “at” trước giờ| at \\w+
T Viết 3 câu về một ngày của em.|3|I get up at /I have breakfast at /I go to bed at |I get up at six o'clock. I have breakfast at six thirty. I go to bed at nine o'clock.|Có “at” trước giờ| at \\w+`,

`U My week|Một tuần của tớ
W Monday|#2|thứ Hai|Today is Monday.|Hôm nay là thứ Hai.
W Wednesday|#4|thứ Tư|I have English on Wednesday.|Tớ có môn tiếng Anh vào thứ Tư.
W Friday|#6|thứ Sáu|It's Friday today.|Hôm nay là thứ Sáu.
W Sunday|🌞|Chủ nhật|I stay at home on Sunday.|Tớ ở nhà vào Chủ nhật.
P Hỏi hôm nay là thứ mấy|What *day* is it today?;;*It's* + thứ.|Tên thứ luôn viết hoa. Cả tuần: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.
Q What day is it today?|Hôm nay là thứ mấy?|It's Monday.|Hôm nay là thứ Hai.
Q Hoa, what day is it today?|Hoa ơi, hôm nay là thứ mấy?|It's Wednesday.|Hôm nay là thứ Tư.
Q What day is it today, Miss Lan?|Hôm nay là thứ mấy ạ, cô Lan?|It's Friday today.|Hôm nay là thứ Sáu.
G What ___ is it today?|day|time|name|Hỏi thứ dùng “What day”.
G Sau Tuesday là ___.|Wednesday|Monday|Thursday|Tuesday là thứ Ba, sau đó là Wednesday, thứ Tư.
G What day is it today?|It's Thursday.|It's seven o'clock.|It's a pen.|“What day” hỏi thứ mấy.
G Câu nào viết đúng?|It's Saturday.|It's saturday.|Its Saturday.|Tên thứ viết hoa, “It's” có dấu phẩy trên.
G Trước Monday là ___.|Sunday|Friday|Tuesday|Monday là thứ Hai, trước đó là Sunday, Chủ nhật.
A What day is it today?|Hôm nay là thứ mấy?|It's …|(monday|tuesday|wednesday|thursday|friday|saturday|sunday)
A What day do you like?|Bạn thích thứ nào trong tuần?|I like …|(monday|tuesday|wednesday|thursday|friday|saturday|sunday)
D Miss Lan|Good morning, class.|Chào cả lớp.
D Hoa|Good morning, Miss Lan.|Chúng em chào cô Lan ạ.
D Miss Lan|What day is it today, Hoa?|Hôm nay là thứ mấy, Hoa?
D Hoa|It's Wednesday.|Hôm nay là thứ Tư ạ.
D Miss Lan|Very good! We have English today.|Giỏi lắm! Hôm nay chúng ta học tiếng Anh.
DQ Hôm nay là thứ mấy?|Thứ Tư|Thứ Hai|Thứ Năm|Hoa nói “It's Wednesday.”
W study at school|🏫|học ở trường|I study at school on Mondays.|Tớ học ở trường vào các ngày thứ Hai.
W listen to music|🎧|nghe nhạc|I listen to music on Saturdays.|Tớ nghe nhạc vào các ngày thứ Bảy.
W play football|⚽|chơi bóng đá|I play football on Fridays.|Tớ chơi bóng đá vào các ngày thứ Sáu.
W help my parents|🧹|giúp bố mẹ|I help my parents on Sundays.|Tớ giúp bố mẹ vào các ngày Chủ nhật.
P Hỏi làm gì vào ngày nào đó|What *do you do* on + thứ?;;*I* + hoạt động.|Trước thứ dùng on. Thêm s vào thứ khi nói việc lặp lại hằng tuần: on Mondays.
Q What do you do on Saturdays?|Bạn làm gì vào các ngày thứ Bảy?|I listen to music.|Tớ nghe nhạc.
Q What do you do on Sundays?|Bạn làm gì vào các ngày Chủ nhật?|I help my parents.|Tớ giúp bố mẹ.
Q What do you do on Fridays?|Bạn làm gì vào các ngày thứ Sáu?|I play football with my friends.|Tớ chơi bóng đá với các bạn.
G What do you do ___ Sundays?|on|at|in|Trước thứ dùng “on”.
G I ___ to music on Saturdays.|listen|listens|listening|“I” đi với động từ giữ nguyên.
G What do you ___ on Mondays?|do|are|is|Hỏi làm gì dùng “What do you do”.
G What do you do on Fridays?|I play football.|It's Friday.|I'm nine years old.|Câu hỏi hỏi việc em làm.
G I ___ at school on Mondays.|study|play|am|“study at school” là “học ở trường”.
A What do you do on Sundays?|Bạn làm gì vào Chủ nhật?|I …|i (play|help|listen|watch|go|read|visit|stay|study|do|ride|swim|cook|clean)
A What do you do on Mondays?|Bạn làm gì vào thứ Hai?|I study at school.|i (study|go|play|have|do|learn)
D Tom|What do you do on Saturdays, Yuki?|Bạn làm gì vào thứ Bảy, Yuki?
D Yuki|I listen to music. What about you?|Tớ nghe nhạc. Còn bạn?
D Tom|I play football with Huy.|Tớ chơi bóng đá với Huy.
D Yuki|And what do you do on Sundays?|Thế bạn làm gì vào Chủ nhật?
D Tom|I help my parents at home.|Tớ giúp bố mẹ việc nhà.
DQ Tom làm gì vào thứ Bảy?|Chơi bóng đá|Nghe nhạc|Giúp bố mẹ|Tom nói “I play football with Huy.” Nghe nhạc là việc của Yuki.
R I go to school from Monday to Friday. On Mondays, I go to my English club. On Tuesdays, I help my parents in the garden. On Fridays, I play football with my friends. At the weekend, I have more time. On Saturdays, I listen to music and read books. On Sundays, I visit my grandparents. I love my week.
RQ Bạn nhỏ đi câu lạc bộ tiếng Anh vào thứ mấy?|Thứ Hai|Thứ Ba|Thứ Sáu|“On Mondays, I go to my English club.”
RQ Thứ Ba bạn nhỏ làm gì?|Giúp bố mẹ làm vườn|Chơi bóng đá|Đọc sách|“On Tuesdays, I help my parents in the garden.”
RQ Bạn nhỏ chơi bóng đá với ai?|Với các bạn|Với ông bà|Với bố|“I play football with my friends.”
RQ Chủ nhật bạn nhỏ đi đâu?|Thăm ông bà|Đến trường|Ra công viên|“On Sundays, I visit my grandparents.”
T Viết 2 câu: hỏi hôm nay là thứ mấy và trả lời.|2|What day is it today? /It's |What day is it today? It's Tuesday.|Có tên một thứ viết hoa|(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day
T Viết 2 câu: em làm gì vào hai ngày khác nhau.|2|I /on Saturdays. /on Sundays. |I listen to music on Saturdays. I help my parents on Sundays.|Có “on” trước thứ|[Oo]n (Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day
T Viết 3 câu về một tuần của em.|3|On Mondays, I /On Saturdays, I /On Sundays, I |On Mondays, I study at school. On Saturdays, I play football. On Sundays, I help my parents.|Có “on” trước thứ|[Oo]n (Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day`,

`U My birthday party|Tiệc sinh nhật của tớ
W January|#1|tháng Một|My birthday is in January.|Sinh nhật tớ vào tháng Một.
W February|#2|tháng Hai|Tet is in February.|Tết vào tháng Hai.
W March|#3|tháng Ba|It's in March.|Nó vào tháng Ba.
W May|#5|tháng Năm|Her birthday is in May.|Sinh nhật bạn ấy vào tháng Năm.
P Hỏi sinh nhật vào tháng nào|*When's* your birthday?;;It's *in* + tháng.|When's = When is. Trước tháng dùng in: in May. Tên tháng luôn viết hoa.
Q When's your birthday?|Sinh nhật bạn khi nào?|It's in March.|Vào tháng Ba.
Q When's your birthday, Hoa?|Sinh nhật bạn khi nào, Hoa?|It's in May.|Vào tháng Năm.
Q When's your birthday, Jack?|Sinh nhật bạn khi nào, Jack?|My birthday is in January.|Sinh nhật tớ vào tháng Một.
G ___ your birthday?|When's|What's|Who's|Hỏi khi nào dùng “When”.
G It's ___ April.|in|on|at|Trước tháng dùng “in”.
G When's your birthday?|It's in February.|It's a cake.|I'm nine.|Câu hỏi hỏi khi nào nên trả lời tên tháng.
G Sau March là ___.|April|February|May|March là tháng Ba, sau đó là April, tháng Tư.
G When's = ?|When is|When are|When has|'s ở đây là “is” viết tắt.
A When's your birthday?|Sinh nhật bạn khi nào?|It's in …|in (january|february|march|april|may|june|july|august|september|october|november|december)
A When's your mother's birthday?|Sinh nhật mẹ bạn khi nào?|It's in …|in (january|february|march|april|may|june|july|august|september|october|november|december)
D Yuki|Happy birthday, Huy! This is for you.|Chúc mừng sinh nhật, Huy! Tặng bạn này.
D Huy|Wow! Thank you, Yuki.|Ồ! Cảm ơn Yuki.
D Yuki|How old are you today?|Hôm nay bạn mấy tuổi?
D Huy|I'm ten. When's your birthday?|Tớ mười tuổi. Sinh nhật bạn khi nào?
D Yuki|It's in March.|Vào tháng Ba.
DQ Sinh nhật Yuki vào tháng mấy?|Tháng Ba|Tháng Năm|Tháng Mười|Yuki nói “It's in March.” Còn “ten” là tuổi của Huy.
W chips|🍟|khoai tây chiên|I want some chips.|Tớ muốn ăn khoai tây chiên.
W grapes|🍇|quả nho|I want some grapes.|Tớ muốn ăn nho.
W juice|🧃|nước ép|I want some juice.|Tớ muốn uống nước ép.
W lemonade|🍋|nước chanh|I want some lemonade.|Tớ muốn uống nước chanh.
P Hỏi muốn ăn, uống gì|What do you want to *eat* / *drink*?;;I want *some* + đồ ăn, đồ uống.|eat là ăn, drink là uống. some là một ít, một vài.
Q What do you want to eat?|Bạn muốn ăn gì?|I want some grapes.|Tớ muốn ăn nho.
Q What do you want to drink?|Bạn muốn uống gì?|I want some lemonade.|Tớ muốn uống nước chanh.
Q What do you want to eat, Tom?|Bạn muốn ăn gì, Tom?|I want some chips, please.|Cho tớ khoai tây chiên nhé.
G What do you want to ___? – I want some juice.|drink|eat|play|Nước ép là đồ uống nên dùng “drink”.
G What do you want to ___? – I want some chips.|eat|drink|sing|Khoai tây chiên là đồ ăn nên dùng “eat”.
G I want ___ lemonade.|some|a|an|Nước chanh không đếm được, dùng “some”.
G What ___ you want to eat?|do|are|is|Câu có động từ “want” nên hỏi bằng “do”.
G What do you want to drink?|I want some water.|I want some grapes.|I want some cake.|“drink” hỏi đồ uống, water là nước.
A What do you want to eat at a party?|Bạn muốn ăn gì ở bữa tiệc?|I want some …|i want (some )?\\w+
A What do you want to drink?|Bạn muốn uống gì?|I want some …|(juice|lemonade|water|milk|tea|coke)
D Hoa|Welcome to my party, Tom!|Chào mừng bạn đến bữa tiệc của tớ, Tom!
D Tom|Thank you, Hoa. Happy birthday!|Cảm ơn Hoa. Chúc mừng sinh nhật!
D Hoa|What do you want to eat?|Bạn muốn ăn gì?
D Tom|I want some grapes, please.|Cho tớ nho nhé.
D Hoa|And what do you want to drink?|Thế bạn muốn uống gì?
D Tom|I want some lemonade.|Tớ muốn uống nước chanh.
DQ Tom muốn uống gì?|Nước chanh|Nước ép|Sữa|Tom nói “I want some lemonade.”
R My birthday is in March. This year, I have a small party at home. My mum makes a big cake. There are chips, grapes and jam sandwiches. My friends want some orange juice and lemonade. They bring me presents. We sing and play games. I blow out the candles and make a wish. It is the best day of the year.
RQ Sinh nhật bạn nhỏ vào tháng mấy?|Tháng Ba|Tháng Năm|Tháng Một|“My birthday is in March.”
RQ Ai làm bánh sinh nhật?|Mẹ|Các bạn|Cô giáo|“My mum makes a big cake.”
RQ Các bạn uống gì?|Nước cam và nước chanh|Sữa|Trà|“some orange juice and lemonade”.
RQ Các bạn mang gì đến?|Quà|Bánh|Bóng bay|“They bring me presents”: presents là quà.
T Viết 2 câu: hỏi sinh nhật bạn khi nào và trả lời.|2|When's your birthday? /It's in |When's your birthday? It's in May.|Có “in” và tên tháng viết hoa|in (January|February|March|April|May|June|July|August|September|October|November|December)
T Viết 2 câu: em muốn ăn gì và uống gì ở bữa tiệc.|2|I want some /I want some |I want some chips. I want some juice.|Có “I want some”|I want some \\w+
T Viết 3 câu về sinh nhật của em.|3|My birthday is in /I want some /I want some |My birthday is in March. I want some grapes. I want some lemonade.|Có “in” và tên tháng viết hoa|in (January|February|March|April|May|June|July|August|September|October|November|December)`,

`U Things we can do|Những việc chúng mình làm được
W ride a bike|🚲|đi xe đạp|I can ride a bike.|Tớ biết đi xe đạp.
W swim|🏊|bơi|Huy can swim.|Huy biết bơi.
W cook|👩‍🍳|nấu ăn|My mum can cook.|Mẹ tớ biết nấu ăn.
W roller skate|⛸️|trượt pa-tanh|Can you roller skate?|Bạn có biết trượt pa-tanh không?
P Hỏi bạn có biết làm gì không|*Can* you + động từ?;;Yes, I *can*. / No, I *can't*.|Sau can và can't động từ giữ nguyên, không thêm s hay ing. can't = cannot.
Q Can you ride a bike?|Bạn có biết đi xe đạp không?|Yes, I can.|Có, tớ biết.
Q Can you swim?|Bạn có biết bơi không?|No, I can't.|Không, tớ không biết.
Q Can you cook, Yuki?|Bạn có biết nấu ăn không, Yuki?|Yes, I can cook rice.|Có, tớ biết nấu cơm.
G ___ you swim?|Can|Are|Is|Hỏi khả năng dùng “Can”.
G Can you cook? – Yes, I ___.|can|can't|do|Hỏi bằng “Can” thì trả lời bằng “can”.
G I can ___ a bike.|ride|rides|riding|Sau “can” động từ giữ nguyên.
G Can you roller skate? – No, I ___.|can't|can|am not|Trả lời “No” thì dùng “can't”.
G Em biết bơi. Em nói câu nào?|I can swim.|I can't swim.|I can swimming.|“can” là biết làm, sau đó động từ giữ nguyên.
A Can you ride a bike?|Bạn có biết đi xe đạp không?|Yes, I can. / No, I can't.|yes|no
A What can you do?|Bạn biết làm gì?|I can …|i can \\w+
D Huy|Can you ride a bike, Emma?|Bạn có biết đi xe đạp không, Emma?
D Emma|Yes, I can. What about you?|Có, tớ biết. Còn bạn?
D Huy|I can ride a bike, too. Can you swim?|Tớ cũng biết đi xe đạp. Bạn có biết bơi không?
D Emma|No, I can't.|Không, tớ không biết.
D Huy|I can teach you.|Tớ dạy bạn được mà.
DQ Emma không biết làm gì?|Bơi|Đi xe đạp|Nấu ăn|Huy hỏi “Can you swim?”, Emma đáp “No, I can't.”
W play the piano|🎹|chơi đàn pi-a-nô|She can play the piano.|Bạn ấy biết chơi đàn pi-a-nô.
W play the guitar|🎸|chơi đàn ghi-ta|He can play the guitar.|Bạn ấy biết chơi đàn ghi-ta.
W ride a horse|🏇|cưỡi ngựa|Tom can ride a horse.|Tom biết cưỡi ngựa.
W sing|🎤|hát|Hoa can sing very well.|Hoa hát rất hay.
P Không biết việc này nhưng biết việc kia|Can *he* / *she* + động từ?;;No, she *can't*, *but* she *can* + động từ.|but là nhưng. he, she cũng dùng can, không thêm s.
Q Can she play the piano?|Bạn ấy có biết chơi đàn pi-a-nô không?|Yes, she can.|Có, bạn ấy biết.
Q Can he play the guitar?|Bạn ấy có biết chơi đàn ghi-ta không?|No, he can't, but he can sing.|Không, nhưng bạn ấy biết hát.
Q Can Tom ride a horse?|Tom có biết cưỡi ngựa không?|Yes, he can.|Có, bạn ấy biết.
G She can't swim, ___ she can sing.|but|and|or|Hai ý trái ngược nhau nối bằng “but”.
G He can ___ the guitar.|play|plays|playing|Sau “can” động từ giữ nguyên, kể cả với “he”.
G Can she cook? – No, she ___.|can't|can|isn't|Trả lời “No” thì dùng “can't”.
G Can Huy sing? – Yes, ___ can.|he|she|I|Huy là bạn trai nên dùng “he”.
G He can't cook, but he ___ swim.|can|can't|is|Sau “but” là việc bạn ấy biết làm.
A Can your friend sing?|Bạn của bạn có biết hát không?|Yes, he can. / No, she can't, but …|yes|no
A Can your father cook?|Bố bạn có biết nấu ăn không?|Yes, he can. / No, he can't.|yes|no
D Jack|Who's that girl?|Bạn gái kia là ai thế?
D Hoa|That's Yuki. She's in my class.|Đó là Yuki. Bạn ấy học lớp tớ.
D Jack|Can she play the piano?|Bạn ấy có biết chơi đàn pi-a-nô không?
D Hoa|No, she can't, but she can play the guitar.|Không, nhưng bạn ấy biết chơi đàn ghi-ta.
D Jack|Great! I can sing. Let's make a band!|Tuyệt! Tớ biết hát. Mình lập ban nhạc đi!
DQ Yuki biết chơi đàn gì?|Đàn ghi-ta|Đàn pi-a-nô|Không biết đàn nào|Hoa nói “she can play the guitar”.
R Everyone in my class can do different things. Nam can ride a bike very fast. Hoa can play the piano. Minh can swim, but he can't cook. Linh can roller skate and dance. I can sing. I can't swim, but I want to learn. Minh can teach me. We can learn new things together.
RQ Ai biết chơi đàn pi-a-nô?|Hoa|Linh|Nam|“Hoa can play the piano.”
RQ Minh không biết làm gì?|Nấu ăn|Bơi|Nhảy múa|“Minh can swim, but he can't cook.”
RQ Người viết muốn học gì?|Bơi|Hát|Đi xe đạp|“I can't swim, but I want to learn.”
RQ Ai có thể dạy người viết?|Minh|Nam|Hoa|“Minh can teach me.”
T Viết 2 câu: một việc em biết làm và một việc em chưa biết làm.|2|I can /I can't |I can ride a bike. I can't swim.|Có “can't” hoặc “cannot”|can('t|not)
T Viết 2 câu về một người bạn: biết làm gì và không biết làm gì.|2|My friend can /He can't /She can't |My friend can sing. She can't play the piano.|Có “can” và động từ|can \\w+
T Viết 3 câu về những việc em và bạn làm được.|3|I can /I can't /My friend can |I can ride a bike. I can't swim, but I can sing. My friend can cook.|Có “I can”|I can \\w+`,

`U Our school facilities|Cơ sở vật chất của trường
W village|🏡|ngôi làng|My school is in the village.|Trường tớ ở trong làng.
W town|🏘️|thị trấn|It's in the town.|Nó ở trong thị trấn.
W city|🌆|thành phố|Her school is in the city.|Trường của bạn ấy ở thành phố.
W mountains|⛰️|vùng núi|His school is in the mountains.|Trường của bạn ấy ở vùng núi.
P Hỏi trường ở đâu|*Where's* your school?;;It's *in the* + nơi chốn.|Where's = Where is. Trước làng, thị trấn, thành phố dùng in the.
Q Where's your school?|Trường bạn ở đâu?|It's in the village.|Trường tớ ở trong làng.
Q Where's your school, Tom?|Trường bạn ở đâu, Tom?|It's in the city.|Trường tớ ở thành phố.
Q Where's her school?|Trường của bạn ấy ở đâu?|It's in the mountains.|Trường bạn ấy ở vùng núi.
G ___ your school?|Where's|What's|Who's|Hỏi ở đâu dùng “Where”.
G It's ___ the village.|in|on|to|“in the village” là “ở trong làng”.
G Where's your school?|It's in the town.|It's big.|It's my school.|Câu hỏi hỏi nơi chốn.
G My school is in the ___. (nơi có nhiều núi)|mountains|city|town|mountains là vùng núi.
G Where ___ your school?|is|are|am|“your school” là một trường nên dùng “is”.
A Where's your school?|Trường bạn ở đâu?|It's in the …|in (the |a )?\\w+
A Is your school big?|Trường bạn có to không?|Yes, it is. / No, it isn't.|yes|no
D Emma|Is this your school, Hoa?|Đây là trường bạn à, Hoa?
D Hoa|Yes, it is.|Đúng rồi.
D Emma|It's beautiful! Where is it?|Đẹp quá! Trường ở đâu thế?
D Hoa|It's in the village. Where's your school?|Ở trong làng. Trường bạn ở đâu?
D Emma|It's in the city.|Trường tớ ở thành phố.
DQ Trường của Hoa ở đâu?|Trong làng|Thành phố|Vùng núi|Hoa nói “It's in the village.”
W building|🏢|tòa nhà|This building is very old.|Tòa nhà này rất cũ.
W garden|🌻|khu vườn|There is a garden.|Có một khu vườn.
W computer room|💻|phòng máy tính|There is a computer room.|Có một phòng máy tính.
W playground|🎠|sân chơi|We play in the playground.|Chúng tớ chơi ở sân chơi.
P Hỏi số lượng|*How many* + đồ vật (thêm s) + *are there* at your school?;;*There is* one. / *There are* + số.|Sau How many là từ có thêm s: How many gardens. Một vật dùng There is, từ hai vật trở lên dùng There are.
Q How many gardens are there at your school?|Trường bạn có mấy khu vườn?|There are two.|Có hai khu.
Q How many buildings are there at your school?|Trường bạn có mấy tòa nhà?|There are three buildings.|Có ba tòa nhà.
Q How many computer rooms are there?|Có mấy phòng máy tính?|There is one computer room.|Có một phòng máy tính.
G How many ___ are there?|gardens|garden|a garden|Sau “How many” là từ có thêm “s”.
G There ___ three buildings.|are|is|am|Ba tòa nhà là nhiều nên dùng “are”.
G There ___ one playground.|is|are|am|Một vật nên dùng “is”.
G How many computer rooms are there?|There are two.|It's in the village.|Yes, there is.|“How many” hỏi số lượng.
G ___ many buildings are there?|How|What|Where|Hỏi số lượng dùng “How many”.
A How many buildings are there at your school?|Trường bạn có mấy tòa nhà?|There are … / There is one.|there (is|are) \\w+
A Is there a garden at your school?|Trường bạn có khu vườn không?|Yes, there is. / No, there isn't.|yes|no
D Tom|Is your school big, Huy?|Trường bạn có to không, Huy?
D Huy|Yes, it is.|Có, to lắm.
D Tom|How many buildings are there?|Có mấy tòa nhà?
D Huy|There are four.|Có bốn tòa.
D Tom|And how many computer rooms are there?|Thế có mấy phòng máy tính?
D Huy|There are two.|Có hai phòng.
DQ Trường Huy có mấy phòng máy tính?|2 phòng|4 phòng|1 phòng|Huy nói “There are two.” Còn bốn là số tòa nhà.
R My school is in the village. It isn't big, but it is beautiful. There are three buildings and a big garden. There are twelve classrooms. There is one computer room and one music room. There isn't a swimming pool. Every morning, we water the plants and clean the playground. We love our school.
RQ Trường ở đâu?|Trong làng|Thành phố|Thị trấn|“My school is in the village.”
RQ Trường có mấy phòng học?|12 phòng|3 phòng|20 phòng|“There are twelve classrooms.”
RQ Trường không có gì?|Bể bơi|Phòng âm nhạc|Khu vườn|“There isn't a swimming pool.”
RQ Mỗi sáng các bạn làm gì?|Tưới cây và quét sân|Đi bơi|Học máy tính|“we water the plants and clean the playground”.
T Viết 2 câu: hỏi trường bạn ở đâu và trả lời.|2|Where's your school? /It's in the |Where's your school? It's in the city.|Có “in the”|in the \\w+
T Viết 2 câu: trường em có những gì, bao nhiêu cái.|2|There are /There is |There are three buildings. There is one computer room.|Có “There is” hoặc “There are”|There (is|are)
T Viết 3 câu về trường của em.|3|My school is in the /There are /There is |My school is in the village. There are two buildings. There is a big garden.|Có “There is” hoặc “There are”|There (is|are)`,

`U Our timetable|Thời khóa biểu của chúng mình
W maths|➗|môn Toán|I have maths today.|Hôm nay tớ có môn Toán.
W music|🎵|môn Âm nhạc|We have music today.|Hôm nay chúng tớ có môn Âm nhạc.
W art|🎨|môn Mỹ thuật|I have art and English.|Tớ có môn Mỹ thuật và tiếng Anh.
W Vietnamese|📖|môn Tiếng Việt|I have Vietnamese every day.|Ngày nào tớ cũng có môn Tiếng Việt.
P Hỏi hôm nay có môn gì|What *subjects* do you have today?;;I *have* + môn học.|subject là môn học. English và Vietnamese luôn viết hoa.
Q What subjects do you have today?|Hôm nay bạn có những môn gì?|I have maths and music.|Tớ có môn Toán và Âm nhạc.
Q What subjects do you have today, Huy?|Hôm nay bạn có những môn gì, Huy?|I have Vietnamese and art.|Tớ có môn Tiếng Việt và Mỹ thuật.
Q It's Monday. What subjects do you have?|Hôm nay là thứ Hai. Bạn có những môn gì?|I have maths, art and English.|Tớ có môn Toán, Mỹ thuật và tiếng Anh.
G What ___ do you have today?|subjects|colours|days|Hỏi môn học dùng “What subjects”.
G I ___ maths and music.|have|has|am|“I” đi với “have”.
G What subjects ___ you have today?|do|are|is|Câu có động từ “have” nên hỏi bằng “do”.
G What subjects do you have today?|I have art and English.|It's Monday.|I have a pen.|Câu hỏi hỏi môn học.
G Câu nào viết đúng?|I have English today.|I have english today.|I has English today.|English viết hoa và “I” đi với “have”.
A What subjects do you have today?|Hôm nay bạn có những môn gì?|I have … and …|i have \\w+
A Do you have maths today?|Hôm nay bạn có môn Toán không?|Yes, I do. / No, I don't.|yes|no
D Yuki|Is your school bag ready, Hoa?|Cặp sách của bạn xong chưa, Hoa?
D Hoa|Not yet. Where's my timetable?|Chưa. Thời khóa biểu của tớ đâu nhỉ?
D Yuki|Here it is. What subjects do you have today?|Đây này. Hôm nay bạn có những môn gì?
D Hoa|I have Vietnamese, maths and art.|Tớ có môn Tiếng Việt, Toán và Mỹ thuật.
D Yuki|Don't forget your crayons!|Đừng quên bút sáp màu nhé!
DQ Hôm nay Hoa không học môn nào?|Âm nhạc|Toán|Mỹ thuật|Hoa kể “Vietnamese, maths and art”, không có music.
W science|🔬|môn Khoa học|I have science on Tuesdays.|Tớ học môn Khoa học vào thứ Ba.
W English|🔤|môn tiếng Anh|I have English on Mondays.|Tớ học tiếng Anh vào thứ Hai.
W history and geography|🌏|môn Lịch sử và Địa lí|We have history and geography on Thursdays.|Chúng tớ học môn Lịch sử và Địa lí vào thứ Năm.
W book|📘|quyển sách|This is my science book.|Đây là sách Khoa học của tớ.
P Hỏi khi nào có môn học|*When* do you have + môn học?;;I have *it on* + thứ.|it thay cho tên môn học để khỏi nhắc lại. Trước thứ dùng on.
Q When do you have science?|Khi nào bạn có môn Khoa học?|I have it on Tuesdays.|Tớ học môn đó vào thứ Ba.
Q When do you have English?|Khi nào bạn có môn tiếng Anh?|I have it on Mondays and Fridays.|Tớ học môn đó vào thứ Hai và thứ Sáu.
Q When do you have music?|Khi nào bạn có môn Âm nhạc?|I have it on Wednesdays.|Tớ học môn đó vào thứ Tư.
G ___ do you have science?|When|What|Who|Hỏi khi nào dùng “When”.
G I have it ___ Tuesdays.|on|in|at|Trước thứ dùng “on”.
G When do you have English? – I have ___ on Fridays.|it|they|he|“it” thay cho tên môn học.
G When do you have art?|I have it on Thursdays.|I have art and music.|Yes, I do.|“When” hỏi khi nào.
G When ___ you have maths?|do|is|are|Câu có động từ “have” nên hỏi bằng “do”.
A When do you have English?|Khi nào bạn có môn tiếng Anh?|I have it on …|on (monday|tuesday|wednesday|thursday|friday|saturday)
A When do you have music?|Khi nào bạn có môn Âm nhạc?|I have it on …|on (monday|tuesday|wednesday|thursday|friday|saturday)
D Tom|Do you have science today, Huy?|Hôm nay bạn có môn Khoa học không, Huy?
D Huy|No, I don't.|Không có.
D Tom|When do you have science?|Khi nào bạn có môn Khoa học?
D Huy|I have it on Tuesdays and Thursdays.|Tớ học vào thứ Ba và thứ Năm.
D Tom|Me too! I like science.|Tớ cũng thế! Tớ thích môn Khoa học.
DQ Huy học môn Khoa học vào những ngày nào?|Thứ Ba và thứ Năm|Thứ Hai và thứ Tư|Thứ Sáu|Huy nói “on Tuesdays and Thursdays”.
R Look at our timetable. We have five lessons every day. Today is Monday. I have maths, Vietnamese and English. We have science on Tuesdays and Thursdays. We have art on Wednesdays. I have music on Fridays. Before I go to bed, I check my timetable. Then I pack my school bag. I never forget my books.
RQ Mỗi ngày có mấy tiết học?|5 tiết|3 tiết|2 tiết|“We have five lessons every day.”
RQ Môn Mỹ thuật học vào thứ mấy?|Thứ Tư|Thứ Hai|Thứ Sáu|“We have art on Wednesdays.”
RQ Trước khi đi ngủ, bạn nhỏ làm gì?|Xem thời khóa biểu|Xem ti vi|Nghe nhạc|“Before I go to bed, I check my timetable.”
RQ Bạn nhỏ là người thế nào?|Cẩn thận|Hay quên|Lười học|Bạn ấy soạn cặp trước và “never forget my books”, không bao giờ quên sách.
T Viết 2 câu: hỏi hôm nay có môn gì và trả lời.|2|What subjects do you have today? /I have |What subjects do you have today? I have maths and English.|Có “I have”|I have \\w+
T Viết 2 câu: hai môn em học vào hai ngày khác nhau.|2|I have maths on /I have English on |I have maths on Mondays. I have English on Fridays.|Có “on” và tên thứ|on (Mon|Tues|Wednes|Thurs|Fri|Satur)day
T Viết 3 câu về thời khóa biểu của em.|3|Today is /I have /I have English on |Today is Monday. I have maths and art. I have English on Tuesdays.|Có “I have”|I have \\w+`,

`U My favourite subjects|Môn học yêu thích của tớ
W favourite|❤️|yêu thích|My favourite subject is art.|Môn học yêu thích của tớ là Mỹ thuật.
W IT|💻|môn Tin học|I like IT.|Tớ thích môn Tin học.
W PE|🤸|môn Thể dục|PE is fun.|Môn Thể dục rất vui.
W subject|📚|môn học|Science is a good subject.|Khoa học là một môn học hay.
P Hỏi môn học yêu thích|What's your *favourite subject*?;;*It's* + môn học.|IT là Tin học, PE là Thể dục. Hai từ này viết hoa cả hai chữ.
Q What's your favourite subject?|Môn học yêu thích của bạn là gì?|It's IT.|Đó là môn Tin học.
Q What's your favourite subject, Hoa?|Môn học yêu thích của bạn là gì, Hoa?|It's art.|Đó là môn Mỹ thuật.
Q I like maths. What's your favourite subject?|Tớ thích môn Toán. Môn yêu thích của bạn là gì?|My favourite subject is PE.|Môn yêu thích của tớ là Thể dục.
G What's your ___ subject?|favourite|friend|name|“favourite subject” là “môn học yêu thích”.
G What's your favourite subject?|It's science.|It's red.|It's Monday.|Câu hỏi hỏi môn học.
G ___ your favourite subject?|What's|Where's|Who's|Hỏi là gì dùng “What's”.
G Môn Thể dục viết tắt là gì?|PE|IT|TV|PE là Thể dục, IT là Tin học.
G My favourite subject ___ music.|is|are|am|Một môn học nên dùng “is”.
A What's your favourite subject?|Môn học yêu thích của bạn là gì?|It's …|(it is|subject is|i like) \\w+
A Do you like PE?|Bạn có thích môn Thể dục không?|Yes, I do. / No, I don't.|yes|no
D Jack|What subjects do you have today, Emma?|Hôm nay bạn có những môn gì, Emma?
D Emma|I have maths, IT and PE.|Tớ có môn Toán, Tin học và Thể dục.
D Jack|What's your favourite subject?|Môn yêu thích của bạn là gì?
D Emma|It's IT. I like computers.|Đó là môn Tin học. Tớ thích máy tính.
D Jack|My favourite subject is PE.|Môn yêu thích của tớ là Thể dục.
DQ Môn yêu thích của Emma là gì?|Tin học|Thể dục|Toán|Emma nói “It's IT.” Thể dục là môn Jack thích.
W because|💬|bởi vì|I like art because I want to be a painter.|Tớ thích môn Mỹ thuật vì tớ muốn trở thành họa sĩ.
W painter|🎨|họa sĩ|He wants to be a painter.|Bạn ấy muốn trở thành họa sĩ.
W maths teacher|👩‍🏫|giáo viên Toán|She is a maths teacher.|Cô ấy là giáo viên Toán.
W singer|🎤|ca sĩ|I want to be a singer.|Tớ muốn trở thành ca sĩ.
P Hỏi vì sao thích môn đó|*Why* do you like + môn học?;;*Because* I want to be *a* / *an* + nghề.|Hỏi Why thì trả lời bằng Because. want to be là muốn trở thành. Trước tên nghề có a hoặc an.
Q Why do you like art?|Vì sao bạn thích môn Mỹ thuật?|Because I want to be a painter.|Vì tớ muốn trở thành họa sĩ.
Q Why do you like maths?|Vì sao bạn thích môn Toán?|Because I want to be a maths teacher.|Vì tớ muốn trở thành giáo viên Toán.
Q Why do you like music?|Vì sao bạn thích môn Âm nhạc?|Because I want to be a singer.|Vì tớ muốn trở thành ca sĩ.
G ___ do you like art?|Why|When|Who|Hỏi vì sao dùng “Why”.
G Why do you like maths? – ___ I want to be a maths teacher.|Because|But|And|Hỏi “Why” thì trả lời bằng “Because”.
G I want to ___ a singer.|be|am|is|“want to be” là “muốn trở thành”.
G I want to be ___ English teacher.|an|a|some|“English” bắt đầu bằng nguyên âm nên dùng “an”.
G Why do you like music?|Because I want to be a singer.|It's on Monday.|Yes, I do.|“Why” hỏi lý do.
A Why do you like English?|Vì sao bạn thích tiếng Anh?|Because I want to be …|(because|i want|i like|it is) ?\\w*
A What do you want to be?|Bạn muốn trở thành người làm nghề gì?|I want to be a …|i want to be \\w+
D Hoa|What's your favourite subject, Huy?|Môn yêu thích của bạn là gì, Huy?
D Huy|It's art.|Đó là môn Mỹ thuật.
D Hoa|Why do you like art?|Vì sao bạn thích môn Mỹ thuật?
D Huy|Because I want to be a painter.|Vì tớ muốn trở thành họa sĩ.
D Hoa|I like music. I want to be a singer.|Tớ thích môn Âm nhạc. Tớ muốn làm ca sĩ.
DQ Vì sao Huy thích môn Mỹ thuật?|Vì muốn làm họa sĩ|Vì muốn làm ca sĩ|Vì môn đó dễ|Huy nói “Because I want to be a painter.”
R My favourite subject is science. I like it because it is interesting. I can learn about animals and plants. In science lessons, we plant beans and watch them grow. My friend Lan likes maths. She wants to be a maths teacher. Nam likes art because he wants to be a painter. I want to be a scientist. What about you?
RQ Môn yêu thích của người viết là gì?|Khoa học|Toán|Mỹ thuật|“My favourite subject is science.”
RQ Trong giờ Khoa học, các bạn trồng gì?|Đậu|Hoa|Rau|“we plant beans”: beans là hạt đậu.
RQ Lan muốn làm nghề gì?|Giáo viên Toán|Họa sĩ|Nhà khoa học|“She wants to be a maths teacher.”
RQ Vì sao Nam thích môn Mỹ thuật?|Vì muốn làm họa sĩ|Vì có nhiều màu|Vì bạn Lan thích|“because he wants to be a painter”.
T Viết 2 câu: môn em thích và môn bạn em thích.|2|My favourite subject is /My friend likes |My favourite subject is music. My friend likes PE.|Có “favourite subject”|favourite subject
T Viết 2 câu: hỏi vì sao bạn thích môn Âm nhạc và trả lời.|2|Why do you like music? /Because I |Why do you like music? Because I want to be a singer.|Có “Because”|[Bb]ecause
T Viết 3 câu về môn học yêu thích của em.|3|My favourite subject is /I like it because /I want to be |My favourite subject is art. I like it because it is fun. I want to be a painter.|Có “because”|[Bb]ecause`,

`U Our sports day|Ngày hội thể thao
W June|#6|tháng Sáu|Our sports day is in June.|Ngày hội thể thao của chúng tớ vào tháng Sáu.
W July|#7|tháng Bảy|It's in July.|Nó vào tháng Bảy.
W August|#8|tháng Tám|Is it in August?|Nó vào tháng Tám phải không?
W sports day|🏅|ngày hội thể thao|I like our sports day.|Tớ thích ngày hội thể thao của chúng mình.
P Hỏi có phải vào tháng đó không|*Is* your sports day *in* + tháng?;;*Yes, it is*. / *No, it isn't*. It's in + tháng.|Câu hỏi bắt đầu bằng Is thì trả lời Yes hoặc No. isn't = is not.
Q Is your sports day in June?|Ngày hội thể thao của bạn vào tháng Sáu phải không?|Yes, it is.|Đúng vậy.
Q Is your sports day in August?|Ngày hội thể thao của bạn vào tháng Tám phải không?|No, it isn't. It's in July.|Không phải. Nó vào tháng Bảy.
Q Is your birthday in July?|Sinh nhật bạn vào tháng Bảy phải không?|No, it isn't. It's in June.|Không phải. Nó vào tháng Sáu.
G ___ your sports day in June?|Is|Are|Do|“your sports day” là một ngày nên dùng “Is”.
G Is it in July? – No, it ___.|isn't|is|aren't|Trả lời “No” thì dùng “isn't”.
G Is it in May? – Yes, it ___.|is|isn't|does|Trả lời “Yes” thì dùng “it is”.
G Is your sports day in August? – No, it isn't. ___ in July.|It's|Is|He's|“It's in July” là “Nó vào tháng Bảy”.
G Sau June là ___.|July|August|May|June là tháng Sáu, sau đó là July, tháng Bảy.
A Is your birthday in June?|Sinh nhật bạn vào tháng Sáu phải không?|Yes, it is. / No, it isn't. It's in …|yes|no
A Do you like sports day?|Bạn có thích ngày hội thể thao không?|Yes, I do. / No, I don't.|yes|no
D Huy|Look at this photo, Yuki.|Nhìn bức ảnh này đi, Yuki.
D Yuki|Is it your sports day?|Ngày hội thể thao của bạn à?
D Huy|Yes, it is. We have it every year.|Đúng rồi. Năm nào chúng tớ cũng có.
D Yuki|Is your sports day in June?|Ngày hội vào tháng Sáu phải không?
D Huy|No, it isn't. It's in August.|Không phải. Vào tháng Tám.
DQ Ngày hội thể thao của Huy vào tháng mấy?|Tháng Tám|Tháng Sáu|Tháng Bảy|Huy nói “No, it isn't. It's in August.”
W September|#9|tháng Chín|We go back to school in September.|Chúng tớ trở lại trường vào tháng Chín.
W October|#10|tháng Mười|Our sports day is in October.|Ngày hội thể thao vào tháng Mười.
W November|#11|tháng Mười một|Teachers' Day is in November.|Ngày Nhà giáo vào tháng Mười một.
W December|#12|tháng Mười hai|Christmas is in December.|Giáng sinh vào tháng Mười hai.
P Hỏi ngày hội thể thao khi nào|*When's* your sports day?;;It's *in* + tháng.|Câu hỏi bắt đầu bằng When thì trả lời thời gian, không trả lời Yes hay No.
Q When's your sports day?|Ngày hội thể thao của bạn khi nào?|It's in October.|Vào tháng Mười.
Q When's your school's sports day?|Ngày hội thể thao của trường bạn khi nào?|It's in November.|Vào tháng Mười một.
Q When's Teachers' Day?|Ngày Nhà giáo khi nào?|It's in November.|Vào tháng Mười một.
G ___ your sports day? – It's in December.|When's|Is|Where's|Trả lời bằng thời gian nên câu hỏi dùng “When's”.
G It's ___ September.|in|on|at|Trước tháng dùng “in”.
G When's your sports day?|It's in October.|Yes, it is.|It's at school.|“When” hỏi thời gian, không trả lời Yes hay No.
G Tháng cuối cùng của năm là ___.|December|November|January|December là tháng Mười hai.
G When ___ your sports day?|is|are|do|“your sports day” là một ngày nên dùng “is”.
A When's your sports day?|Ngày hội thể thao của bạn khi nào?|It's in …|in (january|february|march|april|may|june|july|august|september|october|november|december)
A What sport can you play?|Bạn chơi được môn thể thao nào?|I can play … / I can swim.|i can \\w+
D Emma|When's your sports day, Tom?|Ngày hội thể thao của bạn khi nào, Tom?
D Tom|It's in October. When's yours?|Vào tháng Mười. Còn của bạn?
D Emma|It's in December.|Vào tháng Mười hai.
D Tom|What sport do you play?|Bạn chơi môn gì?
D Emma|I play table tennis.|Tớ chơi bóng bàn.
DQ Emma chơi môn gì?|Bóng bàn|Bóng rổ|Bóng đá|Emma nói “I play table tennis.”
R Our school sports day is in October. It is a big day. The playground is very noisy. Some students play basketball. The girls in my class skip. My best friend and I play table tennis. Our class doesn't win the first prize, but we are happy. We try our best and play together. I love sports day.
RQ Ngày hội thể thao vào tháng mấy?|Tháng Mười|Tháng Chín|Tháng Mười hai|“Our school sports day is in October.”
RQ Sân trường thế nào?|Rất ồn ào|Rất yên tĩnh|Rất tối|“The playground is very noisy.”: noisy là ồn ào.
RQ Các bạn gái làm gì?|Nhảy dây|Chơi bóng rổ|Chạy|“The girls in my class skip.”: skip là nhảy dây.
RQ Vì sao các bạn vẫn vui dù không được giải nhất?|Vì đã cố gắng và chơi cùng nhau|Vì được quà|Vì được về sớm|“We try our best and play together.”
T Viết 2 câu: hỏi ngày hội thể thao có phải vào tháng Sáu không và trả lời.|2|Is your sports day in June? /No, it isn't. /It's in |Is your sports day in June? Yes, it is.|Có “it is” hoặc “it isn't”|it (is|isn't)
T Viết 2 câu: ngày hội thể thao khi nào và em chơi môn gì.|2|Our sports day is in /I play |Our sports day is in October. I play football.|Có “in” và tên tháng viết hoa|in (January|February|March|April|May|June|July|August|September|October|November|December)
T Viết 3 câu về ngày hội thể thao ở trường em.|3|Our sports day is in /I play /We are |Our sports day is in November. I play table tennis. We are happy.|Có “sports day”|sports day`,

`U Our summer holidays|Kỳ nghỉ hè của chúng mình
W beach|🏖️|bãi biển|I was at the beach.|Tớ đã ở bãi biển.
W campsite|🏕️|khu cắm trại|We were at the campsite.|Chúng tớ đã ở khu cắm trại.
W countryside|🌾|vùng nông thôn|She was in the countryside.|Bạn ấy đã ở nông thôn.
W zoo|🦁|sở thú|I was at the zoo last weekend.|Cuối tuần trước tớ ở sở thú.
P Hỏi có ở nơi nào đó không|*Were you* at / in + nơi chốn + last weekend?;;Yes, I *was*. / No, I *wasn't*.|Nói việc đã qua: I đi với was, you đi với were. wasn't = was not.
Q Were you at the beach last weekend?|Cuối tuần trước bạn ở bãi biển phải không?|Yes, I was.|Đúng vậy.
Q Were you in the countryside last weekend?|Cuối tuần trước bạn ở nông thôn phải không?|No, I wasn't. I was at the zoo.|Không. Tớ ở sở thú.
Q Were you at the campsite yesterday?|Hôm qua bạn ở khu cắm trại phải không?|No, I wasn't. I was at home.|Không. Tớ ở nhà.
G ___ you at the beach last weekend?|Were|Was|Are|“you” đi với “were” khi nói việc đã qua.
G Were you at the zoo? – Yes, I ___.|was|were|am|“I” đi với “was” khi nói việc đã qua.
G Were you at school yesterday? – No, I ___.|wasn't|was|weren't|Trả lời “No” thì dùng “wasn't”.
G I was ___ the countryside.|in|at|on|Nói “in the countryside”, “at the beach”.
G Từ nào chỉ việc đã qua?|last weekend|today|now|“last weekend” là cuối tuần trước.
A Were you at school yesterday?|Hôm qua bạn có ở trường không?|Yes, I was. / No, I wasn't.|yes|no
A Were you at the beach last summer?|Mùa hè năm ngoái bạn ở bãi biển phải không?|Yes, I was. / No, I wasn't.|yes|no
D Hoa|Hi, Tom. Were you at home last weekend?|Chào Tom. Cuối tuần trước bạn có ở nhà không?
D Tom|No, I wasn't.|Không, tớ không ở nhà.
D Hoa|Were you at the beach?|Bạn ở bãi biển à?
D Tom|Yes, I was. It was great!|Đúng rồi. Tuyệt lắm!
D Hoa|I was in the countryside with my grandparents.|Tớ thì ở quê với ông bà.
DQ Cuối tuần trước Hoa ở đâu?|Ở nông thôn|Ở bãi biển|Ở nhà|Hoa nói “I was in the countryside”. Bãi biển là nơi Tom đến.
W Bangkok|🇹🇭|Băng Cốc|I was in Bangkok last summer.|Mùa hè năm ngoái tớ ở Băng Cốc.
W Sydney|🇦🇺|Xít-ni|He was in Sydney last year.|Năm ngoái bạn ấy ở Xít-ni.
W Tokyo|🗼|Tô-ky-ô|She was in Tokyo with her mother.|Bạn ấy ở Tô-ky-ô với mẹ.
W London|🎡|Luân Đôn|We were in London last summer.|Mùa hè năm ngoái chúng tớ ở Luân Đôn.
P Hỏi đã ở đâu|*Where were you* + thời gian?;;*I was* in / at + nơi chốn.|Trước tên thành phố dùng in: in Tokyo. Nói at the beach, at the campsite.
Q Where were you last summer?|Mùa hè năm ngoái bạn ở đâu?|I was in Tokyo.|Tớ ở Tô-ky-ô.
Q Where were you last weekend?|Cuối tuần trước bạn ở đâu?|I was at the zoo.|Tớ ở sở thú.
Q Where were you yesterday, Jack?|Hôm qua bạn ở đâu, Jack?|I was at home.|Tớ ở nhà.
G Where ___ you last summer?|were|was|are|“you” đi với “were” khi nói việc đã qua.
G I ___ in Sydney last year.|was|were|am|“I” đi với “was” khi nói việc đã qua.
G ___ were you yesterday?|Where|Who|What|Hỏi ở đâu dùng “Where”.
G Where were you last weekend?|I was at the beach.|I am at school.|Yes, I was.|Câu hỏi hỏi nơi chốn trong quá khứ.
G She was ___ Bangkok.|in|on|to|Trước tên thành phố dùng “in”.
A Where were you last weekend?|Cuối tuần trước bạn ở đâu?|I was at … / I was in …|i was (at|in|on) \\w+
A Where were you yesterday?|Hôm qua bạn ở đâu?|I was at …|i was (at|in|on) \\w+
D Emma|Welcome back, Huy!|Mừng bạn trở lại, Huy!
D Huy|Hi, Emma. Where were you last summer?|Chào Emma. Mùa hè vừa rồi bạn ở đâu?
D Emma|I was in London with my family.|Tớ ở Luân Đôn với gia đình.
D Huy|Was it fun?|Có vui không?
D Emma|Yes, it was. Where were you?|Vui lắm. Còn bạn ở đâu?
D Huy|I was at the campsite with my dad.|Tớ ở khu cắm trại với bố.
DQ Mùa hè Huy ở đâu?|Khu cắm trại|Luân Đôn|Bãi biển|Huy nói “I was at the campsite with my dad.”
R Last summer, I was at the beach in Nha Trang. My family was there, too. We were in a small hotel near the sea. The water was blue and clean. My brother and I were very happy. On the last day, we were on an island. It was a great holiday. Where were you last summer?
RQ Mùa hè năm ngoái bạn nhỏ ở đâu?|Nha Trang|Hà Nội|Luân Đôn|“I was at the beach in Nha Trang.”
RQ Khách sạn như thế nào?|Nhỏ, gần biển|To, gần núi|Xa biển|“a small hotel near the sea”.
RQ Nước biển thế nào?|Xanh và sạch|Lạnh|Bẩn|“The water was blue and clean.”
RQ Ngày cuối cùng cả nhà ở đâu?|Trên một hòn đảo|Ở nhà|Ở sở thú|“On the last day, we were on an island.”: island là hòn đảo.
T Viết 2 câu: hỏi cuối tuần trước bạn có ở bãi biển không và trả lời.|2|Were you at the beach last weekend? /Yes, I was. /No, I wasn't. |Were you at the beach last weekend? No, I wasn't.|Có “was” hoặc “wasn't”|I was(n't)?
T Viết 2 câu: hôm qua và cuối tuần trước em ở đâu.|2|I was at /yesterday. /last weekend. |I was at school yesterday. I was at the zoo last weekend.|Có “I was”|I was
T Viết 3 câu về kỳ nghỉ hè của em.|3|Last summer, I was /It was /We were |Last summer, I was at the beach. It was beautiful. We were happy.|Có “was” hoặc “were”|\\b(was|were)\\b`);
