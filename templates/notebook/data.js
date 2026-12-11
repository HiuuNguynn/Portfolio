/*
  Nội dung của template "notebook" (sổ bullet journal).
  Sửa mọi thứ ở đây, index.html chỉ đọc từ window.PORTFOLIO.

  Riêng template này hỗ trợ một ký hiệu nhỏ trong profile.tagline và projects[].summary:
  bọc cụm từ bằng ==…== để vẽ nét bút highlight phía sau, ví dụ "==dừng lướt==".
  Bỏ dấu == đi thì chữ hiển thị bình thường.

  Ô "tracker" ở chương Kỹ năng tự đánh dấu khi một skill trong skills[].items
  trùng (không phân biệt hoa thường) với một tag trong projects[].tags.

  Ảnh trong img/photo/ là ảnh demo từ Unsplash (xem img/photo/CREDITS.md).
  Khi dùng thật, thay bằng ảnh của chính khách hàng. Các trường ảnh (đều không bắt buộc):
    profile.photo         Ảnh chân dung thật, dán như ảnh polaroid ở trang đầu. Nên dọc 4:5.
                          Thiếu thì dùng profile.avatar, thiếu nữa thì hiện chữ cái đầu của tên.
    profile.photoAlt      Mô tả ảnh chân dung cho trình đọc màn hình   (thiếu: "Chân dung " + tên)
    profile.photoCaption  Dòng viết tay dưới ảnh polaroid, ví dụ nơi chụp và năm
    profile.photos        Tối đa 3 ảnh đời thường dán vào trang phải: [{ src, alt, caption }].
                          Ảnh thứ hai nên dọc 4:5, hai ảnh còn lại ngang 4:3.
    projects[].cover      Ảnh dự án, khung ngang 3:2.  projects[].coverAlt: mô tả ảnh.
  stats chỉ hiện 2 con số đầu tiên, nên viết nhãn có bối cảnh (năm, tên dự án).
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Lê Thu Hà · Content Creator & Copywriter",
    description: "Sổ tay làm nghề của Lê Thu Hà: copywriter và content creator, 2 năm ở agency, đang nhận dự án freelance cho mỹ phẩm, F&B và giáo dục."
  },

  profile: {
    name: "Lê Thu Hà",
    shortName: "Hà",
    role: "Content Creator & Copywriter",
    tagline: "Mình viết những câu chữ khiến người ta ==dừng lướt, đọc hết và bấm mua==, cho thương hiệu mỹ phẩm, F&B và giáo dục.",
    bio: [
      "Hai năm ở Lumen Creative dạy mình rằng một caption hay bắt đầu từ việc ngồi đọc bình luận của khách, không phải từ việc ngồi chờ cảm hứng. Mình đã viết cho hơn 12 thương hiệu, từ kịch bản TikTok 30 giây đến bộ brand voice dày 48 trang.",
      "Từ giữa 2025 mình làm tự do. Mỗi dự án đều bắt đầu trong một cuốn sổ như thế này: ghi đề bài, gạch ý tưởng, rồi mới mở máy viết. Ngoài giờ, mình làm podcast về chữ nghĩa và dạy viết cho các bạn sinh viên."
    ],
    location: "Hà Nội",
    availability: "Nhận dự án freelance từ 01/2027",
    photo: "img/photo/ha-portrait.jpg",
    photoAlt: "Lê Thu Hà cười, tay chống cằm, ngồi cạnh cửa sổ một quán cà phê",
    photoCaption: "Hà, quán quen ở Ngọc Hà, 2026",
    photos: [
      { src: "img/photo/desk-cafe.jpg", alt: "Quán cà phê tường vàng phủ dây leo ở Hội An, chiếc xe đạp đỏ dựng trước cửa", caption: "Hội An, 03/2026: viết nháp Giọng Gác ở đây" },
      { src: "img/photo/desk-phone.jpg", alt: "Tay cầm điện thoại, màn hình đang khung một góc quán cà phê để quay", caption: "quay thử cảnh mở đầu" },
      { src: "img/photo/desk-writing.jpg", alt: "Bàn tay viết vào cuốn sổ kế hoạch bên tách cà phê trên bàn gỗ", caption: "mọi brief bắt đầu bằng bút, rồi mới tới máy" }
    ],
    cv: "#"
  },

  stats: [
    { value: "12", label: "thương hiệu mình đã viết cùng, từ 2023 đến nay" },
    { value: "2,1 tr", label: "lượt tiếp cận của chiến dịch Mùa da khoẻ, 2024" }
  ],

  skills: [
    { group: "Viết", items: ["Copywriting quảng cáo", "Kịch bản video ngắn", "Viết bài SEO", "Brand voice & tone", "Storytelling"] },
    { group: "Sản xuất nội dung", items: ["Lên ý tưởng TikTok", "Quay dựng CapCut", "Canva & Figma cơ bản", "Chụp ảnh sản phẩm"] },
    { group: "Kế hoạch & công cụ", items: ["Content calendar", "Google Search Console", "Ahrefs", "Meta Business Suite", "Notion"] }
  ],

  experience: [
    {
      company: "Làm tự do",
      role: "Freelance Copywriter & Content Creator",
      period: "07/2025 – nay",
      location: "Hà Nội / làm từ xa",
      summary: "Nhận trọn gói từ chiến lược nội dung đến viết và quay cho các thương hiệu nhỏ và vừa, chủ yếu mỹ phẩm, F&B và giáo dục.",
      highlights: [
        "Giữ 5 khách hàng ký hợp đồng theo tháng, 3 trong số đó gia hạn lần hai",
        "Viết bộ brand voice cho chuỗi Cà phê Gác, dùng chung cho 12 người trong team",
        "Dựng kênh TikTok cho Văn Phòng Nhỏ từ 0 lên 18.000 người theo dõi"
      ],
      tags: ["Freelance", "Brand voice", "TikTok"]
    },
    {
      company: "Lumen Creative Agency",
      role: "Content Executive",
      period: "07/2023 – 06/2025",
      location: "Hà Nội",
      summary: "Viết concept, copy và kịch bản cho các chiến dịch tích hợp, phối hợp với designer và media buyer từ lúc nhận brief đến khi báo cáo.",
      highlights: [
        "Phụ trách nội dung cho 7 thương hiệu, trong đó có Sen Mộc và Nhà Bếp Nhỏ",
        "Chiến dịch \"Mùa da khoẻ\" đạt 2,1 triệu lượt tiếp cận, doanh số serum tăng 42%",
        "Xây quy trình duyệt bài trên Notion, rút thời gian duyệt từ 3 ngày xuống 1 ngày"
      ],
      tags: ["Agency", "Chiến dịch", "Social"]
    },
    {
      company: "Tạp chí Sống Xanh (online)",
      role: "Cộng tác viên viết bài",
      period: "09/2022 – 06/2023",
      location: "Hà Nội",
      summary: "Viết bài lifestyle và phỏng vấn nhân vật cho chuyên mục Sống chậm trong năm cuối đại học.",
      highlights: [
        "Hơn 40 bài đã đăng, 3 bài lọt top đọc nhiều nhất tháng",
        "Học cách viết tít, sapo và tối ưu SEO cơ bản cùng biên tập viên"
      ],
      tags: ["Báo chí", "Lifestyle"]
    }
  ],

  education: [
    { school: "Trường ĐH Khoa học Xã hội và Nhân văn Hà Nội", degree: "Cử nhân Báo chí", period: "2019 – 2023", note: "Tốt nghiệp loại Giỏi, khoá luận về giọng văn thương hiệu trên mạng xã hội" }
  ],

  projects: [
    {
      title: "Mùa da khoẻ",
      slug: "mua-da-khoe",
      category: "Chiến dịch mỹ phẩm",
      year: "2024",
      role: "Concept & copy chính",
      summary: "Chiến dịch ra mắt dòng serum rau má của Sen Mộc, nói về ==da khoẻ thay vì da trắng==.",
      problem: "Sen Mộc ra serum mới giữa lúc thị trường đầy quảng cáo \"trắng sáng sau 7 ngày\". Khách trẻ đã chán những lời hứa như vậy.",
      idea: "Đổi câu hỏi thành \"da bạn đang mệt chỗ nào?\". 12 câu chuyện thật từ khách hàng thành key visual, caption và chuỗi video KOC.",
      result: { value: "+42%", label: "doanh số serum sau 6 tuần" },
      tags: ["Copywriting quảng cáo", "Storytelling", "Content calendar", "Meta Business Suite"],
      cover: "img/photo/p-mua-da-khoe.jpg",
      coverAlt: "Hai tay cầm điện thoại lướt một trang ảnh sản phẩm trên mặt bàn đá",
      link: "#"
    },
    {
      title: "Sếp ơi, em hỏi",
      slug: "sep-oi-em-hoi",
      category: "Series TikTok",
      year: "2025",
      role: "Lên ý tưởng, viết kịch bản, quay dựng",
      summary: "24 tập video ngắn về đời sống văn phòng cho không gian làm việc chung Văn Phòng Nhỏ.",
      problem: "Kênh mới, không có ngân sách quảng cáo, cần người trẻ biết đến một coworking space ở Cầu Giấy.",
      idea: "Mỗi tập là một câu hỏi \"ngớ ngẩn\" mà ai đi làm cũng từng muốn hỏi sếp. Quay ngay tại không gian, diễn viên là khách thuê chỗ.",
      result: { value: "18K", label: "người theo dõi trong 6 tuần" },
      tags: ["Kịch bản video ngắn", "Lên ý tưởng TikTok", "Quay dựng CapCut"],
      cover: "img/photo/p-sep-oi.jpg",
      coverAlt: "Điện thoại gắn chân máy đang quay một bạn nữ ngồi trên ghế sofa",
      link: "#"
    },
    {
      title: "Blog Nhà Bếp Nhỏ",
      slug: "blog-nha-bep-nho",
      category: "Blog & SEO",
      year: "2024",
      role: "Lập kế hoạch từ khoá, viết bài",
      summary: "36 bài hướng dẫn nấu nướng và chọn đồ bếp, viết để ==Google hiểu và người đọc làm theo được==.",
      problem: "Website bán đồ bếp gần như không có traffic tự nhiên, toàn bộ đơn hàng đến từ quảng cáo trả phí.",
      idea: "Gom từ khoá theo câu hỏi thật của người nấu (\"chảo chống dính bị tróc có sao không?\"), mỗi bài trả lời trọn một câu hỏi.",
      result: { value: "x3,4", label: "traffic tự nhiên sau 5 tháng" },
      tags: ["Viết bài SEO", "Google Search Console", "Ahrefs", "Content calendar"],
      cover: "img/photo/p-nha-bep.jpg",
      coverAlt: "Laptop mở cạnh tách cà phê và cuốn sổ đen trên bàn gỗ",
      link: "#"
    },
    {
      title: "Giọng Gác",
      slug: "giong-gac",
      category: "Brand voice guideline",
      year: "2025",
      role: "Nghiên cứu & biên soạn",
      summary: "Bộ hướng dẫn giọng văn 48 trang cho chuỗi Cà phê Gác: thân, thật, thong thả.",
      problem: "Ba chi nhánh, năm người viết, mỗi fanpage một giọng. Khách tưởng là ba quán khác nhau.",
      idea: "Phỏng vấn 20 khách quen để tìm ra cách quán \"nói chuyện\", rồi viết thành quy tắc kèm 60 cặp câu nên và không nên.",
      result: { value: "-60%", label: "thời gian sửa bài của quản lý" },
      tags: ["Brand voice & tone", "Storytelling", "Notion", "Canva & Figma cơ bản"],
      cover: "img/photo/p-giong-gac.jpg",
      coverAlt: "Bên trong một quán cà phê: bàn gỗ dài, đèn thả, khách ngồi làm việc",
      link: "#"
    }
  ],

  activities: [
    {
      org: "Podcast \"Chữ ơi\"",
      role: "Đồng sáng lập & dẫn chương trình",
      period: "2024 – nay",
      highlights: ["32 tập về nghề viết, trung bình 1.500 lượt nghe mỗi tập"]
    },
    {
      org: "CLB Viết trẻ Hà Nội",
      role: "Mentor workshop copywriting",
      period: "2023 – nay",
      highlights: ["Dẫn 6 buổi workshop cho hơn 200 bạn sinh viên"]
    }
  ],

  awards: [
    { title: "Giải Ba cuộc thi Copywriting \"Chữ Có Hồn\"", issuer: "Hội Sáng tạo Quảng cáo trẻ", year: "2024" },
    { title: "Nhân viên xuất sắc quý III", issuer: "Lumen Creative Agency", year: "2024" }
  ],

  testimonials: [
    {
      quote: "Hà là người duy nhất trong team đọc hết 300 bình luận trước khi viết. Copy của Hà nghe như khách hàng tự nói ra.",
      name: "Phạm Quang Minh",
      role: "Creative Lead, Lumen Creative"
    },
    {
      quote: "Chiến dịch serum là lần đầu tiên bên mình bán chạy mà không cần giảm giá. Bạn ấy hiểu sản phẩm còn kỹ hơn cả team marketing.",
      name: "Nguyễn Thảo Vy",
      role: "Brand Manager, Sen Mộc"
    },
    {
      quote: "Từ ngày có bộ Giọng Gác, mình không phải sửa caption cho nhân viên nữa. Đọc là biết ngay của Gác.",
      name: "Trần Đức Anh",
      role: "Nhà sáng lập, Cà phê Gác"
    }
  ],

  contact: {
    email: "thuha.writes@example.com",
    phone: "0900 000 000",
    message: "Bạn có một sản phẩm cần được kể hay hơn? Viết cho mình vài dòng về nó, mình sẽ trả lời trong vòng 24 giờ.",
    links: [
      { label: "TikTok", url: "#", handle: "@thuha.viet" },
      { label: "LinkedIn", url: "#", handle: "in/lethuha" },
      { label: "Podcast Chữ ơi", url: "#", handle: "chuoi.example.com" }
    ]
  }
};
