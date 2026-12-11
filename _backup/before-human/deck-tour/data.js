/* =========================================================
   deck-tour · data.js
   Toàn bộ nội dung nằm ở đây. index.html chỉ đọc window.PORTFOLIO.
   Nhân vật demo, công ty lữ hành, trường học và khách hàng đều là hư cấu.

   Trường RIÊNG của mẫu deck-tour (đều không bắt buộc, thiếu thì mẫu tự ẩn hoặc dùng giá trị thay thế):
   profile.coverWord    chữ khổng lồ ở trang bìa. Thiếu: "PORTFOLIO".
   profile.coverDate    dòng tháng/năm ở góc bìa, ví dụ "12 / 2026". Thiếu: tháng/năm hiện tại.
   profile.coords       toạ độ trang trí ở góc bìa, ví dụ "16°04′N · 108°13′E". Thiếu: ẩn.
   profile.greeting     dòng chào nhỏ dưới chữ "VỀ TÔI". Thiếu: "Xin chào, mình là " + shortName.
   profile.figures      hình người tách nền cho từng trang: { cover, about, best, contact }.
                        Thiếu trang nào thì dùng profile.avatar; không có cả hai thì trang đó không có hình.
   languages            [{ code, greet, name, level, score }] cho trang Ngôn ngữ.
                        code: "VI", "EN", "KO"…  greet: lời chào viết bằng chữ Latin (tiếng Hàn ghi phiên âm,
                        ví dụ "Annyeong", vì font web không có chữ Hangul).  score: 1–5 chấm trình độ.
                        Thiếu cả languages lẫn skills: ẩn trang. Chỉ có skills: trang chỉ hiện nhóm kỹ năng.
   groups               [{ label, value, note, share }] cho trang "Đoàn khách". value: số đoàn (chuỗi).
                        share: tỉ lệ % để vẽ thước tỉ lệ và bong bóng. Thiếu share: chia đều. Thiếu groups: ẩn trang.
   projects[].featured  true để chọn tour hiện ở trang "Tour nổi bật". Thiếu: tour đầu tiên.
   projects[].map       ảnh bản đồ lộ trình cho trang "Tour nổi bật". Thiếu: dùng cover.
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
    location: "Đà Nẵng · Huế · Hội An",
    availability: "Nhận đoàn mùa xuân 2027",
    avatar: "img/fig-cover.svg",
    coverWord: "XIN CHÀO",
    coverDate: "12 / 2026",
    coords: "16°04′N · 108°13′E",
    greeting: "Xin chào, mình là Yến, người cầm cờ vàng.",
    figures: {
      cover: "img/fig-cover.svg",
      about: "img/fig-about.svg",
      best: "img/fig-point.svg",
      contact: "img/fig-contact.svg"
    }
  },

  stats: [
    { value: "9", label: "năm dẫn đoàn" },
    { value: "620+", label: "đoàn khách" },
    { value: "14k", label: "lượt du khách" },
    { value: "4,97", label: "điểm hài lòng" }
  ],

  languages: [
    { code: "VI", greet: "Xin chào", name: "Tiếng Việt", level: "Bản ngữ", score: 5 },
    { code: "EN", greet: "Hello", name: "Tiếng Anh", level: "C1 · thuyết minh trôi chảy", score: 5 },
    { code: "KO", greet: "Annyeong", name: "Tiếng Hàn", level: "Cao cấp · thuyết minh di sản", score: 5 }
  ],

  skills: [
    { group: "Nghiệp vụ", items: ["Thuyết minh di sản", "Điều phối đoàn 45 khách", "Xử lý tình huống", "Sơ cấp cứu"] },
    { group: "Chuyên tuyến", items: ["Huế – Hội An", "Phong Nha", "Bán đảo Sơn Trà", "Ẩm thực đường phố"] }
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
      cover: "img/tour-heritage.svg",
      map: "img/route-heritage.svg",
      featured: true,
      link: "#"
    },
    {
      title: "Phong Nha: hang động & sông Son",
      slug: "phong-nha",
      category: "Thiên nhiên",
      year: "2025",
      role: "Dẫn tour tiếng Anh",
      summary: "Hai ngày khám phá hang động cho khách lẻ nói tiếng Anh, luôn có lịch trình dự phòng ngày mưa.",
      cover: "img/tour-cave.svg",
      link: "#"
    },
    {
      title: "Hội An chậm",
      slug: "hoi-an-cham",
      category: "Ẩm thực",
      year: "2025",
      role: "Thiết kế tour",
      summary: "Đạp xe qua làng rau, ăn năm món đường phố trong một buổi chiều.",
      cover: "img/tour-food.svg",
      link: "#"
    },
    {
      title: "Sơn Trà: biển & gala",
      slug: "son-tra-gala",
      category: "Hội nghị",
      year: "2024",
      role: "Điều phối đoàn 300 khách",
      summary: "Chương trình team building trên bãi biển và gala tối cho đoàn doanh nghiệp.",
      cover: "img/tour-mice.svg",
      link: "#"
    }
  ],

  testimonials: [
    { quote: "Chị Yến kể chuyện Huế hay đến mức bọn trẻ nhà tôi đòi nghe tiếp trên xe. Cả nhà ba thế hệ đều thấy được chăm sóc.", name: "Anh Park Ji-hoon", role: "Trưởng đoàn gia đình, Seoul" }
  ],

  contact: {
    email: "haiyen.guide@example.com",
    phone: "0900 000 000",
    message: "Đoàn bạn sắp sang miền Trung? Gửi mình lịch trình dự kiến, mình gợi ý tuyến và báo lịch trống trong 24 giờ.",
    links: [
      { label: "Website", url: "#", handle: "haiyenguide.example.com" },
      { label: "Instagram", url: "#", handle: "@yen.camco" },
      { label: "Zalo", url: "#", handle: "0900 000 000" }
    ]
  }
};
