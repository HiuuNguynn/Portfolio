/* Nội dung demo, nhân vật hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Template "neon" dùng schema chung (docs/SCHEMA.md). Template hiện tối đa:
   2 số liệu (viết thành một câu trong phần Giới thiệu), 8 kỹ năng, 4 kinh nghiệm,
   6 dự án (dự án đầu tiên là dự án nổi bật), 3 nhận xét.

   Trường TUỲ CHỌN riêng của template (thiếu thì dùng dự phòng hoặc tự ẩn):

   profile.photo     Ảnh chân dung thật, hiện trong thẻ giao diện ở đầu trang.
                     Nên là ảnh dọc 4:5, mặt nằm ở 1/3 trên.  (thiếu: avatar, rồi chữ viết tắt)
   profile.photoAlt  Mô tả ảnh chân dung                                       (thiếu: "Chân dung <tên>")
   profile.desk      { src, alt, caption, place } Ảnh góc làm việc ở phần Giới thiệu, tỉ lệ 3:2 (thiếu: ẩn)
   profile.handle    Tên miền / biệt danh làm logo, ví dụ "nhatquang.dev"      (thiếu: shortName)
   profile.stack     3–4 công nghệ chính, hiện trong đoạn code và thẻ giao diện ở đầu trang
                                                                              (thiếu: 3 kỹ năng đầu tiên)
   profile.status    Một dòng chữ trạng thái ở khung Liên hệ                    (thiếu: availability, rồi ẩn)
   profile.timezone  Múi giờ cho đồng hồ ở phần Liên hệ                          (thiếu: "Asia/Ho_Chi_Minh")
   contact.responseTime  Thời gian phản hồi, ví dụ "trong 24 giờ"               (thiếu: ẩn dòng)

   projects[].cover     Ảnh chụp màn hình hoặc ảnh bối cảnh thật, tỉ lệ 8:5      (thiếu: ô lưới có tên slug)
   projects[].coverAlt  Mô tả ảnh bìa                                           (thiếu: "Ảnh dự án <tên>")
   projects[].caption   Chú thích nhỏ trên ảnh: nơi chụp, năm                    (thiếu: ẩn)
   projects[].perf      [{ label, value }] 1–2 chỉ số hiệu năng, ví dụ LCP 1,1 s (thiếu: ẩn)

   Ảnh trong img/photo/ là ảnh Unsplash dùng cho bản demo (nguồn ở img/photo/CREDITS.md).
   Ảnh thật của khách sẽ thay vào đúng các đường dẫn này.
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
    role: "Frontend Developer",
    tagline: "Mình dựng giao diện React ở Sài Gòn từ 2019. Việc gần nhất: màn điều phối cho 2.000 chuyến giao hàng mỗi ngày của Sao Mai, tải xong trong 1,1 giây.",
    bio: [
      "Mình nhận file Figma, trả lại một trang web chạy nhanh trên cái điện thoại cũ nhất mà người dùng còn giữ.",
      "Sáu năm qua mình làm cho fintech, thương mại điện tử và logistics. Mình hay ngồi cạnh designer hơn ngồi cạnh backend, và đo từng mili-giây trước khi nói một trang là xong.",
      "Tối thứ Năm mình viết blog về hiệu năng web; cuối tuần sửa issue cho Hạt UI, thư viện component mình bắt đầu từ năm 2024."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Nhận dự án từ 01/2027",
    stack: ["React", "TypeScript", "Next.js"],
    photo: "img/photo/portrait.jpg",
    photoAlt: "Cao Nhật Quang mặc sơ mi xám, đeo kính, cười đứng cạnh cửa kính văn phòng",
    desk: {
      src: "img/photo/desk-night.jpg",
      alt: "Một lập trình viên làm việc buổi tối trước hai màn hình hiện code và bảng điều khiển",
      caption: "Hai màn hình: trái là bản build, phải là code.",
      place: "Q.3, 2026"
    },
    cv: "#"
  },

  stats: [
    { value: "6", label: "năm làm frontend" },
    { value: "40+", label: "dự án đã bàn giao" }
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
      summary: "Bảng điều phối thời gian thực cho 2.000 chuyến giao mỗi ngày. Trước khi vẽ màn đầu tiên, mình đi theo tài xế hai buổi sáng qua các hẻm ở Hà Nội.",
      result: { value: "−62%", label: "thời gian tải trang" },
      perf: [{ label: "LCP", value: "1,1 s" }, { label: "INP", value: "90 ms" }],
      tags: ["Next.js", "WebSocket", "MapLibre"],
      cover: "img/photo/hanoi-sidewalk.jpg",
      coverAlt: "Vỉa hè Hà Nội: xe máy đỗ sát nhau, ghế nhựa đỏ và một quán cắt tóc dưới gốc cây",
      caption: "Một vỉa hè ở Hà Nội · 2025",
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
      cover: "img/photo/wallet-test.jpg",
      coverAlt: "Một người dùng thử nhìn điện thoại, ngạc nhiên khi giao dịch hoàn tất",
      caption: "Buổi thử nghiệm người dùng thứ ba · 2022",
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
      cover: "img/photo/teacup.jpg",
      coverAlt: "Chiếc cốc gốm men xám nặn tay đặt cạnh cửa sổ",
      caption: "Ảnh sản phẩm, lô gốm tháng 4",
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
      cover: "img/photo/sticky-wall.jpg",
      coverAlt: "Bảng ghim giấy nhớ hồng và vàng sau một buổi workshop",
      caption: "Workshop đặt tên component · 2024",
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
    message: "Gửi mình link Figma và hạn bàn giao. Mình trả lời trong một ngày, kèm ước lượng thời gian và những chỗ cần hỏi lại.",
    links: [
      { label: "GitHub", url: "#", handle: "@nhatquang" },
      { label: "LinkedIn", url: "#", handle: "in/caonhatquang" },
      { label: "Blog", url: "#", handle: "nhatquang.dev/blog" }
    ]
  }
};
