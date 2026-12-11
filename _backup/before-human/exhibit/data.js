/* =========================================================
   exhibit · data.js
   Toàn bộ nội dung của trang nằm ở đây. index.html chỉ đọc
   window.PORTFOLIO và dựng giao diện. Nhân vật demo là hư cấu.
   Mỗi "category" của dự án trở thành một phòng triển lãm,
   theo thứ tự xuất hiện đầu tiên.
   ========================================================= */
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Phạm Gia Bảo · Triển lãm cá nhân",
    description: "Portfolio của Phạm Gia Bảo, nhà thiết kế đồ họa và họa sĩ minh họa tại Hà Nội: nhận diện thương hiệu, minh họa, bao bì và áp phích."
  },

  profile: {
    name: "Phạm Gia Bảo",
    shortName: "Bảo",
    role: "Graphic Designer & Illustrator",
    tagline: "Bốn năm vẽ cho những thương hiệu nhỏ có câu chuyện lớn: một quán trà trên đồi, một gánh hàng rong, một hũ mật ong từ cao nguyên đá.",
    bio: [
      "Bảo lớn lên ở Nam Định, giữa những tấm biển hiệu kẻ tay và lịch treo tường in offset. Tốt nghiệp ngành Thiết kế đồ họa năm 2022, anh làm việc tại hai studio ở Hà Nội trước khi nhận dự án độc lập cho các thương hiệu F&B, nông sản và sự kiện văn hóa.",
      "Anh tin một bộ nhận diện tốt phải kể được chuyện của người làm ra sản phẩm. Vì thế mỗi dự án đều bắt đầu bằng một chuyến đi thực tế: ngồi quán, đứng bếp, theo người nuôi ong lên núi. Ngoài giờ, Bảo vẽ minh họa về văn hóa miền sông nước và các truyện cổ tích được kể lại."
    ],
    location: "Hà Nội",
    availability: "Nhận dự án nhận diện và minh họa từ tháng 02/2027",
    avatar: "img/avatar.svg",
    cv: "#"
  },

  stats: [
    { value: "4", label: "năm hành nghề" },
    { value: "38", label: "thương hiệu đã đồng hành" },
    { value: "5", label: "giải thưởng thiết kế" }
  ],

  skills: [
    { group: "Thiết kế", items: ["Nhận diện thương hiệu", "Bao bì", "Áp phích", "Typography"] },
    { group: "Minh họa", items: ["Minh họa phẳng", "Thiết kế nhân vật", "Vẽ tay & mực nho"] },
    { group: "Công cụ", items: ["Illustrator", "Photoshop", "Procreate", "Figma", "In lụa"] }
  ],

  experience: [
    {
      company: "Studio Lửa Rơm",
      role: "Senior Graphic Designer",
      period: "03/2024 – nay",
      location: "Hà Nội",
      summary: "Phụ trách mảng nhận diện cho khách hàng F&B và nông sản đặc sản, dẫn một nhóm ba người từ nghiên cứu đến bàn giao bộ quy chuẩn.",
      highlights: [
        "Dẫn dắt 12 dự án nhận diện, trong đó 4 dự án đoạt giải trong nước",
        "Xây dựng thư viện họa tiết dân gian số hóa dùng chung cho cả studio"
      ],
      tags: ["Branding", "Bao bì", "Art direction"]
    },
    {
      company: "Bếp Ý Tưởng",
      role: "Graphic Designer",
      period: "07/2022 – 02/2024",
      location: "Hà Nội",
      summary: "Thiết kế ấn phẩm, áp phích sự kiện và nội dung mạng xã hội cho các chuỗi nhà hàng và lễ hội âm nhạc.",
      highlights: [
        "Thiết kế hơn 200 ấn phẩm in và kỹ thuật số",
        "Bộ áp phích lễ hội đầu tiên được báo chí văn hóa giới thiệu"
      ],
      tags: ["Áp phích", "Social", "In ấn"]
    }
  ],

  education: [
    { school: "Đại học Mỹ thuật Hà Thành", degree: "Cử nhân Thiết kế đồ họa", period: "2018 – 2022", note: "Tốt nghiệp loại Giỏi, đồ án về chữ biển hiệu Hà Nội" }
  ],

  projects: [
    {
      title: "Mộc Trà",
      slug: "moc-tra",
      category: "Nhận diện thương hiệu",
      year: "2025",
      role: "Thiết kế chính, chỉ đạo nghệ thuật",
      summary: "Bộ nhận diện cho một trà quán trên đồi thông Đà Lạt: chiếc lá trà gấp thành chén, màu của rừng thông lúc sáu giờ sáng.",
      problem: "Quán có trà ngon nhưng nhận diện chắp vá: logo tải từ mạng, menu in văn phòng, khách nhớ view chứ không nhớ tên.",
      idea: "Lấy hình chiếc chén úp từ một lá trà gấp đôi làm biểu tượng, kết hợp chữ có chân mềm và bảng màu thông, rêu, mật.",
      result: { value: "+42%", label: "khách quay lại sau 6 tháng" },
      tags: ["Logo", "Bảng màu", "Menu", "Bao bì trà túi lọc"],
      steps: [
        "Ba ngày ngồi quán, phỏng vấn chủ quán và 20 khách quen",
        "Phác 60 phương án biểu tượng bằng bút chì, chọn 3 hướng",
        "Thử nghiệm in trên giấy kraft và gốm để chọn màu",
        "Bàn giao bộ quy chuẩn 24 trang cùng file in"
      ],
      cover: "img/moc-tra-board.svg",
      images: ["img/moc-tra-board.svg", "img/moc-tra-pack.svg"],
      link: "#"
    },
    {
      title: "Gánh",
      slug: "ganh",
      category: "Nhận diện thương hiệu",
      year: "2024",
      role: "Thiết kế nhận diện, minh họa họa tiết",
      summary: "Thương hiệu cho chuỗi xe đẩy bánh mì và xôi ở Sài Gòn, lấy cảm hứng từ chiếc đòn gánh và tiếng rao lúc tan tầm.",
      problem: "Chuỗi mở rộng từ 3 lên 15 xe nhưng mỗi xe một kiểu, khó nhận ra từ xa giữa phố đông.",
      idea: "Chữ G cong như đòn gánh, hai quang gánh thành hai dấu chấm. Màu cam ớt và vàng nghệ đủ nổi bật dưới nắng gắt.",
      result: { value: "15", label: "xe đẩy đồng bộ trong 4 tháng" },
      tags: ["Logo", "Họa tiết", "Biển hiệu", "Đồng phục"],
      steps: [
        "Đo đạc và chụp lại 3 xe đẩy cũ ở các khung giờ khác nhau",
        "Vẽ hệ chữ đậm riêng cho tên thương hiệu",
        "Dựng mô hình xe đẩy tỉ lệ 1:10 để thử màu ngoài trời",
        "Hướng dẫn xưởng in decal và may đồng phục"
      ],
      cover: "img/ganh-logo.svg",
      images: ["img/ganh-logo.svg", "img/ganh-cart.svg"],
      link: "#"
    },
    {
      title: "Mùa nước nổi",
      slug: "mua-nuoc-noi",
      category: "Minh họa",
      year: "2024",
      role: "Họa sĩ minh họa",
      summary: "Loạt tranh minh họa về tháng chín miền Tây: xuồng ba lá, bông điên điển và đàn cá linh theo con nước về.",
      problem: "Một dự án cá nhân, sau được một nhà sách chọn làm bộ bưu thiếp và lịch treo tường năm 2025.",
      idea: "Mỗi tranh là một khung giờ trong ngày, dùng chung một bảng màu sáu màu để in lụa được.",
      result: { value: "6.000", label: "bộ lịch bán hết trong mùa Tết" },
      tags: ["Minh họa", "In lụa", "Lịch", "Bưu thiếp"],
      steps: [
        "Chuyến đi ghe 4 ngày ở An Giang và Đồng Tháp",
        "Ký họa màu nước tại chỗ, hơn 80 bản phác",
        "Vẽ lại bằng vector, giới hạn sáu màu in lụa",
        "Làm việc với xưởng in để căn chồng màu"
      ],
      cover: "img/nuoc-noi-sang.svg",
      images: ["img/nuoc-noi-sang.svg", "img/nuoc-noi-dem.svg"],
      link: "#"
    },
    {
      title: "Tấm 2049",
      slug: "tam-2049",
      category: "Minh họa",
      year: "2023",
      role: "Thiết kế nhân vật",
      summary: "Thiết kế nhân vật cho truyện tranh kể lại chuyện Tấm Cám ở một Hà Nội tương lai, nơi chim vàng anh là một cỗ máy biết hát.",
      problem: "Nhà xuất bản cần một Tấm hiện đại nhưng vẫn nhận ra ngay, hợp với độc giả 12 đến 18 tuổi.",
      idea: "Giữ khăn mỏ quạ và yếm, đổi chất liệu sang vải phản quang. Chim vàng anh thành drone nhỏ đậu trên vai.",
      result: { value: "Top 3", label: "truyện tranh bán chạy tháng ra mắt" },
      tags: ["Nhân vật", "Truyện tranh", "Bảng màu", "Concept art"],
      steps: [
        "Nghiên cứu trang phục Bắc Bộ đầu thế kỷ 20",
        "Phác ba hướng tạo hình và thử với nhóm độc giả",
        "Hoàn thiện bảng xoay 360 độ và bảng biểu cảm",
        "Bàn giao cho đội họa sĩ vẽ truyện"
      ],
      cover: "img/tam-2049.svg",
      images: ["img/tam-2049.svg", "img/tam-sheet.svg"],
      link: "#"
    },
    {
      title: "Mật ong Bạc Hà",
      slug: "mat-ong-bac-ha",
      category: "Bao bì & Áp phích",
      year: "2025",
      role: "Thiết kế bao bì, minh họa nhãn",
      summary: "Bao bì cho hợp tác xã nuôi ong ở Hà Giang: hũ lục giác, nhãn vẽ tay những luống hoa bạc hà tím trên núi đá.",
      problem: "Mật ong ngon nhưng đựng chai nhựa tái sử dụng, khó vào cửa hàng đặc sản và quầy quà tặng sân bay.",
      idea: "Hũ thủy tinh lục giác như ô sáp ong, nhãn quấn quanh vẽ cao nguyên đá, màu tím bạc hà làm điểm nhận diện.",
      result: { value: "×3", label: "giá bán so với chai nhựa cũ" },
      tags: ["Bao bì", "Nhãn", "Hộp quà", "Minh họa"],
      steps: [
        "Theo người nuôi ong một mùa hoa ở Đồng Văn",
        "Thử 5 dáng hũ với xưởng thủy tinh",
        "Vẽ nhãn và kiểm tra khả năng đọc trên kệ",
        "In thử, đóng hộp và chụp ảnh sản phẩm"
      ],
      cover: "img/mat-ong-jars.svg",
      images: ["img/mat-ong-jars.svg", "img/mat-ong-label.svg"],
      link: "#"
    },
    {
      title: "Hội An Jazz Week",
      slug: "hoi-an-jazz",
      category: "Bao bì & Áp phích",
      year: "2026",
      role: "Thiết kế áp phích, hệ thống sự kiện",
      summary: "Áp phích và hệ thống ấn phẩm cho một tuần nhạc jazz bên sông Hoài: đèn lồng thành đĩa than, phố cổ thành khuông nhạc.",
      problem: "Lễ hội năm đầu, ngân sách nhỏ, cần một hình ảnh đủ mạnh để tự lan truyền trên mạng xã hội.",
      idea: "Mỗi đêm diễn một màu đèn lồng, ghép lại thành bộ sưu tập áp phích khách muốn mang về.",
      result: { value: "1,2 triệu", label: "lượt tiếp cận tự nhiên" },
      tags: ["Áp phích", "Vé", "Social", "Typography"],
      steps: [
        "Xác định bốn màu cho bốn đêm diễn",
        "Thiết kế áp phích chính và ba biến thể",
        "Mở rộng ra vé, vòng tay, bài đăng và biển chỉ dẫn",
        "In lụa 200 bản giới hạn có ký tên"
      ],
      cover: "img/jazz-poster.svg",
      images: ["img/jazz-poster.svg", "img/jazz-tickets.svg"],
      link: "#"
    }
  ],

  awards: [
    { title: "Giải Vàng, hạng mục Bao bì", issuer: "Giải thưởng Thiết kế Lam Sơn", year: "2025" },
    { title: "Top 10 áp phích văn hóa", issuer: "Triển lãm Chữ Việt Đương đại", year: "2026" },
    { title: "Giải Bạc, hạng mục Nhận diện", issuer: "Giải thưởng Thiết kế Lam Sơn", year: "2024" },
    { title: "Đề cử Minh họa của năm", issuer: "Tạp chí Nét", year: "2023" }
  ],

  testimonials: [
    { quote: "Bảo ngồi ở quán ba ngày liền trước khi vẽ nét đầu tiên. Logo bây giờ khách nhìn là nhắc tới mùi trà sáng sớm.", name: "Chị Lâm Thu", role: "Chủ quán Mộc Trà" },
    { quote: "Hũ mật mới giúp hợp tác xã vào được quầy quà tặng sân bay. Bà con trong bản ai cũng giữ một cái nhãn làm kỷ niệm.", name: "Anh Sùng Mí Chơ", role: "Hợp tác xã ong Bạc Hà" }
  ],

  contact: {
    email: "giabao.design@example.com",
    phone: "0900 000 000",
    message: "Bạn có một thương hiệu cần kể chuyện, hay một bức tường đang chờ tranh? Hãy để lại vài dòng.",
    links: [
      { label: "Behance", url: "#", handle: "@giabao.draws" },
      { label: "Instagram", url: "#", handle: "@giabao.draws" },
      { label: "Dribbble", url: "#", handle: "@giabao" }
    ]
  }
};
