/*
  logofolio · data.js
  Toàn bộ nội dung của trang nằm ở đây (window.PORTFOLIO). Xem docs/SCHEMA.md.
  Ảnh trong img/photo/ là ảnh mẫu từ Unsplash (nguồn ở img/photo/CREDITS.md); thay bằng ảnh thật của khách.

  Trường riêng của mẫu "logofolio" (đều tuỳ chọn, thiếu thì tự ẩn hoặc dùng mặc định):
  - profile.tagline:  câu hero (≤ 25 từ). Bọc *chữ* để tô đỏ tín hiệu.
  - profile.mark:     logo riêng của nhà thiết kế (SVG nền trong suốt). Hiện trên thanh đầu trang
                      và ô lớn ở hero. Thiếu thì hero dùng logo của dự án đầu tiên, đầu trang dùng tên.
  - profile.markGrid: lớp lưới dựng hình đặt chồng lên profile.mark (cùng khung). Thiếu thì dùng lưới chung.
  - profile.markNote: dòng chú thích nhỏ dưới ô hero, ví dụ "Xưởng Dấu Khang · từ 2019".
  - projects[].cover: logo của khách (SVG một màu đen, nền trong suốt, khung vuông). Bắt buộc để ô có hình.
  - projects[].grid:  lớp lưới dựng hình cùng khung với cover, hiện khi rê chuột. Thiếu thì dùng lưới chung.
  - projects[].summary: câu chuyện ngắn của khách (≤ 25 từ), trượt lên khi rê chuột.
  - profile.photo:    ảnh chân dung thật (hiện đen trắng trong một ô của lưới hero). Thiếu thì dùng
                      profile.avatar, rồi tới chữ cái đầu. profile.photoAlt: mô tả ảnh.
  - profile.photoCaption / photoPlace: dòng chú thích đỏ dưới chân dung (mặc định: tên · nơi ở).
  - profile.aboutPhoto: { photo, alt, caption } ảnh xưởng ở mục Giới thiệu.
  - studio[]:         tối đa 2 ảnh làm việc thật ở mục Quy trình: { photo, alt, caption, mark }.
                      mark (tuỳ chọn) in profile.mark lên tấm giấy/danh thiếp trơn trong ảnh:
                      { x, y, w, h, r } là tâm, rộng, cao của tấm giấy tính theo % ảnh và góc xoay (độ),
                      ink: true nếu giấy sáng (dấu in màu mực), text: dòng chữ nhỏ dưới dấu.
  - stats[]:          tối đa 2 con số, hiện thành một câu dưới tiểu sử.
  - process[]:        { title, text, time } các bước làm việc, tối đa 4.
  - skills[]:         nhóm đầu hiện là "Bàn giao", nhóm sau là "Công cụ" (tổng tối đa 8 thẻ).
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Lò Gia Khang · Thiết kế logo & nhận diện thương hiệu",
    description: "Lò Gia Khang vẽ logo và hệ nhận diện cho quán trà, xưởng gốm, trung tâm học và doanh nghiệp nhỏ: dấu hiệu gọn, dựng trên lưới, dùng được mười năm."
  },

  profile: {
    name: "Lò Gia Khang",
    shortName: "Khang",
    role: "Thiết kế logo & nhận diện thương hiệu",
    tagline: "Tôi vẽ những dấu hiệu nhỏ, đủ để người ta *nhận ra bạn* từ bên kia đường.",
    bio: [
      "Mười hai năm qua tôi chỉ vẽ một thứ: dấu hiệu cho những thương hiệu nhỏ đang muốn lớn.",
      "Mỗi logo bắt đầu bằng một buổi nghe chuyện, rồi được dựng trên lưới hình học để in trên ly giấy hay biển hiệu đều sắc nét."
    ],
    location: "Đà Nẵng",
    availability: "Nhận 2 dự án nhận diện mới từ 02/2027",
    photo: "img/photo/khang.jpg",
    photoAlt: "Chân dung Lò Gia Khang mặc sơ mi tối màu, bước lên bậc thềm đá và nhìn thẳng vào ống kính",
    photoCaption: "Lò Gia Khang",
    photoPlace: "Đà Nẵng, 2026",
    aboutPhoto: {
      photo: "img/photo/letterpress.jpg",
      alt: "Bàn tay đẩy con lăn mực qua khay chữ gỗ đỏ và xanh trong một xưởng in letterpress",
      caption: "Lăn mực bản in thử bộ chữ cho Nhà Sách Ngõ ở xưởng in chữ gỗ, Hội An."
    },
    mark: "img/mark-khang.svg",
    markGrid: "img/grid-khang.svg",
    markNote: "Xưởng Dấu Khang · từ 2019",
    cv: "#"
  },

  stats: [
    { value: "140 logo", label: "đã bàn giao, từ quán trà ở Hội An tới hãng giao nhận ở Quy Nhơn" },
    { value: "chín trên mười", label: "khách quay lại khi cần thêm bao bì hay biển hiệu" }
  ],

  studio: [
    {
      photo: "img/photo/sketch.jpg",
      alt: "Hai tập giấy kín bản phác logo bằng bút chì, một cây bút chì đặt trên trang còn trống",
      caption: "Năm mươi bản phác chì trước khi chọn ba hướng. Phần lớn sẽ không bao giờ rời khỏi bàn."
    },
    {
      photo: "img/photo/card.jpg",
      alt: "Bàn tay cầm tấm danh thiếp giấy đen in dấu riêng của Xưởng Dấu Khang",
      caption: "Danh thiếp của xưởng: giấy đen 600 gsm, dấu ép nhũ trắng.",
      mark: { x: 53, y: 47.2, w: 44.6, h: 37.6, r: -7.6, text: "Xưởng Dấu Khang" }
    }
  ],

  skills: [
    { group: "Bàn giao", items: ["Logo & biến thể", "Brand guideline", "Bộ biểu tượng", "Bao bì", "Biển hiệu"] },
    { group: "Công cụ", items: ["Illustrator", "Figma", "Glyphs"] }
  ],

  process: [
    { title: "Nghe", text: "Một buổi cà phê về khách hàng, đối thủ và điều bạn tự hào nhất.", time: "Tuần 1" },
    { title: "Phác", text: "Năm mươi bản phác chì, chọn lại ba hướng đáng theo.", time: "Tuần 2–3" },
    { title: "Dựng lưới", text: "Hướng được chọn được dựng lại bằng hình tròn, góc và tỉ lệ.", time: "Tuần 4" },
    { title: "Bàn giao", text: "Tệp gốc, biến thể, guideline và một buổi hướng dẫn đội của bạn.", time: "Tuần 5" }
  ],

  experience: [
    { company: "Xưởng Dấu Khang", role: "Nhà sáng lập, thiết kế chính", period: "2019 – nay", location: "Đà Nẵng",
      summary: "Xưởng hai người chuyên logo và nhận diện cho doanh nghiệp nhỏ miền Trung." },
    { company: "Công ty Quảng cáo Mặt Trời Mới", role: "Thiết kế cấp cao", period: "2016 – 2019", location: "Đà Nẵng",
      summary: "Phụ trách nhận diện cho chuỗi F&B và khu nghỉ dưỡng ven biển." },
    { company: "Agency Bản Lề", role: "Thiết kế đồ hoạ", period: "2014 – 2016", location: "Huế",
      summary: "Vẽ bao bì, ấn phẩm và những logo đầu tiên." }
  ],

  education: [
    { school: "Học viện Thiết kế Hàn Giang", degree: "Cử nhân Thiết kế đồ hoạ", period: "2010 – 2014", note: "Khoá luận về lưới dựng hình logo" }
  ],

  projects: [
    {
      title: "Mộc Trà", slug: "moc-tra", category: "Trà quán", year: "2025", role: "Logo & nhận diện",
      summary: "Quán trà ba đời ở Hội An muốn một dấu hiệu đủ tĩnh để in trên chén men lẫn túi giấy.",
      problem: "Logo cũ là chữ viết tay, in nhỏ trên nắp hộp thì nhoè thành vệt mực.",
      idea: "Chiếc lá dựng từ hai cung tròn bán kính 52, nghiêng 35° như lá trà vừa hái, đặt trong một đồng xu đen.",
      result: { value: "+42%", label: "khách nhận ra quán qua túi mang đi" },
      tags: ["Logo", "Bao bì", "Biển hiệu"],
      cover: "img/mark-tra.svg", grid: "img/grid-tra.svg", link: "#"
    },
    {
      title: "Gạch Hồng", slug: "gach-hong", category: "Vật liệu xây dựng", year: "2024", role: "Logo & guideline",
      summary: "Lò gạch thủ công ở Điện Bàn cần một dấu hiệu chắc chắn như chính viên gạch họ nung.",
      problem: "Ba anh em chủ lò mỗi người dùng một logo khác nhau trên xe tải và hoá đơn.",
      idea: "Bốn hàng gạch xây so le theo đơn vị 32, khoét một vòm cửa bán kính 46: nhà bắt đầu từ đây.",
      tags: ["Logo", "Guideline 18 trang", "Xe tải"],
      cover: "img/mark-gach.svg", grid: "img/grid-gach.svg", link: "#"
    },
    {
      title: "Bếp Chín", slug: "bep-chin", category: "Nhà hàng", year: "2023", role: "Logo & thực đơn",
      summary: "Nhà hàng chín món mỗi ngày, muốn khách nhớ đến cái bát và quả trứng lòng đào.",
      problem: "Tên quán dễ đọc nhầm thành số chín, chủ quán lại thích chính sự nhầm lẫn đó.",
      idea: "Một chiếc bát nửa vòng tròn, vành bát mảnh và một vòng tròn mọc lên như mặt trời buổi sáng.",
      result: { value: "3", label: "chi nhánh dùng chung một bộ nhận diện" },
      tags: ["Logo", "Thực đơn", "Đồng phục"],
      cover: "img/mark-bep.svg", grid: "img/grid-bep.svg", link: "#"
    },
    {
      title: "Tổ Ong", slug: "to-ong", category: "Trung tâm học", year: "2025", role: "Logo & bộ biểu tượng",
      summary: "Trung tâm học kỹ năng cho thiếu nhi, mỗi lớp là một ô trong tổ ong.",
      problem: "Phụ huynh nhầm trung tâm với một thương hiệu mật ong ở cùng phố.",
      idea: "Ba ô lục giác trên lưới 36: hai ô đặc là thầy cô và phụ huynh, ô rỗng trên cùng là đứa trẻ.",
      tags: ["Logo", "Biểu tượng lớp học", "Đồng phục"],
      cover: "img/mark-ong.svg", grid: "img/grid-ong.svg", link: "#"
    },
    {
      title: "Hải Đăng", slug: "hai-dang", category: "Vận tải biển", year: "2022", role: "Tái định vị",
      summary: "Hãng giao nhận ven biển cần một dấu hiệu nhìn rõ trên container từ khoảng cách năm mươi mét.",
      problem: "Logo cũ có chín màu và một con hải âu, không thể sơn bằng khuôn lên thùng hàng.",
      idea: "Một chùm sáng 34° cắt qua đồng xu, đường chân trời và hai lớp sóng: chỉ một màu, chỉ một khuôn sơn.",
      result: { value: "−60%", label: "chi phí sơn container" },
      tags: ["Logo", "Container", "Guideline"],
      cover: "img/mark-dang.svg", grid: "img/grid-dang.svg", link: "#"
    },
    {
      title: "Lưng Chừng", slug: "lung-chung", category: "Cà phê", year: "2024", role: "Logo & bao bì",
      summary: "Quán cà phê trên dốc đèo, nơi người ta dừng lại ở lưng chừng chuyến đi.",
      idea: "Một vòng tròn và nửa vòng tròn bên trong, cách nhau đúng khe 5: ly cà phê đã uống một nửa.",
      tags: ["Logo", "Ly giấy", "Tem dán"],
      cover: "img/mark-lung.svg", grid: "img/grid-lung.svg", link: "#"
    },
    {
      title: "Nón Studio", slug: "non-studio", category: "Studio ảnh", year: "2023", role: "Logo",
      summary: "Studio chụp ảnh áo dài và chân dung gia đình, muốn một dấu hiệu Việt mà không cũ.",
      idea: "Chiếc nón 81° với hai vành cắt cách nhau 26, bên dưới là một gương mặt tròn: người được chụp.",
      tags: ["Logo", "Watermark ảnh"],
      cover: "img/mark-non.svg", grid: "img/grid-non.svg", link: "#"
    },
    {
      title: "Gốm Thanh", slug: "gom-thanh", category: "Gốm thủ công", year: "2021", role: "Logo & tem đáy",
      summary: "Xưởng gốm hai vợ chồng cần một con dấu nhỏ in chìm dưới đáy từng chiếc bình.",
      problem: "Con dấu phải rõ khi ép vào đất sét chỉ rộng 12 mm.",
      idea: "Thân bình là một hình tròn Ø 92, cổ và miệng là hai khối chữ nhật, đường men là một nét cong duy nhất.",
      tags: ["Logo", "Con dấu", "Hộp quà"],
      cover: "img/mark-gom.svg", grid: "img/grid-gom.svg", link: "#"
    },
    {
      title: "Mây Spa", slug: "may-spa", category: "Spa & thư giãn", year: "2024", role: "Logo & nhận diện",
      summary: "Spa nhỏ trên tầng thượng, khách đến để nằm yên một tiếng giữa phố.",
      idea: "Đám mây từ ba vòng tròn 26, 36, 22 đặt trên một đường đáy phẳng, bên dưới là hai gợn nước.",
      tags: ["Logo", "Thẻ thành viên", "Khăn thêu"],
      cover: "img/mark-may.svg", grid: "img/grid-may.svg", link: "#"
    },
    {
      title: "Đồng Xanh", slug: "dong-xanh", category: "Nông sản sạch", year: "2022", role: "Logo & bao bì",
      summary: "Hợp tác xã rau hữu cơ muốn dấu hiệu in được trên bao tải, thùng xốp và tem truy xuất.",
      idea: "Những luống rau hội tụ về một điểm tụ trên đường chân trời, mặt trời là một khoảng trắng.",
      result: { value: "4", label: "siêu thị nhận hàng trong năm đầu" },
      tags: ["Logo", "Tem truy xuất", "Bao bì"],
      cover: "img/mark-dong.svg", grid: "img/grid-dong.svg", link: "#"
    },
    {
      title: "Ví Kim", slug: "vi-kim", category: "Ví điện tử", year: "2025", role: "Logo & biểu tượng ứng dụng",
      summary: "Ví điện tử cho tiểu thương chợ, cần một biểu tượng ứng dụng rõ ở kích thước 24 px.",
      problem: "Biểu tượng cũ có chữ, nhỏ lại trên màn hình điện thoại thì không đọc được.",
      idea: "Một đồng xu có vành, chữ V đồng thời là dấu tích: đã thanh toán.",
      result: { value: "24 px", label: "vẫn rõ trên màn hình điện thoại" },
      tags: ["Logo", "Biểu tượng ứng dụng", "Bộ icon"],
      cover: "img/mark-vi.svg", grid: "img/grid-vi.svg", link: "#"
    },
    {
      title: "Nhà Sách Ngõ", slug: "nha-sach-ngo", category: "Hiệu sách", year: "2023", role: "Logo & túi giấy",
      summary: "Hiệu sách cũ cuối một con ngõ nhỏ, đèn luôn sáng đến mười giờ đêm.",
      idea: "Cuốn sách mở nghiêng 15,4° như hai bức tường ngõ, ngọn đèn tròn treo ngay trên gáy.",
      tags: ["Logo", "Túi giấy", "Bookmark"],
      cover: "img/mark-ngo.svg", grid: "img/grid-ngo.svg", link: "#"
    }
  ],

  awards: [
    { title: "Logo của năm · hạng mục F&B", issuer: "Giải Thiết kế Trẻ Miền Trung", year: "2024" },
    { title: "Top 30 dấu hiệu Việt", issuer: "Tạp chí Dấu & Chữ", year: "2023" },
    { title: "Giải Bạc · Nhận diện thương hiệu", issuer: "Triển lãm Đồ hoạ Sông Hàn", year: "2021" }
  ],

  testimonials: [
    { quote: "Khách mới hỏi đường chỉ cần nói: quán có cái lá trong đồng xu đen. Vậy là đủ.", name: "Bà Tôn Nữ Hạnh", role: "Chủ quán Mộc Trà" },
    { quote: "Anh Khang đưa cho chúng tôi một tệp guideline mỏng, nhưng ba năm rồi chưa ai dùng sai logo.", name: "Anh Đoàn Văn Lộc", role: "Giám đốc Hải Đăng" },
    { quote: "Con dấu nhỏ tới mức ép lên đất sét vẫn sắc. Tôi không nghĩ một hình tròn lại có thể đẹp vậy.", name: "Chị Ksor H'Lan", role: "Đồng sáng lập Gốm Thanh" }
  ],

  contact: {
    email: "khang@example.com",
    phone: "0900 000 000",
    message: "Có một cái tên đang cần một dấu hiệu? Gửi brief cho tôi.",
    links: [
      { label: "Behance", url: "#", handle: "@logiakhang" },
      { label: "Dribbble", url: "#", handle: "@khang.marks" },
      { label: "Instagram", url: "#", handle: "@xuongdaukhang" }
    ]
  }
};
