/* Nội dung demo, nhân vật hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.
   Ảnh trong img/photo/ là ảnh Unsplash dùng làm mẫu (nguồn ở img/photo/CREDITS.md);
   ảnh thật của khách sẽ thay vào cùng các đường dẫn này.

   Template "reel" dùng schema chung (docs/SCHEMA.md). Template hiện tối đa:
   2 số liệu (in thành một dòng chú thích), 8 kỹ năng, 6 dự án, 4 kinh nghiệm, 3 nhận xét.

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.photo          Ảnh chân dung thật, khung dọc 4:5          (thiếu: profile.avatar, rồi chữ cái đầu tên)
   profile.photoAlt       Mô tả ảnh chân dung                         (thiếu: "Chân dung <tên>")
   profile.photoCaption   Chú thích dưới ảnh chân dung                (thiếu: ẩn)
   profile.showreel       Đường dẫn video showreel (.mp4/.webm). Có thì khung đầu trang phát
                          <video> thật; thiếu thì phát các khung hình của dự án (images).
   profile.showreelPoster Ảnh chờ cho video showreel                         (thiếu: ảnh bìa dự án đầu)
   profile.reelLength     Độ dài showreel in trên thanh thời gian, "00:02:30:00" (thiếu: 00:02:00:00)
   profile.specs          ["4K", "25p", "Rec.709"] chip kỹ thuật trên màn hình (thiếu: ẩn)

   clients                ["Tên khách hàng", …] dải "đã dựng cho" chạy ngang     (thiếu: ẩn)

   services               [{ track: "V1", title, text }] 2–4 dịch vụ, mỗi dịch vụ một "track"
                          trong bảng dựng                                          (thiếu: ẩn mục)

   grade                  Khung so sánh màu trước/sau, có thanh kéo              (thiếu: ẩn khung)
     .image               ảnh đã chỉnh màu
     .before?             ảnh thô (LOG). Thiếu: tự giả lập bằng bộ lọc CSS
     .beforeLabel?        nhãn bên trái  (mặc định "LOG")
     .afterLabel?         nhãn bên phải  (mặc định "Grade")
     .caption?            chú thích khung hình: nơi quay, phim, năm

   projects[]             .images   3–6 khung hình 16:9 theo thứ tự; rê chuột ngang trên thẻ để tua.
                                    Có thể là nhiều cắt cúp của cùng một ảnh. Thiếu: dùng .cover (không tua)
                          .client   tên khách hàng                              (thiếu: ẩn)
                          .place    nơi quay, in trên màn hình và thẻ dự án      (thiếu: ẩn)
                          .duration độ dài phim "00:00:30"                       (thiếu: ẩn)
                          .shots    tên từng khung, cùng thứ tự với images       (thiếu: "Shot 01"…)

   contact.headline       Tiêu đề lớn ở cuối trang; phần sau dấu "|" in màu đỏ  (thiếu: "Bắt đầu|một dự án")
   contact.photo          Ảnh nền mờ tối cho phần liên hệ (ví dụ ảnh hậu trường) (thiếu: nền trơn)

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
    photo: "img/photo/portrait.jpg",
    photoAlt: "Quách Hữu Tài đeo tai nghe, nghiêng người dựng phim trước màn hình",
    photoCaption: "Phòng dựng ở Quận 3, tháng 10/2026",
    reelLength: "00:02:30:00",
    specs: ["4K DCI", "25p", "Rec.709 / P3"],
    showreel: "",
    showreelPoster: ""
  },

  stats: [
    { value: "9", label: "năm dựng và chỉnh màu" },
    { value: "4", label: "phim được chọn vào liên hoan" }
  ],

  clients: ["Hãng phim Bến Nghé", "Vân Khê Music", "Gạo Ba Miền", "Nhà hát Sông Lam", "Cà phê Mộc Sương", "Tơ Chiều", "Sen Pay", "Nhóm làm phim Ga Đêm"],

  services: [
    { track: "V1", title: "Dựng phim", text: "Từ footage thô đến bản dựng chốt: nhịp, cấu trúc, phiên bản 6s, 15s, 30s." },
    { track: "V2", title: "Chỉnh màu", text: "Look riêng cho thương hiệu, khớp màu giữa các máy quay, bàn giao Rec.709 và HDR." },
    { track: "A1", title: "Hoàn thiện", text: "Phụ đề, xuất bản theo chuẩn đài và nền tảng, lưu trữ dự án gọn gàng." }
  ],

  grade: {
    image: "img/photo/grade.jpg",
    beforeLabel: "LOG",
    afterLabel: "Grade",
    caption: "Vịnh Hạ Long, 2025. Bản màu cho phim tài liệu Người giữ vịnh"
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
      title: "Rừng dừa Bảy Mẫu", slug: "rung-dua-bay-mau", category: "Phim tài liệu", year: "2026",
      client: "Hãng phim Bến Nghé", role: "Colorist", place: "Cẩm Thanh, Hội An", duration: "00:24:10",
      summary: "Ba tuần theo những người chèo thúng chai. Tôi giữ màu nước đục phù sa và nắng chiều xiên qua lá dừa.",
      result: { value: "2", label: "giải liên hoan phim" },
      tags: ["Tài liệu", "Màu tự nhiên"],
      cover: "img/photo/p1-1.jpg",
      images: ["img/photo/p1-1.jpg", "img/photo/p1-2.jpg", "img/photo/p1-3.jpg"],
      shots: ["Toàn cảnh rạch", "Thúng chai", "Hàng dừa nước"],
      link: "#"
    },
    {
      title: "Quán khuya", slug: "quan-khuya", category: "MV", year: "2026",
      client: "Vân Khê Music", role: "Dựng & màu", place: "Hoàn Kiếm, Hà Nội", duration: "00:03:42",
      summary: "Quay một đêm ở góc phố có hàng rào tôn. Đèn đường hắt tím, tôi cắt theo tràng cười thay vì theo nhịp trống.",
      result: { value: "#3", label: "thịnh hành âm nhạc" },
      tags: ["MV", "Đêm"],
      cover: "img/photo/p2-1.jpg",
      images: ["img/photo/p2-1.jpg", "img/photo/p2-2.jpg", "img/photo/p2-3.jpg", "img/photo/p2-4.jpg"],
      shots: ["Góc phố", "Câu chuyện", "Ông Tư", "Người đến muộn"],
      link: "#"
    },
    {
      title: "Thợ quạt", slug: "tho-quat", category: "Phim ngắn", year: "2025",
      client: "Nhóm làm phim Ga Đêm", role: "Dựng & màu", place: "Phố cổ Hà Nội", duration: "00:14:30",
      summary: "Người sửa quạt cuối cùng trên phố, mùa hè trước khi tiệm đóng cửa. Cả phim chỉ có một nguồn sáng là ngọn đèn bàn.",
      result: { value: "LHP", label: "tuyển chọn chính thức" },
      tags: ["Phim ngắn", "Low-key"],
      cover: "img/photo/p3-1.jpg",
      images: ["img/photo/p3-1.jpg", "img/photo/p3-2.jpg", "img/photo/p3-3.jpg"],
      shots: ["Vỉa hè", "Đôi tay", "Kệ quạt cũ"],
      link: "#"
    },
    {
      title: "Một mùa lúa", slug: "mot-mua-lua", category: "Brand film", year: "2025",
      client: "Gạo Ba Miền", role: "Dựng & màu", place: "Mai Châu, Hoà Bình", duration: "00:01:15",
      summary: "Phim thương hiệu quay từ lúc cấy đến lúc gặt. Màu mạ non được kéo ấm lên để nắng sớm dẫn mắt người xem.",
      result: { value: "+62%", label: "đơn hàng online quý đó" },
      tags: ["Thương hiệu", "Nắng sớm"],
      cover: "img/photo/p4-1.jpg",
      images: ["img/photo/p4-1.jpg", "img/photo/p4-2.jpg", "img/photo/p4-3.jpg"],
      shots: ["Rặng tre", "Ruộng mạ", "Đồi xa"],
      link: "#"
    },
    {
      title: "Làng tôi năm ấy", slug: "lang-toi-nam-ay", category: "Ghi hình sân khấu", year: "2024",
      client: "Nhà hát Sông Lam", role: "Dựng đa máy", place: "Vinh, Nghệ An", duration: "00:52:00",
      summary: "Vở kịch thực cảnh ghi bằng năm máy quay. Bốn ngày dựng đa máy, giữ nhịp diễn mà không cắt ngang lời thoại.",
      result: { value: "5", label: "máy quay, dựng trong 4 ngày" },
      tags: ["Sân khấu", "Đa máy"],
      cover: "img/photo/p5-1.jpg",
      images: ["img/photo/p5-1.jpg", "img/photo/p5-2.jpg", "img/photo/p5-3.jpg", "img/photo/p5-4.jpg"],
      shots: ["Sân đình", "Toán lính", "Dân làng", "Mũ cối"],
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
    photo: "img/photo/set-night.jpg",
    message: "Có footage đang chờ dựng? Gửi brief, tôi trả lời trong 24 giờ.",
    links: [
      { label: "Vimeo", url: "#", handle: "/taiquach" },
      { label: "Instagram", url: "#", handle: "@tai.grade" },
      { label: "Behance", url: "#", handle: "/taiquach" },
      { label: "LinkedIn", url: "#", handle: "/in/taiquach" }
    ]
  }
};
