/* =========================================================
   deck-taupe · data.js
   Toàn bộ nội dung nằm ở đây. index.html chỉ đọc window.PORTFOLIO.
   Nhân vật demo là hư cấu.

   Trường RIÊNG của mẫu deck-taupe (đều không bắt buộc, thiếu thì mẫu tự dùng giá trị thay thế hoặc ẩn):
   profile.coverWord     chữ khổng lồ ở slide bìa. Thiếu: "Portfolio".
   profile.coverDate     dòng nhỏ góc bìa, ví dụ "Tháng 12 · 2026". Thiếu: tháng/năm hiện tại.
   profile.poses         ảnh người tách nền cho từng slide: { cover, about, experience, contact }.
                         Thiếu: dùng profile.avatar (nếu cũng thiếu thì ẩn hình).
   profile.introWord     chữ lớn ở slide Giới thiệu. Thiếu: "Xin chào".
   experience[].images   ảnh đầu tiên hiện cạnh công việc, kèm images caption qua experience[].caption.
   experience[].caption  chú thích trên thanh màu dưới ảnh. Thiếu: tên công ty.
   projects[].images     chuỗi "img/…" hoặc { src, caption }. Hiện tối đa 4 ảnh trong lưới, bấm để xem lớn.
   projects[].steps      tối đa 3 gạch đầu dòng "Mình đã làm".
   educationImage        { src, caption } ảnh nhỏ ở slide Học vấn. Thiếu: ẩn.
   contact.heading       chữ viết tay ở slide cuối. Thiếu: "Let's work together".
   contact.thanks        chữ lớn cảm ơn ở slide cuối. Thiếu: "Cảm ơn".
   contact.links[]       link có label "Website" hiện ở ô Website, link đầu tiên còn lại hiện ở ô Mạng xã hội.
   ========================================================= */
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Kiều Thanh Trúc · Nhiếp ảnh chân dung & beauty",
    description: "Portfolio của Kiều Thanh Trúc, nhiếp ảnh gia chân dung và beauty với 5 năm kinh nghiệm chụp studio và chiến dịch thương hiệu tại TP. Hồ Chí Minh."
  },

  profile: {
    name: "Kiều Thanh Trúc",
    shortName: "Trúc",
    role: "Nhiếp ảnh gia chân dung & beauty",
    tagline: "Chân dung và beauty bằng thứ ánh sáng mềm như nắng xiên qua cửa sổ: tối giản, chân thật và tinh tế.",
    bio: [
      "Năm năm cầm máy, mình đi từ trợ lý ánh sáng ở một tạp chí thời trang đến mở studio nhỏ của riêng mình ở Quận 3.",
      "Mình chụp chân dung cá nhân, beauty cho các nhãn mỹ phẩm và lookbook cho thương hiệu thời trang Việt.",
      "Điều mình theo đuổi là một bức ảnh nhẹ nhàng, ánh sáng có chủ ý và người trong ảnh vẫn là chính họ."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Nhận lịch chụp thương hiệu từ tháng 01/2027",
    avatar: "img/pose-stand.svg",
    coverWord: "Portfolio",
    coverDate: "Tháng 12 · 2026",
    introWord: "Xin chào",
    poses: {
      cover: "img/pose-stand.svg",
      about: "img/pose-glasses.svg",
      experience: "img/pose-shoot.svg",
      contact: "img/pose-print.svg"
    },
    photos: [
      { src: "img/portrait-window.svg", caption: "Tự chụp ở studio · 16:20, nắng hướng tây" }
    ]
  },

  stats: [
    { value: "5", label: "năm cầm máy" },
    { value: "180+", label: "bộ ảnh chân dung" },
    { value: "32", label: "thương hiệu đồng hành" }
  ],

  skills: [
    { group: "Nhiếp ảnh", items: ["Chân dung studio", "Beauty cận cảnh", "Ánh sáng cửa sổ tự nhiên", "Flash nhiều đèn"] },
    { group: "Hậu kỳ & retouch", items: ["Capture One", "Photoshop · tách tần số", "Chỉnh màu da", "Dodge & burn"] },
    { group: "Chỉ đạo nghệ thuật", items: ["Moodboard & shot list", "Casting & styling", "Điều phối ê-kíp", "Bảng màu thương hiệu"] }
  ],

  experience: [
    {
      company: "Trúc Studio",
      role: "Nhà sáng lập & nhiếp ảnh gia chính",
      period: "03/2024 – nay",
      location: "Quận 3, TP. HCM",
      summary: "Studio chân dung 40m² lấy ô cửa sổ hướng tây làm nguồn sáng chính.",
      highlights: [
        "Chụp hơn 120 bộ chân dung cá nhân và hồ sơ nghệ sĩ",
        "Thực hiện beauty campaign cho 3 nhãn mỹ phẩm nội địa",
        "Lịch chụp kín trung bình 3 tuần trước ngày hẹn"
      ],
      tags: ["Chân dung", "Beauty", "Studio"],
      images: ["img/studio-set.svg"],
      caption: "Góc studio lúc 15:00 · softbox và cửa sổ"
    },
    {
      company: "Linh Lan Cosmetics",
      role: "Nhiếp ảnh gia beauty in-house",
      period: "06/2022 – 02/2024",
      location: "TP. HCM",
      summary: "Phụ trách hình ảnh sản phẩm và key visual cho các đợt ra mắt.",
      highlights: [
        "Chụp 14 bộ ảnh ra mắt sản phẩm và key visual",
        "Viết guideline ánh sáng và bảng màu cho hình ảnh thương hiệu",
        "Giảm 40% thời gian hậu kỳ nhờ bộ preset dùng chung"
      ],
      tags: ["Key visual", "Still life"],
      images: ["img/beauty-still.svg"],
      caption: "Serum Sương · key visual mùa thu 2023"
    },
    {
      company: "Tạp chí Mùa",
      role: "Trợ lý nhiếp ảnh & ánh sáng",
      period: "01/2021 – 05/2022",
      location: "Hà Nội",
      summary: "Theo ê-kíp chụp bìa và editorial thời trang hằng tháng.",
      highlights: [
        "Dựng ánh sáng cho hơn 60 buổi chụp bìa và editorial",
        "Chụp backstage và chân dung khách mời mỗi số",
        "Học cách làm việc cùng stylist, makeup và người mẫu"
      ],
      tags: ["Editorial", "Ánh sáng"],
      images: ["img/city-facade.svg"],
      caption: "Location phố Hàng Chuối · số tháng 9"
    }
  ],

  education: [
    { school: "Đại học Kiến trúc TP. HCM", degree: "Cử nhân Thiết kế Đồ hoạ", period: "2016 – 2020", note: "Đồ án tốt nghiệp: bộ ảnh “Nhà ống”" },
    { school: "Trung tâm Ảnh Sáng", degree: "Khoá chân dung nâng cao", period: "2020", note: "Ánh sáng studio và làm việc với mẫu" },
    { school: "Retouch Lab Bangkok", degree: "Workshop beauty retouch", period: "2023", note: "Tách tần số, chỉnh màu da chuẩn in ấn" }
  ],

  educationImage: { src: "img/city-arches.svg", caption: "Hành lang vòm · nơi mình học cách nhìn ánh sáng" },

  projects: [
    {
      title: "Lặng",
      slug: "lang",
      category: "Series phong cảnh",
      year: "2025",
      role: "Nhiếp ảnh & chỉ đạo hình ảnh",
      summary: "Bốn bình minh ở Đà Lạt, Tây Bắc và Măng Đen, chụp làm nền cho chiến dịch mùi hương “Sương” của một nhãn nước hoa Việt.",
      result: { value: "2,4 triệu", label: "lượt xem chiến dịch" },
      steps: [
        "Lên lịch chụp theo giờ mặt trời mọc và độ ẩm",
        "Giữ một tông màu sương mờ cho cả bốn địa điểm",
        "Bàn giao 24 khung hình in khổ lớn cho cửa hàng"
      ],
      tags: ["Phong cảnh", "Chiến dịch"],
      cover: "img/land-lake-dawn.svg",
      images: [
        { src: "img/land-lake-dawn.svg", caption: "Hồ Tuyền Lâm · 05:42" },
        { src: "img/land-misty-peaks.svg", caption: "Đèo Ô Quy Hồ · sương sớm" },
        { src: "img/land-still-lake.svg", caption: "Hồ Ba Bể · mặt nước lặng" },
        { src: "img/land-pine-hill.svg", caption: "Đồi thông Măng Đen · 17:10" }
      ],
      link: "#"
    },
    {
      title: "Đơn sắc",
      slug: "don-sac",
      category: "Chân dung đen trắng",
      year: "2024",
      role: "Dự án cá nhân",
      summary: "Mười hai chân dung đen trắng của những người phụ nữ làm nghề thủ công, chụp bằng một ô cửa sổ duy nhất.",
      result: { value: "Top 20", label: "Triển lãm Ảnh trẻ 2024" },
      steps: [
        "Mỗi buổi chụp chỉ dùng một nguồn sáng tự nhiên",
        "Phỏng vấn ngắn trước khi chụp để người mẫu thả lỏng",
        "In bạc trên giấy baryta cho triển lãm"
      ],
      tags: ["Đen trắng", "Chân dung"],
      cover: "img/bw-profile.svg",
      images: [
        { src: "img/bw-profile.svg", caption: "Cô Hạnh, thợ thêu" },
        { src: "img/bw-blinds.svg", caption: "Lan, 24 tuổi, thợ gốm" },
        { src: "img/bw-crop.svg", caption: "Chị Mai, thợ kim hoàn" },
        { src: "img/bw-veil.svg", caption: "Vy, thợ dệt lụa" }
      ],
      link: "#"
    }
  ],

  contact: {
    email: "truc.kieu@example.com",
    phone: "0900 000 000",
    heading: "Let's work together",
    thanks: "Cảm ơn",
    message: "Kể mình nghe về bộ ảnh bạn đang nghĩ tới, mình sẽ trả lời trong vòng 24 giờ.",
    links: [
      { label: "Website", url: "#", handle: "kieuthanhtruc.example.com" },
      { label: "Instagram", url: "#", handle: "@truc.anhsang" },
      { label: "Behance", url: "#", handle: "behance.net/kieuthanhtruc" }
    ]
  }
};
