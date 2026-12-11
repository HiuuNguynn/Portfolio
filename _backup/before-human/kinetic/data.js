/*
  kinetic · data.js
  Toàn bộ nội dung của trang nằm ở đây (window.PORTFOLIO). Xem docs/SCHEMA.md.

  Trường riêng của mẫu "kinetic" (đều tuỳ chọn, thiếu thì tự ẩn hoặc dùng giá trị mặc định):
  - profile.words:   các chữ khổng lồ luân phiên ở hero, ví dụ ["MC", "DIỄN GIẢ", "NGƯỜI KỂ CHUYỆN"].
                     Thiếu thì dùng profile.role. Nên viết ngắn, tối đa 3 từ mỗi mục.
  - formats[]:       các thể loại sự kiện chạy trên hai dải chữ. Thiếu thì lấy category của projects.
  - projects[].date, .venue:  ngày và địa điểm hiện bên cạnh tên sự kiện. Thiếu thì dùng year và ẩn địa điểm.
  - upcoming[]:      lịch sắp tới { date: "14.12", title, place?, status? }, tối đa 3.
  - showreel:        { poster, duration?, title?, url?, lines: ["câu thoại 1", …] }.
                     Bấm phát sẽ chạy các câu thoại thành phụ đề chữ lớn trên poster.
                     Có url thật (khác "#") thì hiện thêm nút "Xem bản đầy đủ". Thiếu cả poster lẫn lines thì ẩn mục.
  - skills[0]:       nhóm đầu tiên được dựng thành danh sách chữ lớn xoay theo cuộn ("Mình nói về").
                     Các nhóm sau hiện thành thẻ nhỏ trong phần giới thiệu.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Châu Minh Quân · MC & diễn giả",
    description: "MC Châu Minh Quân dẫn gala, hội nghị, talkshow và lễ ra mắt bằng tiếng Việt và tiếng Anh. 11 năm, hơn 640 sự kiện."
  },

  profile: {
    name: "Châu Minh Quân",
    shortName: "Minh Quân",
    role: "MC & diễn giả",
    words: ["MC", "DIỄN GIẢ", "NGƯỜI KỂ CHUYỆN"],
    tagline: "Mình giữ nhịp cho những khán phòng đông người: dẫn gala, điều phối hội nghị và kể chuyện để ai cũng muốn nghe tới cuối.",
    bio: [
      "Mình cầm micro lần đầu năm mười chín tuổi, run đến mức quên tên nhà tài trợ, và từ đó học cách biến sự cố thành tiếng cười.",
      "Mười một năm sau, mình vẫn đến sớm hai tiếng để đi hết sân khấu, đọc thuộc tên từng khách mời và chừa sẵn ba câu dự phòng cho mỗi phút trễ giờ."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Còn 6 tối cuối tuần trống trong quý 1/2027",
    avatar: "img/avatar.svg",
    cv: "#"
  },

  formats: ["Gala", "Hội nghị", "Talkshow", "Lễ ra mắt", "Gây quỹ", "Tiệc cưới", "Workshop"],

  stats: [
    { value: "11", label: "năm cầm micro" },
    { value: "640+", label: "sự kiện đã dẫn" },
    { value: "4.800", label: "khách, khán phòng lớn nhất" },
    { value: "2", label: "ngôn ngữ: Việt · Anh" }
  ],

  skills: [
    { group: "Mình nói về", items: ["Nói trước đám đông", "Kể chuyện thương hiệu", "Giữ lửa khán phòng", "Điều phối toạ đàm", "Ứng biến khi sự cố"] },
    { group: "Ngôn ngữ dẫn", items: ["Tiếng Việt", "English", "Song ngữ xen kẽ"] },
    { group: "Phong cách", items: ["Trang trọng", "Hài hước vừa đủ", "Năng lượng cao"] }
  ],

  experience: [
    {
      company: "Tự do",
      role: "MC & diễn giả",
      period: "2019 – nay",
      location: "TP. Hồ Chí Minh",
      summary: "Dẫn gala doanh nghiệp, hội nghị và talkshow; huấn luyện kỹ năng nói cho đội kinh doanh."
    },
    {
      company: "Đài Phát thanh Sóng Mới",
      role: "Biên tập viên, người dẫn chương trình",
      period: "2015 – 2019",
      summary: "Dẫn bản tin sáng và chương trình trò chuyện trực tiếp 90 phút mỗi tuần."
    },
    {
      company: "CLB Hùng biện Sinh viên Phương Nam",
      role: "Chủ nhiệm, MC sự kiện",
      period: "2013 – 2015",
      summary: "Tổ chức và dẫn 40 đêm tranh biện, đưa đội vào chung kết khu vực."
    }
  ],

  education: [
    { school: "Học viện Truyền thông Phương Nam", degree: "Cử nhân Báo chí – Phát thanh", period: "2011 – 2015" }
  ],

  projects: [
    {
      title: "Gala Tri Ân Sao Biển",
      slug: "gala-sao-bien",
      category: "Gala",
      year: "2026",
      date: "11.2026",
      venue: "Trung tâm Hội nghị Bến Xanh",
      role: "MC chính, song ngữ",
      summary: "Bốn tiếng song ngữ cho 1.200 khách, ba màn trao giải và một tiết mục mời khán giả lên sân khấu.",
      problem: "Kịch bản thay đổi đến 40 phút trước giờ mở màn vì đại biểu quốc tế đến trễ.",
      idea: "Đảo thứ tự hai phần trao giải, chèn màn giao lưu năm phút với khán phòng để giữ nhịp mà không ai nhận ra.",
      result: { value: "1.200", label: "khách mời" },
      tags: ["Song ngữ", "Trao giải", "Doanh nghiệp"],
      cover: "img/ev-gala.svg"
    },
    {
      title: "Diễn đàn Số Phía Nam",
      slug: "dien-dan-so",
      category: "Hội nghị",
      year: "2025",
      date: "09.2025",
      venue: "Nhà Văn hoá Thanh Đa",
      role: "MC, điều phối toạ đàm",
      summary: "Một ngày, 38 diễn giả, hai phiên toạ đàm và không phiên nào lệch quá hai phút.",
      problem: "Diễn giả nói quá giờ là chuyện thường; ban tổ chức sợ mất phiên cuối.",
      idea: "Thẻ thời gian ba màu cho từng diễn giả và một câu chuyển tiếp soạn riêng cho mỗi người.",
      result: { value: "38", label: "diễn giả đúng giờ" },
      tags: ["Hội nghị", "Toạ đàm", "Công nghệ"],
      cover: "img/ev-forum.svg"
    },
    {
      title: "Talkshow Nói Để Được Nghe",
      slug: "noi-de-duoc-nghe",
      category: "Talkshow",
      year: "2024",
      date: "03–05.2024",
      venue: "Chuỗi 12 trường đại học",
      role: "Diễn giả, người dẫn",
      summary: "Chuỗi nói chuyện về kỹ năng thuyết trình cho sinh viên năm nhất, mỗi buổi 90 phút.",
      problem: "Sinh viên ngại giơ tay, các buổi kỹ năng thường chỉ có một người nói.",
      idea: "Mở đầu bằng trò chơi 30 giây cho cả hội trường, rồi mời ba bạn lên kể chuyện của mình.",
      result: { value: "12", label: "trường, 5.600 sinh viên" },
      tags: ["Sinh viên", "Diễn thuyết"],
      cover: "img/ev-talk.svg"
    },
    {
      title: "Ra mắt ứng dụng Ví Lúa",
      slug: "vi-lua",
      category: "Lễ ra mắt",
      year: "2024",
      date: "08.2024",
      venue: "Studio phát trực tiếp, Quận 3",
      role: "MC sân khấu và livestream",
      summary: "Dẫn song song sân khấu thật và phòng livestream, đọc bình luận khán giả theo thời gian thực.",
      result: { value: "82K", label: "lượt xem trực tiếp" },
      tags: ["Livestream", "Sản phẩm"],
      cover: "img/ev-launch.svg"
    },
    {
      title: "Đêm nhạc Mùa Đông Ấm",
      slug: "mua-dong-am",
      category: "Gây quỹ",
      year: "2023",
      date: "12.2023",
      venue: "Sân khấu ngoài trời Hồ Bán Nguyệt",
      role: "MC, người kêu gọi quyên góp",
      summary: "Đêm nhạc gây quỹ áo ấm cho trẻ em vùng cao, mình dẫn và kể câu chuyện giữa các tiết mục.",
      result: { value: "1,4 tỷ", label: "đồng gây quỹ trong một đêm" },
      tags: ["Cộng đồng", "Âm nhạc"],
      cover: "img/ev-charity.svg"
    }
  ],

  upcoming: [
    { date: "14.12", title: "Tiệc tất niên Gốm Phú Lâm", place: "Quận 7", status: "Đã chốt" },
    { date: "21.12", title: "Toạ đàm Phụ nữ khởi nghiệp", place: "Thủ Đức", status: "Đã chốt" },
    { date: "10.01", title: "Còn trống, nhận lịch", place: "Toàn quốc", status: "Còn trống" }
  ],

  showreel: {
    poster: "img/showreel.svg",
    title: "Showreel 2026",
    duration: "02:48",
    url: "#",
    lines: [
      "Xin chào cả khán phòng!",
      "Hãy cho tôi nghe một tràng pháo tay thật lớn.",
      "Câu chuyện tối nay bắt đầu từ một chiếc micro hỏng.",
      "Và đây là khoảnh khắc mà chúng ta đã chờ đợi."
    ]
  },

  awards: [
    { title: "MC được yêu thích nhất", issuer: "Giải Sân Khấu Trẻ", year: "2024" },
    { title: "Top 10 diễn giả truyền cảm hứng", issuer: "Diễn đàn Thanh Niên Nói", year: "2023" }
  ],

  testimonials: [
    { quote: "Kịch bản đổi phút chót mà Quân vẫn dẫn như đã tập cả tuần. Khách quốc tế còn tưởng đó là dàn dựng.", name: "Nguyễn Thị Ánh Dương", role: "Trưởng ban tổ chức, Gala Sao Biển" },
    { quote: "Lần đầu tiên hội trường sinh viên giành nhau micro để hỏi. Các bạn nhắc talkshow suốt một học kỳ.", name: "Lê Hoàng Phúc", role: "Phó khoa, chuỗi Nói Để Được Nghe" },
    { quote: "Đúng giờ đến từng phút, mà không khí vẫn ấm. Hiếm MC hội nghị nào làm được cả hai.", name: "Trịnh Bảo Vy", role: "Điều phối, Diễn đàn Số Phía Nam" }
  ],

  contact: {
    email: "minhquan.mc@example.com",
    phone: "0900 000 000",
    message: "Sự kiện của bạn cần một giọng nói giữ nhịp? Gửi ngày, mình giữ chỗ.",
    links: [
      { label: "YouTube", url: "#", handle: "@quan.cammic" },
      { label: "TikTok", url: "#", handle: "@minhquan.mc" },
      { label: "Facebook", url: "#", handle: "Châu Minh Quân MC" }
    ]
  }
};
