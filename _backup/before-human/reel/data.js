/* Nội dung demo, nhân vật hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Template "reel" dùng schema chung (templates/SCHEMA.md). Template hiện tối đa:
   4 số liệu, 8 kỹ năng, 6 dự án, 4 kinh nghiệm, 3 nhận xét.

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.showreel       Đường dẫn video showreel (.mp4/.webm). Có thì khung đầu trang phát
                          <video> thật; thiếu thì phát các khung hình của dự án (images).
   profile.showreelPoster Ảnh chờ cho video showreel                         (thiếu: ảnh bìa dự án đầu)
   profile.reelLength     Độ dài showreel in trên thanh thời gian, "00:02:30:00" (thiếu: 00:02:00:00)
   profile.specs          ["4K", "25p", "Rec.709"] chip kỹ thuật dưới màn hình (thiếu: ẩn)

   clients                ["Tên khách hàng", …] dải "đã dựng cho" chạy ngang     (thiếu: ẩn)

   services               [{ track: "V1", title, text }] 2–4 dịch vụ, mỗi dịch vụ một "track"
                          trong bảng dựng                                          (thiếu: ẩn mục)

   grade                  Khung so sánh màu trước/sau, có thanh kéo              (thiếu: ẩn khung)
     .image               ảnh đã chỉnh màu
     .before?             ảnh thô (LOG). Thiếu: tự giả lập bằng bộ lọc CSS
     .beforeLabel?        nhãn bên trái  (mặc định "LOG")
     .afterLabel?         nhãn bên phải  (mặc định "Grade")

   projects[]             .images   3–6 khung hình theo thứ tự; rê chuột ngang trên thẻ để tua.
                                    Thiếu: dùng .cover (không tua)
                          .client   tên khách hàng                              (thiếu: ẩn)
                          .duration độ dài phim "00:00:30"                       (thiếu: ẩn)
                          .shots    tên từng khung, cùng thứ tự với images       (thiếu: "Shot 01"…)

   contact.headline       Tiêu đề lớn ở cuối trang; phần sau dấu "|" in màu đỏ  (thiếu: "Bắt đầu|một dự án")

   experience[]           .tcIn / .tcOut   nhãn mốc vào/ra kiểu EDL                (thiếu: dùng period)
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Quách Hữu Tài · Video Editor & Colorist",
    description: "Portfolio của Quách Hữu Tài, dựng phim và chỉnh màu cho TVC, MV và phim tài liệu tại TP. Hồ Chí Minh."
  },

  profile: {
    name: "Quách Hữu Tài",
    shortName: "Tài",
    role: "Video Editor & Colorist",
    tagline: "Tôi dựng nhịp và chỉnh màu cho TVC, MV và phim tài liệu. Cắt đúng khoảnh khắc, giữ đúng cảm xúc.",
    bio: [
      "Chín năm ngồi trước bàn dựng, tôi tin một cú cắt đúng lúc đáng giá hơn mười hiệu ứng.",
      "Tôi nhận phim từ khâu sắp xếp footage đến bản màu cuối, làm việc trực tiếp với đạo diễn và agency.",
      "Ngoài giờ, tôi chụp phim 35mm và dạy lớp chỉnh màu cuối tuần."
    ],
    location: "Quận 3, TP. Hồ Chí Minh",
    availability: "Nhận dự án từ 01/2027",
    avatar: "img/avatar.svg",
    reelLength: "00:02:30:00",
    specs: ["4K DCI", "25p", "Rec.709 / P3"],
    showreel: "",
    showreelPoster: ""
  },

  stats: [
    { value: "9", label: "năm dựng và chỉnh màu" },
    { value: "140+", label: "TVC, MV đã bàn giao" },
    { value: "38", label: "thương hiệu đồng hành" },
    { value: "4", label: "phim vào liên hoan" }
  ],

  clients: ["Cà phê Mộc Sương", "Tơ Chiều", "Lam Phong Motor", "Sen Pay", "Gạo Ba Miền", "Bia Sông Hàn", "Vân Khê Music", "Hãng phim Bến Nghé"],

  services: [
    { track: "V1", title: "Dựng phim", text: "Từ footage thô đến bản dựng chốt: nhịp, cấu trúc, phiên bản 6s, 15s, 30s." },
    { track: "V2", title: "Chỉnh màu", text: "Look riêng cho thương hiệu, khớp màu giữa các máy quay, bàn giao Rec.709 và HDR." },
    { track: "A1", title: "Hoàn thiện", text: "Phụ đề, xuất bản theo chuẩn đài và nền tảng, lưu trữ dự án gọn gàng." }
  ],

  grade: {
    image: "img/p1-1.svg",
    beforeLabel: "LOG",
    afterLabel: "Grade"
  },

  skills: [
    { group: "Dựng", items: ["DaVinci Resolve", "Premiere Pro", "Avid Media Composer"] },
    { group: "Màu", items: ["Color grading", "ACES / HDR"] },
    { group: "Khác", items: ["After Effects", "Fairlight", "Frame.io"] }
  ],

  experience: [
    {
      company: "Tự do", role: "Editor & Colorist", period: "2022 – nay", location: "TP. HCM",
      summary: "Dựng và chỉnh màu cho agency, hãng phim và nghệ sĩ độc lập.",
      tcIn: "2022", tcOut: "nay"
    },
    {
      company: "Hậu kỳ Bến Nghé", role: "Senior Colorist", period: "2019 – 2022", location: "TP. HCM",
      summary: "Phụ trách màu cho hơn 60 TVC, dựng phòng grade thứ hai của studio.",
      tcIn: "2019", tcOut: "2022"
    },
    {
      company: "Agency Gió Nam", role: "Video Editor", period: "2017 – 2019", location: "TP. HCM",
      summary: "Dựng TVC và nội dung mạng xã hội cho nhóm khách hàng đồ uống.",
      tcIn: "2017", tcOut: "2019"
    },
    {
      company: "Studio Mắt Cá", role: "Assistant Editor", period: "2016 – 2017", location: "Đà Nẵng",
      summary: "Đồng bộ âm thanh, sắp xếp footage và xuất bản cho phim tài liệu.",
      tcIn: "2016", tcOut: "2017"
    }
  ],

  education: [
    { school: "Học viện Điện ảnh Phương Nam", degree: "Cử nhân Dựng phim", period: "2012 – 2016" }
  ],

  projects: [
    {
      title: "Sáng nay uống gì?", slug: "moc-suong", category: "TVC", year: "2026",
      client: "Cà phê Mộc Sương", role: "Dựng & màu", duration: "00:00:30",
      summary: "Ba buổi sáng, ba ly cà phê, một nhịp dựng chậm như giọt phin.",
      result: { value: "4,1 tr", label: "lượt xem tuần đầu" },
      tags: ["TVC", "Grade ấm"],
      cover: "img/p1-1.svg",
      images: ["img/p1-1.svg", "img/p1-2.svg", "img/p1-3.svg", "img/p1-4.svg"],
      shots: ["Phin nhỏ giọt", "Cửa sổ sáng", "Quán vỉa hè", "Packshot"],
      link: "#"
    },
    {
      title: "Đèn Đường", slug: "den-duong", category: "MV", year: "2026",
      client: "Vân Khê Music", role: "Dựng & màu", duration: "00:03:42",
      summary: "MV một đêm mưa, màu neon hồng và xanh, cắt theo từng nhịp trống.",
      result: { value: "#3", label: "thịnh hành âm nhạc" },
      tags: ["MV", "Neon"],
      cover: "img/p2-1.svg",
      images: ["img/p2-1.svg", "img/p2-2.svg", "img/p2-3.svg", "img/p2-4.svg"],
      shots: ["Dưới đèn", "Phố neon", "Nghiêng mặt", "Sân thượng"],
      link: "#"
    },
    {
      title: "Mùa nước nổi", slug: "mua-nuoc-noi", category: "Phim tài liệu", year: "2025",
      client: "Hãng phim Bến Nghé", role: "Colorist", duration: "00:24:10",
      summary: "Bốn tháng ở Đồng Tháp, giữ màu tự nhiên của nắng sớm và phù sa.",
      result: { value: "2", label: "giải liên hoan phim" },
      tags: ["Tài liệu", "Màu tự nhiên"],
      cover: "img/p3-1.svg",
      images: ["img/p3-1.svg", "img/p3-2.svg", "img/p3-3.svg", "img/p3-4.svg"],
      shots: ["Bình minh", "Quăng lưới", "Chợ nổi", "Ruộng nước"],
      link: "#"
    },
    {
      title: "Gió qua đồi cát", slug: "to-chieu", category: "Brand film", year: "2025",
      client: "Tơ Chiều", role: "Dựng & màu", duration: "00:01:15",
      summary: "Bộ sưu tập lụa quay ở Mũi Né, màu đào nhạt và bóng đổ dài.",
      result: { value: "+62%", label: "đơn hàng online" },
      tags: ["Thời trang", "Pastel"],
      cover: "img/p4-1.svg",
      images: ["img/p4-1.svg", "img/p4-2.svg", "img/p4-3.svg", "img/p4-4.svg"],
      shots: ["Đồi cát", "Nếp lụa", "Toàn cảnh", "Logo"],
      link: "#"
    },
    {
      title: "Chuyến xe cuối", slug: "chuyen-xe-cuoi", category: "Phim ngắn", year: "2024",
      client: "Nhóm làm phim Ga Đêm", role: "Dựng & màu", duration: "00:14:30",
      summary: "Một tài xế, một hành khách, chuyến buýt đêm cuối cùng của tuyến 19.",
      result: { value: "LHP", label: "tuyển chọn chính thức" },
      tags: ["Phim ngắn", "Sodium"],
      cover: "img/p5-1.svg",
      images: ["img/p5-1.svg", "img/p5-2.svg", "img/p5-3.svg", "img/p5-4.svg"],
      shots: ["Trong xe", "Tài xế", "Trạm mưa", "Tựa phim"],
      link: "#"
    }
  ],

  testimonials: [
    { quote: "Tài cắt bớt đúng hai giây mà cả TVC thở khác hẳn.", name: "Lê Hoàng Vũ", role: "Đạo diễn, Gió Nam" },
    { quote: "Màu da đẹp, đêm vẫn có chiều sâu. Duyệt một lần là xong.", name: "Trịnh Vân Khê", role: "Ca sĩ" },
    { quote: "Bàn giao đúng hẹn, file nào cũng đặt tên rõ ràng.", name: "Phan Ngọc Hân", role: "Producer, Bến Nghé" }
  ],

  contact: {
    email: "tai.quach@example.com",
    phone: "0900 000 000",
    headline: "Gửi footage,|tôi lo phần còn lại.",
    message: "Có footage đang chờ dựng? Gửi brief, tôi trả lời trong 24 giờ.",
    links: [
      { label: "Vimeo", url: "#", handle: "/taiquach" },
      { label: "Instagram", url: "#", handle: "@tai.grade" },
      { label: "Behance", url: "#", handle: "/taiquach" },
      { label: "LinkedIn", url: "#", handle: "/in/taiquach" }
    ]
  }
};
