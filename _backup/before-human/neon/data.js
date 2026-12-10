/* Nội dung demo, nhân vật hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Template "neon" dùng schema chung (templates/SCHEMA.md). Template hiện tối đa:
   4 số liệu, 8 kỹ năng, 4 kinh nghiệm, 6 dự án (dự án đầu tiên là dự án nổi bật), 3 nhận xét.

   Trường TUỲ CHỌN riêng của template (thiếu thì dùng dự phòng hoặc tự ẩn):

   profile.handle   Tên miền / biệt danh làm logo, ví dụ "nhatquang.dev"      (thiếu: shortName)
   profile.accent   Phần tên tô màu neon trong tiêu đề, ví dụ "Quang"          (thiếu: từ cuối của tên)
   profile.stack    3–4 công nghệ chính, hiện trong đoạn code và thẻ giao diện ở đầu trang
                                                                              (thiếu: 3 kỹ năng đầu tiên)
   profile.status   Dòng trạng thái ngắn trên thẻ giao diện                     (thiếu: availability, rồi ẩn)

   profile.timezone Múi giờ cho đồng hồ ở phần Liên hệ                          (thiếu: "Asia/Ho_Chi_Minh")
   contact.responseTime  Thời gian phản hồi, ví dụ "trong 24 giờ"               (thiếu: ẩn dòng)

   projects[].perf  [{ label, value }] 1–2 chỉ số hiệu năng, ví dụ LCP 1,1 s    (thiếu: ẩn)

   Ảnh: img/avatar.svg là chân dung cắt nền (nên giữ tỉ lệ 400×440, nền trong suốt).
   Ảnh bìa dự án nên theo tỉ lệ 8:5.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Cao Nhật Quang · Frontend Developer",
    description: "Portfolio của Cao Nhật Quang, frontend developer tại TP. Hồ Chí Minh: React, TypeScript, Next.js và hiệu năng web."
  },

  profile: {
    name: "Cao Nhật Quang",
    shortName: "Quang",
    handle: "nhatquang.dev",
    accent: "Quang",
    role: "Frontend Developer",
    tagline: "Mình biến bản thiết kế thành giao diện web nhanh, mượt và dễ dùng trên mọi màn hình.",
    bio: [
      "Sáu năm dựng giao diện cho sản phẩm fintech, thương mại điện tử và logistics.",
      "Mình làm việc sát với designer, để ý tới từng mili-giây tải trang và từng trạng thái focus.",
      "Ngoài giờ, mình viết blog về hiệu năng web và duy trì một thư viện component mã nguồn mở nhỏ."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Nhận dự án từ 01/2027",
    status: "Nhận dự án từ 01/2027",
    stack: ["React", "TypeScript", "Next.js"],
    avatar: "img/avatar.svg",
    cv: "#"
  },

  stats: [
    { value: "6", label: "năm làm frontend" },
    { value: "40+", label: "dự án đã bàn giao" },
    { value: "98", label: "điểm Lighthouse trung bình" },
    { value: "1,2 triệu", label: "lượt dùng mỗi tháng" }
  ],

  skills: [
    { group: "Giao diện", items: ["React", "Next.js", "TypeScript"] },
    { group: "Styling", items: ["Tailwind CSS", "CSS animation"] },
    { group: "Chất lượng", items: ["Web Vitals", "Accessibility", "Playwright"] }
  ],

  experience: [
    {
      company: "Mây Xanh Software",
      role: "Senior Frontend Engineer",
      period: "03/2023 – nay",
      location: "TP. Hồ Chí Minh",
      summary: "Dẫn nhóm 5 người xây design system Hạt UI, dùng chung cho bốn sản phẩm của công ty.",
      tags: ["React", "Storybook", "Design system"]
    },
    {
      company: "Ví Lúa",
      role: "Frontend Developer",
      period: "06/2021 – 02/2023",
      location: "TP. Hồ Chí Minh",
      summary: "Dựng ví điện tử trên web và webview, phục vụ 1,2 triệu người dùng mỗi tháng.",
      tags: ["React", "PWA", "Framer Motion"]
    },
    {
      company: "Studio Bột Màu",
      role: "Web Developer",
      period: "07/2019 – 05/2021",
      location: "Đà Nẵng",
      summary: "Làm landing page và cửa hàng online cho hơn 30 thương hiệu nội địa.",
      tags: ["JavaScript", "SCSS", "Shopify"]
    }
  ],

  education: [
    { school: "Học viện Công nghệ Phương Nam", degree: "Kỹ sư Kỹ thuật phần mềm", period: "2015 – 2019" }
  ],

  projects: [
    {
      title: "Bảng điều phối Sao Mai",
      slug: "sao-mai",
      category: "Web app · Logistics",
      year: "2025",
      role: "Frontend lead",
      summary: "Bảng điều phối thời gian thực, theo dõi 2.000 chuyến giao hàng mỗi ngày trên bản đồ.",
      result: { value: "−62%", label: "thời gian tải trang" },
      perf: [{ label: "LCP", value: "1,1 s" }, { label: "INP", value: "90 ms" }],
      tags: ["Next.js", "WebSocket", "MapLibre"],
      cover: "img/cover-dispatch.svg",
      link: "#"
    },
    {
      title: "Ví Lúa",
      slug: "vi-lua",
      category: "Fintech · Mobile web",
      year: "2022",
      summary: "Ví điện tử chạy trên web và webview: chuyển tiền, quét QR trong ba chạm.",
      result: { value: "+27%", label: "giao dịch hoàn tất" },
      perf: [{ label: "LCP", value: "1,4 s" }],
      tags: ["React", "PWA", "Framer Motion"],
      cover: "img/cover-wallet.svg",
      link: "#"
    },
    {
      title: "Chợ Phố",
      slug: "cho-pho",
      category: "Thương mại điện tử",
      year: "2024",
      summary: "Cửa hàng gốm thủ công với trang sản phẩm tải dưới một giây trên mạng 4G.",
      result: { value: "+38%", label: "tỉ lệ chuyển đổi" },
      perf: [{ label: "LCP", value: "0,9 s" }],
      tags: ["Next.js", "Shopify API", "Edge"],
      cover: "img/cover-storefront.svg",
      link: "#"
    },
    {
      title: "Hạt UI",
      slug: "hat-ui",
      category: "Design system",
      year: "2026",
      summary: "Thư viện component có kiểm thử truy cập, dùng chung cho bốn sản phẩm.",
      result: { value: "120", label: "component dùng chung" },
      perf: [{ label: "a11y", value: "100" }],
      tags: ["TypeScript", "Storybook", "axe"],
      cover: "img/cover-system.svg",
      link: "#",
      repo: "#"
    }
  ],

  testimonials: [
    {
      quote: "Quang đọc file thiết kế kỹ hơn cả designer. Bàn giao xong gần như không còn lỗi giao diện.",
      name: "Lâm Bảo Trâm",
      role: "Head of Design, Mây Xanh Software"
    },
    {
      quote: "Trang sản phẩm nhanh hẳn lên, khách không còn bỏ giỏ hàng giữa chừng.",
      name: "Hồ Minh Châu",
      role: "Nhà sáng lập, Chợ Phố"
    },
    {
      quote: "Code sạch, có test, có tài liệu. Người tiếp quản chỉ cần một buổi để nắm.",
      name: "Vũ Đăng Khoa",
      role: "CTO, Sao Mai Logistics"
    }
  ],

  contact: {
    email: "quang.cao@example.com",
    phone: "0900 000 000",
    responseTime: "trong 24 giờ",
    message: "Có bản thiết kế đang chờ được dựng? Gửi mình vài dòng về dự án, mình sẽ hẹn một buổi trao đổi.",
    links: [
      { label: "GitHub", url: "#", handle: "@nhatquang" },
      { label: "LinkedIn", url: "#", handle: "in/caonhatquang" },
      { label: "Blog", url: "#", handle: "nhatquang.dev/blog" }
    ]
  }
};
