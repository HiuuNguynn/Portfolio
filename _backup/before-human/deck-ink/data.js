/* =========================================================
   deck-ink · data.js
   Toàn bộ nội dung nằm ở đây. index.html chỉ đọc window.PORTFOLIO.
   Nhân vật demo là hư cấu.

   Trường RIÊNG của mẫu deck-ink (đều không bắt buộc, thiếu thì mẫu tự ẩn hoặc dùng giá trị thay thế):
   profile.coverWord   chữ khổng lồ ở trang bìa. Thiếu: "PORTFOLIO".
   profile.coverDate   dòng tháng/năm ở góc bìa, ví dụ "12 / 2026". Thiếu: tháng/năm hiện tại.
   profile.figures     hình cắt nền cho từng trang: { cover, about, skills, best, contact }.
                       Thiếu trang nào thì dùng profile.avatar; không có cả hai thì trang đó không có hình.
   skills[].items      mỗi mục là chuỗi "SEO" hoặc { name, note } (note là một dòng mô tả ngắn,
                       chỉ hiện ở nhóm đầu tiên).
   projects[].featured true để chọn dự án hiện ở trang "Dự án tiêu biểu". Thiếu: dự án đầu tiên.
   contact.links       phần tử có label "Website" hiện ở dòng Website; các phần tử còn lại là mạng xã hội.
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
    avatar: "img/fig-pen.svg",
    cv: "#",
    coverWord: "PORTFOLIO",
    coverDate: "12 / 2026",
    figures: {
      cover: "img/fig-pen.svg",
      about: "img/fig-lean.svg",
      skills: "img/fig-laptop.svg",
      best: "img/fig-shades.svg",
      contact: "img/fig-wave.svg"
    }
  },

  stats: [
    { value: "4+", label: "năm viết cho thương hiệu" },
    { value: "120+", label: "bài SEO vào top 10" },
    { value: "35", label: "landing page đã viết" },
    { value: "14", label: "khách hàng tự do" }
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
      cover: "img/landing.svg",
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
      cover: "img/seo-blog.svg",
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
      cover: "img/tiktok.svg",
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
      cover: "img/brand-voice.svg",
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
