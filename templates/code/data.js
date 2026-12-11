/* ------------------------------------------------------------------
   Nội dung portfolio. Template "code" đọc toàn bộ dữ liệu từ đây.
   Sửa file này + thay ảnh trong img/ là xong, không cần đụng index.html.
   Mỗi project trở thành một file projects/<slug>.md trong explorer.

   Ảnh thật (img/photo/, nguồn ghi trong img/photo/CREDITS.md). Ảnh của khách
   thay thẳng vào đúng các đường dẫn này; template tự phủ duotone sơn mài.
   Trường tùy chọn mới:
     profile.photo          ảnh chân dung, khung dọc 4:5 (không có thì hiện chữ cái đầu)
     profile.photoAlt       mô tả ảnh cho trình đọc màn hình
     profile.photoCaption   chú thích nhỏ dưới ảnh (nơi chốn, năm)
     profile.photoPosition  điểm lấy nét khi cắt ảnh, ví dụ "62% 40%"
     projects[].cover       ảnh ngang 16:10
     projects[].coverAlt    mô tả ảnh dự án
     projects[].coverCaption chú thích dưới ảnh dự án
   stats: README chỉ dùng 2 con số đầu, viết thành một câu.
------------------------------------------------------------------- */
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Trần Minh Khoa · Backend Developer",
    description: "Portfolio của Trần Minh Khoa, backend / fullstack developer tại TP. Hồ Chí Minh. API thanh toán, SaaS đa tenant, công cụ dòng lệnh mã nguồn mở và hệ thống chat realtime."
  },

  profile: {
    name: "Trần Minh Khoa",
    shortName: "Khoa",
    role: "Backend / Fullstack Developer",
    tagline: "Mình viết những API chạy êm lúc 2 giờ sáng, để đội sản phẩm ngủ ngon và khách hàng không phải chờ.",
    bio: [
      "Ba năm qua mình làm backend cho fintech và logistics: thiết kế API thanh toán, tối ưu truy vấn PostgreSQL, dựng hàng đợi để hệ thống không gục vào ngày sale. Mình thích những bài toán có số đo rõ ràng, như độ trễ p99 hay số đơn xử lý mỗi giây.",
      "Ngoài giờ làm, mình bảo trì envguard, một CLI mã nguồn mở viết bằng Go, và thỉnh thoảng viết blog về Postgres. Mình làm việc tốt nhất trong đội nhỏ, nơi người viết code cũng là người ngồi nghe khách hàng."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Nhận dự án freelance và vị trí full-time từ 01/2027",
    photo: "img/photo/khoa.jpg",
    photoAlt: "Khoa ngồi trước màn hình code trong văn phòng mở, nhìn từ phía sau",
    photoCaption: "SenPay, Quận 1, tháng 9/2025",
    photoPosition: "62% 40%"
  },

  stats: [
    { value: "40", label: "API mình viết đang chạy production ở SenPay" },
    { value: "99,95%", label: "uptime của cổng thanh toán trong năm 2026" }
  ],

  skills: [
    { group: "Ngôn ngữ", items: ["Go", "TypeScript", "Node.js", "SQL", "Python"] },
    { group: "Backend", items: ["NestJS", "Gin", "gRPC", "REST", "GraphQL", "WebSocket"] },
    { group: "Dữ liệu", items: ["PostgreSQL", "Redis", "Kafka", "Elasticsearch"] },
    { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
    { group: "Hạ tầng", items: ["Docker", "Kubernetes", "AWS", "GitHub Actions", "Grafana"] }
  ],

  experience: [
    {
      company: "SenPay",
      role: "Backend Developer",
      period: "03/2025 – nay",
      location: "Quận 1, TP. Hồ Chí Minh",
      summary: "Phụ trách cổng thanh toán cho hơn 300 cửa hàng bán lẻ, xử lý khoảng 2 triệu giao dịch mỗi tháng.",
      highlights: [
        "Viết lại dịch vụ đối soát bằng Go, giảm thời gian chạy cuối ngày từ 3 giờ xuống 18 phút",
        "Thêm idempotency key và outbox pattern, chấm dứt lỗi trừ tiền hai lần",
        "Dựng dashboard Grafana và cảnh báo trực ca, thời gian phát hiện sự cố còn dưới 2 phút"
      ],
      tags: ["Go", "PostgreSQL", "Kafka", "gRPC"]
    },
    {
      company: "Lumen Logistics",
      role: "Fullstack Developer",
      period: "01/2023 – 02/2025",
      location: "Quận 7, TP. Hồ Chí Minh",
      summary: "Xây hệ thống quản lý kho và điều phối giao hàng cho đội 40 tài xế, từ API đến giao diện điều phối.",
      highlights: [
        "Thiết kế API tracking đơn hàng phục vụ 15.000 lượt tra cứu mỗi ngày",
        "Chuyển cron job sang hàng đợi BullMQ, không còn mất đơn khi server khởi động lại",
        "Kèm cặp 2 bạn intern, viết tài liệu onboarding cho cả đội"
      ],
      tags: ["NestJS", "React", "Redis", "AWS"]
    },
    {
      company: "Studio Mây Xanh",
      role: "Thực tập sinh Backend",
      period: "07/2022 – 12/2022",
      location: "Bình Thạnh, TP. Hồ Chí Minh",
      summary: "Làm API và trang quản trị cho website của các khách hàng F&B và giáo dục.",
      highlights: [
        "Hoàn thành 6 dự án nhỏ, từ form đặt bàn đến hệ thống đăng ký khóa học",
        "Viết bộ test tích hợp đầu tiên của studio bằng Jest"
      ],
      tags: ["Node.js", "Express", "MySQL"]
    }
  ],

  education: [
    {
      school: "Trường ĐH Khoa học Tự nhiên, ĐHQG-HCM",
      degree: "Cử nhân Công nghệ Thông tin",
      period: "2018 – 2022",
      note: "GPA 3.4/4.0"
    }
  ],

  projects: [
    {
      title: "Sen Gateway",
      slug: "sen-gateway",
      category: "API thanh toán",
      year: "2026",
      role: "Backend lead",
      summary: "Cổng thanh toán hợp nhất ví điện tử, thẻ và QR ngân hàng sau một API duy nhất.",
      problem: "Mỗi cửa hàng phải tích hợp riêng 5 nhà cung cấp thanh toán, mỗi bên một kiểu callback, và lỗi trừ tiền hai lần xảy ra vài lần mỗi tuần.",
      idea: "Một lớp gateway viết bằng Go chuẩn hóa mọi nhà cung cấp về cùng một mô hình giao dịch, dùng idempotency key và outbox pattern để mỗi giao dịch chỉ được ghi nhận đúng một lần.",
      result: { value: "−68%", label: "độ trễ p99 (120ms xuống 38ms)" },
      tags: ["Go", "gRPC", "PostgreSQL", "Kafka", "Redis"],
      steps: [
        "Phỏng vấn đội vận hành, liệt kê 23 kiểu lỗi callback thực tế",
        "Thiết kế mô hình giao dịch chung và máy trạng thái",
        "Viết adapter cho từng nhà cung cấp, kèm bộ test hợp đồng",
        "Chạy song song với hệ thống cũ 4 tuần rồi chuyển hẳn"
      ],
      cover: "img/photo/sen-gateway.jpg",
      coverAlt: "Tủ rack với các module quang và dây cáp quang màu vàng cắm kín",
      coverCaption: "Phòng máy nơi ba node Sen Gateway chạy song song",
      link: "#",
      repo: "#"
    },
    {
      title: "Kho Lanh",
      slug: "kho-lanh",
      category: "SaaS dashboard",
      year: "2025",
      role: "Fullstack developer",
      summary: "Dashboard quản lý tồn kho đa chi nhánh cho doanh nghiệp vừa và nhỏ, chạy theo mô hình đa tenant.",
      problem: "Chủ cửa hàng theo dõi tồn kho bằng Excel, mỗi chi nhánh một file, cuối tháng mới biết hàng nào sắp hết.",
      idea: "Một SaaS đa tenant với cảnh báo tồn kho theo thời gian thực và báo cáo nhập xuất tự động mỗi sáng qua Zalo.",
      result: { value: "120", label: "doanh nghiệp đang trả phí" },
      tags: ["Next.js", "NestJS", "PostgreSQL", "Row Level Security"],
      steps: [
        "Tách tenant bằng Row Level Security của PostgreSQL",
        "Dựng dashboard Next.js với biểu đồ tồn kho theo chi nhánh",
        "Viết job báo cáo hằng ngày và tích hợp gửi tin Zalo OA"
      ],
      cover: "img/photo/kho-lanh.jpg",
      coverAlt: "Bàn làm việc với hai màn hình, một bên là code, một bên là giao diện dashboard",
      coverCaption: "Bàn làm việc những tuần dựng bản đầu của Kho Lanh",
      link: "#"
    },
    {
      title: "envguard",
      slug: "envguard",
      category: "CLI mã nguồn mở",
      year: "2024",
      role: "Tác giả, maintainer",
      summary: "CLI viết bằng Go kiểm tra file .env với schema trước khi deploy, bắt lỗi thiếu biến ngay trong CI.",
      problem: "Deploy thất bại lúc nửa đêm chỉ vì ai đó quên thêm một biến môi trường mới vào server.",
      idea: "Khai báo schema cho biến môi trường trong một file YAML, rồi để envguard so sánh và báo lỗi rõ ràng trong pipeline.",
      result: { value: "1.4k", label: "sao GitHub, 30+ contributor" },
      tags: ["Go", "Cobra", "GitHub Actions", "Open source"],
      steps: [
        "Viết bản đầu tiên trong một cuối tuần để dùng nội bộ",
        "Thêm GitHub Action chính thức và bản phát hành đa nền tảng",
        "Viết tài liệu tiếng Việt và tiếng Anh, nhận PR từ cộng đồng"
      ],
      cover: "img/photo/envguard.jpg",
      coverAlt: "Laptop mở trình soạn code cạnh bóng đèn sợi đốt bên cửa sổ lúc chiều tối",
      coverCaption: "Bản envguard đầu tiên được viết trong một cuối tuần",
      repo: "#"
    },
    {
      title: "Hẻm Chat",
      slug: "hem-chat",
      category: "Chat realtime",
      year: "2024",
      role: "Backend developer",
      summary: "Hệ thống chat chăm sóc khách hàng realtime, nhúng vào website bán hàng chỉ bằng một dòng script.",
      problem: "Khách nhắn qua nhiều kênh, nhân viên trả lời chậm và tin nhắn bị lạc khi đổi ca.",
      idea: "Gom tin nhắn về một hộp thư chung qua WebSocket, dùng Redis pub/sub để mở rộng ngang và tự chia cuộc trò chuyện cho nhân viên đang rảnh.",
      result: { value: "10k", label: "kết nối đồng thời trên 3 node" },
      tags: ["Node.js", "Socket.IO", "Redis", "PostgreSQL"],
      steps: [
        "Thiết kế giao thức tin nhắn và trạng thái đã đọc",
        "Mở rộng ngang bằng Redis adapter, test tải với k6",
        "Thêm phân chia cuộc trò chuyện theo ca làm việc"
      ],
      cover: "img/photo/hem-chat.jpg",
      coverAlt: "Hai tay gõ bàn phím trước màn hình đầy cửa sổ terminal và log hệ thống",
      coverCaption: "Test tải 10.000 kết nối, theo dõi bằng htop và log",
      link: "#",
      repo: "#"
    }
  ],

  awards: [
    { title: "Giải Nhì Fintech Hackathon 2024", issuer: "Hội Fintech TP. Hồ Chí Minh", year: "2024", link: "#" }
  ],

  testimonials: [
    {
      quote: "Khoa là người đầu tiên trong đội đọc log trước khi đoán nguyên nhân. Từ khi Khoa nhận phần đối soát, đội vận hành không còn phải thức khuya cuối tháng.",
      name: "Lê Thu Hà",
      role: "Engineering Manager, SenPay"
    },
    {
      quote: "Bạn ấy hỏi rất kỹ về nghiệp vụ kho trước khi viết dòng code nào. Bản dashboard đầu tiên đã dùng được ngay cho 3 chi nhánh của chúng tôi.",
      name: "Phạm Quốc Bảo",
      role: "Chủ chuỗi cửa hàng Bảo An Mart"
    }
  ],

  contact: {
    email: "khoa.tran@example.com",
    phone: "0900 000 000",
    message: "Có một API đang chậm, hoặc một ý tưởng cần backend vững? Gửi mình vài dòng, mình trả lời trong vòng 24 giờ.",
    links: [
      { label: "GitHub", url: "#", handle: "@khoatm" },
      { label: "LinkedIn", url: "#", handle: "in/tranminhkhoa" },
      { label: "Blog", url: "#", handle: "khoa.dev/blog" }
    ]
  }
};
