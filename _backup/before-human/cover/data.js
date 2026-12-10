/*
  cover · data.js
  Toàn bộ nội dung của trang nằm ở đây (window.PORTFOLIO). Xem templates/SCHEMA.md.

  Trường riêng của mẫu "cover" (đều tuỳ chọn, thiếu thì có giá trị mặc định hoặc tự ẩn):
  - cover.masthead:  chữ măng-sét trên bìa. Mặc định: profile.shortName (hoặc tên đầy đủ), in hoa.
  - cover.issue:     số báo, ví dụ "Số 08". Mặc định "Số 01".
  - cover.date:      kỳ phát hành, ví dụ "Tháng 12 · 2026". Mặc định ẩn.
  - cover.edition:   dòng nhỏ đầu bìa, ví dụ "Ấn bản đặc biệt: Sự kiện & Truyền thông".
  - cover.price:     "giá bìa" vui, ví dụ "1 tách cà phê". Thiếu thì ẩn.
  - cover.barcode:   dãy số dưới mã vạch. Mặc định sinh từ số báo.
  - cover.sticker:   chữ trong tem tròn hồng trên bìa (≤ 5 từ). Mặc định dùng profile.availability; thiếu cả hai thì ẩn.
  - cover.lines[]:   các dòng tít trên bìa, mỗi dòng là một liên kết tới một phần của trang:
        { big?: "5.000", text: "khách trong một đêm hội", kicker?: "Trang bìa",
          to: "about" | "work" | "press" | "experience" | "contact" | "<slug dự án>" }
      Dòng đầu tiên có `big` được in to nhất. Tối đa 5 dòng. Thiếu thì tự tạo từ dự án và phần giới thiệu.
  - profile.quote:   câu trích lớn ở trang Chân dung. Thiếu thì ẩn.
  - projects[].venue, .guests: nơi tổ chức, quy mô (hiện ở chú thích ảnh). Thiếu thì ẩn.
  - press[]:         { outlet, title, year?, url? } các bài báo đã viết về bạn/sự kiện (tên báo bịa).
                     Hiện cạnh lời khen ở trang Báo chí; thiếu thì dùng awards[].
  Dự án đầu tiên là "bài trang bìa" (dàn trang lớn); các dự án còn lại (tối đa 5) xếp thành lưới bài ngắn.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Kha Mỹ Linh · PR & Event Manager",
    description: "Kha Mỹ Linh tổ chức sự kiện và làm truyền thông cho thương hiệu: lễ hội nghìn khách, họp báo ra mắt, gala doanh nghiệp."
  },

  cover: {
    masthead: "Mỹ Linh",
    issue: "Số 08",
    date: "Tháng 12 · 2026",
    edition: "Ấn bản đặc biệt: Sự kiện & Truyền thông",
    price: "1 tách cà phê",
    barcode: "8 936000 000089",
    sticker: "Nhận dự án Tết 2027",
    lines: [
      { big: "5.000", text: "khách trong một đêm hội, không ai chờ quá 4 phút", kicker: "Trang bìa", to: "den-long-pho-hoi" },
      { text: "8 năm đứng sau cánh gà", kicker: "Chân dung", to: "about" },
      { big: "48", text: "bài báo sau một buổi họp báo", to: "vika-ra-mat" },
      { text: "Khủng hoảng lúc 2 giờ sáng", kicker: "Hồ sơ", to: "sua-hat-xanh" },
      { text: "Đối tác nói gì về Linh", to: "press" }
    ]
  },

  profile: {
    name: "Kha Mỹ Linh",
    shortName: "Mỹ Linh",
    role: "PR & Event Manager",
    tagline: "Mình dựng những đêm sự kiện khách nhớ lâu, và lo để báo chí viết về chúng ngay sáng hôm sau.",
    bio: [
      "Tám năm làm sự kiện và quan hệ báo chí, từ lễ hội đường phố nghìn khách đến họp báo ra mắt sản phẩm.",
      "Mình lo trọn từ ý tưởng, ngân sách, nhà cung cấp đến danh sách khách mời và thông cáo.",
      "Đêm diễn, mình là người cầm bộ đàm đứng ở cánh gà."
    ],
    quote: "Sự kiện tốt là khi khách chỉ nhớ niềm vui, không nhớ một giây chờ đợi nào.",
    location: "TP. Hồ Chí Minh",
    availability: "Nhận dự án Tết 2027",
    avatar: "img/avatar.svg",
    cv: "#"
  },

  stats: [
    { value: "120+", label: "sự kiện đã tổ chức" },
    { value: "5.000", label: "khách ở đêm hội lớn nhất" },
    { value: "300+", label: "bài báo đã có được" },
    { value: "8 năm", label: "trong nghề" }
  ],

  skills: [
    { group: "Sự kiện", items: ["Lên concept & kịch bản", "Quản lý ngân sách", "Điều phối đêm diễn", "Đàm phán nhà cung cấp"] },
    { group: "Truyền thông", items: ["Quan hệ báo chí", "Viết thông cáo", "Xử lý khủng hoảng", "KOL & khách mời"] }
  ],

  experience: [
    { company: "Sóng Lụa Communications", role: "PR & Event Manager", period: "03/2022 – nay", location: "TP. HCM",
      summary: "Dẫn nhóm 9 người, phụ trách sự kiện và báo chí cho 14 thương hiệu bán lẻ, F&B và ngân hàng." },
    { company: "Lumi Events", role: "Senior Event Executive", period: "06/2019 – 02/2022", location: "TP. HCM",
      summary: "Tổ chức hơn 60 sự kiện doanh nghiệp: gala, hội nghị khách hàng, khai trương cửa hàng." },
    { company: "Báo Phố Mới (điện tử)", role: "Phóng viên mảng Đời sống", period: "07/2017 – 05/2019", location: "Hà Nội",
      summary: "Viết phóng sự sự kiện và văn hoá, nên giờ biết phóng viên cần gì trong một thông cáo." }
  ],

  education: [
    { school: "Học viện Báo chí Phương Nam", degree: "Cử nhân Quan hệ công chúng", period: "2013 – 2017", note: "Tốt nghiệp loại Giỏi" }
  ],

  projects: [
    {
      title: "Đêm hội Đèn lồng Phố Hội",
      slug: "den-long-pho-hoi",
      category: "Lễ hội cộng đồng",
      year: "2025",
      role: "Trưởng dự án",
      venue: "Phố đi bộ Bạch Đằng",
      guests: "5.000 khách",
      summary: "Một đêm hội đèn lồng mở cửa tự do cho 5.000 khách, có 3 sân khấu và 40 gian hàng thủ công.",
      result: { value: "4 phút", label: "thời gian chờ lâu nhất ở cổng" },
      steps: [
        "Chia khách vào 6 cổng theo khung giờ đăng ký",
        "Diễn tập luồng đi với 80 tình nguyện viên",
        "Mời 22 phóng viên đến trước giờ mở cổng"
      ],
      tags: ["Lễ hội", "Đám đông", "Báo chí"],
      cover: "img/ev-lantern.svg",
      link: "#"
    },
    {
      title: "Họp báo ra mắt xe điện Vika",
      slug: "vika-ra-mat",
      category: "Họp báo",
      year: "2026",
      summary: "120 phóng viên, một màn hé lộ xe trong 40 giây và thông cáo có sẵn ảnh cho từng toà soạn.",
      result: { value: "48", label: "bài báo trong 24 giờ" },
      cover: "img/ev-launch.svg",
      link: "#"
    },
    {
      title: "Gala 20 năm Ngân hàng An Phú",
      slug: "gala-an-phu",
      category: "Gala doanh nghiệp",
      year: "2024",
      summary: "Đêm tri ân 900 khách với sân khấu tròn giữa khán phòng và tiết mục do chính nhân viên biểu diễn.",
      result: { value: "96%", label: "khách chấm điểm 5 sao" },
      cover: "img/ev-gala.svg",
      link: "#"
    },
    {
      title: "Chợ phiên Ăn Ngon Sông Hàn",
      slug: "cho-phien-song-han",
      category: "Kích hoạt thương hiệu",
      year: "2024",
      summary: "Ba ngày chợ phiên ẩm thực cho một thương hiệu nước mắm, bán hết hàng mẫu từ chiều ngày hai.",
      result: { value: "31.000", label: "lượt ghé gian hàng" },
      cover: "img/ev-market.svg",
      link: "#"
    },
    {
      title: "Sữa Hạt Xanh: xử lý khủng hoảng",
      slug: "sua-hat-xanh",
      category: "Truyền thông khủng hoảng",
      year: "2023",
      summary: "Một bài đăng sai sự thật lan lúc 2 giờ sáng. Sáu tiếng sau, thương hiệu đã có câu trả lời công khai.",
      result: { value: "6 giờ", label: "để đảo chiều dư luận" },
      cover: "img/ev-crisis.svg",
      link: "#"
    }
  ],

  press: [
    { outlet: "Tuần san Phố Mới", title: "Người phụ nữ cầm bộ đàm sau đêm hội 5.000 khách", year: "2025" },
    { outlet: "Nhịp Sống Đô Thị", title: "Họp báo 40 giây làm nóng thị trường xe điện", year: "2026" },
    { outlet: "Tạp chí Sự Kiện Việt", title: "Top 10 người làm sự kiện dưới 35 tuổi", year: "2024" }
  ],

  awards: [
    { title: "Sự kiện cộng đồng của năm", issuer: "Giải Sân Khấu Xanh", year: "2025" },
    { title: "Chiến dịch PR xuất sắc", issuer: "Hội Truyền thông Phương Nam", year: "2023" }
  ],

  testimonials: [
    { quote: "Đêm đó mưa lớn lúc 7 giờ. Linh đổi phương án trong 15 phút và khách vẫn nghĩ mọi thứ đã được tính sẵn.",
      name: "Trịnh Quốc Bảo", role: "Giám đốc Marketing, Vika Motors" },
    { quote: "Thông cáo của Linh là cái phóng viên đọc hết, vì nó có đúng thứ họ cần.",
      name: "Hà Phương Thảo", role: "Biên tập viên, Nhịp Sống Đô Thị" },
    { quote: "Ngân sách gọn, báo cáo rõ, không bất ngờ nào ngoài những bất ngờ dành cho khách.",
      name: "Lâm Thị Thu", role: "Trưởng phòng Thương hiệu, Ngân hàng An Phú" }
  ],

  contact: {
    email: "mylinh.events@example.com",
    phone: "0900 000 000",
    message: "Bạn có một sự kiện cần người lo trọn? Hẹn Linh một buổi cà phê.",
    links: [
      { label: "LinkedIn", url: "#", handle: "/in/khamylinh" },
      { label: "Instagram", url: "#", handle: "@mylinh.backstage" },
      { label: "Behance", url: "#", handle: "khamylinh" }
    ]
  }
};
