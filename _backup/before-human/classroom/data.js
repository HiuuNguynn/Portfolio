/* Nội dung demo, nhân vật hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Template chỉ hiển thị tối đa: 4 số liệu, 6 chip kỹ năng, 3 kinh nghiệm, 3 giáo án, 2 hoạt động, 3 lời nhắn.
   Dữ liệu có thể nhiều hơn, template tự lấy các mục đầu tiên.

   Trường riêng của template "classroom" (đều không bắt buộc, thiếu thì có giá trị mặc định):
   - profile.honorific  : danh xưng, vd "Cô", "Thầy". Dùng trong lời chào và tiêu đề. Mặc định: "mình".
   - profile.boardLines : 1–2 dòng viết bằng phấn trên bảng. Mặc định: ["Hello, class!", shortName].
   - profile.chips      : 3–5 chip có emoji dưới câu giới thiệu. Mặc định: 4 kỹ năng đầu tiên.
   - profile.badges     : 2–3 bong bóng nổi quanh ảnh chân dung. Mặc định: tiêu đề 2 thẻ facts đầu.
   - profile.facts      : 2 thẻ nhỏ cạnh phần giới thiệu, [{ emoji, title, text }]. Mặc định: 2 văn bằng đầu.
   - profile.subject    : môn dạy, in trên nhãn vở. Mặc định: profile.role.
   - profile.avatar2    : ảnh chân dung thứ hai ở phần liên hệ. Mặc định: dùng lại avatar.
   - stats[].note       : lời phê bút đỏ dưới con số trong học bạ. Mặc định: ẩn.
   - experience[].short : tên ngắn của nơi dạy. Mặc định: company.
   - experience[].color : màu của "tiết" trong thời khoá biểu (hex). Mặc định: vàng, hồng, xanh trời lần lượt.
   - experience[].days  : các ngày có lớp, vd ["T2","T4","CN"]. Mặc định: T2 đến T6.
   - projects[].emoji   : emoji cạnh tên giáo án. Mặc định: 📘.
   - activities[].emoji : emoji thay ảnh khi hoạt động không có images. Mặc định: ✏️.
   - testimonials[].star: true để dán sticker ngôi sao. Mặc định: mẩu thứ hai có sao.
   - contact.trial      : { goals: [] } các lựa chọn mục tiêu trên phiếu học thử. Mặc định: bộ lựa chọn chung.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Cô Trần Mai Anh · Giáo viên Tiếng Anh & luyện thi IELTS",
    description: "Portfolio của cô Trần Mai Anh: 7 năm dạy tiếng Anh ở trường THPT và lớp IELTS, giáo án học qua dự án, khoá IELTS online và câu lạc bộ đọc sách."
  },

  profile: {
    honorific: "Cô",
    name: "Trần Mai Anh",
    shortName: "Mai Anh",
    role: "Giáo viên Tiếng Anh THPT, luyện thi IELTS",
    subject: "Tiếng Anh",
    tagline: "Giáo viên Tiếng Anh ở Đà Nẵng, dạy học trò dám nói, dám viết sai rồi sửa, và vào phòng thi IELTS với một kế hoạch rõ ràng.",
    boardLines: ["Hello, class!", "I'm Ms. Mai Anh"],
    chips: ["🎯 IELTS Academic", "🗣️ Giao tiếp", "🧪 Học qua dự án", "📖 CLB đọc sách"],
    badges: ["CELTA Pass A 🎓", "IELTS 8.5 ✨", "7 năm đứng lớp 🍎"],
    bio: [
      "Cô đứng lớp từ năm 2019, hiện dạy và chủ nhiệm ở Trường THPT Hướng Dương, buổi tối mở lớp IELTS nhóm nhỏ. Bài Writing nào của học trò cũng được cô chữa tay bằng bút đỏ. Cô tin học trò nhớ lâu nhất những gì các em tự làm ra."
    ],
    facts: [
      { emoji: "🎓", title: "CELTA, Pass A", text: "Cambridge English, 2020" },
      { emoji: "🏅", title: "IELTS 8.5", text: "Nghe 9.0, Đọc 9.0, Nói 8.5" }
    ],
    location: "Đà Nẵng",
    availability: "Nhận học viên khoá IELTS tháng 01/2027",
    avatar: "img/avatar.svg",
    avatar2: "img/avatar-2.svg",
    cv: "#"
  },

  stats: [
    { value: "7", label: "năm đứng lớp", note: "Bền bỉ, đều tay!" },
    { value: "1.200+", label: "học trò đã dạy", note: "Nhớ tên gần hết" },
    { value: "+1.5", label: "band IELTS sau 12 tuần", note: "Tiến bộ rõ rệt" },
    { value: "98%", label: "đạt 7+ thi tốt nghiệp", note: "Rất tốt, phát huy" }
  ],

  skills: [
    { group: "Phương pháp", items: ["Học qua dự án", "Lớp học đảo ngược", "Dạy học phân hoá"] },
    { group: "Luyện thi", items: ["IELTS Academic", "Chữa Writing theo tiêu chí", "Thi thử Speaking 1–1"] },
    { group: "Công cụ", items: ["Google Classroom", "Canva", "Quizizz"] }
  ],

  experience: [
    {
      company: "Trường THPT Hướng Dương",
      short: "THPT Hướng Dương",
      role: "Giáo viên Tiếng Anh, chủ nhiệm 11A2",
      period: "08/2021 – nay",
      location: "Đà Nẵng",
      summary: "Dạy bốn lớp khối 10 đến 12, chủ nhiệm lớp 11A2 và phụ trách đội tuyển Olympic Tiếng Anh.",
      highlights: [
        "Đưa học qua dự án vào cả khối 11",
        "98% học sinh đạt từ 7 điểm thi tốt nghiệp 2025"
      ],
      color: "#F7CF55",
      days: ["T2", "T3", "T4", "T5", "T6", "T7"]
    },
    {
      company: "Lớp IELTS Cô Mai Anh",
      short: "Lớp IELTS riêng",
      role: "Người mở lớp, giáo viên chính",
      period: "03/2022 – nay",
      location: "Online và Đà Nẵng",
      summary: "Nhóm nhỏ tối đa 12 học viên, từ band 4.5 đến 7.0, kèm 1–1 Speaking và Writing.",
      highlights: [
        "Hơn 350 học viên qua 28 khoá",
        "Học viên ở 9 tỉnh thành học online"
      ],
      color: "#F5A9BA",
      days: ["T2", "T3", "T4", "T5", "T6", "CN"]
    },
    {
      company: "Trung tâm Anh ngữ Hải Âu",
      short: "TT Hải Âu",
      role: "Giáo viên giao tiếp và IELTS nền tảng",
      period: "06/2019 – 07/2021",
      location: "Đà Nẵng",
      summary: "Lớp giao tiếp buổi tối cho người đi làm và lớp thiếu nhi cuối tuần.",
      highlights: [
        "Học viên chấm 4,9/5 suốt 4 kỳ liền",
        "Chuyển 6 lớp sang online trong 2 tuần năm 2020"
      ],
      color: "#9FCDF2",
      days: ["T2", "T4", "T6", "T7", "CN"]
    }
  ],

  education: [
    { school: "Trường Đại học Ngoại ngữ, Đại học Đà Nẵng", degree: "Thạc sĩ Phương pháp dạy học Tiếng Anh", period: "2022 – 2024" },
    { school: "Trường Đại học Ngoại ngữ, Đại học Đà Nẵng", degree: "Cử nhân Sư phạm Tiếng Anh", period: "2015 – 2019", note: "Loại Giỏi" },
    { school: "Cambridge English", degree: "CELTA", period: "2020", note: "Pass A" },
    { school: "Hội đồng thi IELTS", degree: "IELTS Academic 8.5", period: "2023" }
  ],

  projects: [
    {
      title: "Green School Project",
      emoji: "🌱",
      slug: "green-school",
      category: "Học qua dự án",
      year: "2024",
      summary: "Học sinh lớp 11 khảo sát rác nhựa trong trường, rồi thuyết trình đề xuất bằng tiếng Anh trước ban giám hiệu.",
      result: { value: "92%", label: "nhóm đạt mức Tốt khi thuyết trình" },
      steps: ["Đặt câu hỏi dẫn dắt", "Khảo sát bằng tiếng Anh", "Làm poster ba mặt", "Thuyết trình, nhận góp ý"],
      cover: "img/pbl-green-school.svg",
      link: "#"
    },
    {
      title: "Khoá IELTS Online 6.5+",
      emoji: "💻",
      slug: "ielts-online",
      category: "Khoá học trực tuyến",
      year: "2025",
      summary: "Mười hai tuần học qua video và Zoom, mỗi tuần một bài Writing được chữa tay, thi thử đủ bốn kỹ năng mỗi tháng.",
      result: { value: "+1.5", label: "band trung bình sau khoá" },
      steps: ["Thi đầu vào, đặt mục tiêu", "Hai buổi Zoom mỗi tuần", "Chữa Writing hằng tuần", "Thi thử tuần 4, 8, 12"],
      cover: "img/ielts-online.svg",
      link: "#"
    },
    {
      title: "CLB đọc sách Bookworms",
      emoji: "📚",
      slug: "bookworms",
      category: "Câu lạc bộ",
      year: "2023",
      summary: "Chiều thứ Năm hằng tuần, học sinh đọc truyện tiếng Anh theo cấp độ, ghi nhật ký đọc và giới thiệu sách cho bạn.",
      result: { value: "146", label: "cuốn sách đọc xong trong năm" },
      steps: ["Chọn sách theo cấp độ", "Ghi nhật ký đọc", "Ba phút giới thiệu sách", "Góp sách lên kệ lớp"],
      cover: "img/reading-club.svg"
    }
  ],

  activities: [
    {
      org: "Chương trình giao lưu Hello Neighbours",
      role: "Lớp 10A5 viết thư và gọi video với một lớp học ở Nhật Bản",
      period: "2025",
      highlights: ["38 học sinh gửi đủ 4 lá thư"],
      images: ["img/exchange.svg"]
    },
    {
      org: "Nhóm tình nguyện Mùa hè xanh",
      role: "Dạy tiếng Anh hè cho trẻ em xã Hoà Bắc",
      period: "Hè 2022, 2024",
      highlights: ["Hai mùa hè, 60 em nhỏ"],
      images: ["img/summer-class.svg"],
      emoji: "☀️"
    }
  ],

  awards: [
    { title: "Giáo viên dạy giỏi cấp thành phố", issuer: "Sở GD&ĐT TP. Đà Nẵng", year: "2023" },
    { title: "Giải Nhì bài giảng E-learning", issuer: "Sở GD&ĐT TP. Đà Nẵng", year: "2022" }
  ],

  testimonials: [
    { quote: "Hồi lớp 10 em sợ nói tiếng Anh trước lớp nhất. Giờ em lại hay xung phong đầu tiên.", name: "Nguyễn Gia Huy", role: "Học sinh lớp 12A1" },
    { quote: "Em từ 5.5 lên 7.0 sau ba tháng. Bài nào cô cũng chữa đỏ kín trang.", name: "Lê Thảo Vy", role: "Học viên IELTS Online", star: true },
    { quote: "Tháng nào cô cũng gửi nhận xét riêng, phụ huynh biết con mạnh chỗ nào, cần cố chỗ nào.", name: "Chị Phạm Thu Hà", role: "Phụ huynh lớp 11A2" }
  ],

  contact: {
    email: "maianh.teacher@example.com",
    phone: "0900 000 000",
    message: "Để lại tên và số điện thoại, cô sẽ gọi lại trong 24 giờ để kiểm tra trình độ miễn phí và xếp một buổi học thử.",
    links: [
      { label: "Facebook", url: "#", handle: "Lớp IELTS Cô Mai Anh" },
      { label: "Zalo", url: "#", handle: "0900 000 000" }
    ],
    trial: {
      goals: ["Giao tiếp tự tin", "IELTS 5.5 – 6.0", "IELTS 6.5+", "Ôn thi tốt nghiệp"]
    }
  }
};
