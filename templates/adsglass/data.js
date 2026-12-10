/* Nội dung demo, nhân vật và thương hiệu đều hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.
   Ảnh trong img/photo/ là ảnh demo từ Unsplash (xem img/photo/CREDITS.md). Khi dùng thật, thay bằng
   chân dung của khách và creative thật của từng chiến dịch, giữ nguyên đường dẫn hoặc sửa ở đây.

   Template "adsglass" dùng schema chung (docs/SCHEMA.md). Template hiện tối đa:
   3–4 tầng phễu, 6 chiến dịch, 8 chip kỹ năng, 4 kinh nghiệm, 3 lời khách, 2 số liệu.

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.photo        Ảnh chân dung thật, khung nhỏ ở đầu trang. Nên dọc 4:5.
                        (thiếu: dùng profile.avatar, rồi tới chữ viết tắt của tên)
   profile.photoAlt     Mô tả ảnh chân dung cho trình đọc màn hình      (thiếu: "Chân dung " + tên)
   profile.photoCaption Chú thích nhỏ dưới ảnh, ví dụ nơi chụp và năm   (thiếu: tên + nơi ở)
   profile.headline     Câu lớn ở đầu trang (h1)                          (thiếu: dùng profile.role)
   profile.headlineMark Một cụm từ trong headline được gạch chân tay     (thiếu: không gạch)
   profile.cta          Chữ trên nút chính ở đầu trang                    (thiếu: "Liên hệ")
   profile.kpi          { label, value, prefix?, suffix?, delta?, trend?: [số], trendLabel? }
                        Con số khổng lồ ở đầu trang. value viết kiểu Việt Nam ("4,2").
                        trend vẽ đường nhỏ bên dưới.                    (thiếu: dùng stats[0])
   profile.live         [{ label, value, tick? }] tối đa 2 số liệu trong một dòng dưới con số lớn.
                        tick: true thì số tự nhảy lên như bảng điều khiển. (thiếu: ẩn)
   profile.liveLabel    Chữ mở đầu dòng số liệu trên, ví dụ "Hôm nay"    (thiếu: không có)
   profile.scene        { src, alt, caption } Ảnh bối cảnh cạnh phần giới thiệu, nên dọc 4:5,
                        tốt nhất chụp ở Việt Nam.                         (thiếu: phần giới thiệu một cột)

   stats                Tối đa 2 số liệu, viết thành một câu: "<value> <label>, <value> <label>."
                        Nên viết label thành mệnh đề có ngữ cảnh.          (thiếu: ẩn)
   clients              ["Tên thương hiệu", …] dải chữ chạy ngang        (thiếu: lấy brand của projects)

   funnel               Phễu ghim khi cuộn, mỗi tầng một ngăn kính tự đổ đầy:
                        [{ stage, title, text, channels?: [], metric?: { value, label } }]
                        Nên có 3 tầng (hỗ trợ 2–4).                        (thiếu: ẩn cả phần)

   projects[i].cover    Ảnh creative của chiến dịch, hiển thị vuông 1:1   (thiếu hoặc lỗi: ẩn ảnh)
   projects[i].coverAlt Mô tả ảnh creative                                (thiếu: "Creative " + title)
   projects[i].brand    Tên thương hiệu trên thẻ chiến dịch               (thiếu: ẩn)
   projects[i].channel  Nhãn kênh hiển thị, ví dụ "TikTok Ads"            (thiếu: dùng category)
   projects[i].status   "live" = Đang chạy, khác = Đã kết thúc            (thiếu: ẩn)
   projects[i].kpis     [{ label, value }] tối đa 3 ô số liệu             (thiếu: ẩn)
   projects[i].trend    [số] 6–16 điểm cho sparkline                      (thiếu: ẩn)
   Nút lọc chiến dịch được tạo từ projects[i].category.

   contact.headline     Câu lớn ở khối liên hệ                            (thiếu: dùng contact.message)
   profile.availability Hiện thành một dòng chữ thường trong khối liên hệ (thiếu: ẩn)
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Doãn Trọng Nghĩa · Performance Marketer",
    description: "Doãn Trọng Nghĩa, bảy năm chạy quảng cáo TikTok, Meta, Google cho thương hiệu Việt. ROAS trung bình ×4,2 trên 48 chiến dịch."
  },

  profile: {
    name: "Doãn Trọng Nghĩa",
    shortName: "Trọng Nghĩa",
    role: "Performance Marketer",
    headline: "Quảng cáo phải ra đơn, không chỉ ra lượt xem.",
    tagline: "Phễu TikTok, Meta, Google cho thương hiệu Việt. Tôi chịu trách nhiệm bằng con số.",
    bio: [
      "Bảy năm chạy quảng cáo, tôi tin bảng tính hơn cảm hứng.",
      "Mỗi chiến dịch bắt đầu bằng việc sửa tracking và kết thúc bằng doanh thu, không phải lượt thích. Tôi nhận tối đa bốn thương hiệu mỗi quý."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Nhận 2 thương hiệu mới từ 01/2027",
    photo: "img/photo/nghia-portrait.jpg",
    photoAlt: "Doãn Trọng Nghĩa, áo sơ mi denim, ngồi ở bàn làm việc trong văn phòng sáng đèn",
    photoCaption: "Văn phòng Quận 3, 11/2026",
    headlineMark: "ra đơn",
    cta: "Audit tài khoản miễn phí",
    kpi: {
      label: "ROAS trung bình, 48 chiến dịch",
      value: "4,2",
      prefix: "×",
      delta: "▲ 0,6 so với 2025",
      trend: [2.6, 2.9, 2.8, 3.2, 3.1, 3.5, 3.4, 3.8, 3.7, 4.0, 3.9, 4.2],
      trendLabel: "12 tháng gần nhất"
    },
    liveLabel: "Hôm nay",
    live: [
      { label: "chi tiêu", value: "30.580.000 ₫", tick: true },
      { label: "doanh thu", value: "128.460.000 ₫", tick: true }
    ],
    scene: {
      src: "img/photo/saigon-street.jpg",
      alt: "Một con phố nhỏ ở TP. Hồ Chí Minh buổi sáng, hai người đi xe máy, nhà ống và cây xanh hai bên",
      caption: "Quận 1, 7 giờ sáng. Phần lớn người xem quảng cáo của tôi ở đây, lướt điện thoại lúc dừng đèn đỏ."
    }
  },

  clients: [
    "Sữa Hạt An Nhiên", "Mộc Lan Skincare", "Giày Bụi Saigon", "Bếp Nhà Mây",
    "EduKid English", "Xe Điện Lúa", "Trà Sen Hồ Tây", "Nội Thất Gỗ Mít"
  ],

  stats: [
    { value: "18 tỷ", label: "ngân sách tôi đã quản lý từ 2019" },
    { value: "76 tỷ", label: "doanh thu ghi nhận trên chính các tài khoản đó" }
  ],

  funnel: [
    {
      stage: "Nhận biết",
      title: "Đúng người thấy trước",
      text: "Video ngắn 6–15 giây, nhắm theo hành vi chứ không theo độ tuổi. Đo bằng lượt xem hết, không bằng lượt thích.",
      channels: ["TikTok", "YouTube Shorts", "Meta Reels"],
      metric: { value: "12,4 triệu", label: "lượt tiếp cận mỗi tháng" }
    },
    {
      stage: "Quan tâm",
      title: "Kéo họ lại gần hơn",
      text: "Review, so sánh, quiz chọn sản phẩm. Ai xem quá nửa video sẽ được kể tiếp phần sau của câu chuyện.",
      channels: ["Meta", "Google Search", "Zalo OA"],
      metric: { value: "386.000", label: "lượt nhấp · CTR 3,1%" }
    },
    {
      stage: "Chuyển đổi",
      title: "Chốt đơn, đo bằng tiền",
      text: "Ưu đãi có hạn, landing page tải dưới 2 giây, tracking máy chủ để không đơn nào rơi khỏi báo cáo.",
      channels: ["Performance Max", "Shopee Ads", "Conversions API"],
      metric: { value: "18.240", label: "đơn hàng · ROAS ×4,2" }
    }
  ],

  skills: [
    { group: "Nền tảng", items: ["TikTok Ads", "Meta Ads", "Google Ads", "Shopee Ads"] },
    { group: "Đo lường", items: ["GA4", "Looker Studio", "Conversions API", "A/B testing"] }
  ],

  experience: [
    {
      company: "Làm độc lập", role: "Freelance Performance Marketer", period: "03/2024 – nay",
      summary: "Quản lý quảng cáo cho 6 thương hiệu D2C, ngân sách 1,5 tỷ đồng mỗi tháng.",
      highlights: ["ROAS ×4,6"]
    },
    {
      company: "Lúa Media", role: "Performance Lead", period: "2022 – 2024",
      summary: "Dẫn nhóm 5 người chạy TikTok và Meta cho mỹ phẩm, F&B.",
      highlights: ["CPA −38%"]
    },
    {
      company: "Chợ Phiên Online", role: "Paid Media Specialist", period: "2020 – 2022",
      summary: "Google Shopping và Shopee Ads cho 1.200 mã sản phẩm.",
      highlights: ["Doanh thu ads ×3"]
    },
    {
      company: "Nhà Sách Gió", role: "Digital Marketing Executive", period: "2019 – 2020",
      summary: "Tài khoản quảng cáo đầu tiên, 20 triệu mỗi tháng, học sửa pixel lúc 2 giờ sáng.",
      highlights: ["Tài khoản đầu tiên"]
    }
  ],

  projects: [
    {
      title: "Một hộp, cả buổi sáng", slug: "an-nhien", brand: "Sữa Hạt An Nhiên",
      category: "TikTok", channel: "TikTok Ads", year: "2026", status: "live",
      summary: "Chuỗi video 9 giây quay trong bếp thật, đẩy combo dùng thử 7 ngày.",
      kpis: [{ label: "ROAS", value: "×5,1" }, { label: "CPA", value: "42k" }, { label: "Chi tiêu", value: "620 tr" }],
      trend: [2.1, 2.4, 2.2, 2.9, 3.3, 3.1, 3.8, 4.2, 4.0, 4.6, 4.9, 5.1],
      result: { value: "+212%", label: "đơn hàng" },
      cover: "img/photo/camp-sua-hat.jpg", coverAlt: "Chai sữa hạt thuỷ tinh trên khay gỗ, hạt hạnh nhân rải phía trước", link: "#"
    },
    {
      title: "Serum 7 ngày, ảnh thật", slug: "moc-lan", brand: "Mộc Lan Skincare",
      category: "Meta", channel: "Meta Ads", year: "2026", status: "live",
      summary: "Thử 14 mẫu creative trong 3 tuần, giữ lại 2 mẫu ảnh chụp bằng điện thoại.",
      kpis: [{ label: "ROAS", value: "×4,6" }, { label: "CPA", value: "96k" }, { label: "Chi tiêu", value: "410 tr" }],
      trend: [3.0, 2.8, 3.1, 3.4, 3.2, 3.6, 3.9, 3.8, 4.1, 4.3, 4.4, 4.6],
      result: { value: "−38%", label: "CPA sau 90 ngày" },
      cover: "img/photo/camp-serum.jpg", coverAlt: "Lọ serum thuỷ tinh nâu có ống nhỏ giọt trên nền cam", link: "#"
    },
    {
      title: "Performance Max cho 380 mẫu giày", slug: "giay-bui", brand: "Giày Bụi Saigon",
      category: "Google", channel: "Google Shopping", year: "2025", status: "done",
      summary: "Chia nhóm sản phẩm theo biên lợi nhuận thay vì theo danh mục.",
      kpis: [{ label: "ROAS", value: "×6,3" }, { label: "CPA", value: "71k" }, { label: "Chi tiêu", value: "1,2 tỷ" }],
      trend: [3.4, 3.9, 4.2, 4.0, 4.8, 5.1, 4.9, 5.6, 5.4, 6.0, 6.6, 6.3],
      result: { value: "+3,4 tỷ", label: "doanh thu quý IV" },
      cover: "img/photo/camp-giay.jpg", coverAlt: "Đôi giày vải cổ cao màu xanh nhạt trong ánh sáng tối", link: "#"
    },
    {
      title: "Đặt bàn cuối tuần qua Zalo", slug: "nha-may", brand: "Bếp Nhà Mây",
      category: "Meta", channel: "Meta Lead Ads", year: "2025", status: "done",
      summary: "Form hai câu hỏi, tự gửi tin nhắn xác nhận qua Zalo OA trong 1 phút.",
      kpis: [{ label: "CPL", value: "18k" }, { label: "Tỉ lệ đến", value: "64%" }, { label: "Chi tiêu", value: "95 tr" }],
      trend: [120, 180, 160, 240, 310, 290, 380, 420, 400, 470, 520, 560],
      result: { value: "4.820", label: "lượt đặt bàn" },
      cover: "img/photo/camp-mam-com.jpg", coverAlt: "Mâm cơm trên lá chuối: rau luộc, chén mắm, canh ngao và cua rang", link: "#"
    },
    {
      title: "Học thử miễn phí cho bé", slug: "edukid", brand: "EduKid English",
      category: "Google", channel: "YouTube + Search", year: "2025", status: "done",
      summary: "Từ khoá theo câu phụ huynh hay hỏi, video 15 giây để nhắc lại.",
      kpis: [{ label: "CPL", value: "54k" }, { label: "Tỉ lệ chốt", value: "12%" }, { label: "Chi tiêu", value: "340 tr" }],
      trend: [92, 88, 85, 80, 78, 72, 70, 66, 63, 60, 57, 54],
      result: { value: "−41%", label: "chi phí mỗi lead" },
      cover: "img/photo/camp-hoc-thu.jpg", coverAlt: "Bé gái áo hoodie hồng làm bài trên máy tính bảng bằng bút cảm ứng", link: "#"
    },
    {
      title: "Ra mắt xe điện đi học", slug: "xe-dien", brand: "Xe Điện Lúa",
      category: "TikTok", channel: "TikTok Live", year: "2024", status: "done",
      summary: "Livestream lái thử ở 3 trường đại học, nhắm lại người xem trên 30 giây.",
      kpis: [{ label: "Đặt cọc", value: "1.240" }, { label: "CPA", value: "210k" }, { label: "Chi tiêu", value: "260 tr" }],
      trend: [10, 40, 35, 90, 160, 140, 260, 380, 520, 700, 960, 1240],
      result: { value: "1.240", label: "đơn đặt cọc" },
      cover: "img/photo/camp-livestream.jpg", coverAlt: "Điện thoại trên chân máy đang phát livestream, màn hình hiện người dẫn cầm máy ảnh", link: "#"
    }
  ],

  awards: [
    { title: "Top 10 Performance Marketer dưới 30", issuer: "Diễn đàn Digital Việt", year: "2025" },
    { title: "Giải Vàng hạng mục Chuyển đổi", issuer: "Giải thưởng Quảng cáo Số Mekong", year: "2024" }
  ],

  testimonials: [
    {
      quote: "Nghĩa là người đầu tiên bảo chúng tôi tắt bớt quảng cáo. Ba tháng sau doanh thu tăng gấp đôi.",
      name: "Lâm Bảo Ngọc", role: "Nhà sáng lập, Mộc Lan Skincare"
    },
    {
      quote: "Báo cáo mỗi thứ Hai, ngắn, có số, có việc cần làm. Tôi chưa phải hỏi lại lần nào.",
      name: "Trịnh Quốc Đạt", role: "Giám đốc kinh doanh, Giày Bụi Saigon"
    },
    {
      quote: "Cậu ấy sửa tracking trước khi tiêu đồng nào. Lần đầu số quảng cáo khớp với số kế toán.",
      name: "Hà Minh Châu", role: "COO, Sữa Hạt An Nhiên"
    }
  ],

  contact: {
    headline: "Ngân sách của bạn đang chảy đi đâu?",
    message: "Gửi tôi quyền xem tài khoản quảng cáo. 48 giờ sau bạn có bản audit, miễn phí.",
    email: "nghia.doan@example.com",
    phone: "0900 000 000",
    links: [
      { label: "Zalo", url: "#", handle: "0900 000 000" },
      { label: "LinkedIn", url: "#", handle: "/in/doantrongnghia" },
      { label: "TikTok", url: "#", handle: "@nghia.chayads" }
    ]
  }
};
