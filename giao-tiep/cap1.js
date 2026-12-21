/* CẤP 1: KHỞI ĐẦU (A1). Cách viết:
 L số cấp | tên cấp | mô tả
 T tên chủ đề | nghĩa | sau bài này em có thể …
 M chức năng (tiếng Việt) | mẫu câu ([từ khóa] tô đỏ) | ghi chú
 E câu ví dụ (*phần tô*) | nghĩa          (2 câu cho mỗi M)
 D người nói | câu | nghĩa                (8 câu hội thoại)
 Q tình huống (tiếng Việt) | câu đúng | sai | sai | vì sao   (4 câu) */
var GT=window.GT||[];
GT.push(`L 1|Khởi đầu|Trình độ A1 · Những câu đơn giản nhất cho cuộc sống hằng ngày
T Greetings and introductions|Chào hỏi và giới thiệu|Chào hỏi, giới thiệu bản thân và hỏi thăm người mới gặp.
M Chào hỏi|[Hello] / [Hi] / [Good morning] + tên|Good morning (sáng), Good afternoon (chiều), Good evening (tối). “Good night” chỉ dùng khi chia tay buổi tối.
E *Good morning*, Mr Brown.|Chào buổi sáng, thầy Brown.
E *Hi*, Lan! How are you?|Chào Lan! Bạn khỏe không?
M Giới thiệu tên|[My name is] … / [I'm] …|I'm = I am. Nói tên đầy đủ: My name is Nguyen Lan.
E *My name is* Lan.|Tên tôi là Lan.
E *I'm* Tom. I'm from England.|Tôi là Tom. Tôi đến từ nước Anh.
M Hỏi tên|[What's your name?]|Trả lời: My name is … / I'm …
E *What's your name?*|Bạn tên là gì?
E Sorry, *what's your name* again?|Xin lỗi, bạn tên gì nhỉ?
M Hỏi thăm sức khỏe|[How are you?] – [I'm fine, thanks.] [And you?]|Có thể trả lời: I'm great / I'm OK / Not bad.
E *How are you* today?|Hôm nay bạn khỏe không?
E *I'm fine, thanks. And you?*|Tôi khỏe, cảm ơn. Còn bạn?
M Rất vui được gặp|[Nice to meet you.] – [Nice to meet you, too.]|Dùng khi gặp ai lần đầu.
E *Nice to meet you*, Anna.|Rất vui được gặp bạn, Anna.
E *Nice to meet you, too.*|Tôi cũng rất vui được gặp bạn.
M Hỏi quê quán|[Where are you from?] – [I'm from] + nơi chốn|Trả lời: I'm from Viet Nam / I'm from Ha Noi.
E *Where are you from?*|Bạn đến từ đâu?
E *I'm from* Da Nang, Viet Nam.|Tôi đến từ Đà Nẵng, Việt Nam.
D Tom|Hi! I'm Tom. What's your name?|Chào bạn! Mình là Tom. Bạn tên gì?
D Lan|Hello, Tom. My name is Lan.|Chào Tom. Mình tên là Lan.
D Tom|Nice to meet you, Lan.|Rất vui được gặp bạn, Lan.
D Lan|Nice to meet you, too. Where are you from?|Mình cũng rất vui được gặp bạn. Bạn đến từ đâu?
D Tom|I'm from London. And you?|Mình đến từ London. Còn bạn?
D Lan|I'm from Ha Noi. How are you today?|Mình đến từ Hà Nội. Hôm nay bạn khỏe không?
D Tom|I'm great, thanks. And you?|Mình rất khỏe, cảm ơn. Còn bạn?
D Lan|I'm fine, thank you.|Mình khỏe, cảm ơn bạn.
Q Bạn gặp thầy giáo lúc 8 giờ sáng. Bạn chào:|Good morning, teacher.|Good night, teacher.|Good evening, teacher.|Buổi sáng chào “Good morning”. “Good night” chỉ dùng khi chia tay buổi tối.
Q Một người nói: “Nice to meet you.” Bạn đáp:|Nice to meet you, too.|Yes, I meet you.|I'm fine, thanks.|Đáp lại lời chào lần đầu: Nice to meet you, too.
Q Bạn muốn hỏi tên một bạn mới. Bạn nói:|What's your name?|What your name is?|Who is name you?|Câu hỏi tên: What's your name?
Q Ai đó hỏi “Where are you from?”. Bạn trả lời:|I'm from Viet Nam.|I'm Viet Nam from.|I live from Viet Nam.|Trả lời quê quán: I'm from + nơi chốn.
T My family|Gia đình tôi|Giới thiệu các thành viên trong gia đình, tuổi và nghề nghiệp.
M Giới thiệu người|[This is my] + người|Dùng khi giới thiệu ai đó đang đứng cạnh hoặc trong ảnh.
E *This is my* mother.|Đây là mẹ tôi.
E *This is my* brother, Nam.|Đây là anh trai tôi, Nam.
M Có bao nhiêu người|[There are] + số + [people in my family].|Hỏi: How many people are there in your family?
E *There are four people in my family.*|Gia đình tôi có bốn người.
E *How many people are there* in your family?|Gia đình bạn có mấy người?
M Hỏi tuổi|[How old is] + người? – [He's / She's] + số|Trả lời có thể thêm “years old”: She's ten years old.
E *How old is* your sister?|Em gái bạn bao nhiêu tuổi?
E *She's* twelve years old.|Em ấy mười hai tuổi.
M Hỏi nghề nghiệp|[What does] + người + [do?] – [He's / She's a / an] + nghề|Trước nghề dùng a/an: a doctor, an engineer.
E *What does* your father *do*?|Bố bạn làm nghề gì?
E *She's a* teacher.|Cô ấy là giáo viên.
M Có anh chị em|[I have] + số + [brother(s) / sister(s)].|Không có: I don't have any brothers or sisters. / I'm an only child.
E *I have* one brother and two sisters.|Tôi có một anh trai và hai chị gái.
E *I don't have any* brothers.|Tôi không có anh em trai.
M Miêu tả ngắn|[He's / She's] + tính từ|Tính từ hay dùng: kind, funny, tall, friendly, strict.
E My mother *is very kind*.|Mẹ tôi rất hiền.
E My little brother *is funny*.|Em trai tôi rất vui tính.
D Anna|Is this your family photo?|Đây là ảnh gia đình bạn à?
D Minh|Yes. There are five people in my family.|Ừ. Nhà mình có năm người.
D Anna|Who is this?|Đây là ai?
D Minh|This is my father. He's a doctor.|Đây là bố mình. Bố là bác sĩ.
D Anna|And who is this girl?|Còn cô bé này là ai?
D Minh|That's my sister, Mai. She's ten years old.|Đó là em gái mình, Mai. Em ấy mười tuổi.
D Anna|She looks very cute!|Em ấy trông dễ thương quá!
D Minh|Thanks. She's very funny, too.|Cảm ơn. Em ấy cũng rất vui tính.
Q Bạn muốn biết bố của bạn mình làm nghề gì. Bạn hỏi:|What does your father do?|What is your father do?|What your father does?|Hỏi nghề: What does + người + do?
Q Bạn giới thiệu chị gái đang đứng cạnh. Bạn nói:|This is my sister.|He is my sister.|It my sister.|Giới thiệu người: This is my + người.
Q Nhà bạn có bốn người. Bạn nói:|There are four people in my family.|There is four people in my family.|My family have four peoples.|Số nhiều dùng “There are”; “people” đã là số nhiều.
Q Bạn muốn hỏi tuổi em trai của bạn mình. Bạn nói:|How old is your brother?|How many years your brother?|How old your brother is?|Hỏi tuổi: How old is + người?
T Numbers, time and dates|Số, giờ và ngày tháng|Hỏi giờ, hỏi ngày, nói số điện thoại và sinh nhật.
M Hỏi giờ|[What time is it?] – [It's] + giờ|7:30 = It's seven thirty / half past seven.
E *What time is it?*|Mấy giờ rồi?
E *It's* half past seven.|Bây giờ là bảy rưỡi.
M Hỏi giờ làm việc gì|[What time do you] + V? – [At] + giờ|Trước giờ dùng “at”: at 6 o'clock.
E *What time do you* get up?|Bạn dậy lúc mấy giờ?
E I get up *at* six o'clock.|Tôi dậy lúc sáu giờ.
M Hỏi ngày|[What's the date today?] – [It's] + ngày|Đọc ngày: the fifth of May / May the fifth.
E *What's the date today?*|Hôm nay là ngày mấy?
E *It's* the fifth of May.|Hôm nay là ngày 5 tháng 5.
M Hỏi thứ|[What day is it today?] – [It's] + thứ|Thứ viết hoa: Monday, Tuesday …
E *What day is it today?*|Hôm nay là thứ mấy?
E *It's* Friday.|Hôm nay là thứ Sáu.
M Sinh nhật|[When is your birthday?] – [It's on / in] + ngày / tháng|on + ngày cụ thể; in + tháng.
E *When is your birthday?*|Sinh nhật bạn là khi nào?
E *It's on* the tenth of October.|Vào ngày 10 tháng 10.
M Số điện thoại|[What's your phone number?] – [It's] + số|Đọc từng số: 0 đọc là “oh” hoặc “zero”.
E *What's your phone number?*|Số điện thoại của bạn là gì?
E *It's* oh nine one, two three four, five six seven eight.|Là 091 234 5678.
D Lan|Excuse me, what time is it?|Xin lỗi, mấy giờ rồi ạ?
D Mark|It's ten past nine.|Chín giờ mười.
D Lan|Thanks. Oh no, my class starts at nine fifteen!|Cảm ơn. Ôi không, lớp mình bắt đầu lúc chín giờ mười lăm!
D Mark|What day is your class?|Lớp bạn học vào thứ mấy?
D Lan|It's on Monday and Thursday.|Vào thứ Hai và thứ Năm.
D Mark|By the way, when is your birthday?|À này, sinh nhật bạn là khi nào?
D Lan|It's on the twentieth of June.|Vào ngày 20 tháng 6.
D Mark|That's next week! Happy early birthday!|Tuần sau rồi! Chúc mừng sinh nhật sớm nhé!
Q Bạn muốn biết bây giờ là mấy giờ. Bạn hỏi:|What time is it?|What hour is it now time?|How time is it?|Hỏi giờ: What time is it?
Q Sinh nhật bạn vào tháng Ba. Bạn nói:|It's in March.|It's on March.|It's at March.|Với tháng dùng “in”.
Q Bạn muốn biết hôm nay thứ mấy. Bạn hỏi:|What day is it today?|What date is today day?|Which today is it?|Hỏi thứ: What day is it today?
Q Bạn đi ngủ lúc 10 giờ. Bạn nói:|I go to bed at ten o'clock.|I go to bed in ten o'clock.|I go to bed on ten o'clock.|Trước giờ dùng “at”.
T Daily routine|Sinh hoạt hằng ngày|Kể về một ngày của mình và hỏi thói quen của người khác.
M Kể việc hằng ngày|[I usually / always] + V + thời gian|Trạng từ tần suất đứng trước động từ thường.
E *I usually get up* at six.|Tôi thường dậy lúc sáu giờ.
E *I always have* breakfast at home.|Tôi luôn ăn sáng ở nhà.
M Thứ tự việc làm|[First], … [Then], … [After that], …|Dùng để kể lần lượt các việc.
E *First*, I brush my teeth. *Then* I take a shower.|Đầu tiên tôi đánh răng. Sau đó tôi tắm.
E *After that*, I go to school.|Sau đó tôi đi học.
M Hỏi thói quen|[Do you usually] + V …? – [Yes, I do.] / [No, I don't.]|Câu hỏi Yes/No với do.
E *Do you usually* walk to work?|Bạn có thường đi bộ đi làm không?
E *No, I don't.* I take the bus.|Không. Tôi đi xe buýt.
M Hỏi việc của người khác|[What does he / she do] + thời gian?|Ngôi thứ ba số ít: does, động từ thêm -s ở câu trả lời.
E *What does she do* in the evening?|Buổi tối cô ấy làm gì?
E She *watches* TV and *reads* books.|Cô ấy xem ti vi và đọc sách.
M Bao lâu một lần|[How often do you] + V? – [Every day] / [Twice a week]|once a week, twice a month, every morning.
E *How often do you* go swimming?|Bạn đi bơi bao lâu một lần?
E I go swimming *twice a week*.|Tôi đi bơi hai lần một tuần.
M Thời gian trong ngày|[in the morning] / [in the afternoon] / [in the evening] / [at night]|“at night”, không dùng “in the night” cho thói quen.
E I study *in the evening*.|Tôi học bài vào buổi tối.
E I never drink coffee *at night*.|Tôi không bao giờ uống cà phê vào ban đêm.
D Sam|What time do you get up, Hoa?|Hoa dậy lúc mấy giờ?
D Hoa|I usually get up at half past five.|Mình thường dậy lúc năm rưỡi.
D Sam|Wow, that's early! What do you do first?|Chà, sớm thế! Bạn làm gì trước tiên?
D Hoa|First, I go jogging. Then I have breakfast.|Đầu tiên mình chạy bộ. Sau đó ăn sáng.
D Sam|How often do you go jogging?|Bạn chạy bộ bao lâu một lần?
D Hoa|Every day. What about you?|Ngày nào cũng chạy. Còn bạn?
D Sam|I usually get up at seven and go straight to work.|Mình thường dậy lúc bảy giờ rồi đi làm luôn.
D Hoa|You should try jogging. It feels great!|Bạn nên thử chạy bộ. Cảm giác tuyệt lắm!
Q Bạn muốn hỏi bạn mình có thường đi học bằng xe buýt không. Bạn nói:|Do you usually go to school by bus?|Are you usually go to school by bus?|You usually go school by bus?|Câu hỏi thói quen: Do you usually + V?
Q Bạn đi bơi ba lần một tuần. Bạn nói:|I go swimming three times a week.|I go swimming three week a time.|I three times swim a week.|Tần suất: three times a week.
Q Bạn muốn biết bạn mình đọc sách bao lâu một lần. Bạn hỏi:|How often do you read books?|How many do you read books?|When often you read books?|Hỏi tần suất: How often do you + V?
Q Kể rằng chị bạn thường nấu bữa tối:|My sister usually cooks dinner.|My sister usually cook dinner.|My sister cooks usually dinner.|Ngôi thứ ba số ít: cooks; usually đứng trước động từ.
T Food and drinks|Đồ ăn và thức uống|Nói món mình thích, gọi đồ đơn giản và mời người khác ăn uống.
M Nói món thích / không thích|[I like] … / [I don't like] …|Muốn nói rất thích: I love …
E *I like* noodles very much.|Tôi rất thích mì.
E *I don't like* spicy food.|Tôi không thích đồ ăn cay.
M Gọi món đơn giản|[Can I have] + món, [please]?|Cách gọi món lịch sự, đơn giản.
E *Can I have* a coffee, *please*?|Cho tôi một ly cà phê.
E *Can I have* two bowls of pho, *please*?|Cho tôi hai bát phở.
M Mời ăn uống|[Would you like] + món? – [Yes, please.] / [No, thank you.]|Lời mời lịch sự.
E *Would you like* some tea?|Bạn có muốn uống trà không?
E *Yes, please.* / *No, thank you.*|Vâng, cảm ơn. / Không, cảm ơn.
M Hỏi món yêu thích|[What's your favourite food?] – [My favourite food is] …|favourite (Anh-Anh) = favorite (Anh-Mỹ).
E *What's your favourite food?*|Món ăn yêu thích của bạn là gì?
E *My favourite food is* spring rolls.|Món tôi thích nhất là nem rán.
M Nói đói, khát|[I'm hungry.] / [I'm thirsty.]|Rủ ăn: Let's eat something.
E *I'm hungry.* Let's eat something.|Tôi đói rồi. Mình ăn gì đi.
E *I'm thirsty.* Can I have some water?|Tôi khát. Cho tôi xin ít nước.
M Khen món ăn|[It's delicious!] / [It tastes great!]|Tính từ khác: sweet, salty, spicy, sour.
E This soup *is delicious*!|Món súp này ngon quá!
E The cake *tastes great*.|Bánh có vị tuyệt lắm.
D Linh|I'm hungry. Let's have lunch.|Mình đói rồi. Đi ăn trưa thôi.
D David|Good idea. What's your favourite food?|Ý hay đấy. Món bạn thích nhất là gì?
D Linh|My favourite food is pho. Do you like pho?|Mình thích phở nhất. Bạn có thích phở không?
D David|Yes, I love it! But I don't like spicy food.|Có, mình rất thích! Nhưng mình không ăn được cay.
D Linh|No problem. Would you like a drink?|Không sao. Bạn có muốn uống gì không?
D David|Yes, please. Can I have an iced tea?|Có. Cho mình một ly trà đá nhé.
D Linh|Sure. Here's your pho. Enjoy!|Được. Phở của bạn đây. Ăn ngon nhé!
D David|Mmm, it's delicious!|Ừm, ngon quá!
Q Bạn muốn gọi một ly nước cam. Bạn nói:|Can I have an orange juice, please?|I want orange juice give me.|Give orange juice.|Gọi món lịch sự: Can I have …, please?
Q Bạn muốn mời khách một tách cà phê. Bạn nói:|Would you like a cup of coffee?|Do you like drink a coffee?|You want coffee, yes?|Lời mời lịch sự: Would you like …?
Q Bạn không thích đồ ngọt. Bạn nói:|I don't like sweet food.|I not like sweet food.|I doesn't like sweet food.|Phủ định: I don't like …
Q Ai đó mời bạn trà, bạn muốn uống. Bạn đáp:|Yes, please.|Yes, I please.|Yes, you please.|Nhận lời mời: Yes, please.
T Shopping|Mua sắm|Hỏi giá, hỏi cỡ, xin thử đồ và trả tiền.
M Hỏi giá|[How much is] + vật số ít? / [How much are] + vật số nhiều?|Trả lời: It's … / They're …
E *How much is* this T-shirt?|Chiếc áo phông này bao nhiêu tiền?
E *How much are* these shoes?|Đôi giày này bao nhiêu tiền?
M Nói giá|[It's] / [They're] + giá|Đọc giá: 150,000 dong = one hundred and fifty thousand dong.
E *It's* twenty dollars.|Nó giá hai mươi đô la.
E *They're* fifty thousand dong.|Chúng giá năm mươi nghìn đồng.
M Hỏi có không|[Do you have] + vật + [in] + màu / cỡ?|Cỡ: small, medium, large.
E *Do you have* this dress *in* blue?|Chị có chiếc váy này màu xanh không?
E *Do you have* it *in* a smaller size?|Chị có cỡ nhỏ hơn không?
M Xin thử|[Can I try it on?]|Phòng thử đồ: the fitting room.
E *Can I try it on?*|Tôi mặc thử được không?
E *Can I try* these shoes *on*?|Tôi đi thử đôi giày này được không?
M Quyết định mua|[I'll take it.] / [I'll take them.]|Không mua: I'll think about it, thanks.
E It's perfect. *I'll take it.*|Vừa quá. Tôi lấy cái này.
E *I'll think about it*, thanks.|Để tôi suy nghĩ thêm, cảm ơn.
M Trả tiền|[Can I pay by card?] / [Here you are.]|Tiền mặt: in cash.
E *Can I pay by card?*|Tôi trả bằng thẻ được không?
E *Here you are.*|Tiền đây ạ.
D Assistant|Hello. Can I help you?|Xin chào. Tôi giúp gì được cho chị?
D Mai|Yes. How much is this jacket?|Vâng. Chiếc áo khoác này bao nhiêu tiền?
D Assistant|It's forty dollars.|Bốn mươi đô la ạ.
D Mai|Do you have it in black?|Chị có màu đen không?
D Assistant|Yes, here you are.|Có ạ, của chị đây.
D Mai|Can I try it on?|Tôi mặc thử được không?
D Assistant|Of course. The fitting room is over there.|Tất nhiên rồi. Phòng thử đồ ở đằng kia.
D Mai|It's perfect. I'll take it. Can I pay by card?|Vừa quá. Tôi lấy cái này. Tôi trả bằng thẻ được không?
Q Bạn muốn hỏi giá đôi tất (số nhiều). Bạn nói:|How much are these socks?|How much is these socks?|How many are these socks?|Vật số nhiều: How much are …?
Q Bạn muốn mặc thử chiếc áo. Bạn nói:|Can I try it on?|Can I try on it?|Can I wear try it?|Cụm “try on” với đại từ: try it on.
Q Bạn đồng ý mua chiếc túi. Bạn nói:|I'll take it.|I take it later.|I'm taking you.|Quyết định mua: I'll take it.
Q Bạn muốn tìm cỡ lớn hơn. Bạn hỏi:|Do you have it in a bigger size?|Do you have it in a big size more?|Have you it bigger?|Do you have it in + cỡ?
T Asking for directions|Hỏi đường|Hỏi đường, chỉ đường và hỏi khoảng cách.
M Mở đầu lịch sự|[Excuse me.] [Where is] + địa điểm?|Luôn bắt đầu bằng Excuse me khi hỏi người lạ.
E *Excuse me. Where is* the bank?|Xin lỗi, ngân hàng ở đâu ạ?
E *Excuse me. Where is* the nearest bus stop?|Xin lỗi, trạm xe buýt gần nhất ở đâu ạ?
M Hỏi đường đi|[How can I get to] + địa điểm?|Cách hỏi khác: Is there a … near here?
E *How can I get to* the train station?|Làm sao để tôi đến ga tàu?
E *Is there a* pharmacy *near here*?|Gần đây có hiệu thuốc không?
M Chỉ đường|[Go straight.] [Turn left / right.]|at the corner: ở góc đường; at the traffic lights: ở đèn giao thông.
E *Go straight* and *turn left* at the traffic lights.|Đi thẳng rồi rẽ trái ở đèn giao thông.
E *Turn right* at the corner.|Rẽ phải ở góc đường.
M Vị trí|[It's next to / opposite / between] …|next to: bên cạnh; opposite: đối diện; between: ở giữa.
E *It's next to* the post office.|Nó ở bên cạnh bưu điện.
E *It's opposite* the park.|Nó ở đối diện công viên.
M Hỏi khoảng cách|[Is it far?] – [It's about] + thời gian / khoảng cách|It's a five-minute walk: đi bộ năm phút.
E *Is it far* from here?|Có xa đây không?
E *It's about* five minutes on foot.|Đi bộ khoảng năm phút.
M Cảm ơn|[Thank you very much.] – [You're welcome.]|Đáp lại cũng có thể: No problem.
E *Thank you very much* for your help.|Cảm ơn bạn rất nhiều vì đã giúp.
E *You're welcome.*|Không có gì.
D Kate|Excuse me. How can I get to the museum?|Xin lỗi. Làm sao để tôi đến bảo tàng?
D Nam|Go straight and turn right at the traffic lights.|Đi thẳng rồi rẽ phải ở đèn giao thông.
D Kate|Turn right at the traffic lights. OK.|Rẽ phải ở đèn giao thông. Vâng.
D Nam|The museum is on your left, next to a big hotel.|Bảo tàng ở bên tay trái, cạnh một khách sạn lớn.
D Kate|Is it far from here?|Có xa đây không?
D Nam|No, it's about ten minutes on foot.|Không, đi bộ khoảng mười phút.
D Kate|Thank you very much.|Cảm ơn bạn rất nhiều.
D Nam|You're welcome. Enjoy your visit!|Không có gì. Chúc bạn tham quan vui vẻ!
Q Bạn muốn hỏi một người lạ đường đến chợ. Bạn mở đầu:|Excuse me. How can I get to the market?|Hey you, where market?|Tell me the market now.|Hỏi người lạ cần lịch sự: Excuse me …
Q Bạn chỉ đường: đi thẳng, rồi rẽ trái. Bạn nói:|Go straight and turn left.|Go straight and left turn.|Straight go and turn to left side.|Chỉ đường: Go straight, turn left.
Q Hiệu sách ở đối diện ngân hàng. Bạn nói:|It's opposite the bank.|It's opposite of the bank.|It's in opposite the bank.|“opposite” không cần giới từ đi kèm.
Q Ai đó cảm ơn bạn vì đã chỉ đường. Bạn đáp:|You're welcome.|You're welcome to.|Yes, thank.|Đáp lời cảm ơn: You're welcome.
T Weather and feelings|Thời tiết và cảm xúc|Nói về thời tiết, hỏi và nói cảm xúc của mình.
M Hỏi thời tiết|[What's the weather like] + thời gian?|Trả lời: It's sunny / rainy / cloudy / windy / hot / cold.
E *What's the weather like* today?|Hôm nay thời tiết thế nào?
E *What's the weather like* in Da Lat?|Thời tiết ở Đà Lạt thế nào?
M Tả thời tiết|[It's] + tính từ (sunny, rainy, cold …)|Mưa đang rơi: It's raining.
E *It's* hot and sunny.|Trời nóng và nắng.
E *It's raining* now.|Bây giờ trời đang mưa.
M Hỏi cảm xúc|[How do you feel?] / [Are you OK?]|Dùng khi thấy ai đó có vẻ không vui hoặc mệt.
E *How do you feel* today?|Hôm nay bạn thấy thế nào?
E You look pale. *Are you OK?*|Trông bạn xanh xao quá. Bạn ổn chứ?
M Nói cảm xúc|[I feel / I'm] + tính từ|happy, sad, tired, bored, excited, worried.
E *I feel* tired today.|Hôm nay tôi thấy mệt.
E *I'm* so excited about the trip!|Tôi rất háo hức về chuyến đi!
M Nói lý do|… [because] + mệnh đề|Giải thích vì sao mình cảm thấy như vậy.
E I'm happy *because* it's the weekend.|Tôi vui vì đến cuối tuần rồi.
E She's sad *because* her cat is ill.|Cô ấy buồn vì con mèo bị ốm.
M Mùa yêu thích|[My favourite season is] … [because] …|Các mùa: spring, summer, autumn (fall), winter.
E *My favourite season is* autumn.|Mùa tôi thích nhất là mùa thu.
E I like spring *because* it's warm.|Tôi thích mùa xuân vì trời ấm.
D Emma|What's the weather like today?|Hôm nay thời tiết thế nào nhỉ?
D Khoa|It's cold and windy. Take a coat.|Trời lạnh và có gió. Mang áo khoác đi.
D Emma|Thanks. Are you OK? You look tired.|Cảm ơn. Bạn ổn chứ? Trông bạn mệt thế.
D Khoa|I feel a bit tired because I studied late last night.|Mình hơi mệt vì tối qua học khuya.
D Emma|Oh, you should rest this evening.|Ồ, tối nay bạn nên nghỉ ngơi đi.
D Khoa|I will. And you? You look happy!|Mình sẽ nghỉ. Còn bạn? Trông bạn vui thế!
D Emma|I'm excited because my sister is coming tomorrow.|Mình háo hức vì mai chị gái mình đến.
D Khoa|That's great news!|Tin vui quá!
Q Bạn muốn hỏi thời tiết ở Hà Nội. Bạn nói:|What's the weather like in Ha Noi?|How is the weather like in Ha Noi?|What weather in Ha Noi?|Hỏi thời tiết: What's the weather like …?
Q Trời đang mưa. Bạn nói:|It's raining.|It's rain now is.|It rainy is.|Đang mưa: It's raining.
Q Bạn thấy bạn mình buồn, bạn hỏi:|Are you OK?|Are you OK is?|You OK are?|Hỏi thăm: Are you OK?
Q Bạn vui vì được nghỉ. Bạn nói:|I'm happy because I have a day off.|I happy because I have a day off.|I'm happy so I have a day off.|I'm + tính từ + because + lý do.`);
