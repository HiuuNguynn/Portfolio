/* =========================================================
   deck-gala · data.js
   Toàn bộ nội dung nằm ở đây. index.html chỉ đọc window.PORTFOLIO.
   Nhân vật, cặp đôi, địa điểm và công ty trong bản demo đều là hư cấu.

   Trường RIÊNG của mẫu deck-gala (đều không bắt buộc; thiếu thì mẫu tự ẩn hoặc dùng giá trị thay thế):
   profile.coverWord    chữ khổng lồ ở trang bìa. Thiếu: "PORTFOLIO".
   profile.coverDate    dòng tháng/năm ở góc bìa, ví dụ "12 / 2026". Thiếu: tháng/năm hiện tại.
   profile.scriptWord   chữ viết tay (Ephesis) ở bìa và trang Cảm ơn. Thiếu: shortName.
   profile.monogram     2 chữ cái trên con dấu sáp khi chuyển slide, ví dụ "MD". Thiếu: lấy chữ cái đầu của 2 từ cuối trong tên.
   profile.photo        ảnh chính của người: PNG đã tách nền (nền trong suốt). Tách nền bằng scripts/cutout.py.
                        Thiếu: dùng profile.avatar; không có cả hai thì bìa chỉ còn chữ khổng lồ, không có hình người.
   profile.figures      ảnh tách nền riêng cho từng slide: { cover, about, skills, contact }.
                        Nên là nhiều dáng của CÙNG một người, cùng trang phục. Thiếu slide nào thì xem profile.scenes.
   profile.scenes       ảnh thật đóng khung giấy cho slide không có ảnh tách nền riêng: { about, skills, contact },
                        mỗi mục là đường dẫn hoặc { src, alt, caption }. Thiếu: dùng profile.photo.
                        Ảnh demo nằm trong img/photo/ (nguồn: img/photo/CREDITS.md); ảnh thật của khách thay vào đây.
   stats                tối đa 2 con số, hiện thành một dòng chú thích dưới đoạn giới thiệu.
   projects[].coverAlt  mô tả ảnh bìa dự án (alt). Thiếu: dùng tên dự án.
   projects[].featured  true để chọn dự án hiện ở slide "Tâm đắc". Thiếu: dự án đầu tiên.
   runOfShow            lịch trình một ngày cưới (slide "Lịch trình"). Thiếu: ẩn slide.
                        { title, couple?, date?, venue?, items: [{ time, title, note? }] }  (tối đa 7 mốc)
   seating              sơ đồ bàn tiệc của dự án tâm đắc. Thiếu: slide "Tâm đắc" dùng ảnh cover của dự án.
                        { title?, note?, head?: "Bàn chủ hôn", tables: [{ name, seats, side? }] }
                        side: "groom" (nhà trai), "bride" (nhà gái) hoặc "friends" (bạn bè). Tối đa 12 bàn.
   contact.links        phần tử có label "Website" hiện ở dòng Website; phần tử đầu tiên còn lại là mạng xã hội.
   ========================================================= */
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Tăng Mỹ Duyên · Wedding & Event Planner",
    description: "Portfolio của Tăng Mỹ Duyên, wedding & event planner tại TP. Hồ Chí Minh và Đà Lạt: lên kế hoạch, thiết kế và điều phối tiệc cưới, lễ gia tiên, gala doanh nghiệp."
  },

  profile: {
    name: "Tăng Mỹ Duyên",
    shortName: "Duyên",
    role: "Wedding & Event Planner",
    tagline: "Mình lo từng phút của ngày cưới, để hai bạn chỉ cần nắm tay nhau và tận hưởng.",
    bio: [
      "Chín năm làm nghề, mình đã cầm bộ đàm cho hơn 120 đám cưới và 40 sự kiện doanh nghiệp.",
      "Mỗi lễ cưới bắt đầu bằng một buổi cà phê, một bảng cảm hứng và một bản lịch trình tính đến từng phút.",
      "Mình tin một ngày cưới đẹp là ngày cô dâu không phải nhìn đồng hồ lần nào."
    ],
    location: "TP. Hồ Chí Minh · Đà Lạt",
    availability: "Nhận lịch cưới mùa xuân 2027",
    photo: "img/photo/fig-smile.png",
    coverWord: "PORTFOLIO",
    coverDate: "12 / 2026",
    scriptWord: "Mỹ Duyên",
    monogram: "MD",
    figures: {
      cover: "img/photo/fig-smile.png"
    },
    scenes: {
      about: { src: "img/photo/scene-planner.jpg", alt: "Bàn tay ghi lịch hẹn vào sổ kế hoạch đặt cạnh bàn phím", caption: "Sổ lịch tuần cưới, tháng 11/2025" },
      skills: { src: "img/photo/scene-flowers.jpg", alt: "Bình hoa hồng phấn và lá bạch đàn cao trên bàn tiệc trong lều trắng", caption: "Bình hoa bàn tiệc, Vườn Hoa Sứ" },
      contact: { src: "img/photo/scene-diary.jpg", alt: "Sổ lịch bìa da mở trang tháng, cây bút đặt trên tấm lót bần", caption: "Còn vài ngày trống mùa xuân 2027" }
    }
  },

  stats: [
    { value: "126", label: "đám cưới trọn gói từ 2021" },
    { value: "0", label: "lễ cưới trễ giờ trong năm 2025" }
  ],

  education: [
    { school: "Học viện Du lịch & Sự kiện Phương Nam", degree: "Cử nhân Quản trị Sự kiện", period: "2013 – 2017", note: "Tốt nghiệp loại Giỏi" },
    { school: "Lớp Hoa & Bàn tiệc Hoa Lam", degree: "Thiết kế hoa cưới, trang trí bàn tiệc", period: "2018" },
    { school: "Viện Đào tạo Sự kiện Mây Xanh", degree: "Chứng chỉ Quản lý dự án sự kiện", period: "2020", note: "Thủ khoa khoá 12" }
  ],

  skills: [
    { group: "Lên kế hoạch", items: ["Ngân sách & báo giá", "Run of show", "Sơ đồ bàn tiệc", "Quản lý nhà cung cấp"] },
    { group: "Thiết kế", items: ["Moodboard & concept", "Hoa & bàn tiệc", "Thiệp & ấn phẩm", "Ánh sáng sân khấu"] },
    { group: "Điều phối", items: ["Lễ gia tiên", "Điều phối ngày cưới", "Xử lý sự cố", "Đội 20+ nhân sự"] }
  ],

  experience: [
    {
      company: "Lụa Wedding & Events",
      role: "Founder & Lead Planner",
      period: "2021 – nay",
      location: "TP. Hồ Chí Minh",
      summary: "Studio cưới trọn gói do mình sáng lập.",
      highlights: [
        "126 đám cưới trọn gói, ngân sách từ 80 triệu đến 1,2 tỉ",
        "Đội 8 planner và 30 cộng tác viên ngày cưới",
        "4.9/5 điểm đánh giá từ các cặp đôi"
      ]
    },
    {
      company: "Khách sạn Thiên Thanh",
      role: "Wedding Coordinator",
      period: "2018 – 2021",
      location: "Đà Lạt",
      summary: "Điều phối tiệc cưới tại ballroom 600 khách.",
      highlights: [
        "Điều phối hơn 300 tiệc cưới và tiệc hỏi",
        "Chuẩn hoá mẫu run of show cho toàn bộ phận",
        "Giảm 30% sự cố phát sinh trong ngày tiệc"
      ]
    },
    {
      company: "Công ty Sự kiện Sao Mai",
      role: "Event Executive",
      period: "2016 – 2018",
      location: "TP. Hồ Chí Minh",
      summary: "Hội nghị, gala và lễ khai trương cho doanh nghiệp.",
      highlights: [
        "40 sự kiện doanh nghiệp, lớn nhất 900 khách",
        "Phụ trách kịch bản và tổng duyệt sân khấu"
      ]
    }
  ],

  projects: [
    {
      title: "Lâm & Thư · Tiệc vườn Hoa Sứ",
      slug: "lam-thu",
      category: "Tiệc cưới ngoài trời",
      year: "2025",
      role: "Lead planner",
      featured: true,
      summary: "Một ngày cưới 15 tiếng, từ lễ gia tiên buổi sáng đến tiệc vườn 180 khách dưới hàng đèn dây.",
      result: { value: "0 phút", label: "trễ so với lịch trình suốt 15 tiếng" },
      steps: [
        "Ba buổi gặp chốt concept hoa sứ, kem và đất nung",
        "Sơ đồ 12 bàn tròn xếp theo từng nhóm khách",
        "Tổng duyệt 2 lần, kịch bản dự phòng khi mưa"
      ],
      cover: "img/photo/proj-garden.jpg",
      coverAlt: "Bàn tiệc ngoài trời trải khăn trắng, đĩa lót vàng, khăn ăn xanh xô thơm trên bãi cỏ",
      link: "#"
    },
    {
      title: "Kha & Ngân · Cổng hoa đất nung",
      slug: "kha-ngan",
      category: "Lễ thành hôn ngoài trời",
      year: "2025",
      role: "Planner & thiết kế",
      summary: "Cổng vòm hoa cam cháy và thảm thổ cẩm giữa đồi chè Bảo Lộc, 90 khách.",
      cover: "img/photo/proj-arch.jpg",
      coverAlt: "Cổng vòm kết hoa cam cháy và lá khô, dưới chân là tấm thảm hoa văn xanh",
      link: "#"
    },
    {
      title: "Gala Đêm Ngọc Lan",
      slug: "dem-ngoc-lan",
      category: "Sự kiện doanh nghiệp",
      year: "2024",
      role: "Planner chính",
      summary: "Đêm tri ân 400 khách với bàn tiệc dài, nến và sân khấu ruy băng.",
      cover: "img/photo/proj-gala.jpg",
      coverAlt: "Sảnh tiệc dưới dây đèn bóng tròn, chân nến vàng và số bàn trên khăn trắng",
      link: "#"
    },
    {
      title: "Hứa & Vy · Cưới biển Mũi Gió",
      slug: "hua-vy",
      category: "Destination wedding",
      year: "2024",
      role: "Planner & thiết kế",
      summary: "Lễ cưới 60 khách lúc hoàng hôn, cổng gỗ phủ voan và đèn lồng trên cát.",
      cover: "img/photo/proj-beach.jpg",
      coverAlt: "Cổng gỗ kết hoa hồng trắng đỏ cạnh cây dừa, lối đi rải cánh hoa",
      link: "#"
    }
  ],

  runOfShow: {
    title: "Một ngày cưới",
    couple: "Lâm & Thư",
    date: "14.12.2025",
    venue: "Vườn Hoa Sứ, Thủ Đức",
    items: [
      { time: "06:00", title: "Trang điểm cô dâu", note: "Áo dài đỏ, ảnh chuẩn bị" },
      { time: "08:30", title: "Lễ gia tiên", note: "Rước dâu, trao sính lễ" },
      { time: "11:00", title: "Cơm trưa gia đình", note: "40 khách thân" },
      { time: "15:30", title: "Ảnh ngoại cảnh", note: "Nắng chiều trong vườn" },
      { time: "17:30", title: "Đón khách", note: "Bàn ký tên, cocktail" },
      { time: "18:30", title: "Làm lễ & khai tiệc", note: "Lối hoa, trao nhẫn" },
      { time: "21:30", title: "Tiễn khách", note: "Pháo hoa lạnh, quà cảm ơn" }
    ]
  },

  seating: {
    title: "Sơ đồ bàn tiệc",
    note: "12 bàn tròn · 120 khách · bấm vào bàn để xem",
    head: "Bàn chủ hôn",
    tables: [
      { name: "Gia đình nhà trai", seats: 10, side: "groom" },
      { name: "Họ hàng nội", seats: 10, side: "groom" },
      { name: "Đồng nghiệp chú rể", seats: 10, side: "groom" },
      { name: "Bạn đại học chú rể", seats: 10, side: "friends" },
      { name: "Hàng xóm Thủ Đức", seats: 8, side: "groom" },
      { name: "Bạn cấp ba", seats: 10, side: "friends" },
      { name: "Gia đình nhà gái", seats: 10, side: "bride" },
      { name: "Họ hàng ngoại", seats: 10, side: "bride" },
      { name: "Đồng nghiệp cô dâu", seats: 10, side: "bride" },
      { name: "Bạn đại học cô dâu", seats: 10, side: "friends" },
      { name: "Hội bạn Đà Lạt", seats: 12, side: "friends" },
      { name: "Thầy cô & khách mời", seats: 10, side: "bride" }
    ]
  },

  testimonials: [
    { quote: "Cả ngày cưới tụi mình không phải hỏi giờ lần nào. Chị Duyên cầm bộ đàm, tụi mình chỉ việc cười.", name: "Thư & Lâm", role: "Tiệc vườn Hoa Sứ, 2025" }
  ],

  contact: {
    email: "myduyen.planner@example.com",
    phone: "0900 000 000",
    message: "Kể mình nghe ngày cưới bạn mơ ước. Buổi cà phê đầu tiên luôn miễn phí.",
    links: [
      { label: "Website", url: "#", handle: "luawedding.example.com" },
      { label: "Instagram", url: "#", handle: "@lua.weddings" }
    ]
  }
};
