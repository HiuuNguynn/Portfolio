/* Nội dung demo, nhân vật, bệnh viện, trường học và người nhà đều hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Template "nurse" dùng schema chung (templates/SCHEMA.md). Template chỉ hiện:
   4 số liệu, 6 chip kỹ năng, 3 kinh nghiệm, 2 hoạt động, 3 dự án, 3 thư cảm ơn, 3 chứng nhận (dữ liệu có thể nhiều hơn).

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.prefix      Danh xưng nhỏ trước tên: "ĐD.", "CNĐD.", "ThS."                 (thiếu: không hiện)
   profile.accent      Phần tên in nghiêng màu đỏ, ví dụ "Hương"                       (thiếu: chữ cuối của tên)
   profile.chips       3–5 chip có emoji dưới câu giới thiệu                            (thiếu: lấy từ skills)
   profile.badges      2–3 bong bóng nhỏ bay quanh thẻ trực                             (thiếu: ẩn)
   profile.shift       Nội dung thẻ trực đeo ở phần đầu trang:                          (thiếu: dùng role + location)
     .org              tên nơi làm việc in trên dải đỏ
     .unit             khoa / đơn vị
     .hours            giờ ca trực, ví dụ "Ca đêm · 19:00 – 07:00"
     .id               mã nhân viên in cạnh mã vạch
   profile.avatarAlt   Ảnh thứ hai ở thẻ cảm ơn cuối trang                              (thiếu: dùng avatar)
   profile.carePlan    Tờ "Kế hoạch chăm sóc" kẹp trên bìa kẹp hồ sơ, phần Giới thiệu   (thiếu: ẩn bìa kẹp)
     .no               số phiếu in góc tờ
     .rows             [{ k, v }] 2–3 dòng mục tiêu / sự thật, mỗi dòng có ô đã đánh dấu
     .note             dòng chữ viết tay cuối tờ
   vitals              Tiêu đề phiếu theo dõi ở phần số liệu: { title, note }           (thiếu: chữ mặc định)
   projects[].emoji    biểu tượng sau tiêu đề dự án                                     (thiếu: ẩn)
   testimonials[].paper  "lined" | "card" | "sticky": kiểu giấy của thư cảm ơn          (thiếu: xoay vòng 3 kiểu)
   contact.hours       Giờ có thể liên lạc                                              (thiếu: ẩn dòng)
   contact.signoff     Lời nhắn viết tay cạnh ảnh cuối trang                            (thiếu: ẩn)
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "ĐD. Vũ Thị Mai Hương · Điều dưỡng hồi sức",
    description: "ĐD. Vũ Thị Mai Hương, điều dưỡng hồi sức tích cực mười năm: chăm sóc người bệnh thở máy, kèm điều dưỡng mới và đồng hành cùng người nhà."
  },

  profile: {
    prefix: "ĐD.",
    name: "Vũ Thị Mai Hương",
    shortName: "Mai Hương",
    accent: "Hương",
    role: "Điều dưỡng hồi sức",
    tagline: "Điều dưỡng hồi sức. Mình trực đêm bên những người bệnh nặng nhất, và giữ cho người nhà họ một chỗ dựa bình tĩnh.",
    bio: [
      "Mười năm ở khoa hồi sức dạy mình rằng chăm sóc tốt bắt đầu từ những việc rất nhỏ, làm đúng giờ, mỗi ca.",
      "Mình theo dõi máy thở, xoay trở, lau người, và luôn dành vài phút ngồi xuống giải thích cho người nhà.",
      "Giờ mình còn kèm điều dưỡng mới, để ca đêm nào cũng có người vững tay."
    ],
    location: "Hà Nội",
    availability: "Nhận chia sẻ chuyên môn ngoài giờ trực",
    avatar: "img/avatar.svg",
    avatarAlt: "img/avatar-coffee.svg",
    cv: "#",
    chips: ["🫀 Hồi sức tích cực", "🫁 Chăm sóc thở máy", "🌙 Trưởng nhóm ca đêm", "🤝 Đồng hành người nhà"],
    badges: ["1.400+ ca trực đêm 🌙", "BLS · ACLS ✅", "“Cô Hương ơi” 💛"],
    shift: {
      org: "BV Đa khoa Thuỷ Mộc",
      unit: "Khoa Hồi sức tích cực",
      hours: "Ca đêm · 19:00 – 07:00",
      id: "ĐD-0716"
    },
    carePlan: {
      no: "KH-07",
      rows: [
        { k: "Mục tiêu", v: "Không người bệnh nào thấy mình bị bỏ lại một mình trong đêm." },
        { k: "Đang học", v: "Chứng chỉ điều dưỡng chăm sóc giảm nhẹ, hoàn thành 06/2027." },
        { k: "Điều mình tin", v: "Một lời giải thích rõ ràng cũng là một phần của điều trị." }
      ],
      note: "Ký tên: Mai Hương ♡"
    }
  },

  vitals: {
    title: "Phiếu theo dõi",
    note: "mười năm, nhịp vẫn đều"
  },

  stats: [
    { value: "10", label: "năm ở hồi sức" },
    { value: "1.400+", label: "ca trực đêm" },
    { value: "32", label: "điều dưỡng mới đã kèm" },
    { value: "6", label: "chứng chỉ chuyên sâu" }
  ],

  skills: [
    { group: "Hồi sức", items: ["Chăm sóc thở máy", "Lọc máu liên tục", "Theo dõi huyết động"] },
    { group: "An toàn", items: ["Phòng loét tỳ đè", "Kiểm soát nhiễm khuẩn"] },
    { group: "Con người", items: ["Tư vấn người nhà", "Kèm cặp điều dưỡng mới"] }
  ],

  experience: [
    {
      company: "BV Đa khoa Thuỷ Mộc · Khoa Hồi sức tích cực",
      role: "Điều dưỡng hồi sức, trưởng nhóm ca đêm",
      period: "2019 – nay",
      location: "Hà Nội",
      summary: "Chăm sóc 4–6 người bệnh nặng mỗi ca, phụ trách nhóm năm điều dưỡng trực đêm.",
      highlights: ["Xây bảng xoay trở 2 giờ cho cả khoa", "Kèm 32 điều dưỡng mới qua ba tháng đầu"]
    },
    {
      company: "Trung tâm Cấp cứu Vân Hà",
      role: "Điều dưỡng cấp cứu",
      period: "2016 – 2019",
      location: "Hà Nội",
      summary: "Tiếp nhận và phân loại người bệnh cấp cứu, hỗ trợ ê-kíp hồi sinh tim phổi.",
      highlights: ["Thuộc nhóm phản ứng nhanh của trung tâm"]
    },
    {
      company: "Phòng khám Đa khoa Lam Kiều",
      role: "Điều dưỡng thực tập",
      period: "2015 – 2016",
      location: "Nam Định",
      summary: "Tiêm truyền, thay băng và hướng dẫn người bệnh mạn tính tự theo dõi tại nhà."
    }
  ],

  education: [
    { school: "Trường Đại học Y Dược Nam Kha", degree: "Cử nhân Điều dưỡng", period: "2011 – 2015", note: "Tốt nghiệp loại giỏi" }
  ],

  projects: [
    {
      title: "Xoay trở đúng giờ",
      emoji: "🛏️",
      slug: "xoay-tro",
      category: "An toàn người bệnh",
      year: "2024",
      summary: "Một chiếc đồng hồ xoay trở treo đầu giường, để cả ca nhìn là biết đến lượt nghiêng bên nào.",
      result: { value: "−41%", label: "ca loét tỳ đè mới" },
      steps: ["Đếm lại ca loét sáu tháng", "Vẽ đồng hồ xoay trở", "Tập huấn ba nhóm trực", "Đo lại sau một quý"],
      cover: "img/proj-turn.svg"
    },
    {
      title: "Thẻ chăm sóc thở máy",
      emoji: "🫁",
      slug: "the-tho-may",
      category: "Kiểm soát nhiễm khuẩn",
      year: "2023",
      summary: "Năm việc nhỏ cho người bệnh thở máy, gói trong một tấm thẻ bỏ túi để không ca nào bỏ sót.",
      result: { value: "96%", label: "ca làm đủ năm bước" },
      steps: ["Chọn năm việc cốt lõi", "In thẻ bỏ túi", "Kiểm tra chéo mỗi ca", "Báo cáo hằng tháng"],
      cover: "img/proj-vent.svg"
    },
    {
      title: "Lớp học cho người nhà",
      emoji: "💛",
      slug: "lop-nguoi-nha",
      category: "Giáo dục sức khoẻ",
      year: "2025",
      summary: "Bốn mươi lăm phút mỗi sáng thứ Bảy, để người nhà tự tin chăm người bệnh khi rời hồi sức.",
      result: { value: "180+", label: "người nhà đã học" },
      steps: ["Hỏi người nhà cần gì", "Soạn tờ gấp dễ đọc", "Dạy thực hành tại giường"],
      cover: "img/proj-family.svg"
    }
  ],

  activities: [
    {
      org: "Đội sơ cứu Mặt Trời Nhỏ",
      role: "Hướng dẫn viên tình nguyện",
      period: "2021 – nay",
      highlights: ["Dạy sơ cứu cơ bản cho hơn 900 học sinh"]
    },
    {
      org: "Hành trình Áo Trắng Lên Bản",
      role: "Điều dưỡng tình nguyện",
      period: "2022 – 2024",
      highlights: ["Bốn chuyến khám sức khoẻ miễn phí vùng cao"]
    }
  ],

  awards: [
    { title: "Điều dưỡng tận tâm của năm", issuer: "BV Đa khoa Thuỷ Mộc", year: "2024" },
    { title: "Chứng chỉ ACLS", issuer: "Hội Hồi sức Nam Kha", year: "2023" },
    { title: "Giảng viên lâm sàng", issuer: "Trường ĐH Y Dược Nam Kha", year: "2022" }
  ],

  testimonials: [
    {
      quote: "Những đêm bố tôi khó thở, cô Hương ngồi lại giải thích từng con số trên máy. Cả nhà ngủ được vì có cô.",
      name: "Chị Ngọc Lan",
      role: "con gái người bệnh giường 7",
      paper: "lined"
    },
    {
      quote: "Cháu cảm ơn cô đã gội đầu cho bà trước hôm bà chuyển khoa. Bà cười suốt buổi chiều hôm ấy.",
      name: "Bé Minh Khôi",
      role: "cháu nội người bệnh",
      paper: "card"
    },
    {
      quote: "Lúc tôi rối nhất, cô viết cho tôi một mẩu giấy: giờ thăm, số khoa, và những việc tôi có thể làm cho vợ.",
      name: "Anh Đức Phong",
      role: "chồng người bệnh",
      paper: "sticky"
    }
  ],

  contact: {
    email: "maihuong.dieuduong@example.com",
    phone: "0900 000 000",
    hours: "Sau 8:00 sáng các ngày không trực",
    message: "Bạn cần một điều dưỡng hồi sức cho ê-kíp, một buổi chia sẻ về chăm sóc người bệnh nặng, hay chỉ muốn hỏi về nghề? Cứ nhắn mình nhé.",
    signoff: "Hết ca rồi, cà phê đã sẵn ☕",
    links: [
      { label: "Zalo", url: "#", handle: "Mai Hương ĐD" },
      { label: "LinkedIn", url: "#", handle: "/in/maihuong-icu" },
      { label: "Facebook", url: "#", handle: "Ca Đêm Của Hương" }
    ]
  }
};
