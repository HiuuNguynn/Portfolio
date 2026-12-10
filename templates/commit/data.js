/*
  commit · data.js
  Toàn bộ nội dung của trang nằm ở đây (window.PORTFOLIO). Xem docs/SCHEMA.md.

  Trường riêng của mẫu "commit" (đều tuỳ chọn, thiếu thì tự ẩn hoặc dùng giá trị mặc định):
  - profile.handle:   tên ngắn kiểu mono trên logo, ví dụ "giabach". Mặc định: shortName viết thường.
  - profile.seeking:  vị trí đang tìm, hiện to ở khối "Đang tìm" cuối trang. Mặc định: profile.role.
  - profile.badge:    thẻ đeo hackathon ở hero: { event, year, team, id }. Thiếu thì thẻ ghi "Hackathon" và mã từ chữ cái đầu tên.
  - profile.photo:    ảnh chân dung THẬT (in trên thẻ đeo và ảnh in ở mục Giới thiệu). Thiếu thì dùng profile.avatar, rồi tới chữ cái đầu tên.
  - profile.photoAlt, profile.photoCaption: mô tả ảnh và chú thích dưới ảnh in (ví dụ nơi chụp, năm).
  - profile.photoPosition: điểm lấy nét khi cắt ảnh, kiểu CSS object-position, ví dụ "60% 30%".
  - profile.cover:    ảnh bìa toàn màn hình ở hero: { src, alt, place, caption, position, positionMobile }
                      (hoặc chỉ một đường dẫn). Chọn ảnh có vùng tối/yên ở nửa dưới bên trái để đặt tên.
                      Thiếu thì hero dùng nền xanh đen trơn.
  - projects[].cover: ảnh thật của dự án (ảnh màn hình, ảnh lúc làm). coverAlt, coverCaption tuỳ chọn.

  Ảnh trong img/photo/ là ảnh mẫu từ Unsplash (xem img/photo/CREDITS.md). Hãy thay bằng ảnh của chính bạn.
  - activity:         bản đồ một năm viết code (điểm nhấn của mẫu).
      start: ngày đầu tiên "YYYY-MM-DD" (nên là thứ Hai).
      days:  chuỗi, mỗi ký tự là số lần commit của một ngày, hệ 36 (0–9 rồi a=10 … z=35). Có thể xuất từ git log.
      notes: [{ date: "YYYY-MM-DD", label }] mốc chú thích dưới bản đồ (tối đa 5).
      unit:  đơn vị hiển thị, mặc định "commit".
    Thiếu activity thì cả mục bản đồ được ẩn.
  - projects[].langs:   [{ name, pct }] thanh ngôn ngữ của repo (tổng ~100).
  - projects[].stars, .forks: số sao / số fork hiện ở chân thẻ.
  - projects[].install: ["dòng lệnh", …] khối "Chạy thử" trong popup README.
  - projects[].features: ["…"] gạch đầu dòng tính năng trong README.
  - education[].gpa, .rank: điểm trung bình và xếp loại cho bảng điểm.
  - education[].courses: [{ code, name, credits, grade }] các môn tiêu biểu (≤ 10).
  - awards[].rank:     hạng/giải (ví dụ "Giải Nhì") in to trên huy hiệu hackathon.
  - activities[]:      dùng chuẩn SCHEMA, hiện chung "nhật ký" với kinh nghiệm.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Lý Gia Bách · Sinh viên Khoa học máy tính",
    description: "Lý Gia Bách, sinh viên năm 4 Khoa học máy tính, đang tìm vị trí Fresher Backend: dự án, bảng điểm và một năm viết code."
  },

  profile: {
    name: "Lý Gia Bách",
    shortName: "Bách",
    handle: "giabach",
    role: "Sinh viên năm 4 · Khoa học máy tính",
    tagline: "Mình thích biến những phiền toái nhỏ của sinh viên thành phần mềm chạy thật, có người dùng thật.",
    bio: [
      "Mình học Khoa học máy tính và dành phần lớn buổi tối cho backend, hệ phân tán và những công cụ nhỏ giúp bạn bè đỡ mất thời gian.",
      "Sau hai kỳ thực tập và ba lần thức trắng ở hackathon, mình muốn vào một đội làm sản phẩm thật, nơi code được review kỹ và người mới được hỏi nhiều."
    ],
    location: "Đà Nẵng",
    availability: "Đang tìm việc fresher từ 07/2027",
    seeking: "Fresher Backend / Fullstack",
    photo: "img/photo/portrait.jpg",
    photoAlt: "Lý Gia Bách, áo thun trắng, đang nhìn màn hình laptop bên cửa sổ",
    photoCaption: "Phòng tự học tầng 4, thư viện trường. 10/2026.",
    photoPosition: "60% 30%",
    cover: {
      src: "img/photo/hero-night.jpg",
      alt: "Một người đeo tai nghe ngồi viết code trong phòng tối, màn hình lớn hiện mã nguồn",
      place: "1:40 sáng",
      caption: "Tuần nộp đồ án Hệ phân tán, phòng trọ ở Đà Nẵng. Bàn phím ồn nhất dãy.",
      position: "50% 30%",
      positionMobile: "20% 30%"
    },
    cv: "#",
    badge: { event: "Hackathon Đêm Trắng", year: "2026", team: "Đội Bún Chả Lambda", id: "HK-0427" }
  },

  /* stats: mẫu này không in hàng số liệu; GPA và số commit đã nằm trong bảng điểm và bản đồ. */
  stats: [
    { value: "3.52", label: "GPA / 4.0, xếp loại Giỏi" },
    { value: "12", label: "repo công khai" },
    { value: "3", label: "lần vào chung kết hackathon" },
    { value: "2", label: "kỳ thực tập backend" }
  ],

  activity: {
    start: "2025-12-08",
    unit: "commit",
    days: "54100005447010144500361034002052000000100000001002324402340201010000000000000560552024451006575b5983532664632617a463454ae267131465561214580065547000000230003701365022104020002007621400021001000100437001035272100558320390b4004148b108907701852d700b593c002046a0066a7d002402302632020024064020604110416400000470114463cvq33261301030101b07bf8836762438d173c88745098c704074",
    notes: [
      { date: "2026-01-12", label: "Thi cuối kỳ I" },
      { date: "2026-02-17", label: "Nghỉ Tết" },
      { date: "2026-03-09", label: "Chuỗi đồ án 47 ngày" },
      { date: "2026-07-06", label: "Thực tập backend" },
      { date: "2026-10-17", label: "Hackathon 36 giờ" }
    ]
  },

  skills: [
    { group: "Ngôn ngữ", items: ["Go", "TypeScript", "Python", "Java"] },
    { group: "Hệ thống", items: ["PostgreSQL", "Redis", "Docker", "Linux"] }
  ],

  projects: [
    {
      title: "Tuyến Xe",
      slug: "tuyen-xe",
      category: "Đồ án",
      year: "2026",
      role: "Backend, 1/3 thành viên",
      summary: "App xem xe buýt đang ở đâu và mấy phút nữa tới trạm, cho sinh viên hay lỡ chuyến.",
      problem: "Bảng giờ in sẵn ở trạm thường lệch 10–15 phút, sinh viên đứng chờ mà không biết xe đã qua hay chưa.",
      idea: "Gom vị trí từ điện thoại tài xế tình nguyện, làm mượt bằng bộ lọc Kalman rồi đẩy thời gian tới trạm qua WebSocket.",
      features: ["Bản đồ xe theo thời gian thực", "Ước lượng phút tới trạm", "Báo khi xe còn 2 trạm"],
      install: ["git clone https://example.com/giabach/tuyen-xe", "cd tuyen-xe && docker compose up", "open http://localhost:8080"],
      result: { value: "1.8s", label: "độ trễ trung bình từ xe tới màn hình" },
      langs: [{ name: "Go", pct: 54 }, { name: "Dart", pct: 38 }, { name: "SQL", pct: 8 }],
      stars: 128, forks: 14,
      tags: ["Go", "Flutter", "WebSocket", "PostGIS"],
      cover: "img/photo/cover-code-laptop.jpg",
      coverAlt: "Laptop mở trình soạn thảo, hai tay đang gõ code",
      link: "#", repo: "#"
    },
    {
      title: "Rác Thông Minh",
      slug: "rac-thong-minh",
      category: "Hackathon",
      year: "2026",
      role: "Mô hình & thiết bị",
      summary: "Thùng rác dùng camera nhận diện nhựa, kim loại, hữu cơ và tự gạt vào đúng ngăn.",
      problem: "Ký túc xá có ba ngăn rác nhưng gần như ai cũng bỏ chung một ngăn.",
      idea: "Mô hình CNN nhỏ chạy trên Raspberry Pi 4, huấn luyện lại bằng 2.400 ảnh tự chụp ở căng tin trong một đêm.",
      features: ["Nhận diện 3 loại rác", "Chạy offline trên Pi 4", "Đếm số lượng theo ngày"],
      install: ["pip install -r requirements.txt", "python detect.py --cam 0"],
      result: { value: "91%", label: "độ chính xác trên ảnh thật ở ký túc xá" },
      langs: [{ name: "Python", pct: 81 }, { name: "C++", pct: 12 }, { name: "Shell", pct: 7 }],
      stars: 64, forks: 9,
      tags: ["PyTorch", "Raspberry Pi", "OpenCV"],
      cover: "img/photo/cover-hackathon.jpg",
      coverAlt: "Phòng hackathon đông người, các đội ngồi dọc bàn dài với laptop",
      coverCaption: "Đêm Trắng, giờ thứ 20",
      link: "#", repo: "#"
    },
    {
      title: "kvmini",
      slug: "kvmini",
      category: "Môn học",
      year: "2026",
      role: "Một mình",
      summary: "Kho key-value phân tán viết từ đầu bằng Go, tự bầu lại leader khi một máy chết.",
      problem: "Đồ án môn Hệ phân tán: hiểu Raft bằng cách tự viết, không dùng thư viện có sẵn.",
      idea: "Cài đặt bầu leader, nhân bản log và snapshot; kiểm thử bằng cách ngắt mạng ngẫu nhiên giữa các node.",
      features: ["Bầu leader theo Raft", "Snapshot và khôi phục", "Bộ test ngắt mạng ngẫu nhiên"],
      install: ["go install example.com/giabach/kvmini@latest", "kvmini cluster --nodes 5", "kvmini bench -c 64"],
      result: { value: "18k", label: "thao tác mỗi giây trên 5 node" },
      langs: [{ name: "Go", pct: 93 }, { name: "Makefile", pct: 7 }],
      stars: 211, forks: 23,
      tags: ["Go", "Raft", "gRPC"],
      cover: "img/photo/cover-desk-night.jpg",
      coverAlt: "Hai màn hình đầy mã nguồn và bàn phím cơ trong ánh đèn cam ban đêm",
      repo: "#"
    },
    {
      title: "Chợ Sách Cũ",
      slug: "cho-sach-cu",
      category: "Dự án cá nhân",
      year: "2025",
      role: "Fullstack",
      summary: "Nơi sinh viên bán lại giáo trình cũ cho khoá dưới, hẹn gặp ngay ở trường.",
      problem: "Giáo trình mới đắt, còn nhóm mua bán trên mạng xã hội thì trôi bài rất nhanh.",
      idea: "Tìm sách theo mã môn học, chỉ hiện người bán cùng trường và gợi ý chỗ hẹn trong khuôn viên.",
      features: ["Tìm theo mã môn học", "Lọc theo trường", "Nhắn tin hẹn gặp"],
      install: ["pnpm install", "pnpm db:seed", "pnpm dev"],
      result: { value: "2.310", label: "cuốn sách đã trao tay" },
      langs: [{ name: "TypeScript", pct: 72 }, { name: "CSS", pct: 17 }, { name: "SQL", pct: 11 }],
      stars: 47, forks: 6,
      tags: ["Next.js", "PostgreSQL", "Prisma"],
      cover: "img/photo/cover-study-hall.jpg",
      coverAlt: "Nhìn từ trên xuống: sinh viên ngồi học quanh hai dãy bàn, sách và laptop",
      link: "#", repo: "#"
    },
    {
      title: "Bot Lịch Thi",
      slug: "bot-lich-thi",
      category: "Dự án cá nhân",
      year: "2025",
      role: "Một mình",
      summary: "Chatbot đọc lịch thi từ cổng đào tạo và nhắc trước một ngày, kèm số phòng.",
      problem: "Lịch thi đăng dạng bảng dài, nhiều bạn nhầm ca hoặc nhầm phòng.",
      idea: "Bóc dữ liệu lịch thi, lưu theo mã sinh viên và gửi nhắc qua ứng dụng nhắn tin.",
      features: ["Nhắc trước 1 ngày", "Tra phòng thi", "Tự cập nhật khi lịch đổi"],
      install: ["pip install -r requirements.txt", "python bot.py"],
      result: { value: "860", label: "sinh viên dùng trong kỳ thi đầu tiên" },
      langs: [{ name: "Python", pct: 88 }, { name: "Dockerfile", pct: 12 }],
      stars: 39, forks: 4,
      tags: ["Python", "FastAPI", "SQLite"],
      cover: "img/photo/cover-lab.jpg",
      coverAlt: "Sinh viên chống cằm nhìn màn hình trong phòng máy của khoa",
      repo: "#"
    }
  ],

  experience: [
    {
      company: "Công ty Phần mềm Hải Vân",
      role: "Thực tập sinh Backend",
      period: "07/2026 – 08/2026",
      location: "Đà Nẵng",
      summary: "Viết API thanh toán nội bộ bằng Go và giảm thời gian chạy test từ 9 xuống 3 phút."
    },
    {
      company: "Nhóm nghiên cứu Hệ thống phân tán",
      role: "Trợ giảng môn Cấu trúc dữ liệu",
      period: "02/2026 – 06/2026",
      summary: "Chấm bài lab cho 120 sinh viên, viết bộ chấm tự động bằng Python."
    },
    {
      company: "Studio Ứng dụng Sơn Trà",
      role: "Thực tập sinh Fullstack",
      period: "07/2025 – 08/2025",
      summary: "Làm trang quản trị đơn hàng bằng Next.js, lần đầu được review code nghiêm túc."
    }
  ],

  activities: [
    {
      org: "CLB Lập trình Sinh viên",
      role: "Trưởng ban kỹ thuật",
      period: "2024 – nay",
      highlights: ["Tổ chức 6 buổi workshop Git và Docker cho tân sinh viên"]
    }
  ],

  education: [
    {
      school: "Trường Đại học Kỹ thuật Miền Trung",
      degree: "Cử nhân Khoa học máy tính",
      period: "2023 – 2027",
      gpa: "3.52",
      rank: "Giỏi",
      note: "Học bổng khuyến khích 4 học kỳ",
      courses: [
        { code: "CS201", name: "Cấu trúc dữ liệu & giải thuật", credits: 4, grade: "A" },
        { code: "CS305", name: "Hệ điều hành", credits: 3, grade: "A" },
        { code: "CS312", name: "Cơ sở dữ liệu", credits: 3, grade: "B+" },
        { code: "CS320", name: "Mạng máy tính", credits: 3, grade: "B+" },
        { code: "CS401", name: "Hệ phân tán", credits: 3, grade: "A" },
        { code: "CS410", name: "Học máy", credits: 3, grade: "A" },
        { code: "CS415", name: "Công nghệ phần mềm", credits: 3, grade: "B" },
        { code: "MA203", name: "Xác suất thống kê", credits: 3, grade: "A" }
      ]
    }
  ],

  awards: [
    { title: "Hackathon Đêm Trắng", issuer: "Thùng rác phân loại bằng camera", year: "2026", rank: "Giải Nhì" },
    { title: "Cuộc thi Ý tưởng Giao thông Xanh", issuer: "App Tuyến Xe", year: "2025", rank: "Top 5" },
    { title: "Olympic Tin học Sinh viên", issuer: "Khối chuyên tin, vòng khu vực", year: "2024", rank: "Khuyến khích" }
  ],

  testimonials: [
    {
      quote: "Bách hỏi rất nhiều, và hầu hết là câu hỏi đúng. Hết kỳ thực tập, phần API của em vẫn chạy nguyên trên môi trường thật.",
      name: "Anh Tôn Thất Duy",
      role: "Trưởng nhóm backend, nơi Bách thực tập"
    },
    {
      quote: "Đồ án Raft của Bách là bài duy nhất trong lớp tự viết bộ test ngắt mạng. Em hiểu vì sao nó chạy, không chỉ là nó chạy.",
      name: "TS. Khúc Minh Tâm",
      role: "Giảng viên môn Hệ phân tán"
    }
  ],

  contact: {
    email: "giabach@example.com",
    phone: "0900 000 000",
    message: "Nếu đội của bạn cần một fresher thích đọc log và viết test, mình rất muốn được nói chuyện.",
    links: [
      { label: "Kho mã", url: "#", handle: "giabach" },
      { label: "LinkedIn", url: "#", handle: "ly-gia-bach" },
      { label: "Blog", url: "#", handle: "nhật ký học Go" }
    ]
  }
};
