/* =========================================================
   deck-zine · data.js
   Toàn bộ nội dung nằm ở đây. index.html chỉ đọc window.PORTFOLIO.
   Nhân vật, quán, thương hiệu và liên hệ trong bản demo đều là hư cấu.
   Ảnh demo là ảnh thật từ Unsplash (xem img/photo/CREDITS.md). Ảnh của khách thay vào cùng chỗ;
   mẫu tự in mọi ảnh kiểu photocopy (đen trắng ngả nâu, chấm lưới) nên ảnh màu cũng ăn theo tông.

   Trường RIÊNG của mẫu deck-zine (đều không bắt buộc, thiếu thì mẫu tự ẩn hoặc dùng giá trị thay thế):
   profile.coverWord   chữ cắt dán khổng lồ ở trang bìa. Thiếu: "PORTFOLIO".
   profile.zineNo      nhãn dập chữ ở góc bìa, ví dụ "ZINE SỐ 01". Thiếu: "ZINE SỐ 01".
   profile.coverDate   tháng/năm ở góc bìa, ví dụ "12 / 2026". Thiếu: tháng/năm hiện tại.
   profile.photo       ảnh người tách nền (PNG trong suốt) đứng lọt giữa chữ ở bìa.
                       Dự phòng: profile.figures.cover, rồi profile.avatar; không có thì bìa chỉ có chữ.
   profile.figures     hình người tách nền (PNG trong suốt) cho từng trang: { cover?, about?, skills?, best?, contact? }.
                       Trang nào thiếu thì không có hình người (riêng bìa dùng profile.photo).
   profile.photos      ảnh khung dán băng keo cho trang: { about?, skills?, contact? }, mỗi ảnh { src, alt, caption? }.
                       Có ảnh khung thì ảnh khung thay cho hình tách nền của trang đó.
   drinks              trang "Menu đồ uống chữ ký": [{ name, note?, price?, tag? }], tối đa 6 món.
                       Thiếu hoặc rỗng: trang Menu bị ẩn.
   menu                { title?, note?, image?, imageAlt?, caption? }: tiêu đề, dòng chú thích và ảnh dán cạnh tờ menu.
                       Thiếu: "Đồ uống chữ ký", không chú thích, không ảnh.
   projects[].coverAlt mô tả ảnh bìa dự án cho trình đọc màn hình. Thiếu: tên dự án.
   projects[].featured true để chọn dự án hiện ở trang "Dự án tâm đắc". Thiếu: dự án đầu tiên.
   contact.links       phần tử có label "Website" hiện ở dòng Website; phần tử đầu tiên còn lại là mạng xã hội.
   ========================================================= */
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "La Văn Khải · Head Barista & Coffee Trainer",
    description: "Portfolio dạng zine của La Văn Khải, head barista và người đào tạo pha chế: quầy bar, giáo án barista, menu theo mùa và đồ uống chữ ký."
  },

  profile: {
    name: "La Văn Khải",
    shortName: "Khải",
    role: "Head Barista & Coffee Trainer",
    tagline: "Mình pha cà phê mỗi sáng và dạy người khác pha ngon hơn mình, từ ly espresso đầu ca đến quầy bar chạy trơn tru giờ cao điểm.",
    bio: [
      "Tám năm đứng quầy, bắt đầu từ một quán hẻm nhỏ ở Sài Gòn rồi lên Đà Lạt học rang và nếm.",
      "Giờ mình phụ trách quầy bar và đào tạo cho một chuỗi rang xay sáu chi nhánh, riêng năm 2025 đã kèm 120 barista mới.",
      "Mình tin một ly ngon phải lặp lại được, nên mọi công thức đều có số đo và có người dạy lại."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Nhận dạy workshop và tư vấn menu từ 01/2027",
    photo: "img/photo/fig-cup.png",
    cv: "#",
    coverWord: "PORTFOLIO",
    zineNo: "ZINE SỐ 01",
    coverDate: "12 / 2026",
    figures: {
      cover: "img/photo/fig-cup.png",
      best: "img/photo/fig-cup-ban.png"
    },
    photos: {
      about: { src: "img/photo/about-rot.jpg", alt: "Tay barista nghiêng ca sữa inox rót latte art vào tách cà phê", caption: "Rót rosetta đầu ca sáng · Q.3, 2026" },
      skills: { src: "img/photo/skills-v60.jpg", alt: "Rót nước nóng từ ấm cổ ngỗng qua phễu pour-over xuống bình thủy tinh", caption: "Pour-over Cầu Đất, nước 92°C" },
      contact: { src: "img/photo/contact-ly.jpg", alt: "Hai bàn tay đưa ra một tách cappuccino có hình chiếc lá", caption: "Ly này mình mời" }
    }
  },

  education: [
    { school: "Học viện Cà phê Lâm Viên", degree: "Chứng chỉ Barista chuyên nghiệp", period: "2017", note: "Tốt nghiệp loại giỏi" },
    { school: "Xưởng Rang Đồi Thông", degree: "Khóa rang và cupping nâng cao", period: "2020", note: "Chứng nhận nếm thử cấp 2" },
    { school: "Cao đẳng Du lịch Phương Nam", degree: "Quản trị nhà hàng – khách sạn", period: "2013 – 2016" }
  ],

  skills: [
    { group: "Pha chế", items: ["Espresso & chỉnh máy", "Latte art", "Pour-over / V60", "Cold brew"] },
    { group: "Đào tạo", items: ["Soạn giáo án", "Chấm tay nghề", "Kèm ca đông khách", "Workshop khách lẻ"] },
    { group: "Vận hành", items: ["Setup quầy bar", "Định lượng & giá vốn", "Quản lý tồn kho", "Thiết kế menu"] }
  ],

  experience: [
    {
      company: "Mây Rang Coffee Roasters",
      role: "Head Barista & Trainer",
      period: "03/2022 – nay",
      location: "TP. Hồ Chí Minh",
      summary: "Phụ trách quầy bar và đào tạo cho chuỗi sáu chi nhánh.",
      highlights: [
        "Đào tạo 120 barista bằng giáo án 4 tuần",
        "Giảm thời gian ra món giờ cao điểm từ 6 xuống 3,5 phút",
        "Ba món theo mùa vào top bán chạy của chuỗi"
      ]
    },
    {
      company: "Nhà Gió Café",
      role: "Bar Supervisor",
      period: "06/2019 – 02/2022",
      location: "Đà Lạt",
      summary: "Quản lý quầy và ca pha chế cho quán đồi thông 120 chỗ.",
      highlights: [
        "Setup quầy bar cho cơ sở thứ hai",
        "Quản lý ca 8 người, hao hụt dưới 3%",
        "Viết sổ tay định lượng cho 40 món"
      ]
    },
    {
      company: "Quán Hẻm Số 7",
      role: "Barista",
      period: "2017 – 2019",
      location: "TP. Hồ Chí Minh",
      summary: "Học đứng máy espresso từ con số không.",
      highlights: [
        "Giải nhì latte art phong trào cấp quận",
        "Giữ khách quen bằng sổ ghi gu từng người"
      ]
    }
  ],

  projects: [
    {
      title: "Giáo án Barista 4 tuần",
      slug: "giao-an-4-tuan",
      category: "Đào tạo",
      year: "2025",
      role: "Soạn giáo án, đứng lớp",
      summary: "Bộ giáo án đưa người mới thành barista đứng ca độc lập sau bốn tuần.",
      problem: "Mỗi chi nhánh dạy một kiểu, người mới mất hai tháng mới đứng ca được và nghỉ giữa chừng nhiều.",
      idea: "Chia kỹ năng thành 4 tuần, mỗi tuần có bài kiểm tra tay nghề bằng số đo: gram, giây, nhiệt độ.",
      result: { value: "92%", label: "học viên còn gắn bó sau 6 tháng" },
      steps: [
        "Quay video chuẩn cho 24 thao tác ở quầy",
        "Phiếu chấm tay nghề dùng chung cho 6 chi nhánh",
        "Kèm 1–1 trong ca đông khách ở tuần cuối"
      ],
      tags: ["Đào tạo", "Quy trình", "Espresso"],
      cover: "img/photo/proj-dao-tao.jpg",
      coverAlt: "Nhìn từ trên xuống quầy bar một quán cà phê, barista đang pha giữa máy xay và kệ ly",
      link: "#",
      featured: true
    },
    {
      title: "Menu Mùa Gió",
      slug: "menu-mua-gio",
      category: "Thiết kế menu",
      year: "2024",
      summary: "Menu mùa đông sáu món lấy cảm hứng từ gió đồi Đà Lạt.",
      result: { value: "+18%", label: "doanh thu đồ uống mùa đông" },
      tags: ["Menu", "R&D", "Giá vốn"],
      cover: "img/photo/proj-menu.jpg",
      coverAlt: "Tách latte hình lá đặt cạnh tay cầm pha espresso trên tấm lót quầy",
      link: "#"
    },
    {
      title: "Mẻ rang nhà Cầu Đất",
      slug: "me-rang-cau-dat",
      category: "Rang xay",
      year: "2023",
      summary: "Cùng thợ rang dựng hồ sơ rang sáng cho arabica Cầu Đất, dùng chung cho espresso và pour-over của cả chuỗi.",
      result: { value: "14", label: "mẻ thử trước khi chốt hồ sơ" },
      tags: ["Rang", "Cupping", "Arabica"],
      cover: "img/photo/proj-rang.jpg",
      coverAlt: "Hạt cà phê vừa rang đổ từ lồng máy rang xuống khay làm nguội",
      link: "#"
    },
    {
      title: "Workshop Latte Art cuối tuần",
      slug: "workshop-latte-art",
      category: "Cộng đồng",
      year: "2024",
      summary: "Lớp hai giờ cho khách lẻ: đánh sữa, rót tim, rót rosetta.",
      result: { value: "36", label: "lớp đã mở" },
      tags: ["Workshop", "Latte art"],
      cover: "img/photo/proj-latte.jpg",
      coverAlt: "Ca sữa rót vào tách tạo hình lá rosetta trên mặt cà phê",
      link: "#"
    }
  ],

  menu: {
    title: "Đồ uống chữ ký",
    note: "Quầy của Khải · mùa đông 2026",
    image: "img/photo/menu-ly.jpg",
    imageAlt: "Bàn tay cầm tách cappuccino có latte art hình lá ở quầy bar",
    caption: "Cappuccino nhà, sữa đánh 60°C"
  },

  drinks: [
    { name: "Cà phê muối Mây", note: "Robusta phin, kem muối hồng, vụn bánh quy bơ", price: "55K", tag: "Bán chạy" },
    { name: "Cold brew cam sả", note: "Ủ lạnh 18 giờ, cam vàng, sả tươi đập dập", price: "59K" },
    { name: "Bạc xỉu dừa nướng", note: "Sữa dừa nướng than, espresso đôi", price: "52K" },
    { name: "Pour-over Cầu Đất", note: "Arabica rang sáng, hương mận chín và mật ong", price: "65K", tag: "Mùa này" },
    { name: "Espresso tonic gừng", note: "Tonic, gừng ngâm mật, vỏ chanh vàng", price: "58K" }
  ],

  contact: {
    email: "khai.phache@example.com",
    phone: "0900 000 000",
    message: "Mở quán mới cần dạy barista, hay muốn một menu có câu chuyện riêng? Gửi mình một tin nhắn, mình mời bạn một ly.",
    links: [
      { label: "Website", url: "#", handle: "khaiphache.example.com" },
      { label: "Instagram", url: "#", handle: "@khai.phache" }
    ]
  }
};
