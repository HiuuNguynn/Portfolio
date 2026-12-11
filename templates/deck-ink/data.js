/* =========================================================
   deck-ink · data.js
   Toàn bộ nội dung nằm ở đây. index.html chỉ đọc window.PORTFOLIO.
   Nhân vật demo là hư cấu. Ảnh demo lấy từ Unsplash (nguồn: img/photo/CREDITS.md); ảnh thật của khách thay vào đây.

   Trường RIÊNG của mẫu deck-ink (đều không bắt buộc, thiếu thì mẫu tự ẩn hoặc dùng giá trị thay thế):
   profile.coverWord   chữ khổng lồ ở trang bìa. Thiếu: "PORTFOLIO".
   profile.coverDate   dòng tháng/năm ở góc bìa, ví dụ "12 / 2026". Thiếu: tháng/năm hiện tại.
   profile.photo       ảnh chính: PNG người thật đã tách nền (nền trong suốt; tách bằng scripts/cutout.py).
                       Thiếu: dùng profile.avatar; không có cả hai thì trang bìa chỉ còn chữ khổng lồ.
   profile.figures     ảnh tách nền cho từng trang: { cover, skills, about, contact, best }.
                       Mỗi mục là đường dẫn, hoặc { src, alt } để có mô tả ảnh riêng.
                       Nên là nhiều dáng của CÙNG một người, cùng trang phục.
                       cover, skills thiếu thì dùng profile.photo; about, contact chỉ dùng khi không có prints;
                       best chỉ hiện khi khai báo.
   profile.prints      ảnh thường in khung (viền trắng, dán băng dính): { about, education, contact },
                       mỗi mục { src, alt, caption }. Thiếu mục nào thì trang đó không có ảnh in.
   Mọi ảnh hiện đen trắng pha mực đỏ bằng CSS, nên ảnh màu của khách vẫn ăn theo tông của mẫu.
   stats               tối đa 2 con số, hiện như một chú thích có ngữ cảnh dưới đoạn giới thiệu.
   skills[].items      mỗi mục là chuỗi "SEO" hoặc { name, note } (note là một dòng mô tả ngắn,
                       chỉ hiện ở nhóm đầu tiên).
   projects[].featured true để chọn dự án hiện ở trang "Dự án tiêu biểu". Thiếu: dự án đầu tiên.
   projects[].coverAlt mô tả ảnh bìa dự án. Thiếu: dùng tên dự án.
   contact.links       phần tử có label "Website" hiện ở dòng Website; các phần tử còn lại là mạng xã hội.
   profile.availability hiện như một dòng chữ thường ở trang Liên hệ.
   ========================================================= */
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Lý Bảo Ngân · Content Writer / Copywriter",
    description: "Portfolio của Lý Bảo Ngân, content writer và copywriter tự do: landing page, blog SEO, kịch bản TikTok và brand voice cho thương hiệu Việt."
  },

  profile: {
    name: "Lý Bảo Ngân",
    shortName: "Ngân",
    role: "Content Writer / Copywriter",
    tagline: "Mình viết chữ để người đọc dừng lại, hiểu nhanh và bấm nút: từ landing page, bài SEO đến kịch bản video ngắn.",
    bio: [
      "Bốn năm viết cho thương hiệu, gần hai năm ở agency rồi chuyển sang làm tự do.",
      "Mình luôn bắt đầu từ người đọc: họ đang tìm gì, lo điều gì, cần nghe câu nào để tin.",
      "Sau đó mới viết, sửa thật gọn và đo lại bằng con số."
    ],
    location: "Hà Nội",
    availability: "Nhận dự án freelance từ 01/2027",
    photo: "img/photo/fig-writing.png",
    avatar: "img/photo/fig-writing.png",
    cv: "#",
    coverWord: "PORTFOLIO",
    coverDate: "12 / 2026",
    figures: {
      cover: { src: "img/photo/fig-writing.png", alt: "Lý Bảo Ngân cúi xuống viết vào sổ tay, tay cầm bút" },
      skills: { src: "img/photo/fig-laptop.png", alt: "Lý Bảo Ngân ngồi gõ bản nháp trên laptop" }
    },
    prints: {
      about: { src: "img/photo/desk-ngan.jpg", alt: "Ngân ngồi gõ bài ở bàn làm việc, sau lưng là bảng giấy nhớ", caption: "Bàn viết · Hà Nội, 2026" },
      education: { src: "img/photo/desk-pen.jpg", alt: "Cây bút máy đặt trên cuốn sổ gáy lò xo kẻ dòng", caption: "Sổ ghi chép năm cuối" },
      contact: { src: "img/photo/desk-notes.jpg", alt: "Cuốn sổ viết tay mở trên bàn gỗ cạnh cây bút", caption: "Bản nháp đầu tiên luôn viết tay" }
    }
  },

  stats: [
    { value: "41 trên 64 bài", label: "blog du học viết lại năm 2024 đã vào top 10 Google" },
    { value: "9 trên 14 khách", label: "tự do ký tiếp sau dự án đầu tiên" }
  ],

  skills: [
    {
      group: "Kỹ năng chính",
      items: [
        { name: "Copywriting", note: "Landing page, quảng cáo, email bán hàng" },
        { name: "SEO content", note: "Cụm chủ đề, ý định tìm kiếm, on-page" },
        { name: "Storytelling", note: "Câu chuyện thương hiệu, case study" },
        { name: "Scriptwriting", note: "Kịch bản TikTok, Reels, video ngắn" }
      ]
    },
    { group: "Công cụ", items: ["Ahrefs", "Search Console", "Notion", "CapCut"] },
    { group: "Ngôn ngữ", items: ["Tiếng Việt", "Tiếng Anh · IELTS 7.5"] }
  ],

  experience: [
    {
      company: "Làm tự do",
      role: "Content Writer & Copywriter",
      period: "01/2025 – nay",
      location: "Hà Nội · từ xa",
      summary: "Viết cho các thương hiệu giáo dục, F&B và mỹ phẩm.",
      highlights: [
        "Viết landing page, blog SEO và kịch bản video cho 14 thương hiệu",
        "9 khách hàng ký tiếp sau dự án đầu tiên",
        "Quy trình brief, dàn ý, bản nháp, đo lường trên Notion cho từng khách"
      ]
    },
    {
      company: "Lantern Creative",
      role: "Copywriter",
      period: "07/2023 – 12/2024",
      location: "Hà Nội",
      summary: "Agency sáng tạo cho mảng giáo dục và tiêu dùng.",
      highlights: [
        "Viết concept và tagline cho 6 chiến dịch ra mắt sản phẩm",
        "Phụ trách series TikTok “Một phút tiếng Anh”, 4,2 triệu lượt xem",
        "Kèm 2 bạn writer mới vào nghề"
      ]
    },
    {
      company: "Sóng Media",
      role: "Content Writer",
      period: "07/2022 – 06/2023",
      location: "Hà Nội",
      summary: "Agency nội dung số.",
      highlights: [
        "Viết 20 bài blog mỗi tháng cho 5 khách hàng",
        "Học SEO từ con số không, 30 bài đầu tiên vào top 10"
      ]
    }
  ],

  education: [
    {
      school: "Học viện Báo chí và Tuyên truyền",
      degree: "Cử nhân Báo chí, chuyên ngành Báo mạng điện tử",
      period: "2018 – 2022",
      note: "Tốt nghiệp loại Giỏi · GPA 3,52/4"
    },
    {
      school: "Chứng chỉ SEO Content Writing",
      degree: "Khoá SEO content chuyên sâu 12 tuần, Lumen Digital Academy",
      period: "2023",
      note: "Đồ án: cụm 20 bài du học, 8 bài vào top 3"
    }
  ],

  projects: [
    {
      title: "Landing page khoá IELTS 12 tuần",
      slug: "landing-brightway",
      category: "Landing page",
      year: "2025",
      role: "Copywriter",
      summary: "Viết lại landing page cho trung tâm Brightway English theo đúng nỗi lo của phụ huynh và học viên.",
      result: { value: "+46%", label: "đăng ký học thử" },
      tags: ["Copywriting", "CRO"],
      cover: "img/photo/proj-landing.jpg",
      coverAlt: "Hai bàn tay gõ trên máy đánh chữ, tờ giấy trắng đã nạp sẵn",
      link: "#"
    },
    {
      title: "Blog SEO du học Atlas Study",
      slug: "seo-atlas",
      category: "Blog SEO",
      year: "2024",
      role: "SEO Content Lead",
      featured: true,
      summary: "Dựng lại cụm chủ đề và viết 64 bài cho blog tư vấn du học, lượt truy cập tự nhiên tăng gấp ba.",
      problem: "Blog có hơn 200 bài nhưng gần như không bài nào lên trang đầu Google.",
      result: { value: "×3", label: "lượt truy cập tự nhiên sau 8 tháng" },
      steps: [
        "Gom 1.200 từ khoá thành 9 cụm chủ đề, chọn 64 bài theo ý định tìm kiếm",
        "Viết lại 30 bài cũ, nối liên kết nội bộ theo mô hình trụ và vệ tinh",
        "Theo dõi Search Console hằng tuần, sửa tiêu đề cho 18 bài tụt hạng"
      ],
      tags: ["SEO", "Content cluster", "Ahrefs"],
      cover: "img/photo/proj-seo.jpg",
      coverAlt: "Máy đánh chữ cũ trên bàn gỗ cạnh chồng sách và chiếc đèn bàn",
      link: "#"
    },
    {
      title: "Series TikTok “Một phút tiếng Anh”",
      slug: "tiktok-mot-phut",
      category: "Kịch bản video",
      year: "2024",
      role: "Scriptwriter",
      summary: "30 kịch bản video ngắn mở bằng một câu hook ba giây và giữ người xem tới câu kêu gọi cuối.",
      result: { value: "4,2 tr", label: "lượt xem" },
      tags: ["Scriptwriting", "TikTok"],
      cover: "img/photo/proj-tiktok.jpg",
      coverAlt: "Bàn tay gõ máy đánh chữ ở một bàn nhỏ ven phố",
      link: "#"
    },
    {
      title: "Brand voice book Hạt Mộc Café",
      slug: "brand-voice-hat-moc",
      category: "Brand voice",
      year: "2026",
      role: "Copywriter",
      summary: "Cuốn sổ giọng văn 36 trang để cả đội viết cùng một giọng cho chuỗi cà phê.",
      result: { value: "36", label: "trang hướng dẫn" },
      tags: ["Brand voice", "Storytelling"],
      cover: "img/photo/proj-voice.jpg",
      coverAlt: "Cuốn sổ kẻ dòng mở trên bàn với bút và bút chì",
      link: "#"
    }
  ],

  testimonials: [
    {
      quote: "Ngân viết ít hơn bản cũ một nửa, vậy mà người để lại số điện thoại tăng gần gấp rưỡi.",
      name: "Phạm Quốc Huy",
      role: "Giám đốc Marketing, Brightway English"
    }
  ],

  contact: {
    email: "baongan@example.com",
    phone: "0900 000 000",
    message: "Sản phẩm của bạn tốt nhưng câu chữ chưa theo kịp? Gửi mình một dòng, mình trả lời trong 24 giờ.",
    links: [
      { label: "Website", url: "#", handle: "baongan.example.com" },
      { label: "LinkedIn", url: "#", handle: "in/lybaongan" },
      { label: "TikTok", url: "#", handle: "@ngan.vietchu" }
    ]
  }
};
