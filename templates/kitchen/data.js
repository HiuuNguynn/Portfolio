/* Nội dung demo (nhân vật hư cấu). Thay toàn bộ file này bằng dữ liệu thật của khách.
   Mẫu chỉ hiện: 2 số liệu đầu (ghép thành câu), 3 kinh nghiệm, 3 dự án (món tủ), 6 kỹ năng đầu tiên.

   Ảnh: ảnh mẫu trong img/photo/ lấy từ Unsplash (xem img/photo/CREDITS.md). Khi giao cho khách, thay bằng
   ảnh thật của đầu bếp, món ăn và căn bếp. Ô ảnh nhận đường dẫn "img/photo/x.jpg" hoặc { src, alt, caption }.

   Trường riêng của template "kitchen" (đều không bắt buộc, thiếu thì có giá trị thay thế):
   - menu.title / menu.season : dòng đầu tấm thực đơn ở hero. Mặc định "Thực đơn nếm thử" + mùa theo tháng hiện tại.
   - menu.plate               : ảnh món nhìn thẳng từ trên xuống, đặt trong chiếc đĩa lớn ở hero (ảnh vuông).
                                Thiếu thì dùng ảnh món tủ đầu tiên, rồi tới một chiếc đĩa trống.
   - profile.photo / photoAlt / photoCaption : chân dung đầu bếp (ảnh dọc 4:5) đặt cạnh đĩa ở hero
                                và ảnh tròn nhỏ ở phần liên hệ. Thiếu thì dùng profile.avatar, rồi chữ cái đầu tên.
   - profile.workPhoto        : ảnh đang làm việc ở phần "Về mình", { src, alt, caption }. Thiếu thì ẩn.
   - profile.facts            : 2 thẻ nhỏ ở phần "Về mình", dạng { label, value }. Thiếu thì dùng availability + giải thưởng đầu tiên.
   - profile.menuCard         : 3 dòng trên tấm thực đơn ở phần "Về mình", dạng { name, value }. Thiếu thì suy từ kinh nghiệm.
   - kitchenPhoto             : ảnh ngang căn bếp phía trên các phiếu order, { src, alt, caption }. Thiếu thì ẩn.
   - headings                 : tiêu đề các phần { about, experience, projects, contact }. Đặt *cụm từ* trong dấu sao
                                để in nghiêng. Thiếu thì dùng tiêu đề mặc định.
   - special                  : bảng phấn "Món đặc biệt hôm nay" ở phần liên hệ: { title?, items: ["…"], note? }.
                                Thiếu thì dùng profile.availability.
   - projects[].featured      : true để ưu tiên hiện (tối đa 3). Không có thì lấy 3 dự án đầu.
   - projects[].ingredients   : mặt sau thẻ công thức. Thiếu thì dùng tags.
   - projects[].cover / coverAlt : ảnh món nhìn từ trên xuống (ảnh vuông), đặt vào đĩa sứ xoay khi cuộn. */
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Đặng Hữu Lộc · Bếp trưởng ẩm thực Việt đương đại",
    description: "Bếp trưởng Đặng Hữu Lộc: 9 năm trong bếp khách sạn và fine-dining, thực đơn nếm thử, pop-up và tiệc riêng tại TP.HCM."
  },

  headings: {
    about: "Nấu món Việt *đúng mùa*, đúng vùng"
  },

  menu: {
    title: "Thực đơn nếm thử",
    season: "Mùa đông 2026",
    plate: {
      src: "img/photo/hero-pho-bo.jpg",
      alt: "Tô phở bò tái nhìn từ trên xuống, hành lá chần và rau thơm trên mặt nước dùng trong",
      caption: "Món mở màn: phở bò tái, nước dùng ninh 12 giờ"
    }
  },

  kitchenPhoto: {
    src: "img/photo/bep-lua.jpg",
    alt: "Lửa bùng lên từ chảo gang trong một căn bếp lát gạch trắng, đầu bếp đứng quay lưng",
    caption: "Giờ cao điểm ở bếp nóng. Căn bếp nào mình qua cũng bắt đầu từ chảo lửa này."
  },

  profile: {
    name: "Đặng Hữu Lộc",
    shortName: "Lộc",
    role: "Bếp trưởng ẩm thực Việt đương đại",
    tagline: "Mình nấu món Việt bằng nguyên liệu đúng mùa, kỹ thuật fine-dining và trí nhớ về những bữa cơm nhà.",
    bio: [
      "Mình vào bếp năm 2017, từ chân commis ở một khách sạn năm sao, rồi làm sous chef fine-dining ở Hà Nội và đi stage ở Bangkok, Kyoto.",
      "Từ 2023 mình đứng bếp chính ở Sương Sớm, nơi thực đơn đổi theo phiên chợ. Mình muốn khách ăn xong nhớ tới một vùng đất, chứ không chỉ một kỹ thuật."
    ],
    facts: [
      { label: "Mục tiêu 2027", value: "Mở bàn bếp riêng 12 chỗ ở Sài Gòn" },
      { label: "Giải thưởng gần nhất", value: "Giải Vàng, Bếp Vàng Đương Đại 2024" }
    ],
    menuCard: [
      { name: "Bếp khách sạn", value: "3 năm" },
      { name: "Bếp fine-dining", value: "6 năm" },
      { name: "Stage Bangkok, Kyoto", value: "2 lần" }
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Nhận tiệc riêng, pop-up và tư vấn thực đơn từ 01/2027",
    photo: "img/photo/chef-loc.jpg",
    photoAlt: "Bếp trưởng Đặng Hữu Lộc mặc áo bếp trắng, tạp dề vải bố, đứng trong quầy bếp tối",
    photoCaption: "Lộc ở bếp Sương Sớm, 2026",
    workPhoto: {
      src: "img/photo/chef-plating.jpg",
      alt: "Đầu bếp đeo găng đen bày món lên đĩa sứ trắng ở quầy ra món",
      caption: "Bày món khai vị trước giờ mở cửa, Sương Sớm"
    },
    cv: "#"
  },

  special: {
    title: "Món đặc biệt hôm nay",
    items: [
      "Tiệc riêng tại gia, 10–40 khách",
      "Tư vấn thực đơn nhà hàng mới",
      "Pop-up mùa xuân: còn 2 tối"
    ],
    note: "Nhận lịch từ 01/2027"
  },

  stats: [
    { value: "9", label: "năm đứng bếp" },
    { value: "14", label: "người trong đội bếp" },
    { value: "120+", label: "món lên thực đơn" },
    { value: "2.400", label: "khách pop-up và tiệc" }
  ],

  skills: [
    { group: "Kỹ thuật", items: ["Nước dùng nền", "Nướng than hoa", "Lên men, ủ mắm", "Sous-vide"] },
    { group: "Quản lý bếp", items: ["Food cost dưới 28%", "Đào tạo commis", "HACCP"] },
    { group: "Ẩm thực", items: ["Việt Nam ba miền", "Đông Nam Á", "Kappō Nhật Bản"] }
  ],

  experience: [
    {
      company: "Nhà hàng Sương Sớm",
      role: "Bếp trưởng",
      period: "03/2023 – nay",
      location: "TP. Hồ Chí Minh",
      summary: "Đứng bếp chính cho nhà hàng 42 chỗ chỉ phục vụ thực đơn nếm thử theo mùa.",
      highlights: [
        "Ra mắt 7 thực đơn nếm thử",
        "Food cost từ 34% xuống 27,5%"
      ],
      tags: ["Thực đơn mùa", "Lên men"]
    },
    {
      company: "Nhà hàng Hoa Cau",
      role: "Sous chef",
      period: "07/2020 – 02/2023",
      location: "Hà Nội",
      summary: "Phó bếp fine-dining 60 chỗ, phụ trách bếp nóng và lịch ca của 9 đầu bếp.",
      highlights: [
        "Giờ ra món giảm từ 14 xuống 9 phút",
        "Kèm 4 commis lên chef de partie"
      ],
      tags: ["Bếp than", "Quản lý bếp"]
    },
    {
      company: "Khách sạn Lam Sơn Grand",
      role: "Commis, rồi Chef de partie",
      period: "08/2017 – 06/2020",
      location: "TP. Hồ Chí Minh",
      summary: "Bếp all-day dining và tiệc của khách sạn năm sao, 400–600 suất mỗi ngày.",
      highlights: [
        "Phụ trách trạm nước dùng buffet sáng",
        "Đứng bếp 120 tiệc, lớn nhất 900 khách"
      ],
      tags: ["Khách sạn", "Nước dùng"]
    }
  ],

  education: [
    { school: "Kappō Hanare, Kyoto", degree: "Stage bếp kappō, 6 tuần", period: "2022" },
    { school: "Nhà hàng Baan Saffron, Bangkok", degree: "Stage bếp Thái đương đại, 3 tháng", period: "2019" },
    { school: "Học viện Ẩm thực Sen Việt", degree: "Chứng chỉ Kỹ thuật chế biến món ăn", period: "2015 – 2017" }
  ],

  projects: [
    {
      title: "Thực đơn Mùa nước nổi",
      slug: "mua-nuoc-noi",
      category: "Thực đơn nếm thử",
      year: "2024",
      featured: true,
      summary: "Chín món kể chuyện mùa lũ miền Tây, từ cá linh non đến bông điên điển.",
      story: "Mình về chợ nổi Cái Răng hai tuần, ăn cơm cùng nhà vườn rồi mới viết thực đơn.",
      ingredients: ["Cá linh non", "Bông điên điển", "Mắm cá linh ủ 90 ngày", "Nước cốt dừa Bến Tre", "Nghệ tươi"],
      steps: ["Đi chợ nổi hai tuần", "Ủ mắm trước 90 ngày", "Thử món với 30 khách quen", "Mở bán 12 tuần"],
      result: { value: "+46%", label: "doanh thu buổi tối" },
      tags: ["Thực đơn mùa", "Hải sản", "Lên men"],
      cover: "img/photo/dia-mua-nuoc-noi.jpg",
      coverAlt: "Tô bún nước trong nhìn từ trên xuống, cà chua bi, ớt và rau thơm, cạnh đôi đũa tre trên nền gỗ tối",
      link: "#"
    },
    {
      title: "Bếp Lửa Hẻm",
      slug: "bep-lua-hem",
      category: "Chuỗi pop-up",
      year: "2025",
      featured: true,
      summary: "Sáu đêm ăn tối trong nhà cổ ở hẻm Quận 3, mọi món nấu trên than và nồi đất.",
      story: "Bỏ hết bếp ga, nấu bằng than đước và phục vụ chung bàn dài như một đám giỗ.",
      ingredients: ["Than đước Cà Mau", "Cá bông lau kho tộ", "Heo đen Tây Bắc", "Ớt hiểm", "Nước màu dừa"],
      steps: ["Thuê nhà cổ trong hẻm", "Dựng bếp than 4 lò", "Mở bán vé, 36 chỗ/đêm", "Chỉnh món sau mỗi đêm"],
      result: { value: "6/6", label: "đêm kín chỗ trong 48 giờ" },
      tags: ["Sự kiện", "Bếp than", "Cay"],
      cover: "img/photo/dia-bep-lua-hem.jpg",
      coverAlt: "Tô bún nhiều rau thơm, ớt đỏ và đậu nhìn từ trên xuống, cạnh múi chanh và ớt cắt lát",
      link: "#"
    },
    {
      title: "Bánh xèo trên đĩa sứ",
      slug: "banh-xeo",
      category: "Món đường phố, làm lại",
      year: "2024",
      featured: true,
      summary: "Bánh xèo vỉa hè thành chiếc vỏ giòn mỏng, ăn cùng tôm nướng và nước mắm đông.",
      story: "Bài thi nâng món đường phố lên bàn fine-dining mà vẫn giữ tiếng xèo và cách cuốn tay.",
      ingredients: ["Bột gạo ngâm qua đêm", "Nghệ tươi", "Tôm sú nướng than", "Cải bẹ, lá cách", "Nước mắm nhỉ làm đông"],
      steps: ["Ủ bột gạo 12 giờ", "Sấy vỏ mỏng 70°C", "Làm đông nước mắm", "Bày đĩa trong 90 giây"],
      result: { value: "Hạng 1", label: "trên 64 đầu bếp dự thi" },
      tags: ["Cuộc thi", "Bột gạo", "Hải sản"],
      cover: "img/photo/dia-banh-xeo.jpg",
      coverAlt: "Hai chiếc bánh xèo vàng giòn gấp đôi trên lớp rau sống và giá",
      link: "#"
    },
    {
      title: "Thực đơn All-day Dining Lam Sơn Grand",
      slug: "lam-son-grand",
      category: "Tư vấn khách sạn",
      year: "2024",
      summary: "Gọt thực đơn từ 92 xuống 38 món, dồn sức vào ba nồi nước dùng nền.",
      ingredients: ["Xương bò ninh 12 giờ", "Quế Trà My", "Hoa hồi Lạng Sơn", "Bánh phở tươi"],
      steps: ["Đọc 6 tháng dữ liệu bán", "Gọt còn 38 món", "Chuẩn hoá 3 nồi nước dùng", "Đào tạo 22 đầu bếp"],
      result: { value: "−18%", label: "chi phí nguyên liệu" },
      tags: ["Khách sạn", "Nước dùng", "Chi phí"],
      cover: "img/photo/dia-pho-lam-son.jpg",
      coverAlt: "Tô phở bò trong bát gốm xanh đậm, nước dùng trong và hành tây thái mỏng",
      link: "#"
    }
  ],

  awards: [
    { title: "Giải Vàng, Cuộc thi Bếp Vàng Đương Đại", issuer: "Liên hội Đầu bếp Phương Nam", year: "2024" },
    { title: "Top 10 nhà hàng mới đáng thử", issuer: "Tạp chí Bàn Ăn", year: "2024" },
    { title: "Đầu bếp trẻ xuất sắc", issuer: "Tập đoàn Lam Sơn", year: "2019" }
  ],

  testimonials: [
    { quote: "Anh Lộc nấu cho 40 khách nhà tôi mà bếp vẫn gọn như chưa có gì. Ông bà tôi xin luôn công thức món kho.", name: "Trịnh Quốc Bảo", role: "Khách đặt tiệc tại gia" },
    { quote: "Lần đầu tôi thấy một con cá linh được đối xử như món chính của buổi tối.", name: "Phạm Thu Hà", role: "Cây bút ẩm thực, Tạp chí Bàn Ăn" }
  ],

  contact: {
    email: "bep.huuloc@example.com",
    phone: "0900 000 000",
    message: "Cần một bàn tiệc riêng, một đêm pop-up hay người cùng lên thực đơn? Gửi mình ngày và số khách nhé.",
    links: [
      { label: "Instagram", url: "#", handle: "@bep.huuloc" },
      { label: "Facebook", url: "#", handle: "Bếp Hữu Lộc" }
    ]
  }
};
