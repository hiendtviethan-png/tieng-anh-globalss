/* NỘI DUNG LỚP 3, UNIT 1-10 (giáo viên sửa ở đây, các phần cách nhau bằng dấu | )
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
SPEC.push(`U Hello|Xin chào
W hello|👋|xin chào|Hello. I'm Tom.|Xin chào. Tớ là Tom.
W hi|🙋|chào (với bạn bè)|Hi, Tom. I'm Hoa.|Chào Tom. Tớ là Hoa.
W fine|🙂|khỏe|I'm fine.|Tớ khỏe.
W thank you|🙏|cảm ơn|Fine, thank you.|Tớ khỏe, cảm ơn bạn.
P Chào hỏi và hỏi thăm|Hello. / Hi. *I'm* + tên.;;How are *you*? *I'm fine*, thank you.|I'm = I am. Khi gọi tên bạn, nhớ dấu phẩy: Hi, Tom.
Q Hello. I'm Hoa.|Xin chào. Tớ là Hoa.|Hi, Hoa. I'm Tom.|Chào Hoa. Tớ là Tom.
Q How are you?|Bạn khỏe không?|I'm fine, thank you.|Tớ khỏe, cảm ơn bạn.
Q How are you, Huy?|Bạn khỏe không, Huy?|Fine, thank you.|Khỏe, cảm ơn bạn.
G How ___ you?|are|is|am|“you” luôn đi với “are”.
G ___ are you?|How|What|Who|Hỏi thăm sức khỏe dùng “How”.
G Hello. ___ Emma.|I'm|You|Are|“I'm” nghĩa là “Tớ là”.
G How are you?|Fine, thank you.|I'm Tom.|Goodbye.|Bạn hỏi thăm sức khỏe nên trả lời “Fine, thank you.”
G I ___ fine.|am|is|are|“I” luôn đi với “am”.
A Hello. I'm Tom.|Xin chào. Tớ là Tom.|Hi, Tom. I'm …|(hi|hello|high).* i am \\w+
A How are you?|Bạn khỏe không?|I'm fine, thank you.|fine|good|well|ok
D Tom|Hello. I'm Tom.|Xin chào. Tớ là Tom.
D Hoa|Hi, Tom. I'm Hoa.|Chào Tom. Tớ là Hoa.
D Tom|How are you, Hoa?|Bạn khỏe không, Hoa?
D Hoa|I'm fine, thank you. And you?|Tớ khỏe, cảm ơn bạn. Còn bạn?
D Tom|Fine, thank you.|Khỏe, cảm ơn bạn.
DQ Hai bạn đang làm gì?|Chào hỏi nhau|Chơi bóng|Ăn cơm|Hai bạn nói “Hello”, “Hi” và hỏi “How are you?”.
W goodbye|🚪|tạm biệt|Goodbye, Miss Lan.|Em chào cô Lan ạ.
W bye|👋|tạm biệt (với bạn bè)|Bye, Emma.|Tạm biệt Emma.
W nice to meet you|🤝|rất vui được gặp bạn|Hi, Yuki. Nice to meet you.|Chào Yuki. Rất vui được gặp bạn.
W see you later|⏰|hẹn gặp lại|Bye. See you later.|Tạm biệt. Hẹn gặp lại.
P Làm quen và chào tạm biệt|*Nice to meet you*.;;*Goodbye*. / Bye. *See you later*.|Nice to meet you dùng khi gặp ai lần đầu. Với thầy cô nên nói Goodbye, với bạn bè nói Bye.
Q Nice to meet you.|Rất vui được gặp bạn.|Nice to meet you, too.|Tớ cũng rất vui được gặp bạn.
Q Goodbye, Miss Lan.|Em chào cô Lan ạ.|Goodbye, Huy.|Cô chào Huy.
Q Bye, Tom.|Tạm biệt Tom.|Bye, Hoa. See you later.|Tạm biệt Hoa. Hẹn gặp lại.
G Nice to ___ you.|meet|see|go|Cả cụm là “Nice to meet you”.
G Goodbye, Miss Lan.|Goodbye, Huy.|Hello, Huy.|Fine, thank you.|Đáp lại lời tạm biệt bằng “Goodbye”.
G See you ___.|later|fine|hello|“See you later” là “Hẹn gặp lại”.
G Gặp bạn mới lần đầu, em nói gì?|Nice to meet you.|Goodbye.|See you later.|“Nice to meet you” là “Rất vui được gặp bạn”.
G Tan học, em nói gì với cô?|Goodbye, Miss Lan.|Hello, Miss Lan.|Nice to meet you.|Tan học là lúc chào tạm biệt.
A Nice to meet you.|Rất vui được gặp bạn.|Nice to meet you, too.|nice to meet you
A Goodbye.|Tạm biệt.|Goodbye. / Bye. See you later.|bye|see you
D Miss Lan|Hello. I'm Miss Lan.|Xin chào. Cô là cô Lan.
D Huy|Hello, Miss Lan. I'm Huy.|Em chào cô Lan ạ. Em là Huy.
D Miss Lan|Nice to meet you, Huy.|Rất vui được gặp em, Huy.
D Huy|Nice to meet you, too.|Em cũng rất vui được gặp cô ạ.
D Miss Lan|Goodbye, Huy. See you later.|Tạm biệt Huy. Hẹn gặp lại em.
D Huy|Goodbye, Miss Lan.|Em chào cô Lan ạ.
DQ Huy đang nói chuyện với ai?|Cô giáo|Bạn cùng lớp|Mẹ|Người kia nói “I'm Miss Lan.”
R Hello. I'm Emma. This is my friend, Huy. Hi, Huy. How are you? Huy is fine. Nice to meet you, Huy. Bye. See you later.
RQ Ai đang nói trong bài?|Emma|Huy|Tom|Câu đầu: “I'm Emma.”
RQ Bạn của Emma tên là gì?|Huy|Hoa|Jack|“This is my friend, Huy.”
RQ Huy thế nào?|Khỏe|Mệt|Buồn|“Huy is fine.”: fine là khỏe.
RQ Cuối bài, Emma nói gì?|Hẹn gặp lại|Cảm ơn|Xin lỗi|“See you later” là “Hẹn gặp lại”.
T Viết 2 câu: chào và nói tên em.|2|Hello. /I'm |Hello. I'm Hoa.|Có “I'm” và tên em|\\bI('m| am) [A-Z]
T Viết 2 câu: chào tạm biệt một người bạn.|2|Goodbye, /Bye, /See you later. |Bye, Tom. See you later.|Có lời tạm biệt|[Bb]ye|See you
T Viết 3 câu: chào, nói tên em và hỏi thăm bạn.|3|Hello. /I'm /How are you? |Hello. I'm Hoa. How are you?|Có “How are you?”|How are you`,

`U Our names|Tên của chúng ta
W name|📛|tên|My name's Emma.|Tớ tên là Emma.
W what|❓|gì, cái gì|What's your name?|Bạn tên là gì?
W my|👧|của tớ|My name's Huy.|Tớ tên là Huy.
W your|👉|của bạn|Is your name Tom?|Có phải bạn tên là Tom không?
P Hỏi và nói tên|What's *your* name?;;*My* name's + tên.|What's = What is. name's = name is. Tên người luôn viết hoa chữ cái đầu.
Q What's your name?|Bạn tên là gì?|My name's Hoa.|Tớ tên là Hoa.
Q Hi. What's your name?|Chào bạn. Bạn tên là gì?|My name's Jack.|Tớ tên là Jack.
Q Hello. What's your name?|Xin chào. Bạn tên là gì?|Hi. My name's Yuki.|Chào bạn. Tớ tên là Yuki.
G ___ your name?|What's|How's|Who|Hỏi tên dùng “What's”.
G What's ___ name?|your|you|I|“your name” là “tên của bạn”.
G ___ name's Tom.|My|I|Me|“My name” là “tên của tớ”.
G What's your name?|My name's Hoa.|I'm fine.|Goodbye.|Câu hỏi hỏi tên nên trả lời tên.
G My name ___ Emma.|is|are|am|“My name” đi với “is”.
A What's your name?|Bạn tên là gì?|My name's …|(my name is|i am) \\w+
A Hello. What's your name?|Xin chào. Bạn tên là gì?|Hi. My name's …|(my name is|i am) \\w+
D Emma|Hello. What's your name?|Xin chào. Bạn tên là gì?
D Huy|My name's Huy. What's your name?|Tớ tên là Huy. Bạn tên là gì?
D Emma|My name's Emma.|Tớ tên là Emma.
D Huy|Nice to meet you, Emma.|Rất vui được gặp bạn, Emma.
D Emma|Nice to meet you, too.|Tớ cũng rất vui được gặp bạn.
DQ Hai bạn hỏi nhau điều gì?|Tên|Tuổi|Màu sắc|Cả hai bạn đều hỏi “What's your name?”.
W seven|#7|số bảy|I'm seven years old.|Tớ bảy tuổi.
W eight|#8|số tám|I'm eight years old.|Tớ tám tuổi.
W nine|#9|số chín|I'm nine years old.|Tớ chín tuổi.
W ten|#10|số mười|I'm ten years old.|Tớ mười tuổi.
P Hỏi và nói tuổi|How old are *you*?;;*I'm* + số + *years old*.|Từ hai tuổi trở lên dùng years old, có chữ s. Một tuổi là one year old.
Q How old are you?|Bạn bao nhiêu tuổi?|I'm eight years old.|Tớ tám tuổi.
Q How old are you, Tom?|Bạn bao nhiêu tuổi, Tom?|I'm nine years old.|Tớ chín tuổi.
Q Hi, Yuki. How old are you?|Chào Yuki. Bạn bao nhiêu tuổi?|I'm ten years old.|Tớ mười tuổi.
G How ___ are you?|old|name|fine|Hỏi tuổi dùng “How old”.
G I'm eight ___ old.|years|year|name|Tám tuổi là từ hai trở lên nên dùng “years”.
G How old are you?|I'm nine years old.|I'm fine.|My name's Huy.|“How old” hỏi tuổi.
G How old ___ you?|are|is|am|“you” đi với “are”.
G I ___ seven years old.|am|is|are|“I” đi với “am”.
A How old are you?|Bạn bao nhiêu tuổi?|I'm … years old.|i am (five|six|seven|eight|nine|ten|eleven|twelve)
A What's your name? How old are you?|Bạn tên là gì? Bạn bao nhiêu tuổi?|My name's … I'm … years old.|i am (five|six|seven|eight|nine|ten|eleven|twelve)
D Hoa|How old are you, Tom?|Bạn bao nhiêu tuổi, Tom?
D Tom|I'm eight years old. How old are you?|Tớ tám tuổi. Bạn bao nhiêu tuổi?
D Hoa|I'm eight, too!|Tớ cũng tám tuổi!
D Tom|Great! We're the same age.|Tuyệt! Chúng mình bằng tuổi nhau.
DQ Hoa và Tom mấy tuổi?|Cả hai 8 tuổi|Cả hai 9 tuổi|Tom 8, Hoa 10|Tom nói “eight”, Hoa nói “I'm eight, too!”.
R Hello. My name's Jack. I'm nine years old. This is my friend. Her name's Yuki. She's eight years old. What's your name? How old are you?
RQ Jack mấy tuổi?|9 tuổi|8 tuổi|10 tuổi|“I'm nine years old.”: nine là 9.
RQ Bạn của Jack tên là gì?|Yuki|Emma|Hoa|“Her name's Yuki.”
RQ Yuki mấy tuổi?|8 tuổi|9 tuổi|7 tuổi|“She's eight years old.”
RQ Cuối bài, Jack hỏi em điều gì?|Tên và tuổi|Màu em thích|Nhà em ở đâu|Jack hỏi “What's your name?” và “How old are you?”.
T Viết 2 câu: chào và nói tên em, bắt đầu bằng “My name's”.|2|Hello. /My name's |Hello. My name's Hoa.|Có “My name's” và tên em|[Mm]y name('s| is) [A-Z]
T Viết 2 câu: tên em và tuổi của em.|2|My name's /I'm /years old. |My name's Hoa. I'm eight years old.|Có “years old”|years old
T Viết 3 câu: chào, nói tên và tuổi của em.|3|Hello. /My name's /I'm /years old. |Hello. My name's Hoa. I'm eight years old.|Có “years old”|years old`,

`U Our friends|Bạn của chúng ta
W friend|🧑‍🤝‍🧑|bạn|This is my friend.|Đây là bạn của tớ.
W this|👇|đây (ở gần)|This is Hoa.|Đây là Hoa.
W that|👉|kia (ở xa)|That's Tom.|Kia là Tom.
W teacher|👩‍🏫|thầy cô giáo|This is my teacher.|Đây là cô giáo của tớ.
P Giới thiệu bạn|*This is* + tên.;;*That's* + tên.|This dùng cho người ở gần, that dùng cho người ở xa. That's = That is.
Q This is Emma.|Đây là Emma.|Hello, Emma.|Xin chào Emma.
Q That's Huy.|Kia là Huy.|Hi, Huy.|Chào Huy.
Q This is my friend, Jack.|Đây là Jack, bạn của tớ.|Nice to meet you, Jack.|Rất vui được gặp bạn, Jack.
G This ___ Hoa.|is|are|am|“This” đi với “is”.
G Bạn đứng ngay cạnh em: ___ is Tom.|This|That|What|Người ở gần dùng “This”.
G Bạn đứng ở đằng xa: ___ Emma.|That's|This is|What's|Người ở xa dùng “That's”.
G This is my ___, Yuki.|friend|fine|hello|“my friend” là “bạn của tớ”.
G That's = ?|That is|That are|That am|'s ở đây là “is” viết tắt.
A Hi! Who is your friend?|Chào bạn! Bạn của bạn là ai?|This is my friend, …|this is|my friend
A This is my friend, Tom.|Đây là Tom, bạn của tớ.|Hello, Tom. / Nice to meet you.|hello|hi|nice to meet you
D Hoa|Hi, Emma. This is my friend, Huy.|Chào Emma. Đây là Huy, bạn của tớ.
D Emma|Hello, Huy. Nice to meet you.|Xin chào Huy. Rất vui được gặp bạn.
D Huy|Nice to meet you, too.|Tớ cũng rất vui được gặp bạn.
D Hoa|And that's Tom.|Còn kia là Tom.
D Emma|Hi, Tom!|Chào Tom!
DQ Hoa đang làm gì?|Giới thiệu các bạn|Hỏi tuổi|Chào tạm biệt|Hoa nói “This is my friend, Huy” và “that's Tom”.
W yes|✅|đúng, vâng|Yes, it is.|Đúng rồi.
W no|❌|không|No, it isn't.|Không phải.
W boy|👦|bạn trai|That boy is Jack.|Bạn trai kia là Jack.
W girl|👧|bạn gái|This girl is Yuki.|Bạn gái này là Yuki.
P Hỏi xem có phải ai đó không|*Is this* / *Is that* + tên?;;*Yes, it is*. / *No, it isn't*. It's + tên.|Muốn hỏi thì đưa Is lên đầu câu. isn't = is not.
Q Is this Hoa?|Đây có phải là Hoa không?|Yes, it is.|Đúng rồi.
Q Is that Tom?|Kia có phải là Tom không?|No, it isn't. It's Jack.|Không phải. Đó là Jack.
Q Is that your friend?|Kia có phải là bạn của bạn không?|Yes, it is. It's Emma.|Đúng rồi. Đó là Emma.
G ___ this Huy?|Is|Are|Am|“this” đi với “is”.
G Is that Yuki? – Yes, it ___.|is|isn't|are|Trả lời “Yes” thì dùng “it is”.
G Is this Tom? – No, it ___.|isn't|is|aren't|Trả lời “No” thì dùng “it isn't”.
G Câu nào là câu hỏi?|Is that Emma?|That is Emma.|This is Emma.|Câu hỏi có “Is” đứng đầu và dấu hỏi ở cuối.
G Is that Jack? – No, it isn't. ___ Tom.|It's|Is|Yes|“It's Tom” là “Đó là Tom”.
A Is this an English lesson?|Đây có phải là giờ tiếng Anh không?|Yes, it is.|yes
A Is your name Jack?|Có phải bạn tên là Jack không?|No. My name's … / Yes.|no|yes|my name is
D Tom|Is that Yuki?|Kia có phải là Yuki không?
D Hoa|No, it isn't. It's Emma.|Không phải. Đó là Emma.
D Tom|Is this Yuki?|Đây có phải là Yuki không?
D Hoa|Yes, it is. She's my friend.|Đúng rồi. Bạn ấy là bạn của tớ.
D Tom|Hello, Yuki!|Xin chào Yuki!
DQ Tom đang tìm ai?|Yuki|Emma|Huy|Tom hỏi “Is that Yuki?” rồi “Is this Yuki?”.
R This is my class. This is my teacher, Miss Lan. This girl is Hoa. She's my friend. That boy is Tom. He's my friend, too. I like my friends.
RQ Cô giáo tên là gì?|Cô Lan|Cô Hoa|Cô Mai|“This is my teacher, Miss Lan.”
RQ Hoa là ai?|Bạn của người viết|Cô giáo|Chị gái|“This girl is Hoa. She's my friend.”
RQ Tom đứng ở đâu?|Ở xa|Ở ngay cạnh|Ở nhà|Bài dùng “That boy”, that chỉ người ở xa.
RQ Người viết thấy các bạn thế nào?|Rất thích|Không thích|Không nói|“I like my friends.”: like là thích.
T Viết 2 câu giới thiệu hai người bạn.|2|This is /That's /my friend, |This is Hoa. That's Tom.|Có “This is” hoặc “That's”|This is|That('s| is)
T Viết 2 câu: hỏi “Kia có phải là Tom không?” và trả lời “Đúng rồi.”|2|Is that /Yes, it is. /No, it isn't. |Is that Tom? Yes, it is.|Có “Is that”|Is (that|this)
T Viết 3 câu giới thiệu cô giáo và hai người bạn.|3|This is my teacher, /This is my friend, /That's |This is my teacher, Miss Lan. This is my friend, Hoa. That's Tom.|Có “This is”|This is`,

`U Our bodies|Cơ thể chúng ta
W eye|👁️|mắt|It's an eye.|Đó là một con mắt.
W ear|👂|tai|It's an ear.|Đó là một cái tai.
W nose|👃|mũi|It's a nose.|Đó là một cái mũi.
W mouth|👄|miệng|It's a mouth.|Đó là một cái miệng.
P Hỏi đây là gì|*What's this*?;;*It's a* / *an* + bộ phận.|Dùng an trước từ bắt đầu bằng a, e, i, o, u: an eye, an ear. Còn lại dùng a: a nose, a hand.
Q What's this?|Đây là cái gì?|It's a nose.|Đó là một cái mũi.
Q What's that?|Kia là cái gì?|It's an ear.|Đó là một cái tai.
Q What's this, Huy?|Đây là cái gì, Huy?|It's a mouth.|Đó là một cái miệng.
G It's ___ ear.|an|a|are|“ear” bắt đầu bằng chữ e nên dùng “an”.
G It's ___ nose.|a|an|are|“nose” bắt đầu bằng chữ n nên dùng “a”.
G ___ this? – It's a mouth.|What's|Who's|How's|Hỏi “cái gì” dùng “What's”.
G What's this?|It's an eye.|I'm an eye.|Yes, it is.|Trả lời “What's this?” bằng “It's …”.
G It's ___ eye.|an|a|is|“eye” bắt đầu bằng chữ e nên dùng “an”.
A What's this? (chỉ vào mũi)|Đây là cái gì?|It's a nose.|nose
A What's this? (chỉ vào tai)|Đây là cái gì?|It's an ear.|(an ear|a near|ear|year)
D Miss Lan|Look! What's this?|Các em nhìn này! Đây là cái gì?
D Hoa|It's a nose.|Đó là một cái mũi ạ.
D Miss Lan|Good! And what's this?|Giỏi lắm! Còn đây là cái gì?
D Huy|It's an ear.|Đó là một cái tai ạ.
D Miss Lan|Very good!|Rất giỏi!
DQ Cô và các bạn đang học về gì?|Bộ phận cơ thể|Con vật|Đồ ăn|Các bạn nói “nose” và “ear”.
W face|🙂|khuôn mặt|Touch your face.|Hãy chạm vào mặt của em.
W hand|✋|bàn tay|Open your hand.|Hãy xòe bàn tay của em ra.
W hair|💇|tóc|Touch your hair.|Hãy chạm vào tóc của em.
W touch|👆|chạm vào|Touch your nose.|Hãy chạm vào mũi của em.
P Làm theo yêu cầu|*Touch* your + bộ phận.;;*Open* / *Close* your + bộ phận.|Câu yêu cầu bắt đầu ngay bằng động từ, không cần you. open là mở, close là nhắm, khép.
Q Touch your nose.|Hãy chạm vào mũi của em.|Open your mouth.|Hãy há miệng ra.
Q Close your eyes.|Hãy nhắm mắt lại.|Open your eyes.|Hãy mở mắt ra.
Q Touch your ears.|Hãy chạm vào tai của em.|Touch your hair.|Hãy chạm vào tóc của em.
G ___ your face.|Touch|It's|What's|“Touch” là “chạm vào”.
G Muốn bạn nhắm mắt, em nói gì?|Close your eyes.|Open your eyes.|Touch your eyes.|“Close” là “nhắm, khép lại”.
G Open ___ mouth.|your|you|I|“your mouth” là “miệng của em”.
G Cô nói “Touch your hair.” Em làm gì?|Chạm vào tóc|Há miệng|Nhắm mắt|“hair” là “tóc”.
G ___ your mouth. (há ra)|Open|Close|Touch|“Open” là “mở, há ra”.
A Touch your nose. What's this?|Hãy chạm vào mũi. Đây là cái gì?|It's a nose.|nose
A Can you say: “Open your mouth”?|Em nói được “Open your mouth” không?|Open your mouth.|open your mouth
D Tom|Let's play! Touch your nose.|Chơi nào! Chạm vào mũi đi.
D Emma|OK. Now, close your eyes.|Được. Bây giờ nhắm mắt lại.
D Tom|OK. Open your mouth.|Được. Há miệng ra.
D Emma|Touch your hair.|Chạm vào tóc đi.
D Tom|This is fun!|Vui quá!
DQ Hai bạn đang làm gì?|Chơi trò làm theo lời|Đánh răng|Vẽ tranh|Hai bạn lần lượt ra lệnh: touch, close, open.
R Look at my robot. This is its face. It has two eyes and a big mouth. It has two ears and a small nose. It has no hair. Touch its hand. It says hello.
RQ Đoạn văn tả cái gì?|Một con rô-bốt|Một em bé|Một con mèo|“Look at my robot.”
RQ Miệng của nó thế nào?|To|Nhỏ|Không có|“a big mouth”: big là to.
RQ Nó không có gì?|Tóc|Mũi|Tai|“It has no hair.”
RQ Nó làm gì khi em chạm vào tay?|Nói xin chào|Nhắm mắt|Khóc|“Touch its hand. It says hello.”
T Viết 2 câu: “Đó là một cái mũi. Đó là một cái tai.”|2|It's a /It's an |It's a nose. It's an ear.|Có “It's a” và “It's an”|It's an?
T Viết 2 câu yêu cầu bạn chạm vào một bộ phận cơ thể.|2|Touch your /Open your /Close your |Touch your nose. Close your eyes.|Có “Touch”, “Open” hoặc “Close”|Touch|Open|Close
T Viết 3 câu để chơi trò “Làm theo lời tớ”.|3|Touch your /Open your /Close your |Touch your face. Open your mouth. Close your eyes.|Có “your”|your`,

`U My hobbies|Sở thích của tớ
W singing|🎤|hát|It's singing.|Đó là ca hát.
W dancing|💃|nhảy múa|It's dancing.|Đó là nhảy múa.
W drawing|✏️|vẽ (bằng bút chì)|It's drawing.|Đó là vẽ tranh.
W swimming|🏊|bơi|It's swimming.|Đó là bơi lội.
P Hỏi về sở thích|What's *your hobby*?;;*It's* + từ có đuôi *-ing*.|hobby là sở thích. Nhớ thêm -ing: sing, singing. Riêng swim thành swimming, có hai chữ m.
Q What's your hobby?|Sở thích của bạn là gì?|It's swimming.|Đó là bơi lội.
Q What's your hobby, Emma?|Sở thích của bạn là gì, Emma?|It's singing.|Đó là ca hát.
Q Hi, Jack. What's your hobby?|Chào Jack. Sở thích của bạn là gì?|It's drawing.|Đó là vẽ tranh.
G What's your ___?|hobby|fine|eight|“hobby” là “sở thích”.
G It's ___.|singing|sing|sings|Sau “It's” dùng từ có đuôi -ing.
G What's your hobby?|It's dancing.|I'm eight.|It's a nose.|Câu hỏi hỏi sở thích.
G swim → ?|swimming|swiming|swims|“swim” gấp đôi chữ m rồi thêm -ing.
G ___ your hobby?|What's|How|Who|Hỏi “là gì” dùng “What's”.
A What's your hobby?|Sở thích của bạn là gì?|It's … (singing, drawing, …)|\\w+ing
A What's your name? What's your hobby?|Bạn tên là gì? Sở thích của bạn là gì?|My name's … My hobby is …|\\w+ing
D Hoa|What's your hobby, Jack?|Sở thích của bạn là gì, Jack?
D Jack|It's drawing. What's your hobby?|Đó là vẽ tranh. Sở thích của bạn là gì?
D Hoa|It's singing.|Đó là ca hát.
D Jack|Great! I like singing, too.|Tuyệt! Tớ cũng thích hát.
DQ Sở thích của Hoa là gì?|Ca hát|Vẽ|Bơi lội|Hoa nói “It's singing.”
W running|🏃|chạy bộ|I like running.|Tớ thích chạy bộ.
W cooking|🍳|nấu ăn|I like cooking.|Tớ thích nấu ăn.
W painting|🎨|vẽ màu|I like painting.|Tớ thích vẽ màu.
W walking|🚶|đi bộ|I like walking.|Tớ thích đi bộ.
P Nói điều mình thích|*I like* + từ có đuôi *-ing*.;;*My hobby is* + từ có đuôi *-ing*.|Sau I like cũng dùng đuôi -ing khi nói về sở thích. run thành running, có hai chữ n.
Q What do you like?|Bạn thích gì?|I like cooking.|Tớ thích nấu ăn.
Q I like running.|Tớ thích chạy bộ.|I like running, too.|Tớ cũng thích chạy bộ.
Q What's your hobby?|Sở thích của bạn là gì?|My hobby is painting.|Sở thích của tớ là vẽ màu.
G I ___ cooking.|like|likes|am|“I” đi với “like”, không thêm s.
G My hobby ___ running.|is|are|am|“My hobby” đi với “is”.
G I like ___.|painting|paint a|paints|Sau “I like” dùng từ có đuôi -ing.
G run → ?|running|runing|runs|“run” gấp đôi chữ n rồi thêm -ing.
G ___ hobby is walking.|My|I|Me|“My hobby” là “sở thích của tớ”.
A What do you like?|Bạn thích gì?|I like …|i like \\w+
A I like singing. And you?|Tớ thích hát. Còn bạn?|I like …, too. / I like …|i like \\w+
D Tom|I like running. And you, Yuki?|Tớ thích chạy bộ. Còn bạn, Yuki?
D Yuki|I like cooking.|Tớ thích nấu ăn.
D Tom|Cooking? Great!|Nấu ăn à? Tuyệt!
D Yuki|My hobby is painting, too.|Sở thích của tớ còn có vẽ màu nữa.
D Tom|I like your pictures.|Tớ thích tranh của bạn.
DQ Yuki thích những gì?|Nấu ăn và vẽ màu|Chạy bộ và hát|Bơi và nhảy|Yuki nói “cooking” và “painting”.
R My name's Emma. I'm eight years old. My hobby is dancing. I like singing, too. This is my friend, Huy. His hobby is swimming. He likes running, too. What's your hobby?
RQ Sở thích của Emma là gì?|Nhảy múa và hát|Bơi và chạy|Nấu ăn|“My hobby is dancing. I like singing, too.”
RQ Huy là ai?|Bạn của Emma|Em trai|Thầy giáo|“This is my friend, Huy.”
RQ Sở thích của Huy là gì?|Bơi và chạy bộ|Hát|Vẽ|“His hobby is swimming. He likes running, too.”
RQ Emma mấy tuổi?|8 tuổi|9 tuổi|7 tuổi|“I'm eight years old.”
T Viết 2 câu: hỏi sở thích của bạn và trả lời.|2|What's your hobby? /It's |What's your hobby? It's singing.|Có từ đuôi -ing|\\w+ing\\b
T Viết 2 câu về hai điều em thích làm.|2|I like /My hobby is |I like singing. I like drawing.|Có “I like” hoặc “My hobby is”|I like|[Mm]y hobby is
T Viết 3 câu: tên, tuổi và sở thích của em.|3|My name's /I'm /years old. /My hobby is |My name's Hoa. I'm eight years old. My hobby is singing.|Có từ đuôi -ing|\\w+ing\\b`,

`U Our school|Trường của chúng ta
W school|🏫|trường học|Is this our school?|Đây có phải là trường của chúng ta không?
W classroom|🧑‍🏫|lớp học|This is our classroom.|Đây là lớp học của chúng ta.
W library|📚|thư viện|That's our library.|Kia là thư viện của chúng ta.
W gym|🏋️|phòng thể dục|Is that our gym?|Kia có phải là phòng thể dục của chúng ta không?
P Hỏi về phòng trong trường|*Is this* / *Is that* our + phòng?;;Yes, it is. / No, it isn't.|our là của chúng ta. Ở gần hỏi Is this, ở xa hỏi Is that.
Q Is this our school?|Đây có phải là trường của chúng ta không?|Yes, it is.|Đúng rồi.
Q Is that our library?|Kia có phải là thư viện của chúng ta không?|No, it isn't. It's our gym.|Không phải. Đó là phòng thể dục.
Q Is this our classroom?|Đây có phải là lớp học của chúng ta không?|Yes, it is. It's big.|Đúng rồi. Lớp rất to.
G Is this ___ library?|our|we|us|“our library” là “thư viện của chúng ta”.
G ___ that our gym?|Is|Are|Am|“that” đi với “is”.
G Is this our school? – Yes, ___.|it is|it isn't|I am|Câu hỏi “Is this …?” trả lời “Yes, it is.”
G Em đọc sách ở đâu?|library|gym|playground|“library” là “thư viện”.
G Is that our classroom? – No, it ___.|isn't|is|are|Trả lời “No” dùng “it isn't”.
A Is your school big?|Trường của bạn có to không?|Yes, it is. / No, it isn't.|yes|no
A What's this? (nhìn hình: thư viện)|Đây là gì?|It's our library.|library
D Yuki|Is this our school?|Đây có phải là trường của chúng ta không?
D Huy|Yes, it is.|Đúng rồi.
D Yuki|It's big! Is that our library?|To quá! Kia có phải là thư viện không?
D Huy|No, it isn't. It's our gym.|Không phải. Đó là phòng thể dục.
D Yuki|And where is our classroom?|Thế lớp mình ở đâu?
D Huy|This is our classroom.|Lớp mình đây này.
DQ Huy đang giúp Yuki làm gì?|Tìm các phòng trong trường|Làm bài tập|Tìm sách|Yuki hỏi về trường, phòng thể dục và lớp học.
W playground|🤸|sân chơi|Let's go to the playground.|Chúng mình ra sân chơi nhé.
W computer room|💻|phòng máy tính|Let's go to the computer room.|Chúng mình đến phòng máy tính nhé.
W art room|🎨|phòng mỹ thuật|Let's go to the art room.|Chúng mình đến phòng mỹ thuật nhé.
W music room|🎵|phòng âm nhạc|Let's go to the music room.|Chúng mình đến phòng âm nhạc nhé.
P Rủ bạn đi đâu đó|*Let's go to the* + phòng.;;*OK, let's go*.|Let's = Let us, dùng để rủ bạn cùng làm. Sau Let's là động từ giữ nguyên.
Q Let's go to the playground.|Chúng mình ra sân chơi nhé.|OK, let's go.|Được, đi thôi.
Q Let's go to the art room.|Chúng mình đến phòng mỹ thuật nhé.|Great! Let's go.|Tuyệt! Đi thôi.
Q Let's go to the library.|Chúng mình đến thư viện nhé.|OK, let's go.|Được, đi thôi.
G ___ go to the gym.|Let's|Is|It's|Rủ bạn dùng “Let's”.
G Let's ___ to the playground.|go|going|goes|Sau “Let's” là động từ giữ nguyên: go.
G Let's go to the music room.|OK, let's go.|Yes, it is.|I'm fine.|Bạn rủ đi nên em đáp “OK, let's go.”
G Let's go ___ the library.|to|in|on|“go to” là “đi đến”.
G Muốn hát, em đến đâu?|music room|computer room|gym|“music room” là “phòng âm nhạc”.
A Let's go to the playground.|Chúng mình ra sân chơi nhé.|OK, let's go.|ok|okay|lets go|yes|great
A Say: “Let's go to the library.”|Em hãy rủ bạn đến thư viện.|Let's go to the library.|lets go to the library
D Tom|Let's go to the playground.|Chúng mình ra sân chơi nhé.
D Hoa|No, it's hot. Let's go to the library.|Không, nóng lắm. Đến thư viện nhé.
D Tom|Is the library open?|Thư viện có mở cửa không?
D Hoa|Yes, it is.|Có.
D Tom|OK, let's go.|Được, đi thôi.
DQ Cuối cùng hai bạn đi đâu?|Thư viện|Sân chơi|Phòng thể dục|Hoa rủ đến “library” và Tom đồng ý.
R This is my school. It's big. This is our classroom. That's our library. I like books. That's the music room. I like singing. Let's go to the playground.
RQ Trường thế nào?|To|Nhỏ|Cũ|“It's big.”
RQ Phòng nào ở gần người nói?|Lớp học|Thư viện|Phòng âm nhạc|“This is our classroom.”: this chỉ nơi ở gần.
RQ Người nói thích gì?|Sách và ca hát|Bơi lội|Máy tính|“I like books.” và “I like singing.”
RQ Cuối bài, người nói rủ đi đâu?|Sân chơi|Thư viện|Nhà|“Let's go to the playground.”
T Viết 2 câu giới thiệu hai nơi trong trường em.|2|This is our /That's our |This is our classroom. That's our library.|Có “our”|our
T Viết 2 câu: rủ bạn ra sân chơi và trả lời đồng ý.|2|Let's go to the /OK, let's go. |Let's go to the playground. OK, let's go.|Có “Let's go”|[Ll]et's go
T Viết 3 câu về trường em.|3|This is my school. /It's /This is our /That's our |This is my school. It's big. That's our library.|Có từ “school”|school`,

`U Classroom instructions|Hướng dẫn trong lớp học
W stand up|🧍|đứng lên|Stand up, please.|Mời em đứng lên.
W sit down|🪑|ngồi xuống|Sit down, please.|Mời em ngồi xuống.
W open your book|📖|mở sách ra|Open your book, please.|Em hãy mở sách ra.
W close your book|📕|gấp sách lại|Close your book, please.|Em hãy gấp sách lại.
P Câu yêu cầu trong lớp|*Stand up*, please. / *Sit down*, please.;;*Don't* + động từ.|Thêm please để lịch sự hơn. Don't = Do not, nghĩa là đừng, không được.
Q Stand up, please.|Mời em đứng lên.|Sit down, please.|Mời em ngồi xuống.
Q Open your book, please.|Em hãy mở sách ra.|Yes, Miss Lan.|Vâng ạ, thưa cô Lan.
Q Don't talk, please.|Các em đừng nói chuyện.|Sorry, Miss Lan.|Em xin lỗi cô ạ.
G ___ up, please.|Stand|Sit|Open|“Stand up” là “đứng lên”.
G Sit ___, please.|down|up|in|“Sit down” là “ngồi xuống”.
G ___ talk!|Don't|Isn't|No|Không cho làm gì dùng “Don't”.
G Open your ___, please.|book|fine|hello|“Open your book” là “mở sách ra”.
G Cô muốn cả lớp gấp sách lại, cô nói gì?|Close your book.|Open your book.|Stand up.|“Close” là “đóng, gấp lại”.
A Open your book, please.|Em hãy mở sách ra.|Yes, Miss Lan.|yes|ok|okay
A Say: “Sit down, please.”|Em hãy mời bạn ngồi xuống.|Sit down, please.|sit down
D Miss Lan|Good morning, class. Sit down, please.|Chào cả lớp. Mời các em ngồi xuống.
D Huy|Thank you, Miss Lan.|Em cảm ơn cô ạ.
D Miss Lan|Open your book, please.|Các em mở sách ra.
D Hoa|Yes, Miss Lan.|Vâng ạ.
D Miss Lan|Tom, don't talk, please.|Tom, em đừng nói chuyện nhé.
D Tom|Sorry, Miss Lan.|Em xin lỗi cô ạ.
DQ Các bạn đang ở đâu?|Trong lớp học|Ở nhà|Ở sân chơi|Cô nói “Good morning, class” và “Open your book”.
W come in|🚪|đi vào|May I come in?|Em xin phép vào lớp ạ?
W go out|🚶|đi ra ngoài|May I go out?|Em xin phép ra ngoài ạ?
W speak English|🗣️|nói tiếng Anh|May I speak English?|Em nói tiếng Anh được không ạ?
W ask a question|🙋|hỏi một câu|May I ask a question?|Em hỏi một câu được không ạ?
P Xin phép thầy cô|*May I* + động từ?;;*Yes, you can*. / *No, you can't*.|May I dùng khi xin phép, rất lịch sự. Sau May I là động từ giữ nguyên.
Q May I come in?|Em xin phép vào lớp ạ?|Yes, you can.|Được, em vào đi.
Q May I go out?|Em xin phép ra ngoài ạ?|No, you can't.|Không được em nhé.
Q May I ask a question?|Em hỏi một câu được không ạ?|Yes, you can.|Được, em hỏi đi.
G ___ I come in?|May|Is|What|Xin phép dùng “May I”.
G May I ___ out?|go|goes|going|Sau “May I” là động từ giữ nguyên: go.
G May I come in?|Yes, you can.|Yes, it is.|I'm fine.|“May I …?” trả lời “Yes, you can.”
G No, you ___.|can't|can|is|“No” đi với “can't”.
G Em muốn ra ngoài, em hỏi thế nào?|May I go out?|May I come in?|Stand up, please.|“go out” là “đi ra ngoài”.
A Say: “May I go out?”|Em hãy xin phép ra ngoài.|May I go out?|(may|can) i go out
A Say: “May I come in?”|Em hãy xin phép vào lớp.|May I come in?|(may|can) i come in
D Jack|Good morning, Miss Lan. May I come in?|Em chào cô Lan ạ. Em xin phép vào lớp ạ?
D Miss Lan|Yes, you can. Sit down, please.|Được, em vào đi. Em ngồi xuống nhé.
D Jack|May I open the window?|Em mở cửa sổ được không ạ?
D Miss Lan|No, you can't. It's cold today.|Không được em nhé. Hôm nay trời lạnh.
D Jack|OK, Miss Lan.|Vâng ạ.
DQ Cô không cho Jack làm gì?|Mở cửa sổ|Vào lớp|Ngồi xuống|Jack hỏi “open the window”, cô nói “No, you can't.”
R This is our English class. Miss Lan is our teacher. Stand up, please. Good morning, Miss Lan. Sit down and open your book. Don't talk in class. May I ask a question? Yes, you can.
RQ Đây là giờ học gì?|Tiếng Anh|Âm nhạc|Thể dục|“This is our English class.”
RQ Trong lớp không được làm gì?|Nói chuyện riêng|Mở sách|Đứng lên|“Don't talk in class.”
RQ Bạn học sinh xin phép điều gì?|Hỏi một câu|Ra ngoài|Về nhà|“May I ask a question?”
RQ Cô trả lời thế nào?|Đồng ý|Không đồng ý|Không trả lời|“Yes, you can.”
T Viết 2 câu yêu cầu dùng trong lớp, có “please”.|2|Stand up, /Sit down, /Open your book, /please. |Stand up, please. Open your book, please.|Có “please”|please
T Viết 2 câu: xin phép vào lớp và cô đồng ý.|2|May I /Yes, you can. /No, you can't. |May I come in? Yes, you can.|Có “May I”|May I
T Viết 3 câu nội quy lớp học, có một câu dùng “Don't”.|3|Open your /Don't /please. |Sit down, please. Open your book. Don't talk.|Có “Don't”|Don't`,

`U My school things|Đồ dùng học tập
W pen|🖊️|bút mực|I have a pen.|Tớ có một cái bút mực.
W pencil|✏️|bút chì|I have a pencil.|Tớ có một cái bút chì.
W ruler|📏|thước kẻ|I have a ruler.|Tớ có một cái thước kẻ.
W eraser||cục tẩy|I have an eraser.|Tớ có một cục tẩy.
P Nói mình có gì|*I have* a / an + đồ dùng.;;*He has* / *She has* a / an + đồ dùng.|I dùng have, he và she dùng has. Nhớ: an eraser, vì eraser bắt đầu bằng chữ e.
Q What do you have?|Bạn có gì?|I have a ruler.|Tớ có một cái thước kẻ.
Q What do you have, Hoa?|Bạn có gì, Hoa?|I have a pen and a pencil.|Tớ có một cái bút mực và một cái bút chì.
Q This is Emma.|Đây là Emma.|She has an eraser.|Bạn ấy có một cục tẩy.
G I ___ a pencil.|have|has|am|“I” đi với “have”.
G She ___ a ruler.|has|have|is|“She” đi với “has”.
G I have ___ eraser.|an|a|is|“eraser” bắt đầu bằng chữ e nên dùng “an”.
G He has ___ pen.|a|an|are|“pen” bắt đầu bằng chữ p nên dùng “a”.
G Tom ___ a ruler.|has|have|are|Tom là một người (he) nên dùng “has”.
A What do you have?|Bạn có gì?|I have a …|i have (a|an|my|one|two)
A What do you have in your hand?|Bạn có gì trong tay?|I have a …|i have
D Miss Lan|What do you have, Huy?|Em có gì vậy, Huy?
D Huy|I have a pen and a ruler.|Em có một cái bút mực và một cái thước kẻ ạ.
D Miss Lan|Good. And you, Hoa?|Tốt lắm. Còn em, Hoa?
D Hoa|I have a pencil and an eraser.|Em có một cái bút chì và một cục tẩy ạ.
D Miss Lan|Great! Let's draw.|Tuyệt! Chúng ta cùng vẽ nào.
DQ Huy có gì?|Bút mực và thước kẻ|Bút chì và tẩy|Sách và vở|Huy nói “a pen and a ruler”.
W book|📘|quyển sách|Do you have a book?|Bạn có sách không?
W notebook|📓|quyển vở|Do you have a notebook?|Bạn có vở không?
W school bag|🎒|cặp sách|Do you have a school bag?|Bạn có cặp sách không?
W pencil case|👝|hộp bút|Do you have a pencil case?|Bạn có hộp bút không?
P Hỏi bạn có gì không|*Do you have* a / an + đồ dùng?;;*Yes, I do*. / *No, I don't*.|don't = do not. Câu hỏi bắt đầu bằng Do thì trả lời bằng do hoặc don't.
Q Do you have a book?|Bạn có sách không?|Yes, I do.|Có.
Q Do you have a pencil case?|Bạn có hộp bút không?|No, I don't.|Tớ không có.
Q Do you have a notebook?|Bạn có vở không?|Yes, I do. Here you are.|Có. Của bạn đây.
G ___ you have a pen?|Do|Are|Is|Hỏi “Bạn có … không?” dùng “Do you have”.
G Do you have a book? – Yes, I ___.|do|am|have a|Hỏi “Do” thì trả lời “I do”.
G Do you have a ruler? – No, I ___.|don't|do|isn't|Trả lời “No” dùng “I don't”.
G Do you ___ a notebook?|have|has|having|Sau “Do you” dùng “have”.
G Em để sách vở vào đâu?|school bag|ruler|eraser|“school bag” là “cặp sách”.
A Do you have a pen?|Bạn có bút mực không?|Yes, I do. / No, I don't.|yes|no
A Do you have a school bag?|Bạn có cặp sách không?|Yes, I do. / No, I don't.|yes|no
D Tom|Do you have a pencil, Yuki?|Bạn có bút chì không, Yuki?
D Yuki|Yes, I do. Here you are.|Có. Của bạn đây.
D Tom|Thank you. Do you have an eraser?|Cảm ơn bạn. Bạn có tẩy không?
D Yuki|No, I don't. Emma has an eraser.|Tớ không có. Emma có tẩy đấy.
D Tom|OK. Thanks, Yuki.|Được. Cảm ơn Yuki.
DQ Yuki cho Tom mượn gì?|Bút chì|Cục tẩy|Thước kẻ|Tom hỏi bút chì, Yuki nói “Here you are.”
R This is my school bag. It's blue. I have three books and two notebooks. I have a pencil case, too. I have a pen, a pencil and a ruler in it. I don't have an eraser. Do you have an eraser?
RQ Cặp sách màu gì?|Xanh dương|Đỏ|Vàng|“It's blue.”
RQ Bạn ấy có mấy quyển sách?|3 quyển|2 quyển|4 quyển|“three books”: three là 3.
RQ Trong hộp bút có gì?|Bút mực, bút chì, thước|Tẩy và kéo|Sách|“a pen, a pencil and a ruler in it”.
RQ Bạn ấy không có gì?|Cục tẩy|Bút chì|Vở|“I don't have an eraser.”
T Viết 2 câu về hai đồ dùng em có.|2|I have a /I have an |I have a pen. I have an eraser.|Có “I have”|I have
T Viết 2 câu: hỏi bạn có thước kẻ không và trả lời.|2|Do you have a /Yes, I do. /No, I don't. |Do you have a ruler? Yes, I do.|Có “Do you have”|Do you have
T Viết 3 câu về đồ dùng học tập của em.|3|This is my school bag. /I have a /I have an |This is my school bag. I have a book. I have an eraser.|Có “I have”|I have`,

`U Colours|Màu sắc
W red|#e02b20|màu đỏ|It's red.|Nó màu đỏ.
W blue|#1f6fe0|màu xanh dương|It's blue.|Nó màu xanh dương.
W yellow|#ffd21f|màu vàng|It's yellow.|Nó màu vàng.
W green|#2e9e3f|màu xanh lá|It's green.|Nó màu xanh lá.
P Hỏi màu của một vật|What colour *is* your + đồ vật?;;*It's* + màu.|Một vật dùng is và It's. Màu đứng ngay sau It's, không cần a hay an.
Q What colour is your bag?|Cặp của bạn màu gì?|It's blue.|Nó màu xanh dương.
Q What colour is your ruler?|Thước kẻ của bạn màu gì?|It's yellow.|Nó màu vàng.
Q What colour is it?|Nó màu gì?|It's red.|Nó màu đỏ.
G What ___ is your pen?|colour|old|name|Hỏi màu dùng “What colour”.
G What colour ___ your book?|is|are|am|Một quyển sách nên dùng “is”.
G What colour is it?|It's green.|It's a pen.|I'm eight.|Câu hỏi hỏi màu sắc.
G ___ red.|It's|They|Is|“It's red” là “Nó màu đỏ”.
G Lá cây màu gì?|green|red|blue|“green” là “màu xanh lá”.
A What colour is your school bag?|Cặp sách của bạn màu gì?|It's …|(red|blue|yellow|green|black|white|brown|orange|pink|purple|grey|gray)
A What colour is your pen?|Bút của bạn màu gì?|It's …|(red|blue|yellow|green|black|white|brown|orange|pink|purple|grey|gray)
D Emma|Is this your school bag, Huy?|Đây có phải là cặp của bạn không, Huy?
D Huy|No, it isn't.|Không phải.
D Emma|What colour is your bag?|Cặp của bạn màu gì?
D Huy|It's green.|Nó màu xanh lá.
D Emma|Oh, it's on the chair.|À, nó ở trên ghế kìa.
D Huy|Thank you, Emma.|Cảm ơn Emma.
DQ Cặp của Huy màu gì?|Xanh lá|Đỏ|Vàng|Huy nói “It's green.”
W black|#1c1c1c|màu đen|They're black.|Chúng màu đen.
W white|#ffffff|màu trắng|They're white.|Chúng màu trắng.
W orange|#f5821f|màu cam|They're orange.|Chúng màu cam.
W brown|#8a5127|màu nâu|They're brown.|Chúng màu nâu.
P Hỏi màu của nhiều vật|What colour *are* your + đồ vật có *s*?;;*They're* + màu.|Nhiều vật dùng are và They're. They're = They are. Tên đồ vật thêm s: pens, books.
Q What colour are your pencils?|Những cái bút chì của bạn màu gì?|They're black.|Chúng màu đen.
Q What colour are your notebooks?|Những quyển vở của bạn màu gì?|They're white.|Chúng màu trắng.
Q What colour are they?|Chúng màu gì?|They're orange.|Chúng màu cam.
G What colour ___ your pencils?|are|is|am|Nhiều cái bút chì nên dùng “are”.
G What colour are they?|They're brown.|It's brown.|I'm brown.|Hỏi “are they” thì trả lời “They're”.
G They ___ white.|are|is|am|“They” đi với “are”.
G What colour are your ___?|books|book|a book|Nhiều quyển sách nên có s: books.
G What colour is your pen? – ___ black.|It's|They're|I'm|Một cái bút nên dùng “It's”.
A What colour are your books?|Những quyển sách của bạn màu gì?|They're …|(red|blue|yellow|green|black|white|brown|orange|pink|purple|grey|gray)
A What colours do you like?|Bạn thích những màu nào?|I like … and …|(red|blue|yellow|green|black|white|brown|orange|pink|purple|grey|gray)
D Tom|I have new pencils.|Tớ có bút chì mới.
D Hoa|What colour are they?|Chúng màu gì?
D Tom|They're orange and black.|Chúng màu cam và đen.
D Hoa|Nice! My pencils are brown.|Đẹp quá! Bút chì của tớ màu nâu.
D Tom|Let's draw a tiger!|Chúng mình vẽ con hổ đi!
DQ Bút chì mới của Tom màu gì?|Cam và đen|Nâu|Trắng và xanh|Tom nói “They're orange and black.”
R I like colours. My school bag is red. My ruler is yellow. My pencils are green and brown. My notebooks are white. I have a box of colours. Let's draw a rainbow.
RQ Cặp sách màu gì?|Đỏ|Vàng|Trắng|“My school bag is red.”
RQ Cái gì màu vàng?|Thước kẻ|Vở|Bút chì|“My ruler is yellow.”
RQ Những quyển vở màu gì?|Trắng|Nâu|Đỏ|“My notebooks are white.”
RQ Cuối bài, bạn ấy rủ vẽ gì?|Cầu vồng|Con hổ|Ngôi nhà|“Let's draw a rainbow.”: rainbow là cầu vồng.
T Viết 2 câu: hỏi cặp của bạn màu gì và trả lời.|2|What colour is your /It's |What colour is your bag? It's blue.|Có một màu|red|blue|yellow|green|black|white|brown|orange|pink
T Viết 2 câu về màu của bút chì và vở của em.|2|My pencils are /My notebooks are |My pencils are black. My notebooks are white.|Có “are”|\\bare\\b|They're
T Viết 3 câu về màu đồ dùng học tập của em.|3|My school bag is /My ruler is /My pencils are |My school bag is blue. My ruler is yellow. My pencils are black.|Có một màu|red|blue|yellow|green|black|white|brown|orange|pink`,

`U Break time activities|Hoạt động giờ ra chơi
W football|⚽|bóng đá|I play football at break time.|Tớ chơi bóng đá vào giờ ra chơi.
W chess|♟️|cờ vua|I play chess at break time.|Tớ chơi cờ vua vào giờ ra chơi.
W basketball|🏀|bóng rổ|I play basketball at break time.|Tớ chơi bóng rổ vào giờ ra chơi.
W word puzzles|🧩|giải ô chữ|I do word puzzles at break time.|Tớ giải ô chữ vào giờ ra chơi.
P Hỏi bạn làm gì giờ ra chơi|What *do you do* at break time?;;*I play* + môn. / *I do* word puzzles.|Môn bóng và cờ dùng play: play football, play chess. Giải ô chữ dùng do: do word puzzles.
Q What do you do at break time?|Giờ ra chơi bạn làm gì?|I play football.|Tớ chơi bóng đá.
Q What do you do, Hoa?|Bạn làm gì, Hoa?|I play chess.|Tớ chơi cờ vua.
Q What do you do at break time, Jack?|Giờ ra chơi bạn làm gì, Jack?|I do word puzzles.|Tớ giải ô chữ.
G What ___ you do at break time?|do|are|is|Hỏi “bạn làm gì” dùng “What do you do”.
G I ___ football.|play|do|am|Môn bóng đi với “play”.
G I ___ word puzzles.|do|play|am|“do word puzzles” là “giải ô chữ”.
G What do you do at ___ time?|break|bread|book|“break time” là “giờ ra chơi”.
G What do you do at break time?|I play basketball.|I'm eight.|It's blue.|Câu hỏi hỏi hoạt động.
A What do you do at break time?|Giờ ra chơi bạn làm gì?|I play … / I do …|i (play|do|read|talk|chat|run)
A Do you play football?|Bạn có chơi bóng đá không?|Yes, I do. / No, I don't.|yes|no
D Emma|What do you do at break time, Tom?|Giờ ra chơi bạn làm gì, Tom?
D Tom|I play football with Huy. And you?|Tớ chơi bóng đá với Huy. Còn bạn?
D Emma|I play chess with Hoa.|Tớ chơi cờ vua với Hoa.
D Tom|Do you do word puzzles?|Bạn có giải ô chữ không?
D Emma|Yes, I do. They're fun.|Có. Vui lắm.
DQ Emma chơi gì với Hoa?|Cờ vua|Bóng đá|Bóng rổ|Emma nói “I play chess with Hoa.”
W badminton|🏸|cầu lông|Let's play badminton.|Chúng mình chơi cầu lông nhé.
W volleyball|🏐|bóng chuyền|Let's play volleyball.|Chúng mình chơi bóng chuyền nhé.
W table tennis|🏓|bóng bàn|Let's play table tennis.|Chúng mình chơi bóng bàn nhé.
W great|👍|tuyệt|Great! Let's go.|Tuyệt! Đi thôi.
P Rủ bạn chơi|*Let's play* + môn.;;*Great*! / *OK*.|Rủ bạn chơi dùng Let's play. Đồng ý thì nói Great! hoặc OK.
Q Let's play badminton.|Chúng mình chơi cầu lông nhé.|Great! Let's go.|Tuyệt! Đi thôi.
Q Let's play table tennis.|Chúng mình chơi bóng bàn nhé.|OK. I like table tennis.|Được. Tớ thích bóng bàn.
Q Let's play volleyball.|Chúng mình chơi bóng chuyền nhé.|Sorry, I don't like volleyball.|Xin lỗi, tớ không thích bóng chuyền.
G Let's ___ badminton.|play|do|playing|Sau “Let's” là động từ giữ nguyên: play.
G ___ play table tennis.|Let's|What|Is|Rủ bạn dùng “Let's”.
G Let's play volleyball.|Great!|It's a ball.|Yes, it is.|Đồng ý chơi thì nói “Great!”.
G I like ___.|table tennis|table|play|“table tennis” là “bóng bàn”.
G Let's play ___.|badminton|word|break|“badminton” là “cầu lông”.
A Let's play badminton.|Chúng mình chơi cầu lông nhé.|Great! / OK.|great|ok|okay|yes|sorry|no
A What do you like playing?|Bạn thích chơi gì?|I like playing …|i (like|play)
D Yuki|It's break time. Let's play badminton.|Đến giờ ra chơi rồi. Chơi cầu lông nhé.
D Jack|Sorry, I don't like badminton.|Xin lỗi, tớ không thích cầu lông.
D Yuki|OK. Let's play table tennis.|Được. Vậy chơi bóng bàn nhé.
D Jack|Great! Let's go.|Tuyệt! Đi thôi.
DQ Hai bạn sẽ chơi gì?|Bóng bàn|Cầu lông|Bóng chuyền|Jack không thích cầu lông và đồng ý chơi “table tennis”.
R It's break time. Look at my friends. Tom and Huy play football. Emma and Hoa play chess. I don't play football. I do word puzzles with Yuki. Break time is fun. What do you do at break time?
RQ Ai chơi bóng đá?|Tom và Huy|Emma và Hoa|Yuki|“Tom and Huy play football.”
RQ Emma và Hoa chơi gì?|Cờ vua|Cầu lông|Ô chữ|“Emma and Hoa play chess.”
RQ Người viết làm gì giờ ra chơi?|Giải ô chữ|Chơi bóng đá|Chơi cờ|“I do word puzzles with Yuki.”
RQ Giờ ra chơi thế nào?|Vui|Buồn|Dài|“Break time is fun.”: fun là vui.
T Viết 2 câu: hỏi bạn làm gì giờ ra chơi và trả lời.|2|What do you do at break time? /I play /I do |What do you do at break time? I play chess.|Có “I play” hoặc “I do”|I (play|do)
T Viết 2 câu: rủ bạn chơi một môn và trả lời đồng ý.|2|Let's play /Great! /OK. |Let's play badminton. Great!|Có “Let's play”|[Ll]et's play
T Viết 3 câu về giờ ra chơi của em và các bạn.|3|I play /I do /My friends play |It's break time. I play chess. My friends play football.|Có “play” hoặc “do”|\\b(play|do)\\b`);
