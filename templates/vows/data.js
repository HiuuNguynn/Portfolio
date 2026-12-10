/* Nội dung demo, nhân vật hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.
   Ảnh trong img/photo/ là ảnh Unsplash miễn phí dùng làm mẫu (nguồn ở img/photo/CREDITS.md).
   Khách là nhiếp ảnh gia nên thay bằng ảnh do chính họ chụp; giữ nguyên tên trường là đủ.

   Template "vows" dùng schema chung (docs/SCHEMA.md). Template chỉ hiện:
   2 số liệu (viết thành câu), 6 kỹ năng, 3 kinh nghiệm, 3 dự án, 1 lời khen.

   Ảnh có thể là chuỗi "img/…" hoặc object { src, alt?, pos?, caption? }
   pos = object-position để chọn điểm nhìn khi cắt ảnh, ví dụ "50% 70%".

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.cover       Ảnh bìa tràn màn hình ở đầu trang { src, alt, pos?, posMobile?, caption?, place? }
                       caption = dòng chú thích nhỏ dưới bìa (địa điểm, ngày giờ)
                       (thiếu: ảnh bìa dự án đầu tiên; không có ảnh nào: bìa chữ nền xanh bụi)
   profile.photo       Chân dung người chụp ở phần "Về mình"       (thiếu: avatar, rồi chữ cái đầu)
   profile.photoAlt    Mô tả ảnh chân dung                         (thiếu: "Chân dung <tên>")
   profile.photoPos    object-position cho chân dung              (thiếu: giữa)
   profile.photoCaption Chú thích dưới chân dung                   (thiếu: ẩn)
   profile.issue       Dòng nhỏ đầu bìa, kiểu số tạp chí            (thiếu: role)
   profile.statLine    Một câu chứa tối đa 2 con số                 (thiếu: ghép stats[0] và stats[1])
   profile.facts       [{ label, title, text? }] vài dòng hồ sơ ở phần Về mình
                       (thiếu: education[0] + awards[0])

   experience[].images Ảnh in trên tờ ảnh thử (contact sheet), tối đa 4 khung.
                       Mỗi khung là chuỗi hoặc { src, pos?, zoom? }; zoom = độ phóng (1–3) để cắt cận
                       (thiếu: ẩn dải phim)
   experience[].pick   Số thứ tự khung được khoanh bút (0–3)        (thiếu: khung 0)

   projects[].cover    Ảnh lớn trong album (chuỗi hoặc object)       (thiếu: trang chỉ có chữ)
   projects[].images   images[0] là ảnh polaroid nhỏ giắt góc trang  (thiếu: ẩn)
   projects[].place    Địa điểm, chú thích dưới ảnh                 (thiếu: category, year)
   projects[].short    Tên ngắn trên dải ruy băng chọn trang         (thiếu: title)

   contact.photo       Ảnh in trên thiệp "save the date" { src, alt, pos?, caption? }
                       (thiếu: ảnh polaroid của dự án 2, rồi ẩn)
   contact.saveDate    { label, day, weekday? } lịch nhỏ trên thiệp;
                       day = ngày được khoanh, weekday = thứ của ngày đó (0 = CN … 6 = T7)  (thiếu: ẩn lịch)
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Lư Minh Khang · Nhiếp ảnh cưới",
    description: "Portfolio nhiếp ảnh cưới của Lư Minh Khang: phóng sự ngày cưới, pre-wedding Đà Lạt, áo dài Hội An, album bìa vải làm tay."
  },

  profile: {
    name: "Lư Minh Khang",
    shortName: "Minh Khang",
    role: "Nhiếp ảnh cưới",
    issue: "Ảnh cưới phóng sự · Sài Gòn, Đà Lạt, Hội An",
    tagline: "Mình chụp ảnh cưới kiểu phóng sự: ít tạo dáng, nhiều khoảnh khắc thật, để mười năm sau mở album vẫn nghe tiếng cười.",
    bio: [
      "Mình là Khang, cầm máy từ năm 2017 và chụp đám cưới đầu tiên cho chính anh họ. Mình thích đứng xa một chút, chờ lúc cô dâu quay sang cười với mẹ. Mỗi cặp đôi nhận một cuốn album bìa vải do mình tự chọn ảnh và dàn trang.",
      "Ngoài giờ chụp, mình rửa phim đen trắng trong nhà tắm và sưu tầm thiệp cưới cũ."
    ],
    statLine: "182 đám cưới từ 2017, ở 24 tỉnh thành, xa nhất là một bản nhỏ ở Hà Giang.",
    location: "TP. Hồ Chí Minh · nhận chụp toàn quốc",
    availability: "Còn nhận lịch mùa cưới 2027, tối đa bốn đám mỗi tháng.",
    cover: {
      src: "img/photo/hero-tuyen-lam.jpg",
      alt: "Cô dâu chú rể ôm nhau trên chiếc thuyền phủ hoa giữa hồ, rừng thông mờ sương phía sau",
      pos: "15% 62%",
      posMobile: "52% 50%",
      place: "Hồ Tuyền Lâm, Đà Lạt",
      caption: "Hà My & Quốc Bảo, 05:52 sáng, tháng 11/2026"
    },
    photo: "img/photo/khang.jpg",
    photoAlt: "Ảnh đen trắng: Khang đeo dây máy ảnh, cười tựa đầu vào vợ",
    photoPos: "20% 40%",
    photoCaption: "Khang và Thảo, người phụ máy kiêm bạn đời. Đà Lạt, 2025.",
    facts: [
      { label: "Học nghề", title: "Khoá ảnh phóng sự, Học viện Ảnh Ánh Dương", text: "2016 – 2017" },
      { label: "Giải thưởng", title: "Top 10 ảnh phóng sự cưới, Giải Khoảnh Khắc Cưới", text: "2025" },
      { label: "Năm 2027", title: "Mở lớp chụp cưới nhỏ cho người mới", text: "Mỗi quý một lớp 8 người" }
    ]
  },

  stats: [
    { value: "182", label: "đám cưới đã chụp" },
    { value: "24", label: "tỉnh thành đã đến" }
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
        { src: "img/photo/ruoc-dau.jpg", pos: "50% 62%" },
        { src: "img/photo/gia-tien.jpg", pos: "50% 46%", zoom: 1.5 },
        { src: "img/photo/ruoc-dau.jpg", pos: "62% 52%", zoom: 2.2 },
        { src: "img/photo/hoa-cuoi.jpg", pos: "40% 30%", zoom: 1.4 }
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
        { src: "img/photo/hero-tuyen-lam.jpg", pos: "50% 70%" },
        { src: "img/photo/hero-tuyen-lam.jpg", pos: "52% 82%", zoom: 2.6 },
        { src: "img/photo/dalat-doi-thong.jpg", pos: "55% 40%" },
        { src: "img/photo/dalat-ao-dai.jpg", pos: "70% 45%", zoom: 1.3 }
      ],
      pick: 2
    },
    {
      company: "Tiệm ảnh Bến Xưa",
      role: "Phụ máy, chỉnh màu",
      period: "2017 – 2019",
      location: "Hội An",
      summary: "Học nghề từ cầm đèn, thay ống kính đến chỉnh màu ban đêm; lần đầu chụp áo dài cưới ở phố cổ.",
      images: [
        { src: "img/photo/hoian-chua-cau.jpg", pos: "50% 50%" },
        { src: "img/photo/hoian-chua-cau.jpg", pos: "68% 62%", zoom: 1.9 },
        { src: "img/photo/hoian-bo-song.jpg", pos: "50% 62%" },
        { src: "img/photo/hoian-bo-song.jpg", pos: "50% 22%", zoom: 1.6 }
      ],
      pick: 1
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
      category: "Pre-wedding",
      year: "2026",
      place: "Đồi thông Trại Mát, Đà Lạt, 05:40",
      summary: "Bốn tiếng săn sương cho một cặp đôi rất ngại ống kính, không có kiểu tạo dáng gượng nào.",
      result: { value: "46", label: "ảnh chọn vào album" },
      steps: ["Gọi video làm quen trước hai tuần", "Xem dự báo sương, hẹn 5 giờ sáng", "Chụp phóng sự, gần như không tạo dáng", "Dàn album 30 trang bìa vải xanh"],
      cover: { src: "img/photo/dalat-doi-thong.jpg", alt: "Cô dâu cài băng đô ngọc trai cười, chạm mũi chú rể giữa đồi thông cỏ cháy", pos: "50% 40%" },
      images: [{ src: "img/photo/dalat-ao-dai.jpg", alt: "Cô dâu áo dài trắng ôm bó hoa khô, quay sang cười với chú rể", pos: "72% 45%" }],
      link: "#"
    },
    {
      title: "Áo dài phố Hội",
      short: "Phố Hội",
      slug: "ao-dai-pho-hoi",
      category: "Lễ cưới truyền thống",
      year: "2025",
      place: "Chùa Cầu, Hội An, buổi chiều",
      summary: "Trọn lễ rước dâu bằng áo dài, từ sân nhà cổ đến bến sông khi đèn lồng vừa thắp.",
      result: { value: "48h", label: "giao ảnh xem trước" },
      steps: ["Khảo sát nhà cổ trước một ngày", "Hai máy: một máy số, một máy film", "Chụp lễ gia tiên đúng nghi thức", "Giao 60 ảnh xem trước sau 48 giờ"],
      cover: { src: "img/photo/hoian-chua-cau.jpg", alt: "Cô dâu chú rể mặc áo nhật bình, khăn vấn xanh, cười với nhau bên Chùa Cầu và bức tường cam", pos: "62% 50%" },
      images: [{ src: "img/photo/hoian-bo-song.jpg", alt: "Cặp đôi áo dài gấm nắm tay bên bờ sông Hoài, nhà cổ vàng phía sau", pos: "50% 62%" }],
      link: "#"
    },
    {
      title: "Rước dâu giữa hẻm",
      short: "Rước dâu",
      slug: "ruoc-dau-giua-hem",
      category: "Phóng sự ngày cưới",
      year: "2025",
      place: "Hẻm nhỏ quận 3, Sài Gòn, 08:15",
      summary: "Một đám cưới nhà phố, khách đứng kín hẻm, xe máy dựng hai bên. Mình chụp từ lúc thắp nhang gia tiên đến lúc cả xóm ra tiễn dâu.",
      result: { value: "11", label: "giờ chụp liên tục" },
      steps: ["Đi hẻm trước để tìm góc đứng", "Xin phép gia đình chụp bàn thờ", "Một máy góc rộng, một máy tele", "Giao album 40 trang sau ba tuần"],
      cover: { src: "img/photo/ruoc-dau.jpg", alt: "Cô dâu chú rể áo dài trắng nắm tay đi giữa hẻm, họ hàng áo hồng đứng hai bên", pos: "50% 64%" },
      images: [{ src: "img/photo/gia-tien.jpg", alt: "Cô dâu chú rể chắp tay cúi đầu trước bàn thờ gia tiên", pos: "50% 34%" }],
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
    message: "Kể mình nghe về ngày cưới của hai bạn nhé: ở đâu, bao nhiêu khách, hai bạn sợ điều gì nhất khi đứng trước máy ảnh. Mình trả lời trong vòng một ngày.",
    photo: { src: "img/photo/hoa-cuoi.jpg", alt: "Bàn tay cô dâu đeo nhẫn cầm bó hoa cát tường trắng buộc ruy băng voan", pos: "40% 40%", caption: "Hoa cưới của Hân, Hội An 2025" },
    saveDate: { label: "Tháng 3 · 2027", day: 14, weekday: 0 },
    links: [
      { label: "Instagram", url: "#", handle: "@khang.vows" },
      { label: "Facebook", url: "#", handle: "Khang Vows" }
    ]
  }
};
