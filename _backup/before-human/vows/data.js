/* Nội dung demo, nhân vật hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Template "vows" dùng schema chung (templates/SCHEMA.md). Template chỉ hiện:
   4 số liệu, 6 kỹ năng, 3 kinh nghiệm, 3 dự án, 1 lời khen (dữ liệu có thể nhiều hơn).

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.accent      Phần tên in nghiêng màu nhấn, ví dụ "Khang"            (thiếu: tên gọi cuối)
   profile.chips       3–5 chip có emoji dưới câu giới thiệu                   (thiếu: lấy từ skills)
   profile.badges      2–3 bong bóng bay quanh ảnh chân dung                   (thiếu: lấy từ stats)
   profile.heroNote    Dòng viết tay dưới khung vòm ở đầu trang                 (thiếu: ẩn)
   profile.avatar2     Chân dung thứ hai trên thiệp "save the date"             (thiếu: dùng avatar)
   profile.facts       [{ icon, label, title, text? }] 2 thẻ nhỏ ở phần Về mình (thiếu: education[0] + awards[0])

   experience[].images Ảnh in trên tờ ảnh thử (contact sheet), tối đa 4 khung.
                       Mỗi khung là chuỗi "img/…" hoặc { src, pos?, zoom? } để cắt cận:
                       pos = object-position ("50% 60%"), zoom = độ phóng (1–3)  (thiếu: ẩn dải phim)
   experience[].pick   Số thứ tự khung được khoanh bút (0–3)                    (thiếu: khung 0)

   projects[].emoji    Biểu tượng sau tiêu đề                                   (thiếu: ẩn)
   projects[].place    Địa điểm, viết tay dưới ảnh trong album                  (thiếu: dùng category)
   projects[].short    Tên ngắn trên dải ruy băng chọn trang                    (thiếu: dùng title)

   contact.saveDate    { label, day, weekday? } lịch nhỏ trên thiệp liên hệ;
                       day = ngày được khoanh, weekday = thứ của ngày đó (0 = CN … 6 = T7)  (thiếu: ẩn lịch)
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Lư Minh Khang · Nhiếp ảnh cưới",
    description: "Portfolio nhiếp ảnh cưới của Lư Minh Khang: phóng sự cưới, pre-wedding, album thủ công."
  },

  profile: {
    name: "Lư Minh Khang",
    shortName: "Minh Khang",
    accent: "Khang",
    role: "Nhiếp ảnh cưới",
    tagline: "Mình chụp ảnh cưới kiểu phóng sự: ít tạo dáng, nhiều khoảnh khắc thật, để mười năm sau mở album vẫn nghe tiếng cười.",
    bio: [
      "Mình là Khang, cầm máy từ năm 2017 và chụp đám cưới đầu tiên cho chính anh họ. Mình thích đứng xa một chút, chờ lúc cô dâu quay sang cười với mẹ. Mỗi cặp đôi nhận một cuốn album bìa vải do mình tự chọn ảnh và dàn trang.",
      "Ngoài giờ chụp, mình rửa phim đen trắng trong nhà tắm và sưu tầm thiệp cưới cũ."
    ],
    location: "TP. Hồ Chí Minh · nhận chụp toàn quốc",
    availability: "Còn nhận lịch mùa cưới 2027",
    avatar: "img/avatar.svg",
    avatar2: "img/avatar-2.svg",
    heroNote: "Đà Lạt, mùa cưới 2026",
    photos: [{ src: "img/scene-beach.svg", caption: "Bãi Mây, 2025" }],
    chips: ["💍 Phóng sự cưới", "🌿 Pre-wedding", "🎞️ Chụp film 35mm", "📖 Album thủ công"],
    badges: ["💍 180+ đám cưới", "🎞️ Chụp cả máy film", "📍 Đà Lạt · Hội An · Sài Gòn"],
    facts: [
      { icon: "🎓", label: "Học nghề", title: "Khoá ảnh phóng sự, Học viện Ảnh Ánh Dương", text: "2016 – 2017" },
      { icon: "🌱", label: "Mục tiêu 2027", title: "Mở lớp chụp cưới cho người mới", text: "Mỗi quý một lớp nhỏ 8 người" }
    ]
  },

  stats: [
    { value: "180+", label: "đám cưới đã chụp" },
    { value: "9", label: "năm cầm máy" },
    { value: "24", label: "tỉnh thành đã đến" },
    { value: "4.9", label: "điểm từ cặp đôi" }
  ],

  skills: [
    { group: "Chụp", items: ["Phóng sự cưới", "Pre-wedding", "Lễ gia tiên", "Chụp film 35mm"] },
    { group: "Hậu kỳ", items: ["Chỉnh màu", "Dàn trang album", "Phim highlight ngắn"] }
  ],

  experience: [
    {
      company: "Studio Mây Trắng",
      role: "Nhiếp ảnh chính, trưởng ê-kíp",
      period: "2022 – nay",
      location: "TP. Hồ Chí Minh",
      summary: "Dẫn ê-kíp ba người chụp trọn ngày cưới, từ lễ gia tiên đến tiệc tối, rồi tự tay dàn album cho từng cặp.",
      images: [
        { src: "img/scene-ceremony.svg" },
        { src: "img/scene-ceremony.svg", pos: "50% 62%", zoom: 2.6 },
        { src: "img/detail-rings.svg", pos: "50% 52%", zoom: 1.4 },
        { src: "img/detail-bouquet.svg", pos: "50% 45%", zoom: 1.3 }
      ],
      pick: 1
    },
    {
      company: "Nhà ảnh Hoa Sứ",
      role: "Nhiếp ảnh pre-wedding",
      period: "2019 – 2022",
      location: "Đà Lạt",
      summary: "Đưa hơn 70 cặp đôi lên đồi thông lúc năm giờ sáng, học cách đọc sương và nắng để chọn giờ chụp.",
      images: [
        { src: "img/scene-dalat.svg" },
        { src: "img/scene-dalat.svg", pos: "52% 66%", zoom: 2.8 },
        { src: "img/scene-beach.svg", pos: "50% 70%", zoom: 2 },
        { src: "img/scene-dalat.svg", pos: "15% 55%", zoom: 1.8 }
      ],
      pick: 1
    },
    {
      company: "Tiệm ảnh Bến Xưa",
      role: "Phụ máy, chỉnh màu",
      period: "2017 – 2019",
      location: "Hội An",
      summary: "Học nghề từ cầm đèn, thay ống kính đến chỉnh màu ban đêm; lần đầu chụp áo dài cưới ở phố cổ.",
      images: [
        { src: "img/scene-hoian.svg" },
        { src: "img/scene-hoian.svg", pos: "88% 22%", zoom: 2.2 },
        { src: "img/scene-hoian.svg", pos: "67% 58%", zoom: 1.9 },
        { src: "img/detail-bouquet.svg", pos: "50% 40%", zoom: 1.8 }
      ],
      pick: 2
    }
  ],

  education: [
    { school: "Học viện Ảnh Ánh Dương", degree: "Khoá ảnh phóng sự", period: "2016 – 2017" }
  ],

  projects: [
    {
      title: "Sương sớm Đà Lạt",
      short: "Sương sớm",
      slug: "suong-som-da-lat",
      emoji: "🌫️",
      category: "Pre-wedding",
      year: "2026",
      place: "Đồi thông Đà Lạt, 05:40",
      summary: "Bốn tiếng săn sương cho một cặp đôi rất ngại ống kính, không có kiểu tạo dáng gượng nào.",
      result: { value: "46", label: "ảnh chọn vào album" },
      steps: ["Gọi video làm quen trước hai tuần", "Xem dự báo sương, hẹn 5 giờ sáng", "Chụp phóng sự, gần như không tạo dáng", "Dàn album 30 trang bìa vải xanh"],
      cover: "img/scene-dalat.svg",
      images: ["img/detail-rings.svg"],
      link: "#"
    },
    {
      title: "Áo dài phố Hội",
      short: "Phố Hội",
      slug: "ao-dai-pho-hoi",
      emoji: "🏮",
      category: "Lễ cưới truyền thống",
      year: "2025",
      place: "Phố cổ Hội An, lúc lên đèn",
      summary: "Trọn lễ rước dâu bằng áo dài, từ sân nhà cổ đến bến sông khi đèn lồng vừa thắp.",
      result: { value: "48h", label: "giao ảnh xem trước" },
      steps: ["Khảo sát nhà cổ trước một ngày", "Hai máy: một máy số, một máy film", "Chụp lễ gia tiên đúng nghi thức", "Giao 60 ảnh xem trước sau 48 giờ"],
      cover: "img/scene-hoian.svg",
      images: ["img/detail-bouquet.svg"],
      link: "#"
    },
    {
      title: "Voan bay ở Bãi Mây",
      short: "Bãi Mây",
      slug: "voan-bay-bai-may",
      emoji: "🌊",
      category: "Cưới bãi biển",
      year: "2025",
      place: "Bãi Mây, hoàng hôn",
      summary: "Tiệc cưới nhỏ 40 khách bên biển, giờ vàng chỉ kéo dài đúng mười hai phút.",
      result: { value: "12′", label: "giờ vàng trọn vẹn" },
      steps: ["Lên lịch theo giờ mặt trời lặn", "Nhờ MC giữ trống 15 phút chụp ảnh", "Chụp ngược sáng, để voan bay theo gió", "Dựng phim highlight 90 giây"],
      cover: "img/scene-beach.svg",
      images: ["img/scene-ceremony.svg"],
      link: "#"
    }
  ],

  awards: [
    { title: "Top 10 ảnh phóng sự cưới", issuer: "Giải Khoảnh Khắc Cưới", year: "2025" }
  ],

  testimonials: [
    { quote: "Mở album ra là cả nhà rưng rưng, vì Khang chụp được cả lúc ba mình lén lau nước mắt.", name: "Ngọc Hân & Tuấn Kiệt", role: "Cưới ở Hội An, 2025" }
  ],

  contact: {
    email: "khang.vows@example.com",
    phone: "0900 000 000",
    message: "Kể mình nghe về ngày cưới của hai bạn nhé. Mình trả lời trong vòng một ngày.",
    saveDate: { label: "Tháng 3 · 2027", day: 14, weekday: 0 },
    links: [
      { label: "Instagram", url: "#", handle: "@khang.vows" },
      { label: "Facebook", url: "#", handle: "Khang Vows" }
    ]
  }
};
