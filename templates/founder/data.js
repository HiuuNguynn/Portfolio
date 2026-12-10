/* Nội dung demo, nhân vật và công ty hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Template "founder" dùng schema chung (docs/SCHEMA.md). Template hiện tối đa:
   6 cột mốc, 6 sản phẩm, 2 số liệu, 8 chip kỹ năng, 4 kinh nghiệm, 3 lời nhận xét, 5 trích dẫn báo chí.

   Ảnh: mọi ảnh trong img/photo/ là ảnh Unsplash dùng làm mẫu (nguồn ở img/photo/CREDITS.md).
   Thay bằng ảnh thật của khách: cùng tên file hoặc sửa đường dẫn bên dưới. Ảnh ngang hay dọc
   đều được, khung tự cắt (object-fit); nên nén ≤ 250 KB, cạnh dài ≤ 1600px.

   Trường TUỲ CHỌN riêng của template (thiếu thì ô tương ứng tự ẩn hoặc dùng dự phòng):

   profile.photo        Ảnh chân dung thật, ô lớn đầu trang      (thiếu: profile.avatar, rồi chữ cái đầu)
   profile.photoAlt     Mô tả ảnh cho người đọc màn hình          (thiếu: "Chân dung <tên>")
   profile.photoCaption Chú thích nhỏ dưới ảnh: nơi chụp, tháng   (thiếu: tên thành phố)
   profile.taglineMark  Một cụm từ trong tagline được gạch chân tay (thiếu hoặc không khớp: không gạch)
   profile.status      Một dòng chữ thường ở khối liên hệ, ví dụ "Đang gọi vốn Series A" (thiếu: ẩn)
   profile.city        Tên thành phố trên ô đồng hồ                        (thiếu: profile.location, rồi "Việt Nam")
   profile.timezone    Múi giờ IANA cho đồng hồ sống                       (thiếu: "Asia/Ho_Chi_Minh")
   profile.workHours   [giờ bắt đầu, giờ kết thúc] tô trên thanh 24 giờ     (thiếu: [8, 22])
   profile.replyTime   Câu ngắn dưới đồng hồ, ví dụ "Trả lời trong 4 giờ"   (thiếu: ẩn)

   product   Ô "đang xây":  { name, version?, status?, progress? (0–100), building?: ["dòng log", …] }
             (thiếu: ẩn ô)
   live      Ô số liệu sống: { label, value (số), note?, jitter? (biên độ nhảy, mặc định 1%) }
             (thiếu: ẩn ô)
   team      Ô đội ngũ: { count, label?, photo?, photoAlt?, caption?, members?: ["Chữ cái đầu", …], hiring?: ["Vị trí", …] }
             có photo: ảnh đội phủ kín ô; không có: vòng chữ cái đầu từ members   (thiếu team: ẩn ô)
   press     Trích dẫn báo chí xoay vòng trên ô đầu trang: [{ quote, outlet, date?, link? }]
             (thiếu: ẩn ô)
   milestones  Dòng thời gian cột mốc: [{ date, title, text?, now? }]  — now: true là cột mốc "đang làm"
             (thiếu: dùng experience theo thứ tự thời gian)
   backers   Nhà đầu tư / đối tác chạy thành dải chữ: ["Tên", …]       (thiếu: ẩn dải)
   projects[].status   Chữ nhỏ màu bạc hà cạnh năm, ví dụ "Đang xây"    (thiếu: ẩn)
   projects[].cover    Ảnh bìa thẻ sản phẩm, ví dụ "img/photo/x.jpg"     (thiếu hoặc lỗi: thẻ không ảnh)
   projects[].coverAlt / coverCaption   Mô tả ảnh / chú thích nhỏ trên ảnh
   stats      Chỉ hiện tối đa 2 số, mỗi số kèm một câu ngữ cảnh trong label.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Ninh Hà My · Founder & CEO, Bảng Xanh",
    description: "Ninh Hà My, nhà sáng lập Bảng Xanh: ứng dụng luyện thi cho học sinh tỉnh lẻ. Cột mốc, sản phẩm, đội ngũ và lịch hẹn cà phê."
  },

  profile: {
    name: "Ninh Hà My",
    shortName: "Hà My",
    role: "Founder & CEO, Bảng Xanh",
    status: "Đang gọi vốn Series A",
    tagline: "Mình xây Bảng Xanh: một gia sư giỏi trong túi cho học sinh tỉnh lẻ, giá bằng cốc trà sữa mỗi tuần.",
    bio: [
      "Mình lớn lên ở Phủ Lý, đi xe khách lên Hà Nội học thêm mỗi cuối tuần suốt năm lớp 9.",
      "Sau 4 năm làm sản phẩm ở một ví điện tử, mình nghỉ việc để học sinh không phải đi chuyến xe đó nữa.",
      "Bảng Xanh hôm nay có 18 người, văn phòng nhỏ ở Hà Nội và một nhóm giáo viên trải khắp 41 tỉnh."
    ],
    location: "Hà Nội",
    city: "Hà Nội",
    timezone: "Asia/Ho_Chi_Minh",
    workHours: [8, 22],
    replyTime: "Trả lời email trong 4 giờ",
    availability: "Nhận lời nói chuyện ở sự kiện giáo dục, 2 buổi mỗi quý",
    taglineMark: "học sinh tỉnh lẻ",
    photo: "img/photo/ha-my-portrait.jpg",
    photoAlt: "Ninh Hà My mặc sơ mi trắng, ngồi trên ghế gỗ cạnh chậu cây, tay chống cằm, cười nhìn sang bên",
    photoCaption: "Văn phòng Bảng Xanh, Hà Nội · 10/2026"
  },

  product: {
    name: "Bảng Xanh",
    version: "3.0",
    status: "đang xây",
    progress: 72,
    building: [
      "chấm bài viết tay qua ảnh chụp",
      "lộ trình ôn thi lớp 10 theo tỉnh",
      "chế độ học khi mất sóng",
      "báo cáo tuần gửi phụ huynh qua Zalo"
    ]
  },

  live: {
    label: "Học sinh đang học lúc này",
    value: 2418,
    note: "126.000 học sinh · 41 tỉnh"
  },

  team: {
    count: 18,
    label: "người trong đội",
    photo: "img/photo/team-lunch.jpg",
    photoAlt: "Bảy người trong đội ngồi quanh bàn gỗ dài trong bếp văn phòng, nói chuyện và cười, nhìn qua vách kính",
    caption: "Bữa trưa thứ Sáu",
    members: ["HM", "TK", "LA", "PD", "NV", "QT", "MH"],
    hiring: ["Kỹ sư ML", "Giáo viên Toán"]
  },

  press: [
    { quote: "Một trong số ít startup giáo dục đo được điểm thi thật sự tăng, không chỉ số lượt tải.", outlet: "Tạp chí Khởi Nghiệp Số", date: "09/2026" },
    { quote: "Hà My nói về học sinh tỉnh lẻ như người từng là một trong số họ, vì cô ấy đúng là vậy.", outlet: "Podcast Người Xây Việc", date: "05/2026" },
    { quote: "Bảng Xanh chọn con đường chậm: giáo viên thật duyệt từng bài giảng trước khi lên app.", outlet: "Bản tin Giáo Dục Mới", date: "11/2025" }
  ],

  milestones: [
    { date: "03/2021", title: "Ý tưởng trên chuyến xe khách", text: "Bản nháp đầu tiên viết trong 2 tiếng từ Phủ Lý lên Hà Nội." },
    { date: "11/2021", title: "Gọi vốn pre-seed 250.000 USD", text: "Dẫn đầu bởi Quỹ Hạt Giống Sông Hồng." },
    { date: "08/2022", title: "Ra mắt ứng dụng", text: "5.000 học sinh trong tháng đầu, phần lớn từ nhóm Zalo phụ huynh." },
    { date: "06/2024", title: "Gọi vốn seed 2,1 triệu USD", text: "Mekong Bloom Ventures dẫn vòng, Gió Nam Capital cùng tham gia." },
    { date: "07/2025", title: "100.000 học sinh, 41 tỉnh", text: "Điểm thi lớp 10 trung bình của học sinh dùng đều tăng 1,4 điểm." },
    { date: "2026", title: "Bảng Xanh 3.0", text: "Chụp ảnh bài làm, nhận lời chữa trong 30 giây.", now: true }
  ],

  backers: [
    "Quỹ Hạt Giống Sông Hồng",
    "Mekong Bloom Ventures",
    "Gió Nam Capital",
    "Mạng lưới Thiên thần Cầu Rồng",
    "Vườn Ươm Đà Nẵng Mở",
    "Quỹ Học Bổng Cánh Diều"
  ],

  stats: [
    { value: "126.000", label: "học sinh đã học trên Bảng Xanh từ 2022, hơn một nửa ở xã và thị trấn của 41 tỉnh." },
    { value: "+1,4 điểm", label: "điểm thi lớp 10 trung bình của học sinh luyện đều 3 buổi mỗi tuần, khảo sát năm 2025." }
  ],

  skills: [
    { group: "Việc của founder", items: ["Gọi vốn", "Chiến lược sản phẩm", "Tuyển dụng", "Tăng trưởng B2C", "Làm việc với Bộ & Sở GD", "Thuyết trình"] }
  ],

  experience: [
    { company: "Bảng Xanh", role: "Founder & CEO", period: "2021 – nay", summary: "Từ một bản nháp đến 18 người và 126.000 học sinh." },
    { company: "Ví Nhanh", role: "Senior Product Manager", period: "2017 – 2021", summary: "Dẫn nhóm thanh toán học phí, 1,2 triệu giao dịch mỗi tháng." },
    { company: "Dự án Lớp Học Gió", role: "Giáo viên tình nguyện", period: "2015 – 2016", summary: "Dạy Toán cho học sinh lớp 9 ở Mù Cang Chải." }
  ],

  education: [
    { school: "Trường Đại học Hồng Hà", degree: "Cử nhân Kinh tế đối ngoại", period: "2013 – 2017" }
  ],

  projects: [
    {
      title: "Bảng Xanh cho học sinh", slug: "app-hoc-sinh", category: "Ứng dụng di động", year: "2022",
      summary: "Bài luyện 15 phút mỗi ngày, bám đề thi lớp 10 của từng tỉnh.",
      result: { value: "4,8/5", label: "trên 31.000 đánh giá" },
      cover: "img/photo/students-ao-dai.jpg", link: "#",
      coverAlt: "Tám nữ sinh mặc áo dài trắng khoanh tay đứng trước sân trường",
      coverCaption: "Học trò lớp 12 ngày chụp kỷ yếu"
    },
    {
      title: "Chấm bài bằng ảnh chụp", slug: "cham-bai", category: "AI · Thử nghiệm", year: "2026", status: "Đang xây",
      summary: "Chụp bài làm trên giấy, nhận lời chữa từng bước trong 30 giây.",
      result: { value: "92%", label: "khớp với giáo viên chấm" },
      cover: "img/photo/handwritten-work.jpg", link: "#",
      coverAlt: "Bàn tay cầm bút viết vào sổ trên mặt bàn gỗ, cạnh vài người đang ngồi họp"
    },
    {
      title: "Bảng điều khiển giáo viên", slug: "giao-vien", category: "Web cho trường học", year: "2024",
      summary: "Giáo viên thấy ngay em nào hổng kiến thức nào, trước buổi học.",
      result: { value: "620", label: "trường đang dùng" },
      cover: "img/photo/teacher-laptop.jpg", link: "#",
      coverAlt: "Bàn tay gõ máy tính xách tay đang mở biểu đồ, cạnh chậu xương rồng nhỏ trên bàn gỗ"
    },
    {
      title: "Lớp Hè 0 Đồng", slug: "lop-he", category: "Chương trình cộng đồng", year: "2025",
      summary: "Mỗi mùa hè mở miễn phí toàn bộ khoá ôn thi cho học sinh vùng khó.",
      result: { value: "38.000", label: "học sinh tham gia" },
      cover: "img/photo/summer-volunteers.jpg", link: "#",
      coverAlt: "Nhóm tình nguyện viên áo xanh cười vẫy tay trên thùng xe công nông chạy trên đường đất đỏ",
      coverCaption: "Đội tình nguyện lên bản, hè 2025"
    }
  ],

  testimonials: [
    { quote: "Hà My gửi báo cáo cho nhà đầu tư đúng ngày mùng 5, kể cả tháng số liệu xấu. Tôi tin những người như vậy.", name: "Lâm Bảo Ngọc", role: "Partner, Mekong Bloom Ventures" },
    { quote: "Lần đầu tiên tôi biết em nào trong lớp hổng phần hình học trước khi chấm bài kiểm tra.", name: "Cô Đỗ Thị Hạnh", role: "Giáo viên Toán, THCS Kim Bảng" },
    { quote: "Chị ấy phỏng vấn tôi bằng một câu: kể về lần em sai và sửa thế nào. Ba năm rồi tôi vẫn ở đây.", name: "Trịnh Quốc Khánh", role: "CTO, Bảng Xanh" }
  ],

  contact: {
    email: "hamy@example.com",
    phone: "0900 000 000",
    message: "Bạn làm giáo dục, đầu tư hay muốn về đội? Hẹn mình một cốc cà phê 30 phút.",
    links: [
      { label: "LinkedIn", url: "#", handle: "/in/ninhhamy" },
      { label: "Bản tin", url: "#", handle: "Thư Người Xây" },
      { label: "X", url: "#", handle: "@hamy.builds" }
    ]
  }
};
