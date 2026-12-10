/* =========================================================
   deck-retro · data.js
   Toàn bộ nội dung nằm ở đây. index.html chỉ đọc window.PORTFOLIO.
   Nhân vật demo, thương hiệu và địa chỉ đều là hư cấu.

   Trường RIÊNG của mẫu deck-retro (đều không bắt buộc, thiếu thì mẫu tự ẩn hoặc dùng giá trị thay thế):
   profile.coverWord    chữ khổng lồ ở trang bìa. Thiếu: "PORTFOLIO".
   profile.coverDate    dòng tháng/năm ở góc bìa, ví dụ "12 / 2026". Thiếu: tháng/năm hiện tại.
   profile.scriptWord   chữ viết tay (Pacifico) nằm chéo trên trang bìa và trang Cảm ơn. Thiếu: shortName.
   profile.figures      hình người cắt nền cho từng trang: { cover, about, skills, contact }.
                        Thiếu trang nào thì dùng profile.avatar; không có cả hai thì trang đó không có hình.
   skills[].items       mỗi mục là chuỗi "Bridal" hoặc { name, shade } (shade = mã màu ô phấn trong bảng màu).
                        Thiếu shade: mẫu tự xoay vòng màu theo bảng màu.
   projects[].featured  true để chọn dự án hiện ở trang "Trước & Sau". Thiếu: dự án đầu tiên.
   projects[].before    ảnh TRƯỚC cho thanh kéo so sánh; projects[].after là ảnh SAU.
                        Thiếu một trong hai: trang này chỉ hiện ảnh cover của dự án.
   contact.links        phần tử có label "Website" hiện ở dòng Website; phần tử đầu tiên còn lại là mạng xã hội.
   ========================================================= */
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Phó Diễm Quỳnh · Makeup Artist",
    description: "Portfolio của Phó Diễm Quỳnh, makeup artist chuyên trang điểm cô dâu, editorial và sự kiện tại Đà Nẵng, Hội An và TP. Hồ Chí Minh."
  },

  profile: {
    name: "Phó Diễm Quỳnh",
    shortName: "Quỳnh",
    role: "Makeup Artist",
    tagline: "Mình trang điểm để bạn vẫn là bạn, chỉ rạng rỡ hơn và bền màu suốt từ lễ gia tiên đến tiệc tối.",
    bio: [
      "Bảy năm cầm cọ, mình đã trang điểm cho hơn 350 cô dâu và hàng chục buổi chụp tạp chí, show diễn.",
      "Mình thích lớp nền mỏng như da thật, màu mắt ấm và đôi môi có chút hoài cổ.",
      "Mỗi gương mặt bắt đầu bằng một buổi thử, một bảng màu riêng và một lời hứa giữ lớp makeup đến cuối ngày."
    ],
    location: "Đà Nẵng · Hội An",
    availability: "Nhận lịch mùa cưới 2027",
    avatar: "img/fig-cover.svg",
    coverWord: "PORTFOLIO",
    coverDate: "12 / 2026",
    scriptWord: "Diễm Quỳnh",
    figures: {
      cover: "img/fig-cover.svg",
      about: "img/fig-about.svg",
      skills: "img/fig-skills.svg",
      contact: "img/fig-contact.svg"
    }
  },

  stats: [
    { value: "7", label: "năm cầm cọ" },
    { value: "350+", label: "cô dâu" },
    { value: "40+", label: "editorial & show" },
    { value: "4.9", label: "điểm đánh giá" }
  ],

  skills: [
    { group: "Phong cách", items: [
      { name: "Cô dâu", shade: "#E3A72F" },
      { name: "Editorial", shade: "#B4532A" },
      { name: "Sự kiện", shade: "#B0475A" },
      { name: "Retro 70s", shade: "#6B7A3A" }
    ] },
    { group: "Kỹ thuật", items: [
      { name: "Nền mỏng bền màu", shade: "#D9A07A" },
      { name: "Mắt khói ấm", shade: "#8E5A3A" },
      { name: "Kẻ mắt cánh én", shade: "#4A2C21" },
      { name: "Tạo khối", shade: "#C2835F" }
    ] },
    { group: "Làm tóc", items: [
      { name: "Búi thấp", shade: "#F0D9A8" },
      { name: "Uốn sóng", shade: "#C96A3C" },
      { name: "Tóc kết hoa", shade: "#9AA35E" }
    ] }
  ],

  experience: [
    {
      company: "Quỳnh Makeup Studio",
      role: "Chủ studio · Makeup artist chính",
      period: "03/2023 – nay",
      location: "Hội An",
      summary: "Studio nhỏ ba người chuyên cô dâu và tiệc cưới ngoài trời.",
      highlights: [
        "Trang điểm cho 210 cô dâu, 38% đến từ lời giới thiệu",
        "Xây quy trình thử makeup và bảng màu riêng cho từng khách",
        "Đào tạo hai trợ lý theo chuẩn vệ sinh dụng cụ"
      ]
    },
    {
      company: "Studio cưới Hoa Cau",
      role: "Makeup artist",
      period: "06/2020 – 02/2023",
      location: "Đà Nẵng",
      summary: "Phụ trách makeup cho các gói chụp ảnh cưới và lễ cưới.",
      highlights: [
        "Hơn 140 cô dâu, lịch kín cuối tuần mùa cưới",
        "Phối hợp nhiếp ảnh gia chọn tông makeup theo ánh sáng"
      ]
    },
    {
      company: "Tuần lễ thời trang Mây",
      role: "Trợ lý makeup hậu trường",
      period: "2018 – 2020",
      location: "TP. Hồ Chí Minh",
      summary: "Làm việc trong đội makeup hậu trường cho các show diễn.",
      highlights: [
        "Hoàn thiện 12 gương mặt người mẫu trong 45 phút mỗi show",
        "Học cách làm việc nhanh mà vẫn sạch và chính xác"
      ]
    }
  ],

  education: [
    { school: "Học viện Trang điểm Sơn Ca", degree: "Chứng chỉ Makeup chuyên nghiệp", period: "2017 – 2018", note: "Tốt nghiệp loại Xuất sắc" },
    { school: "Lớp chuyên đề Atelier Mộc", degree: "Editorial & makeup sân khấu", period: "2019" },
    { school: "Khóa Tóc cô dâu Hoa Gạo", degree: "Búi tóc, tóc kết hoa, tóc uốn", period: "2021" }
  ],

  projects: [
    {
      title: "Cô dâu phố Hội",
      slug: "co-dau-pho-hoi",
      category: "Cô dâu",
      year: "2026",
      role: "Makeup & làm tóc",
      summary: "Makeup cô dâu cho đám cưới ngoài trời giữa nắng Hội An, từ lễ gia tiên đến tiệc tối.",
      result: { value: "14h", label: "lớp nền bền màu, chỉ dặm một lần" },
      steps: [
        "Thử makeup trước hai tuần, chọn bảng màu cam đất hợp áo dài",
        "Lót kiềm dầu mỏng, phủ phấn từng lớp để chịu nắng và độ ẩm",
        "Đổi môi từ cam đất sang đỏ gạch cho tiệc tối trong 10 phút"
      ],
      cover: "img/proj-bridal.svg",
      before: "img/face-before.svg",
      after: "img/face-after.svg",
      featured: true,
      link: "#"
    },
    {
      title: "Bìa tạp chí MUSE số 12",
      slug: "muse-12",
      category: "Editorial",
      year: "2025",
      summary: "Bộ ảnh bìa với kẻ mắt đồ họa màu nâu mật và nền da tự nhiên.",
      cover: "img/proj-editorial.svg",
      link: "#"
    },
    {
      title: "Gala Sen Vàng",
      slug: "gala-sen-vang",
      category: "Sự kiện",
      year: "2025",
      summary: "Makeup hậu trường cho 18 khách mời và người dẫn chương trình trong một buổi tối.",
      cover: "img/proj-gala.svg",
      link: "#"
    },
    {
      title: "Son Đất Nung · mùa thu",
      slug: "son-dat-nung",
      category: "Chiến dịch",
      year: "2024",
      summary: "Lên màu môi và makeup người mẫu cho chiến dịch ra mắt bộ son tông đất.",
      cover: "img/proj-lipstick.svg",
      link: "#"
    }
  ],

  testimonials: [
    { quote: "Từ sáng đến tối mình không phải lo gì về lớp makeup. Ảnh nào cũng là mình, chỉ xinh hơn.", name: "Chị Thảo Vy", role: "Cô dâu, Hội An 2026" }
  ],

  contact: {
    email: "diemquynh.makeup@example.com",
    phone: "0900 000 000",
    message: "Bạn đã chốt ngày cưới hay ngày chụp? Nhắn mình để giữ lịch và hẹn một buổi thử makeup.",
    links: [
      { label: "Website", url: "#", handle: "quynhmakeup.example.com" },
      { label: "Instagram", url: "#", handle: "@quynh.makeup" },
      { label: "TikTok", url: "#", handle: "@quynhcamco" }
    ]
  }
};
