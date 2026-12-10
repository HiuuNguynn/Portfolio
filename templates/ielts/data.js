/* Nội dung demo, nhân vật và học viên đều hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.
   Ảnh trong img/photo/ là ảnh mẫu từ Unsplash (nguồn ở img/photo/CREDITS.md); ảnh thật của khách thay vào đây.

   Template "ielts" dùng schema chung (docs/SCHEMA.md). Trang hiện tối đa:
   2 số liệu (viết thành một câu), 8 kỹ năng, 4 kinh nghiệm, 3 lời nhận xét, 8 kết quả học viên, 8 thẻ từ vựng.
   Máy tính band luôn hiện (là công cụ cố định), các mục khác thiếu dữ liệu thì tự ẩn.

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.photo       Ảnh chân dung thật, in và dán băng keo lên trang vở ở đầu trang. Nên dùng ảnh dọc 4:5.
                       (thiếu: dùng profile.avatar; thiếu cả hai: tấm in hiện chữ cái đầu của tên)
   profile.photoAlt    Mô tả ảnh chân dung cho trình đọc màn hình            (thiếu: "Chân dung " + tên)
   profile.photoCaption Dòng chú thích ở mép dưới tấm in                     (thiếu: tên ngắn)
   profile.scenes      { classroom?, marking?, vocab?, desk? }, mỗi mục là { src, alt, caption? }
                       classroom: ảnh rộng phía trên thang khoá học
                       marking:   ảnh chi tiết trong thẻ kết quả nổi bật
                       vocab:     ảnh nhỏ cạnh tiêu đề mục Từ vựng
                       desk:      ảnh lớn ở mục Về cô
                       Mục nào thiếu thì chỗ đó tự bỏ ảnh, bố cục vẫn đứng.
   profile.headline    Câu lớn dưới tên                                       (thiếu: dùng profile.tagline)
   profile.highlight   Một cụm trong headline được tô bút dạ lime            (thiếu: không tô)
   profile.score       { listening, reading, writing, speaking, test?, date? } điểm IELTS của giáo viên;
                       phiếu điểm ở đầu trang tự tính Overall theo đúng quy tắc làm tròn
                                                                              (thiếu một kỹ năng: ẩn phiếu)
   profile.availability Một dòng chữ thường ở mục Liên hệ (lịch khai giảng)   (thiếu: ẩn)

   stats               Tối đa 2 mục { value, label }, ghép thành một câu dưới tiêu đề mục Kết quả.
                       Viết label sao cho đọc liền sau con số và có bối cảnh (năm, nhóm học viên).

   courses             [{ name, from, to, length?, size?, schedule?, fee?, note? }]
                       Mỗi khoá là một thanh trên thang band chung. from/to là số band (vd 5.0, 6.5).
                       Máy tính band gợi ý khoá có from ≤ Overall < to.       (thiếu: ẩn mục Khoá học)

   results             [{ name, meta?, before, after, months?, goal?, skill?, quote? }]
                       Tường kết quả: before/after là band Overall. Thẻ đầu tiên được làm nổi bật
                       và là thẻ duy nhất hiện quote.                         (thiếu: ẩn mục Kết quả)

   flashcards          [{ word, ipa?, pos?, topic?, meaning, example?, collocations?: ["…"] }]
                       Thẻ lật kiểu thẻ ghi nhớ. Trong example, bọc từ cần tô bằng dấu *…*
                                                                              (thiếu: ẩn mục Từ vựng)

   contact.address     Địa chỉ lớp học                                       (thiếu: ẩn)
   contact.cta         Chữ trên nút đăng ký                                  (thiếu: "Đăng ký test đầu vào")
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Cô Thảo Ly · Luyện thi IELTS lớp nhỏ",
    description: "Cô Viên Thảo Ly, IELTS 8.5, luyện thi IELTS lớp tối đa 8 người tại Hà Nội và online. Tính band, xem lộ trình và kết quả học viên."
  },

  profile: {
    name: "Viên Thảo Ly",
    shortName: "Cô Thảo Ly",
    role: "Giáo viên IELTS · 8.5 Overall",
    headline: "Biết rõ band hiện tại, học đúng phần còn thiếu.",
    highlight: "phần còn thiếu",
    tagline: "Chín năm luyện thi IELTS cho học sinh và người đi làm. Lớp tối đa 8 người, Writing chữa từng câu.",
    bio: [
      "Cô bắt đầu dạy IELTS từ năm ba đại học, đúng lúc chính mình đang vật lộn với Writing Task 2.",
      "Sau thạc sĩ TESOL, cô mở lớp nhỏ và chấm mọi bài theo bốn tiêu chí của giám khảo.",
      "Mục tiêu của cô: học viên hiểu vì sao mình được điểm đó, và cần sửa gì để lên nửa band tiếp theo."
    ],
    location: "Hà Nội · online toàn quốc",
    availability: "Lớp Bứt phá 6.5 khai giảng 06/01/2027, còn 3 chỗ.",
    photo: "img/photo/teacher.jpg",
    photoAlt: "Cô Thảo Ly tóc ngắn, mặc váy denim, đứng cười trước hàng rào cây xanh",
    photoCaption: "Sài Gòn, hè 2025",
    score: { listening: 9.0, reading: 9.0, writing: 7.5, speaking: 8.5, test: "Academic", date: "03/2024" },
    scenes: {
      classroom: { src: "img/photo/classroom.jpg", alt: "Nhóm học viên ngồi quanh bàn, cười và tranh luận trong giờ học", caption: "Lớp Speaking tối thứ Năm: năm người, một chủ đề, không ai được im lặng quá hai phút." },
      marking: { src: "img/photo/redpen.jpg", alt: "Bàn tay cầm bút đỏ chữa bài trong một cuốn sổ", caption: "Bài Task 2 tuần thứ 6, chữa bút đỏ theo bốn tiêu chí" },
      vocab: { src: "img/photo/writing.jpg", alt: "Học viên đeo kính ghi từ mới vào sổ cạnh máy tính", caption: "Mỗi buổi mười từ, chép tay vào sổ" },
      desk: { src: "img/photo/desk.jpg", alt: "Bàn làm việc buổi tối với sổ ghi chép, giấy nhớ màu vàng và bút dạ", caption: "Bàn chấm bài, tối Chủ nhật. Khoảng bốn mươi bài Writing mỗi tuần." }
    }
  },

  stats: [
    { value: "86", label: "học viên đi thi thật trong năm 2025" },
    { value: "71", label: "bạn đạt band mục tiêu ngay lần thi đầu" }
  ],

  skills: [
    { group: "Chuyên môn", items: ["Writing Task 1 & 2", "Speaking Part 1–3", "Reading theo dạng câu hỏi", "Listening bẫy số liệu", "Phát âm IPA", "Chấm theo 4 tiêu chí", "Lớp 1 kèm 1"] }
  ],

  courses: [
    { name: "Nền tảng", from: 3.5, to: 5.0, length: "12 tuần", size: "Tối đa 10 người", schedule: "T2 · T4 · T6, 19:00", fee: "4.800.000đ", note: "Ngữ pháp, phát âm và làm quen bốn kỹ năng." },
    { name: "Bứt phá 6.5", from: 5.0, to: 6.5, length: "14 tuần", size: "Tối đa 8 người", schedule: "T3 · T5 · T7, 19:30", fee: "6.900.000đ", note: "Chiến lược từng dạng bài, hai đề thi thử có chấm." },
    { name: "Chuyên sâu 7.5+", from: 6.5, to: 8.0, length: "10 tuần", size: "Tối đa 6 người", schedule: "T7 · CN, 9:00", fee: "8.500.000đ", note: "Writing và Speaking band cao, luyện đề thật mỗi tuần." },
    { name: "Writing 1 kèm 1", from: 6.0, to: 8.5, length: "8 buổi", size: "Riêng một học viên", schedule: "Linh hoạt", fee: "5.600.000đ", note: "Chữa 16 bài, góp ý từng câu theo tiêu chí." }
  ],

  results: [
    { name: "Phương Linh", meta: "Sinh viên năm 3", before: 6.0, after: 7.5, months: 3, goal: "Học bổng thạc sĩ", skill: "Writing 5.5 → 7.0", quote: "Bài nào cô cũng trả trong 48 giờ, kèm lý do vì sao bị trừ điểm." },
    { name: "Minh Khôi", meta: "Học sinh lớp 9", before: 4.0, after: 6.0, months: 7, goal: "Tuyển thẳng lớp 10" },
    { name: "Đức Anh", meta: "Kỹ sư phần mềm", before: 5.5, after: 7.0, months: 4, goal: "Định cư Canada", skill: "Speaking 5.0 → 6.5" },
    { name: "Ngọc Hân", meta: "Lớp 11 chuyên Anh", before: 6.5, after: 8.0, months: 4, goal: "Du học Úc" },
    { name: "Thu Trang", meta: "Điều dưỡng", before: 6.0, after: 7.0, months: 3, goal: "Làm việc tại Úc", skill: "Writing 6.0 → 7.0" },
    { name: "Gia Bảo", meta: "Học sinh lớp 12", before: 5.0, after: 6.5, months: 5, goal: "Xét tuyển đại học" }
  ],

  flashcards: [
    { word: "mitigate", ipa: "/ˈmɪtɪɡeɪt/", pos: "verb", topic: "Environment", meaning: "giảm nhẹ, làm dịu bớt", example: "Cities can *mitigate* flooding by planting more trees.", collocations: ["mitigate the impact", "mitigate risks"] },
    { word: "ubiquitous", ipa: "/juːˈbɪkwɪtəs/", pos: "adjective", topic: "Technology", meaning: "có mặt ở khắp nơi", example: "Smartphones have become *ubiquitous* among teenagers.", collocations: ["ubiquitous devices"] },
    { word: "detrimental", ipa: "/ˌdetrɪˈmentl/", pos: "adjective", topic: "Health", meaning: "gây hại, bất lợi", example: "Late-night screen time is *detrimental* to sleep.", collocations: ["detrimental effect", "detrimental to health"] },
    { word: "alleviate", ipa: "/əˈliːvieɪt/", pos: "verb", topic: "Urban life", meaning: "làm giảm bớt (khó khăn, áp lực)", example: "A metro line would *alleviate* traffic congestion.", collocations: ["alleviate poverty", "alleviate pressure"] },
    { word: "double-edged sword", ipa: "/ˈdʌbl edʒd sɔːd/", pos: "idiom", topic: "Tourism", meaning: "con dao hai lưỡi", example: "Tourism is a *double-edged sword* for small islands.", collocations: ["prove a double-edged sword"] },
    { word: "foster", ipa: "/ˈfɒstə(r)/", pos: "verb", topic: "Education", meaning: "nuôi dưỡng, thúc đẩy phát triển", example: "Group projects *foster* teamwork among students.", collocations: ["foster creativity", "foster a sense of"] }
  ],

  experience: [
    { company: "Lớp IELTS Thảo Ly", role: "Sáng lập · giáo viên chính", period: "2021 – nay", location: "Hà Nội & online", summary: "Lớp nhỏ tối đa 8 người, mỗi học viên có sổ điểm theo dõi từng tuần." },
    { company: "Trung tâm Anh ngữ Hải Âu", role: "Trưởng nhóm Writing", period: "2018 – 2021", summary: "Soạn bộ đề Writing Task 2 cho 14 lớp, kèm cặp 6 giáo viên mới." },
    { company: "Học viện Ngôn ngữ Sao Mai", role: "Giáo viên IELTS", period: "2016 – 2018", summary: "Dạy lớp nền tảng và lớp Speaking buổi tối." }
  ],

  education: [
    { school: "Đại học Ngoại ngữ Hồng Lam", degree: "Thạc sĩ Giảng dạy tiếng Anh (TESOL)", period: "2017 – 2019" },
    { school: "Đại học Ngoại ngữ Hồng Lam", degree: "Cử nhân Sư phạm tiếng Anh", period: "2012 – 2016", note: "Tốt nghiệp xuất sắc" }
  ],

  awards: [
    { title: "Giáo viên được học viên yêu thích nhất", issuer: "Trung tâm Anh ngữ Hải Âu", year: "2020" }
  ],

  testimonials: [
    { quote: "Con tôi sợ nhất Speaking. Sau ba tháng, cháu tự xin đăng ký thi sớm hơn dự kiến.", name: "Chị Hoàng Mai", role: "Phụ huynh học sinh lớp 11" },
    { quote: "Cô không dạy mẹo. Cô chỉ ra đúng lỗi mình lặp lại, rồi bắt sửa đến khi hết.", name: "Đức Anh", role: "Kỹ sư phần mềm, 7.0 Overall" }
  ],

  contact: {
    email: "thaoly.ielts@example.com",
    phone: "0900 000 000",
    address: "Số 12, ngõ Hoa Sữa, Ba Đình, Hà Nội",
    message: "Chưa biết mình đang ở band nào? Làm bài test đầu vào miễn phí, cô chấm trong 48 giờ.",
    cta: "Đăng ký test đầu vào",
    links: [
      { label: "Zalo", url: "#", handle: "0900 000 000" },
      { label: "Facebook", url: "#", handle: "Thảo Ly IELTS" },
      { label: "YouTube", url: "#", handle: "@thaoly.ielts" }
    ]
  }
};
