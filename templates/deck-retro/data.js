/* =========================================================
   deck-retro · data.js
   Toàn bộ nội dung nằm ở đây. index.html chỉ đọc window.PORTFOLIO.
   Nhân vật demo, thương hiệu và địa chỉ đều là hư cấu.

   Trường RIÊNG của mẫu deck-retro (đều không bắt buộc, thiếu thì mẫu tự ẩn hoặc dùng giá trị thay thế):
   profile.coverWord    chữ khổng lồ ở trang bìa. Thiếu: "PORTFOLIO".
   profile.coverDate    dòng tháng/năm ở góc bìa, ví dụ "12 / 2026". Thiếu: tháng/năm hiện tại.
   profile.scriptWord   chữ viết tay (Pacifico) nằm chéo trên trang bìa và trang Cảm ơn. Thiếu: shortName.
   profile.photo        ảnh chính: PNG người thật ĐÃ TÁCH NỀN (nền trong suốt), đứng trong cổng vòm trang bìa.
                        Tách nền: scripts/cutout.py. Thiếu: dùng profile.avatar; không có cả hai thì bìa hiện chữ cái đầu tên.
   profile.photoAlt     mô tả ảnh chính (alt). Thiếu: "Tên, vai trò".
   profile.figures      ảnh tách nền cho từng trang: { cover, about, skills, contact }. Nên là nhiều dáng của CÙNG
                        một người, cùng trang phục. Thiếu trang nào thì dùng profile.photo; đặt false để ẩn hình ở trang đó.
                        Riêng skills: chỉ hiện khi khai báo rõ; không có thì trang Kỹ năng hiện profile.kitPhoto.
   profile.figureAlt    mô tả từng ảnh tách nền (alt): { about, skills, contact }.
   profile.aboutScript  dòng chữ viết tay nhỏ dưới chữ VỀ MÌNH. Thiếu: ẩn.
   profile.kitPhoto     ảnh khung (dán băng dính) ở trang Kỹ năng: { src, alt, caption }. Thiếu: ẩn.
   stats                tối đa 2 con số, hiện thành một dòng chú thích dưới đoạn giới thiệu (không phải ô thống kê).
   projects[].coverAlt  mô tả ảnh bìa dự án (alt). Thiếu: tên dự án.
   projects[].coverPos  vị trí cắt ảnh (CSS object-position), ví dụ "60% 30%". Thiếu: giữa ảnh.
   skills[].items       mỗi mục là chuỗi "Bridal" hoặc { name, shade } (shade = mã màu ô phấn trong bảng màu).
                        Thiếu shade: mẫu tự xoay vòng màu theo bảng màu.
   projects[].featured  true để chọn dự án hiện ở trang "Trước & Sau". Thiếu: dự án đầu tiên.
   projects[].before    ảnh TRƯỚC cho thanh kéo so sánh; projects[].after là ảnh SAU.
                        Thiếu một trong hai: trang này chỉ hiện ảnh cover của dự án.
   projects[].beforeLabel / afterLabel   nhãn hai bên thanh kéo. Thiếu: "Trước" / "Sau".
   projects[].beforeAlt / afterAlt       mô tả hai ảnh so sánh. beforePos / afterPos: vị trí cắt ảnh.
   projects[].compareWord  chữ khổng lồ của trang này ("\n" = xuống dòng). Thiếu: "TRƯỚC & SAU".
                        Ảnh demo trong img/photo/ (nguồn: img/photo/CREDITS.md); ảnh thật của khách thay vào đây.
                        Bản demo so sánh bảng phấn với gương mặt đã trang điểm; khách có ảnh trước/sau thật
                        thì bỏ beforeLabel, afterLabel, compareWord để trang trở về "TRƯỚC & SAU".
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
      "Bảy năm cầm cọ, từ hậu trường show diễn ở Sài Gòn đến những đám cưới ngoài trời ở Hội An.",
      "Mình thích lớp nền mỏng như da thật, màu mắt ấm và đôi môi có chút hoài cổ.",
      "Mỗi gương mặt bắt đầu bằng một buổi thử, một bảng màu riêng và một lời hứa giữ lớp makeup đến cuối ngày."
    ],
    location: "Đà Nẵng · Hội An",
    availability: "Đang nhận lịch mùa cưới 2027, từ tháng 3 đến tháng 12.",
    photo: "img/photo/fig-fan.png",
    photoAlt: "Phó Diễm Quỳnh mặc sườn xám sọc, tóc búi cài hoa, cầm quạt lông",
    coverWord: "PORTFOLIO",
    coverDate: "12 / 2026",
    scriptWord: "Diễm Quỳnh",
    aboutScript: "cọ, phấn và ánh sáng",
    figures: {
      cover: "img/photo/fig-fan.png",
      about: "img/photo/fig-arms.png",
      contact: "img/photo/fig-fan.png"
    },
    figureAlt: {
      about: "Diễm Quỳnh khoanh tay, mặc sườn xám sọc màu đất",
      contact: "Diễm Quỳnh cầm quạt lông, mỉm cười"
    },
    kitPhoto: {
      src: "img/photo/kit-table.jpg",
      alt: "Bàn trang điểm hậu trường: khay kem nền, cọ và bút kẻ xếp hàng",
      caption: "Bàn làm việc hậu trường, Gala Sen Vàng 2025"
    }
  },

  stats: [
    { value: "350", label: "cô dâu từ 2018 đến nay" },
    { value: "40", label: "buổi chụp editorial và show diễn" }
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
      cover: "img/photo/proj-bridal.jpg",
      coverAlt: "Gương mặt cô dâu trang điểm trong veo, môi cam đất, nền lá xanh",
      coverPos: "60% 30%",
      link: "#"
    },
    {
      title: "Bìa tạp chí MUSE số 12",
      slug: "muse-12",
      category: "Editorial",
      year: "2025",
      role: "Makeup trang bìa",
      summary: "Bộ ảnh bìa với mắt loang hồng san hô, nền da mỏng bắt sáng dưới đèn studio.",
      result: { value: "3h", label: "từ bảng phấn đến khung hình bìa cuối cùng" },
      steps: [
        "Chọn bốn ô hồng san hô từ moodboard của biên tập viên",
        "Đánh mắt loang ba tông, giữ nền da mỏng để đèn studio bắt sáng gò má",
        "Dặm lại môi giữa các set để ảnh bìa và ảnh bên trong cùng một tông"
      ],
      cover: "img/photo/proj-editorial.jpg",
      coverAlt: "Cận mắt trang điểm hồng san hô loang, móng tay hồng chạm mí mắt",
      before: "img/photo/compare-palette.jpg",
      beforeAlt: "Bảng phấn mắt tông hồng và cọ trang điểm dùng cho bộ ảnh",
      beforePos: "30% 50%",
      after: "img/photo/proj-editorial.jpg",
      afterAlt: "Gương mặt người mẫu sau khi trang điểm mắt hồng san hô",
      beforeLabel: "Bảng phấn",
      afterLabel: "Lên mặt",
      compareWord: "TỪ BẢNG\nLÊN MẶT",
      featured: true,
      link: "#"
    },
    {
      title: "Gala Sen Vàng",
      slug: "gala-sen-vang",
      category: "Sự kiện",
      year: "2025",
      summary: "Makeup hậu trường cho 18 khách mời và người dẫn chương trình trong một buổi tối.",
      cover: "img/photo/proj-backstage.jpg",
      coverAlt: "Ảnh đen trắng: tay chuyên viên kẻ mắt cho khách mời đang nhắm mắt",
      coverPos: "68% 40%",
      link: "#"
    },
    {
      title: "Son Đất Nung · mùa thu",
      slug: "son-dat-nung",
      category: "Chiến dịch",
      year: "2024",
      summary: "Lên màu môi và makeup người mẫu cho chiến dịch ra mắt bộ son tông đất.",
      cover: "img/photo/proj-earth.jpg",
      coverAlt: "Bảng phấn tông đất mở nắp trên bệ đá, nền nâu ấm",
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
