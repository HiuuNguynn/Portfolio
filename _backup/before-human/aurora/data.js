/*
  aurora · data.js
  Toàn bộ nội dung của trang nằm ở đây (window.PORTFOLIO), theo templates/SCHEMA.md.

  Trường riêng của mẫu này (đều tuỳ chọn, thiếu thì có giá trị mặc định hoặc ẩn đi):
  - profile.headline   Câu lớn ở hero (H1), ngắn 6–10 chữ. Thiếu thì dùng profile.name.
  - profile.avatarAlt  Mô tả ảnh chân dung. Thiếu thì dùng "Chân dung " + tên.
  - clients            ["Tên khách hàng", …]  Dải tên khách hàng dưới các con số. Thiếu thì ẩn.
  - process            [{ title, text, output? }]  3–5 bước "Cách mình làm", vẽ như một user flow. Thiếu thì ẩn.
  - playground         { accents?: [{ name, hex }] }  Màu nhấn cho bảng thử ở hero (tối đa 4).
                       Thiếu thì dùng ba màu cực quang #8B5CF6 / #22D3EE / #F472B6.
  - projects[].platform  "app" | "web"  Chỉ để hiển thị nhãn nhỏ trên thẻ dự án. Thiếu thì ẩn.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Vương Tuệ Lâm · Product Designer",
    description: "Portfolio của Vương Tuệ Lâm, product designer cho sản phẩm tài chính, y tế và giáo dục tại TP. Hồ Chí Minh."
  },

  profile: {
    name: "Vương Tuệ Lâm",
    shortName: "Tuệ Lâm",
    role: "Product Designer",
    headline: "Giao diện rõ đến mức không cần hướng dẫn.",
    tagline: "7 năm thiết kế app tài chính, y tế, từ nghiên cứu đến design system.",
    bio: [
      "Mình là Tuệ Lâm, product designer ở TP. Hồ Chí Minh, thích những màn hình ít chữ mà vẫn đủ ý.",
      "Mình bắt đầu từ phỏng vấn người dùng, chốt luồng bằng prototype, rồi dựng token để đội kỹ sư làm nhanh mà không lệch.",
      "Cuối tuần mình dạy một lớp Figma nhỏ và sưu tầm bao bì cà phê."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Nhận dự án mới từ 01/2027",
    avatar: "img/avatar.svg",
    avatarAlt: "Chân dung minh hoạ Vương Tuệ Lâm, tóc bob ngắn, đeo kính tròn",
    cv: "#"
  },

  stats: [
    { value: "7", label: "năm thiết kế sản phẩm" },
    { value: "24", label: "sản phẩm đã ra mắt" },
    { value: "3,2 tr", label: "người dùng mỗi tháng" },
    { value: "+41%", label: "hoàn tất mở ví ở Ví Sen" }
  ],

  clients: ["Ví Sen", "Lành Health", "Chạm Kho", "Mầm Edu", "Tiệm Sách Gió", "Nhà Xe Phúc An"],

  skills: [
    { group: "Kỹ năng", items: ["Nghiên cứu người dùng", "User flow", "Prototype", "Design tokens", "Usability test", "WCAG 2.2"] },
    { group: "Công cụ", items: ["Figma", "Maze"] }
  ],

  process: [
    { title: "Nghe và đo", text: "Phỏng vấn 8–12 người dùng, đọc số liệu phễu.", output: "Bản đồ vấn đề" },
    { title: "Phác luồng", text: "User flow và wireframe xám, thử nhanh với người thật.", output: "Luồng đã chốt" },
    { title: "Dựng giao diện", text: "UI trên hệ thống token, prototype bấm được.", output: "Prototype Figma" },
    { title: "Bàn giao, đo lại", text: "Design QA cùng kỹ sư, xem số liệu sau 30 ngày.", output: "Báo cáo sau ra mắt" }
  ],

  projects: [
    {
      title: "Ví Sen: mở ví trong 4 bước",
      slug: "vi-sen",
      category: "Fintech",
      platform: "app",
      year: "2026",
      role: "Lead Product Designer",
      summary: "Rút luồng mở ví điện tử cho tiểu thương ở chợ từ 9 bước xuống còn 4.",
      result: { value: "+41%", label: "hoàn tất mở ví" },
      tags: ["Nghiên cứu", "eKYC", "iOS · Android"],
      cover: "img/proj-visen.svg",
      link: "#"
    },
    {
      title: "Lành Health: đặt khám 60 giây",
      slug: "lanh-health",
      category: "Y tế",
      platform: "app",
      year: "2025",
      role: "Product Designer",
      summary: "Một màn hình chọn bác sĩ, giờ khám và bảo hiểm thay cho ba biểu mẫu.",
      result: { value: "−58%", label: "cuộc gọi hỏi lịch" },
      tags: ["Đặt lịch", "Accessibility"],
      cover: "img/proj-lanh.svg",
      link: "#"
    },
    {
      title: "Chạm Kho: bảng điều phối",
      slug: "cham-kho",
      category: "B2B",
      platform: "web",
      year: "2025",
      role: "Product Designer",
      summary: "Dashboard cho 40 điểm giao hàng, đơn lỗi nổi lên trước khi khách gọi.",
      result: { value: "2,4×", label: "tốc độ xử lý đơn lỗi" },
      tags: ["Dashboard", "Data viz"],
      cover: "img/proj-chamkho.svg",
      link: "#"
    },
    {
      title: "Mầm UI: một hệ, sáu sản phẩm",
      slug: "mam-ui",
      category: "Design system",
      platform: "web",
      year: "2024",
      role: "Design System Lead",
      summary: "320 token và 64 component dùng chung cho web lẫn app của Mầm Edu.",
      result: { value: "−35%", label: "thời gian bàn giao" },
      tags: ["Tokens", "Figma", "Tài liệu"],
      cover: "img/proj-mam.svg",
      link: "#"
    }
  ],

  experience: [
    {
      company: "Ví Sen",
      role: "Lead Product Designer",
      period: "03/2024 – nay",
      location: "TP. HCM",
      summary: "Dẫn nhóm 4 designer, phụ trách mở ví và thanh toán QR."
    },
    {
      company: "Mầm Edu",
      role: "Senior Product Designer",
      period: "2021 – 2024",
      location: "TP. HCM",
      summary: "Xây Mầm UI, thiết kế app học cho 600.000 học sinh."
    },
    {
      company: "Studio Gạch Ngang",
      role: "UI/UX Designer",
      period: "2019 – 2021",
      location: "Đà Nẵng",
      summary: "Web và app cho 15 khách hàng F&B, bán lẻ."
    }
  ],

  education: [
    { school: "ĐH Kiến trúc TP. HCM", degree: "Thiết kế đồ hoạ", period: "2015 – 2019", note: "Tốt nghiệp loại giỏi" }
  ],

  testimonials: [
    {
      quote: "Họp xong là Lâm đã có bản prototype để bấm thử. Đội kỹ sư rất thích file của Lâm.",
      name: "Trịnh Bảo Ngân",
      role: "CTO, Ví Sen"
    },
    {
      quote: "Nhờ Mầm UI, chúng tôi ra ba sản phẩm mới mà giao diện vẫn như người một nhà.",
      name: "Lý Thanh Hải",
      role: "Head of Product, Mầm Edu"
    },
    {
      quote: "Lâm hỏi những câu chúng tôi chưa từng nghĩ tới, rồi trả lời bằng một màn hình rất gọn.",
      name: "BS. Đỗ Minh Châu",
      role: "Giám đốc vận hành, Lành Health"
    }
  ],

  contact: {
    email: "tuelam.design@example.com",
    phone: "0900 000 000",
    message: "Có một luồng đang rối? Gửi mình xem thử, mình trả lời trong một ngày làm việc.",
    links: [
      { label: "Dribbble", url: "#", handle: "@tuelam" },
      { label: "Behance", url: "#", handle: "tuelam.design" },
      { label: "LinkedIn", url: "#", handle: "vuong-tue-lam" }
    ]
  },

  playground: {
    accents: [
      { name: "Tím", hex: "#8B5CF6" },
      { name: "Lục lam", hex: "#22D3EE" },
      { name: "Hồng", hex: "#F472B6" }
    ]
  }
};
