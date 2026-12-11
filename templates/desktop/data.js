/* =========================================================
   NỘI DUNG PORTFOLIO — chỉ cần sửa file này.
   Toàn bộ là dữ liệu giả lập cho bản demo (nhân vật hư cấu).
   Trường tuỳ chọn mới:
   - profile.photo: ảnh chân dung thật (ưu tiên), rồi tới profile.avatar,
     không có thì hiện chữ cái đầu tên.
   - desktop.wallpaper / desktop.wallpaperCaption: ảnh hình nền desktop
     và chú thích nhỏ. Không có ảnh thì desktop là nền xanh trơn.
   Ảnh trong img/photo/ lấy từ Unsplash (xem img/photo/CREDITS.md);
   khi giao cho khách, thay bằng ảnh của chính họ.
   ========================================================= */
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Nguyễn Hoàng Nam · Creative Developer",
    description: "Portfolio của Nguyễn Hoàng Nam: creative developer và motion designer, làm web chuyển động, 3D trên trình duyệt và tác phẩm sắp đặt tương tác."
  },

  profile: {
    name: "Nguyễn Hoàng Nam",
    shortName: "Nam",
    role: "Creative Developer / Motion Designer",
    tagline: "Mình viết code để mọi thứ trên màn hình biết thở, biết nảy và biết phản hồi khi bạn chạm vào.",
    bio: [
      "Mình là Nam, bảy năm làm việc ở chỗ giao nhau giữa thiết kế chuyển động và lập trình. Mình bắt đầu từ After Effects, rồi tò mò viết thử một đoạn canvas, và từ đó không quay lại được nữa.",
      "Hiện mình dẫn dắt mảng creative tech ở một studio nhỏ tại TP.HCM: làm website MV tương tác, bộ cấu hình sản phẩm 3D chạy thẳng trên trình duyệt, filter AR cho chiến dịch Tết và cả những sắp đặt ánh sáng cho lễ hội.",
      "Mình thích những dự án có một khoảnh khắc khiến người xem bật cười hoặc nín thở. Ngoài giờ, mình vẽ generative art từ dữ liệu dòng chảy sông Mê Kông và sửa mấy cái máy chơi game cũ."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Nhận dự án freelance từ 01/2027",
    photo: "img/photo/portrait.jpg",
    cv: "#"
  },

  stats: [
    { value: "46", label: "dự án đã lên sóng từ 2018" },
    { value: "9", label: "giải thưởng sáng tạo" }
  ],

  skills: [
    { group: "Chuyển động", items: ["GSAP", "After Effects", "Lottie", "Rive", "Nguyên lý hoạt hình 2D"] },
    { group: "3D & WebGL", items: ["Three.js", "React Three Fiber", "GLSL shader", "Blender", "Tối ưu glTF"] },
    { group: "Tương tác & sắp đặt", items: ["TouchDesigner", "Arduino", "Camera chiều sâu", "Lập bản đồ chiếu (projection mapping)", "Âm thanh Web Audio"] },
    { group: "Front-end", items: ["TypeScript", "Vue / Nuxt", "Canvas 2D", "Hiệu năng 60fps", "Trợ năng chuyển động"] }
  ],

  experience: [
    {
      company: "Chuyển Động Lab",
      role: "Lead Creative Developer",
      period: "03/2023 – nay",
      location: "TP. Hồ Chí Minh",
      summary: "Dẫn dắt nhóm 5 người làm các trải nghiệm web tương tác và sắp đặt cho thương hiệu âm nhạc, đồ uống và lễ hội.",
      highlights: [
        "Xây bộ thư viện chuyển động nội bộ, rút thời gian dựng prototype từ 2 tuần xuống 4 ngày",
        "Đưa quy trình kiểm tra hiệu năng vào mọi dự án WebGL, giữ 60fps trên điện thoại tầm trung",
        "Đồng chủ trì 3 sắp đặt ánh sáng cho lễ hội với tổng cộng hơn 100.000 lượt khách"
      ],
      tags: ["Three.js", "TouchDesigner", "GSAP"]
    },
    {
      company: "Ô Cửa Digital",
      role: "Motion Designer & Front-end Developer",
      period: "06/2020 – 02/2023",
      location: "TP. Hồ Chí Minh",
      summary: "Làm cầu nối giữa đội thiết kế và đội kỹ thuật: biến storyboard thành website chuyển động chạy mượt trên mọi thiết bị.",
      highlights: [
        "Thực hiện 20+ landing page chiến dịch cho các nhãn hàng tiêu dùng",
        "Chuyển toàn bộ animation từ GIF sang Lottie, giảm 70% dung lượng trang",
        "Hướng dẫn 4 bạn thực tập sinh về nguyên lý chuyển động trên web"
      ],
      tags: ["Lottie", "Vue", "After Effects"]
    },
    {
      company: "Gió Studio",
      role: "Junior Motion Designer",
      period: "08/2018 – 05/2020",
      location: "Hà Nội",
      summary: "Làm phim hoạt hình ngắn, motion graphic quảng cáo và intro cho các kênh âm nhạc độc lập.",
      highlights: [
        "Hoạt hình hoá 12 MV lyric cho nghệ sĩ indie",
        "Lần đầu viết script tự động hoá After Effects, tiết kiệm cho đội 6 giờ mỗi tuần"
      ],
      tags: ["After Effects", "Cinema 4D", "Illustrator"]
    }
  ],

  education: [
    { school: "Đại học Kiến trúc TP.HCM", degree: "Cử nhân Thiết kế Đồ hoạ", period: "2014 – 2018", note: "Đồ án tốt nghiệp: poster chuyển động theo nhịp tim người xem" }
  ],

  projects: [
    {
      title: "Sóng Ngầm",
      slug: "song-ngam",
      category: "Website MV tương tác",
      year: "2025",
      role: "Creative Developer chính",
      summary: "Một MV mà người xem tự điều khiển: kéo chuột để khuấy sóng âm, mỗi người nhận một phiên bản hình ảnh khác nhau.",
      problem: "Ban nhạc Bầu Trời Mỏng muốn ra mắt single mới mà không chỉ là thêm một video trên nền tảng chia sẻ, nơi mọi thứ trôi qua trong vài giây.",
      idea: "Biến bài hát thành một mặt nước. Âm bass tạo sóng, giọng hát làm sáng mặt nước, còn con trỏ của người xem là một viên sỏi thả xuống.",
      result: { value: "2,1M", label: "lượt trải nghiệm trong 10 ngày đầu" },
      tags: ["WebGL", "Web Audio", "GLSL"],
      steps: [
        "Phân tích bài hát thành 4 dải tần, xuất dữ liệu ra file JSON nhẹ",
        "Viết shader mặt nước phản hồi theo từng dải tần và vị trí con trỏ",
        "Thêm chế độ \"chụp khoảnh khắc\" để người xem lưu ảnh và chia sẻ",
        "Tối ưu cho điện thoại: giảm độ phân giải lưới khi pin yếu"
      ],
      cover: "img/photo/song-ngam.jpg",
      images: ["img/photo/song-ngam-2.jpg"],
      link: "#"
    },
    {
      title: "Vèo Bikes 3D Configurator",
      slug: "veo-bikes",
      category: "WebGL product configurator",
      year: "2024",
      role: "3D & Front-end Lead",
      summary: "Bộ cấu hình xe đạp 3D chạy trên trình duyệt: đổi màu khung, bánh, yên và xem giá cập nhật ngay.",
      problem: "Khách hàng phải đến cửa hàng mới hình dung được chiếc xe tự phối, nên tỉ lệ đặt hàng online rất thấp.",
      idea: "Một phòng trưng bày ảo xoay 360 độ, ánh sáng studio thật, mỗi lựa chọn đều có chuyển động nhỏ xác nhận.",
      result: { value: "+42%", label: "tỉ lệ thêm vào giỏ hàng" },
      tags: ["Three.js", "glTF", "Vue"],
      steps: [
        "Tối ưu mô hình từ 2,4 triệu xuống 180 nghìn tam giác mà vẫn giữ chi tiết",
        "Dựng hệ vật liệu PBR với 14 màu sơn và 3 kiểu hoàn thiện",
        "Đồng bộ lựa chọn với giỏ hàng và giá theo thời gian thực",
        "Thêm chế độ chụp ảnh xe để khách gửi cho bạn bè"
      ],
      cover: "img/photo/veo-bikes.jpg",
      images: ["img/photo/veo-bikes-2.jpg"],
      link: "#"
    },
    {
      title: "Phù Sa",
      slug: "phu-sa",
      category: "Generative art",
      year: "2024",
      role: "Nghệ sĩ & lập trình",
      summary: "Bộ 64 tác phẩm generative vẽ từ dữ liệu dòng chảy sông Mê Kông qua 12 tháng.",
      problem: "Dữ liệu thuỷ văn rất giàu câu chuyện nhưng gần như không ai ngoài giới chuyên môn đọc được.",
      idea: "Mỗi tháng là một bảng màu, mỗi trạm đo là một dòng chảy. Người xem nhìn thấy mùa nước nổi bằng mắt thay vì bằng con số.",
      result: { value: "64/64", label: "bản in giới hạn có chủ trong đêm khai mạc" },
      tags: ["Canvas 2D", "Flow field", "Dữ liệu mở"],
      steps: [
        "Làm sạch dữ liệu đo từ 9 trạm thuỷ văn",
        "Xây thuật toán flow field điều khiển bởi lưu lượng và độ đục",
        "In giclée khổ A2 và trưng bày tại một không gian nghệ thuật ở Cần Thơ"
      ],
      cover: "img/photo/phu-sa.jpg",
      link: "#"
    },
    {
      title: "Lân Mây",
      slug: "lan-may",
      category: "Chiến dịch filter AR",
      year: "2025",
      role: "AR Developer & Motion",
      summary: "Filter AR Tết cho thương hiệu trà sữa Trà Mây: nháy mắt để con lân trên đầu bạn múa và rải lộc.",
      problem: "Thương hiệu cần một hoạt động Tết khiến khách tự nguyện chia sẻ, thay vì thêm một banner giảm giá.",
      idea: "Đội đầu lân lên đầu người dùng. Mỗi cái nháy mắt là một nhịp trống, đủ 5 nhịp thì lân phun ra một mã ưu đãi.",
      result: { value: "3,8M", label: "lượt dùng filter trong mùa Tết" },
      tags: ["AR", "Face tracking", "Blender"],
      steps: [
        "Thiết kế đầu lân low-poly, nhẹ dưới 4MB",
        "Dựng logic nhận diện nháy mắt và chuỗi chuyển động múa",
        "Kết nối mã ưu đãi với hệ thống của cửa hàng",
        "Thử nghiệm với 30 người dùng ở nhiều điều kiện ánh sáng"
      ],
      cover: "img/photo/lan-may.jpg",
      images: ["img/photo/lan-may-2.jpg"],
      link: "#"
    },
    {
      title: "Rừng Âm Thanh",
      slug: "rung-am-thanh",
      category: "Sắp đặt lễ hội",
      year: "2023",
      role: "Đồng tác giả & kỹ thuật tương tác",
      summary: "120 cột đèn phản hồi bước chân: đi qua đâu, ánh sáng và tiếng chuông gió lan ra đến đó.",
      problem: "Ban tổ chức lễ hội ánh sáng cần một tác phẩm mà gia đình, trẻ em và người cao tuổi đều chơi được mà không cần hướng dẫn.",
      idea: "Một khu rừng phát sáng. Không có nút bấm, không có màn hình, chỉ cần bước đi là tác phẩm trả lời.",
      result: { value: "48.000", label: "lượt khách trong 5 đêm" },
      tags: ["TouchDesigner", "Arduino", "Cảm biến"],
      steps: [
        "Phác thảo bố cục và thử nghiệm mô hình tỉ lệ 1:20",
        "Lắp cảm biến áp lực dưới sàn, gom tín hiệu về TouchDesigner",
        "Soạn 3 bảng âm thanh theo giờ trong đêm",
        "Vận hành, theo dõi và bảo trì suốt 5 đêm lễ hội"
      ],
      cover: "img/photo/rung-am-thanh.jpg",
      images: ["img/photo/rung-am-thanh-2.jpg"],
      link: "#"
    }
  ],

  awards: [
    { title: "Giải Vàng hạng mục Web tương tác", issuer: "Vietnam Digital Craft", year: "2025" },
    { title: "Tác phẩm sắp đặt được yêu thích nhất", issuer: "Lễ hội Ánh sáng Đêm Trắng", year: "2023" },
    { title: "Top 10 Young Creatives", issuer: "Tạp chí Bản Vẽ", year: "2023" }
  ],

  testimonials: [
    { quote: "Nam hiểu cảm giác của bài hát trước khi hiểu yêu cầu kỹ thuật. Website MV chạy mượt đến mức fan tưởng là video.", name: "Lê Thu Hà", role: "Quản lý, ban nhạc Bầu Trời Mỏng" },
    { quote: "Bộ configurator ra mắt đúng hạn, nhẹ hơn dự kiến và đội bán hàng dùng nó như một công cụ tư vấn hằng ngày.", name: "Phạm Quốc Vinh", role: "Giám đốc sản phẩm, Vèo Bikes" },
    { quote: "Làm việc với Nam rất yên tâm: có prototype sớm, nói rõ cái gì làm được và luôn có một ý tưởng nhỏ khiến mọi người bất ngờ.", name: "Trần Mỹ Linh", role: "Creative Director, Ô Cửa Digital" }
  ],

  contact: {
    email: "nam.hoang@example.com",
    phone: "0900 000 000",
    message: "Bạn có một ý tưởng cần chuyển động? Gửi mình vài dòng, mình trả lời trong vòng 48 giờ.",
    links: [
      { label: "GitHub", url: "#", handle: "@namhoang.dev" },
      { label: "Behance", url: "#", handle: "@namhoang" },
      { label: "Vimeo", url: "#", handle: "/namhoang" },
      { label: "Instagram", url: "#", handle: "@nam.chuyendong" }
    ]
  },

  /* ---- Tuỳ chọn riêng của mẫu "desktop" (có thể xoá) ---- */
  desktop: {
    osName: "NamOS 98",
    wallpaper: "img/photo/wallpaper.jpg",
    wallpaperCaption: "Giờ tan tầm ở Quận 1, Sài Gòn",
    bootLines: [
      "Đang nạp keyframe...",
      "Đang làm mềm đường cong easing...",
      "Đang kiểm tra 60 khung hình mỗi giây...",
      "Sẵn sàng."
    ],
    trash: [
      { name: "logo-v37-final-final-THAT-SU.ai", size: "12 MB", note: "Bản 38 mới là bản cuối" },
      { name: "animation-chay-tren-IE6.js", size: "4 KB", note: "Không ai cần nữa, may quá" },
      { name: "deadline-thu-sau.ics", size: "1 KB", note: "Đã cố xoá, nó vẫn quay lại" },
      { name: "y-tuong-luc-3-gio-sang.txt", size: "2 KB", note: "\"Cho con mèo bay quanh trang chủ?\"" }
    ],
    trashJoke: "Không thể dọn thùng rác: các tệp này vẫn đang được dùng bởi tiến trình hoai_niem.exe."
  }
};
