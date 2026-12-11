/* =========================================================
   exhibit · data.js
   Toàn bộ nội dung của trang nằm ở đây. index.html chỉ đọc
   window.PORTFOLIO và dựng giao diện. Nhân vật demo là hư cấu.
   Mỗi "category" của dự án trở thành một phòng triển lãm,
   theo thứ tự xuất hiện đầu tiên. Hai tác phẩm đầu tiên có
   ảnh được treo luôn ở sảnh (tường tên).

   Trường tùy chọn (thêm trong lượt ảnh thật):
   - profile.photo     ảnh chân dung thật (ưu tiên hơn profile.avatar;
                       không có cả hai thì hiện chữ cái đầu tên)
   - projects[].alt    mô tả ảnh bìa cho người dùng trình đọc màn hình
   - projects[].imageAlts  mô tả cho từng ảnh trong images (cùng thứ tự)
   - projects[].frame  kiểu khung: "mat" (passe-partout), "canvas"
                       (khung gỗ), "clip" (kẹp treo, hợp áp phích)

   Ảnh trong img/photo/ là ảnh Unsplash dùng làm mẫu (xem
   img/photo/CREDITS.md). Khi giao cho khách, thay bằng ảnh
   chân dung và ảnh sản phẩm thật của chính họ.
   ========================================================= */
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Phạm Gia Bảo · Triển lãm cá nhân",
    description: "Portfolio của Phạm Gia Bảo, nhà thiết kế đồ họa tại Hà Nội: bao bì, nhãn, nhận diện thương hiệu và áp phích chữ."
  },

  profile: {
    name: "Phạm Gia Bảo",
    shortName: "Bảo",
    role: "Thiết kế bao bì & nhận diện thương hiệu",
    tagline: "Bốn năm làm bao bì và nhận diện cho những thương hiệu nhỏ có câu chuyện lớn: một hũ mật từ cao nguyên đá, một quán trà trên đồi thông, một gánh xôi giữa Sài Gòn.",
    bio: [
      "Bảo lớn lên ở Nam Định, giữa những tấm biển hiệu kẻ tay và lịch treo tường in offset. Tốt nghiệp ngành Thiết kế đồ họa năm 2022, anh làm việc tại hai studio ở Hà Nội trước khi nhận dự án độc lập cho các thương hiệu F&B, nông sản và sự kiện văn hóa.",
      "Anh tin một bộ nhận diện tốt phải kể được chuyện của người làm ra sản phẩm. Vì thế mỗi dự án đều bắt đầu bằng một chuyến đi thực tế: ngồi quán, đứng bếp, theo người nuôi ong lên núi. Ngoài giờ, Bảo chụp lại chữ trên biển hiệu cũ trước khi chúng bị thay bằng bảng đèn LED."
    ],
    location: "Hà Nội",
    availability: "Nhận dự án bao bì và nhận diện từ tháng 02/2027.",
    photo: "img/photo/artist.jpg",
    cv: "#"
  },

  stats: [
    { value: "4", label: "năm hành nghề" },
    { value: "38", label: "thương hiệu đã đồng hành" }
  ],

  skills: [
    { group: "Thiết kế", items: ["Nhận diện thương hiệu", "Bao bì", "Áp phích", "Typography"] },
    { group: "Chữ & in", items: ["Vẽ chữ tay", "Chế bản in lụa", "Làm việc với xưởng in và xưởng thủy tinh"] },
    { group: "Công cụ", items: ["Illustrator", "Photoshop", "InDesign", "Figma"] }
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
      title: "Mật ong Bạc Hà",
      slug: "mat-ong-bac-ha",
      category: "Bao bì & nhãn",
      year: "2025",
      role: "Thiết kế bao bì, hệ thống nhãn",
      summary: "Bao bì cho hợp tác xã nuôi ong ở Hà Giang: không dán nhãn lên mặt hũ để màu mật tự nói, tên và mùa hoa in trên thẻ giấy buộc dây gai.",
      problem: "Mật ong ngon nhưng đựng chai nhựa tái sử dụng, khó vào cửa hàng đặc sản và quầy quà tặng sân bay.",
      idea: "Hũ thủy tinh trơn, thẻ giấy dó buộc cổ hũ. Mỗi mùa hoa một màu dây: tím cho hoa bạc hà, vàng cho hoa cải, nâu cho hoa rừng.",
      result: { value: "×3", label: "giá bán so với chai nhựa cũ" },
      tags: ["Bao bì", "Nhãn", "Hộp quà", "Trưng bày"],
      steps: [
        "Theo người nuôi ong một mùa hoa ở Đồng Văn",
        "Thử 5 dáng hũ với xưởng thủy tinh",
        "Thiết kế thẻ, dây và quy cách buộc tay",
        "Dựng kệ trưng bày theo mùa hoa ở cửa hàng hợp tác xã"
      ],
      cover: "img/photo/mat-ong-hu.jpg",
      alt: "Hũ mật ong thủy tinh buộc dây gai, mật vàng óng chảy từ que gỗ xuống",
      images: ["img/photo/mat-ong-hu.jpg", "img/photo/mat-ong-ke.jpg"],
      imageAlts: [
        "Hũ mật ong thủy tinh buộc dây gai, mật vàng óng chảy từ que gỗ xuống",
        "Kệ hũ mật lục giác xếp từ nhạt tới sẫm bên cửa kính nhìn ra núi"
      ],
      frame: "mat",
      link: "#"
    },
    {
      title: "Mộc Trà",
      slug: "moc-tra",
      category: "Bao bì & nhãn",
      year: "2025",
      role: "Thiết kế chính, chỉ đạo nghệ thuật",
      summary: "Ống giấy và túi zip cho dòng trà xanh của một trà quán trên đồi thông Đà Lạt: màu rêu chuyển dần như rừng thông lúc sáu giờ sáng.",
      problem: "Quán có trà ngon nhưng bao bì chắp vá: túi in văn phòng, khách mua về làm quà rồi quên tên quán.",
      idea: "Một dải màu rêu chuyển sắc chạy quanh ống giấy, chữ tròn mềm như nét cọ, cây đánh trà thay cho dấu chấm.",
      result: { value: "+42%", label: "khách quay lại sau 6 tháng" },
      tags: ["Bao bì", "Bảng màu", "Chữ", "Túi zip"],
      steps: [
        "Ba ngày ngồi quán, phỏng vấn chủ quán và 20 khách quen",
        "Phác 60 phương án chữ bằng bút lông, chọn 3 hướng",
        "In thử dải màu trên giấy kraft và giấy mỹ thuật",
        "Bàn giao bộ quy chuẩn 24 trang cùng file in"
      ],
      cover: "img/photo/moc-tra-hop.jpg",
      alt: "Hai ống giấy đựng trà xanh màu rêu chuyển sắc trên nền xanh nhạt",
      images: ["img/photo/moc-tra-hop.jpg", "img/photo/moc-tra-tui.jpg"],
      imageAlts: [
        "Hai ống giấy đựng trà xanh màu rêu chuyển sắc trên nền xanh nhạt",
        "Bàn tay cầm túi zip màu xanh ngọc đựng trà lá"
      ],
      frame: "canvas",
      link: "#"
    },
    {
      title: "Sao Mai",
      slug: "sao-mai",
      category: "Nhận diện thương hiệu",
      year: "2024",
      role: "Thiết kế nhận diện, họa tiết",
      summary: "Nhận diện cho một tiệm bánh quà ở Hội An: ngôi sao bốn cánh của buổi sớm lặp thành họa tiết, hồng phấn đi cùng xanh sông Hoài.",
      problem: "Tiệm bánh gia đình ba đời, khách du lịch mua nhiều nhưng túi giấy trắng không ai nhớ.",
      idea: "Mặt ngoài túi để trơn màu hồng, họa tiết sao chỉ lộ ra ở hông túi và lòng hộp, như một món quà mở dần.",
      result: { value: "+35%", label: "đơn quà tặng mùa Trung thu" },
      tags: ["Họa tiết", "Túi giấy", "Hộp quà", "Bảng màu"],
      steps: [
        "Chụp lại khung cửa, gạch bông và đèn lồng quanh tiệm",
        "Vẽ ngôi sao bốn cánh và dựng lưới họa tiết",
        "Chọn giấy, quai vải đan và thử in hai màu pha",
        "Hướng dẫn tiệm gói quà theo một quy cách"
      ],
      cover: "img/photo/sao-mai-tui.jpg",
      alt: "Túi giấy hồng phấn, hông túi in họa tiết sao bốn cánh trên nền xanh đậm, quai vải đan",
      images: ["img/photo/sao-mai-tui.jpg", "img/photo/sao-mai-day.jpg"],
      imageAlts: [
        "Túi giấy hồng phấn, hông túi in họa tiết sao bốn cánh trên nền xanh đậm, quai vải đan",
        "Cận cảnh đáy túi trên mặt bàn gỗ, họa tiết sao hồng trên nền xanh"
      ],
      frame: "mat",
      link: "#"
    },
    {
      title: "Gánh",
      slug: "ganh",
      category: "Nhận diện thương hiệu",
      year: "2024",
      role: "Thiết kế nhận diện, bao bì mang đi",
      summary: "Thương hiệu cho chuỗi xe đẩy bánh mì và xôi ở Sài Gòn, lấy cảm hứng từ chiếc đòn gánh và tiếng rao lúc tan tầm.",
      problem: "Chuỗi mở rộng từ 3 lên 15 xe nhưng mỗi xe một kiểu, hộp và ly mua lẻ ngoài chợ, khó nhận ra giữa phố đông.",
      idea: "Biểu tượng là chiếc đòn gánh oằn dưới hai thúng hàng, in một màu lên giấy kraft để rẻ, bền và dễ đổi nhà in.",
      result: { value: "15", label: "xe đẩy đồng bộ trong 4 tháng" },
      tags: ["Logo", "Hộp mang đi", "Ly giấy", "Biển hiệu"],
      steps: [
        "Đo đạc và chụp lại 3 xe đẩy cũ ở các khung giờ khác nhau",
        "Vẽ chữ đậm riêng cho tên thương hiệu",
        "Thử in một màu trên hộp kraft, ly giấy và túi",
        "Hướng dẫn xưởng in decal và may đồng phục"
      ],
      cover: "img/photo/ganh-hop.jpg",
      alt: "Hộp giấy kraft có quai xách, in biểu tượng đòn gánh và chữ Gánh màu trắng sữa",
      images: ["img/photo/ganh-hop.jpg", "img/photo/ganh-coc.jpg"],
      imageAlts: [
        "Hộp giấy kraft có quai xách, in biểu tượng đòn gánh và chữ Gánh màu trắng sữa",
        "Ly giấy kraft in biểu tượng đòn gánh màu nâu"
      ],
      frame: "canvas",
      link: "#"
    },
    {
      title: "Chữ phố",
      slug: "chu-pho",
      category: "Áp phích & chữ",
      year: "2022",
      role: "Vẽ chữ, thiết kế áp phích",
      summary: "Áp phích bảng chữ vẽ lại từ 120 biển hiệu kẻ tay ở 36 phố phường. Đồ án tốt nghiệp, sau đó in lụa 40 bản có số.",
      problem: "Biển hiệu kẻ tay ở phố cổ đang bị thay dần bằng bảng đèn LED, mỗi năm mất thêm vài chục tấm.",
      idea: "Gom nét chung của những tấm biển còn lại thành một bộ chữ in hoa, đặt trên nền giấy trắng như một tờ mẫu chữ.",
      result: { value: "40", label: "bản in lụa, bán hết trong hai tuần" },
      tags: ["Chữ", "Áp phích", "In lụa", "Nghiên cứu"],
      steps: [
        "Chụp 120 biển hiệu, đánh dấu vị trí trên bản đồ",
        "Đo lại tỉ lệ nét và khoảng chữ bằng tay",
        "Dựng bộ chữ in hoa 26 ký tự",
        "In lụa hai màu đen và cam trên giấy 50 × 70 cm"
      ],
      cover: "img/photo/chu-pho.jpg",
      alt: "Áp phích bảng chữ in hoa màu đen, dòng chữ Chữ phố màu cam ở dưới",
      images: ["img/photo/chu-pho.jpg", "img/photo/chu-pho-phong.jpg"],
      imageAlts: [
        "Áp phích bảng chữ in hoa màu đen, dòng chữ Chữ phố màu cam ở dưới",
        "Áp phích Chữ phố đóng khung đen treo trên ghế sofa trắng"
      ],
      frame: "clip",
      link: "#"
    }
  ],

  awards: [
    { title: "Giải Vàng, hạng mục Bao bì", issuer: "Giải thưởng Thiết kế Lam Sơn", year: "2025" },
    { title: "Top 10 áp phích văn hóa", issuer: "Triển lãm Chữ Việt Đương đại", year: "2023" },
    { title: "Giải Bạc, hạng mục Nhận diện", issuer: "Giải thưởng Thiết kế Lam Sơn", year: "2024" },
    { title: "Đề cử Nhà thiết kế trẻ", issuer: "Tạp chí Nét", year: "2025" }
  ],

  testimonials: [
    { quote: "Bảo ngồi ở quán ba ngày liền trước khi vẽ nét đầu tiên. Giờ khách cầm ống trà lên là nhắc tới mùi đồi thông sáng sớm.", name: "Chị Lâm Thu", role: "Chủ quán Mộc Trà" },
    { quote: "Hũ mật mới giúp hợp tác xã vào được quầy quà tặng sân bay. Bà con trong bản ai cũng giữ một cái thẻ dây gai làm kỷ niệm.", name: "Anh Sùng Mí Chơ", role: "Hợp tác xã ong Bạc Hà" }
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
