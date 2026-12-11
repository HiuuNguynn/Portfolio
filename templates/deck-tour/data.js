/* =========================================================
   deck-tour · data.js
   Toàn bộ nội dung nằm ở đây. index.html chỉ đọc window.PORTFOLIO.
   Nhân vật demo, công ty lữ hành, trường học và khách hàng đều là hư cấu.

   Trường RIÊNG của mẫu deck-tour (đều không bắt buộc, thiếu thì mẫu tự ẩn hoặc dùng giá trị thay thế):
   profile.coverWord    chữ khổng lồ ở trang bìa. Thiếu: "PORTFOLIO".
   profile.coverDate    dòng tháng/năm ở góc bìa, ví dụ "12 / 2026". Thiếu: tháng/năm hiện tại.
   profile.coords       toạ độ trang trí ở góc bìa, ví dụ "16°04′N · 108°13′E". Thiếu: ẩn.
   profile.greeting     dòng giới thiệu ngắn dưới chữ "VỀ TÔI". Thiếu: profile.role.
   profile.photo        ảnh chân dung chính (ưu tiên ảnh người đã tách nền, PNG nền trong).
   profile.figures      ảnh người tách nền cho từng trang: { cover, about, best, contact }.
                        Bìa thiếu thì dùng profile.photo, rồi profile.avatar; không có ảnh nào thì bìa chỉ có chữ.
                        Các trang khác thiếu thì ẩn hình người: "Tour nổi bật" thay bằng ảnh bìa tour cài trên bản đồ,
                        "Liên hệ" thay bằng contact.photo (ảnh địa danh lồng trong ghim bản đồ) hoặc chữ viết tắt tên.
                        Ảnh demo nằm trong img/photo/ (xem CREDITS.md); ảnh của khách thay vào cùng tên file.
   stats                tối đa 2 con số, hiện thành một câu ngắn ở trang "Về tôi".
   languages            [{ code, greet, name, level, score }] cho trang Ngôn ngữ.
                        code: "VI", "EN", "KO"…  greet: lời chào viết bằng chữ Latin (tiếng Hàn ghi phiên âm,
                        ví dụ "Annyeong", vì font web không có chữ Hangul).  score: 1–5 chấm trình độ.
                        Thiếu cả languages lẫn skills: ẩn trang. Chỉ có skills: trang chỉ hiện nhóm kỹ năng.
   groups               [{ label, value, note, share }] cho trang "Đoàn khách". value: số đoàn (chuỗi).
                        share: tỉ lệ % để vẽ thước tỉ lệ và bong bóng. Thiếu share: chia đều. Thiếu groups: ẩn trang.
   projects[].featured  true để chọn tour hiện ở trang "Tour nổi bật". Thiếu: tour đầu tiên.
   projects[].coverAlt  mô tả ảnh bìa tour (alt). Thiếu: dùng title.
   projects[].map       ảnh bản đồ lộ trình cho trang "Tour nổi bật". Thiếu: dùng cover.
   contact.photo        ảnh địa danh lồng trong ghim bản đồ ở trang Liên hệ (khi không có figures.contact).
   contact.links        phần tử có label chứa "Web" hiện ở dòng Website; phần tử đầu tiên còn lại là mạng xã hội.
   ========================================================= */
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Vương Hải Yến · Hướng dẫn viên du lịch quốc tế",
    description: "Portfolio của Vương Hải Yến, hướng dẫn viên du lịch quốc tế tiếng Anh và tiếng Hàn, dẫn đoàn tuyến di sản miền Trung từ Huế, Đà Nẵng đến Hội An."
  },

  profile: {
    name: "Vương Hải Yến",
    shortName: "Yến",
    role: "Hướng dẫn viên du lịch quốc tế",
    tagline: "Dẫn đoàn bằng tiếng Anh và tiếng Hàn, kể miền Trung bằng những câu chuyện khách còn nhắc mãi sau chuyến đi.",
    bio: [
      "Chín năm cầm cờ dẫn đoàn, mình đã đưa hơn 14.000 du khách Hàn Quốc, Úc, Anh và Mỹ đi dọc dải đất miền Trung.",
      "Mình kể lịch sử bằng những chuyện nhỏ, chọn quán ăn như người địa phương và luôn có phương án B khi trời đổi gió.",
      "Với mình, tour hay là khi khách về nước rồi vẫn nhắn hỏi bao giờ quay lại."
    ],
    location: "Đà Nẵng · Hội An · Hạ Long · Sài Gòn",
    availability: "Nhận đoàn mùa xuân 2027",
    photo: "img/photo/fig-backpack.png",
    coverWord: "XIN CHÀO",
    coverDate: "12 / 2026",
    coords: "16°04′N · 108°13′E",
    greeting: "Người cầm cờ vàng của đoàn, chín mùa liền.",
    figures: {
      cover: "img/photo/fig-backpack.png",
      about: "img/photo/fig-wave.png"
    }
  },

  stats: [
    { value: "620", label: "đoàn khách đã dẫn từ mùa hè 2017" },
    { value: "4,97/5", label: "điểm hài lòng trung bình năm 2025" }
  ],

  languages: [
    { code: "VI", greet: "Xin chào", name: "Tiếng Việt", level: "Bản ngữ", score: 5 },
    { code: "EN", greet: "Hello", name: "Tiếng Anh", level: "C1 · thuyết minh trôi chảy", score: 5 },
    { code: "KO", greet: "Annyeong", name: "Tiếng Hàn", level: "Cao cấp · thuyết minh di sản", score: 5 }
  ],

  skills: [
    { group: "Nghiệp vụ", items: ["Thuyết minh di sản", "Điều phối đoàn 45 khách", "Xử lý tình huống", "Sơ cấp cứu"] },
    { group: "Chuyên tuyến", items: ["Huế – Hội An", "Vịnh Hạ Long", "Sài Gòn – miền Tây", "Ẩm thực đường phố"] }
  ],

  experience: [
    {
      company: "Lữ hành Cánh Buồm Xanh",
      role: "Trưởng nhóm HDV tuyến Hàn Quốc",
      period: "04/2021 – nay",
      location: "Đà Nẵng",
      summary: "Phụ trách nhóm 12 hướng dẫn viên tiếng Hàn cho tuyến miền Trung.",
      highlights: [
        "Dẫn 280 đoàn khách Hàn, điểm hài lòng 4,97/5",
        "Đào tạo 12 HDV trẻ về thuyết minh và văn hoá Hàn",
        "Thiết kế tour “Hội An chậm”, bán chạy nhất mùa thu 2025"
      ]
    },
    {
      company: "Du lịch Hải Đăng",
      role: "HDV quốc tế tiếng Anh – Hàn",
      period: "06/2018 – 03/2021",
      location: "Huế",
      summary: "Dẫn đoàn khách lẻ và đoàn doanh nghiệp tuyến di sản.",
      highlights: [
        "Dẫn 260 đoàn từ 2 đến 45 khách",
        "Điều phối đoàn hội nghị 300 khách trong 4 ngày"
      ]
    },
    {
      company: "Khu nghỉ dưỡng Bãi Rạn",
      role: "Nhân viên quan hệ khách hàng",
      period: "2017 – 2018",
      location: "Hội An",
      summary: "Tổ chức tour ngắn trong ngày cho khách lưu trú.",
      highlights: [
        "Lên lịch tour nửa ngày cho khách lưu trú",
        "35% khách đặt thêm tour lần hai"
      ]
    }
  ],

  education: [
    { school: "Đại học Ngoại ngữ Duyên Hải", degree: "Cử nhân Ngôn ngữ Hàn Quốc", period: "2013 – 2017", note: "Một kỳ trao đổi tại Busan" },
    { school: "Trường Du lịch Sông Hàn", degree: "Nghiệp vụ hướng dẫn du lịch quốc tế", period: "2017", note: "Thẻ HDV quốc tế Anh – Hàn" },
    { school: "Hội HDV Miền Trung", degree: "Sơ cấp cứu & an toàn đoàn khách", period: "2022" }
  ],

  groups: [
    { label: "Gia đình Hàn Quốc", value: "210", note: "ba thế hệ, có ông bà và trẻ nhỏ", share: 34 },
    { label: "Khách lẻ nói tiếng Anh", value: "180", note: "Úc, Anh, Mỹ, Singapore", share: 29 },
    { label: "Doanh nghiệp & hội nghị", value: "145", note: "team building, gala, khảo sát", share: 23 },
    { label: "Học sinh & giáo viên", value: "85", note: "tour trải nghiệm di sản", share: 14 }
  ],

  projects: [
    {
      title: "Huế – Hội An: ba ngày di sản",
      slug: "hue-hoi-an-di-san",
      category: "Di sản",
      year: "2026",
      role: "Thiết kế & dẫn tour",
      summary: "Tour 3 ngày 2 đêm cho đoàn gia đình Hàn Quốc: Đại Nội lúc sớm, đèo Hải Vân, phố Hội lên đèn.",
      result: { value: "4,98", label: "điểm đánh giá trung bình của 46 đoàn" },
      steps: [
        "Vào Đại Nội lúc 7h để tránh nắng và đông khách",
        "Qua đèo Hải Vân, dừng chụp ảnh ở điểm vắng người",
        "Lớp làm đèn lồng cho trẻ nhỏ, ông bà nghỉ ở quán trà"
      ],
      cover: "img/photo/tour-hoi-an.jpg",
      coverAlt: "Phố cổ Hội An bên sông Hoài, nhà vàng và thuyền đậu sát bờ",
      map: "img/route-heritage.svg",
      featured: true,
      link: "#"
    },
    {
      title: "Hạ Long: một đêm trên vịnh",
      slug: "ha-long",
      category: "Thiên nhiên",
      year: "2025",
      role: "Dẫn tour tiếng Hàn",
      summary: "Hai ngày một đêm trên tàu cho đoàn gia đình Hàn Quốc, chèo kayak qua hang Luồn lúc nước lặng.",
      cover: "img/photo/tour-ha-long.jpg",
      coverAlt: "Tàu du lịch chạy giữa các đảo đá vôi trên vịnh Hạ Long",
      link: "#"
    },
    {
      title: "Sài Gòn – miền Tây: chợ nổi sớm",
      slug: "sai-gon-mien-tay",
      category: "Sông nước",
      year: "2025",
      role: "Dẫn tour tiếng Anh",
      summary: "Rời Sài Gòn lúc 5h, xuống xuồng ba lá vào rạch dừa nước, ăn sáng trên chợ nổi.",
      cover: "img/photo/tour-mien-tay.jpg",
      coverAlt: "Xuồng ba lá trên con rạch dừa nước ở miền Tây",
      link: "#"
    },
    {
      title: "Hội An chậm",
      slug: "hoi-an-cham",
      category: "Ẩm thực",
      year: "2024",
      role: "Thiết kế tour",
      summary: "Đạp xe qua làng rau Trà Quế, ăn năm món đường phố trong một buổi chiều.",
      cover: "img/photo/tour-xe-dap.jpg",
      coverAlt: "Người đạp xe trên con đường hoa giấy ở Hội An lúc sáng sớm",
      link: "#"
    }
  ],

  testimonials: [
    { quote: "Chị Yến kể chuyện Huế hay đến mức bọn trẻ nhà tôi đòi nghe tiếp trên xe. Cả nhà ba thế hệ đều thấy được chăm sóc.", name: "Anh Park Ji-hoon", role: "Trưởng đoàn gia đình, Seoul" }
  ],

  contact: {
    email: "haiyen.guide@example.com",
    phone: "0900 000 000",
    photo: "img/photo/place-lanterns.jpg",
    photoAlt: "Đèn lồng lụa thắp sáng một góc phố Hội An về đêm",
    message: "Đoàn bạn sắp sang miền Trung? Gửi mình lịch trình dự kiến, mình gợi ý tuyến và báo lịch trống trong 24 giờ.",
    links: [
      { label: "Website", url: "#", handle: "haiyenguide.example.com" },
      { label: "Instagram", url: "#", handle: "@yen.camco" },
      { label: "Zalo", url: "#", handle: "0900 000 000" }
    ]
  }
};
