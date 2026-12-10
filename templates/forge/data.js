/*
  forge · data.js
  Toàn bộ nội dung của trang nằm ở đây (window.PORTFOLIO). Xem docs/SCHEMA.md.

  Ảnh trong img/photo/ là ảnh minh hoạ từ Unsplash (nguồn ở img/photo/CREDITS.md).
  Khi giao cho khách, thay bằng ảnh thật của chính họ: chân dung, xưởng, sản phẩm.

  Trường riêng của mẫu "forge" (đều tuỳ chọn, thiếu thì tự ẩn hoặc dùng giá trị mặc định):
  - profile.photo:      ảnh chân dung thật (phần Giới thiệu). Thiếu thì dùng profile.avatar, rồi tới chữ cái đầu tên.
  - profile.photoAlt / profile.photoCaption / profile.photoPosition: mô tả ảnh, chú thích dưới ảnh,
                        điểm lấy nét khi cắt ảnh (CSS object-position, ví dụ "60% 30%").
  - profile.heroImage:  ảnh lớn bên trái hero: { src, alt, caption?, place?, position? }.
                        place là dòng nhỏ kiểu "Xưởng mẫu · Thủ Đức · 2026". Ảnh được chỉnh màu tối bằng CSS
                        nên ảnh xưởng bất kỳ đều hợp. Thiếu src thì hero hiện bản vẽ đã lắp của phần exploded.
  - stats:              chỉ lấy tối đa 2 con số, viết thành một câu ở phần Giới thiệu.
  - projects[].coverAlt: mô tả ảnh bìa dự án (mặc định là tên dự án).
  - profile.code:       mã hồ sơ kiểu số bản vẽ, hiện ở đầu trang và chân trang (mặc định: bỏ qua).
  - profile.callout:    khung dung sai nổi trong hero: { symbol, value, datum?, note? }.
                        symbol là một trong: "position", "flatness", "perpendicular", "parallel",
                        "concentric", "cylindricity", "profile". Thiếu symbol thì chỉ hiện chữ.
  - exploded:           bản vẽ tách lớp (điểm nhấn của mẫu). Thiếu hoặc không có parts thì ẩn phần này,
                        hero sẽ dùng ảnh cover của dự án đầu tiên, rồi tới avatar.
      { title, note?, height?, diameter?, canvas?: [rộng, cao] (mặc định [400, 1100]),
        parts: [{ no?, name, material?, spec?, src, offset, anchor: [x, y], z? }] }
      Mọi ảnh chi tiết dùng CHUNG một khung canvas (cùng viewBox) và vẽ sẵn ở vị trí đã lắp.
      offset = quãng dịch dọc (đơn vị canvas) khi tách hết; âm là đi lên, dương là đi xuống.
      anchor = điểm gắn đường dẫn số chú thích (toạ độ canvas, khi đã lắp). z = thứ tự xếp lớp.
      height / diameter: kích thước bao hiện trên hero (ví dụ "182 mm", "Ø54").
      frame = [mép trên, mép dưới] của sản phẩm đã lắp (đơn vị canvas); hero cắt khung theo đây
      và kéo đường kích thước đúng chiều cao. Mặc định: cả canvas.
  - process[]:          { title, text } các bước làm việc, tối đa 4.
  - projects[].client:  khách hàng / thương hiệu (bịa, không dùng tên thật).
  - projects[].specs:   [{ k, v }] bảng thông số, tối đa 5 dòng.
  - projects[].tolerance: khung dung sai { symbol, value, datum?, note? } như profile.callout.
  - contact.title:      câu tiêu đề phần liên hệ (mặc định "Có bản vẽ cần thành sản phẩm?").
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Lục Hải Đăng · Kỹ sư cơ khí, thiết kế sản phẩm công nghiệp",
    description: "Lục Hải Đăng thiết kế sản phẩm cơ khí từ bản phác tới lô sản xuất đầu tiên: máy gia dụng, vỏ ép nhựa và đồ gá cho xưởng CNC."
  },

  profile: {
    name: "Lục Hải Đăng",
    shortName: "Hải Đăng",
    role: "Kỹ sư cơ khí · Thiết kế sản phẩm công nghiệp",
    code: "LHĐ-01 / REV.11",
    tagline: "Tôi biến bản phác thành sản phẩm lắp được, gia công được và bán được, với dung sai vừa đủ chặt.",
    bio: [
      "Mười một năm đứng giữa phòng thiết kế và xưởng sản xuất, tôi vẽ từng chi tiết với câu hỏi: thợ đứng máy có làm ra nó trong một lần gá không?",
      "Tôi nhận dự án từ bản phác, làm mẫu thử, chốt khuôn và theo lô đầu tiên tới khi qua kiểm tra chất lượng."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Nhận 2 dự án mới từ 03/2027",
    photo: "img/photo/dang-phac-tay.jpg",
    photoAlt: "Lục Hải Đăng đeo kính, cúi người phác tay một cơ cấu khoá trên bàn vẽ",
    photoCaption: "Phác tay cơ cấu khoá trước khi dựng CAD",
    photoPosition: "55% 40%",
    heroImage: {
      src: "img/photo/hero-phay-mau.jpg",
      alt: "Dao phay CNC đang cắt vòng nhôm có khía, phoi và dung dịch làm mát bắn quanh trục chính",
      caption: "Phay mẫu thử vòng chỉnh 30 nấc của HẠT-01",
      place: "Xưởng mẫu · Thủ Đức · 2026",
      position: "54% 60%"
    },
    cv: "#",
    callout: { symbol: "concentric", value: "0,02", datum: "A", note: "Độ đồng tâm lõi xay HẠT-01" }
  },

  stats: [
    { value: "11", label: "năm thiết kế cơ khí" },
    { value: "38", label: "sản phẩm đã ra sản xuất" }
  ],

  exploded: {
    title: "Máy xay cà phê tay HẠT-01",
    note: "Cuộn để tách 6 cụm chi tiết theo trục lắp. Rê chuột lên từng dòng để soi chi tiết.",
    height: "182 mm",
    diameter: "Ø54",
    canvas: [400, 1100],
    frame: [298, 772],
    parts: [
      { no: "01", name: "Tay quay gập", material: "Nhôm 6061, núm POM", spec: "Lỗ lục giác 6 H8", src: "img/x-crank.svg", offset: -258, anchor: [358, 316], z: 6 },
      { no: "02", name: "Nắp trên & ổ bi kép", material: "Inox 304", spec: "Lắp ổ Ø16 K6", src: "img/x-cap.svg", offset: -201, anchor: [266, 386], z: 5 },
      { no: "03", name: "Trục & lõi xay côn 38 mm", material: "Thép 420, tôi 54 HRC", spec: "Đồng tâm 0,02 A", src: "img/x-shaft.svg", offset: -94, anchor: [236, 606], z: 1 },
      { no: "04", name: "Thân vỏ có vân nhám", material: "Nhôm 6061-T6, anod đen", spec: "Độ trụ 0,03", src: "img/x-body.svg", offset: 191, anchor: [262, 520], z: 2 },
      { no: "05", name: "Vòng chỉnh 30 nấc", material: "Inox 304", spec: "0,025 mm mỗi nấc", src: "img/x-dial.svg", offset: 238, anchor: [266, 651], z: 3 },
      { no: "06", name: "Cốc hứng bột 30 g", material: "Inox 304 đánh xước", spec: "Ren M52 × 1", src: "img/x-cup.svg", offset: 285, anchor: [260, 722], z: 2 }
    ]
  },

  process: [
    { title: "Phác & đo", text: "Đo tay người dùng, chốt kích thước bao và chi phí mục tiêu." },
    { title: "CAD & dung sai", text: "Dựng 3D, tính chuỗi kích thước, đặt dung sai đủ chặt và không chặt hơn." },
    { title: "Mẫu thử", text: "In 3D, phay CNC mẫu, chạy thử 500 chu kỳ trước khi mở khuôn." },
    { title: "Ra sản xuất", text: "Duyệt khuôn, thử mẫu T1, đứng cùng xưởng kiểm lô đầu." }
  ],

  skills: [
    { group: "Công cụ & năng lực", items: ["SolidWorks", "Creo Parametric", "KeyShot", "GD&T · ASME Y14.5", "DFM khuôn ép nhựa", "Gia công CNC 5 trục", "Phân tích FEA", "In 3D mẫu thử"] }
  ],

  projects: [
    {
      title: "Máy xay cà phê tay HẠT-01",
      slug: "hat-01",
      category: "Sản phẩm tiêu dùng",
      year: "2026",
      client: "Hạt Studio",
      role: "Thiết kế cơ khí, DFM",
      summary: "Cối xay côn thép 38 mm, chỉnh 30 nấc, tháo lắp vệ sinh không cần dụng cụ.",
      specs: [
        { k: "Khối lượng", v: "410 g" },
        { k: "Thân", v: "Nhôm 6061-T6, anod" },
        { k: "Lõi xay", v: "Thép 420, 54 HRC" },
        { k: "Ổ đỡ", v: "2 ổ bi kín" }
      ],
      tolerance: { symbol: "concentric", value: "0,02", datum: "A", note: "Độ đồng tâm lõi xay với trục" },
      result: { value: "1.200", label: "bộ bán hết đợt đặt trước đầu tiên" },
      cover: "img/photo/hat-01.jpg",
      coverAlt: "Hai mặt bích nhôm phay CNC đặt trên bản vẽ kỹ thuật có khung dung sai",
      link: "#"
    },
    {
      title: "Quạt bàn gấp gọn GIÓ-3",
      slug: "gio-3",
      category: "Đồ gia dụng",
      year: "2025",
      client: "Điện gia dụng Sao Mai",
      role: "Kỹ sư chính",
      summary: "Quạt sạc gập phẳng 46 mm để bỏ vừa ngăn kéo, bản lề ma sát không lỏng sau 5.000 lần gập.",
      specs: [
        { k: "Vỏ", v: "Ép nhựa PC/ABS" },
        { k: "Bản lề", v: "Ma sát, 5.000 chu kỳ" },
        { k: "Pin", v: "4.000 mAh, 9 giờ" },
        { k: "Độ ồn", v: "28 dB ở mức 1" }
      ],
      tolerance: { symbol: "perpendicular", value: "0,05", datum: "A", note: "Độ vuông góc trục bản lề" },
      result: { value: "−31%", label: "chi phí khuôn nhờ gộp 3 chi tiết làm 1" },
      cover: "img/photo/gio-3.jpg",
      coverAlt: "Kỹ sư cầm cụm vỏ quạt in 3D, đối chiếu với bản vẽ mặt cắt và đánh dấu bằng bút đỏ",
      link: "#"
    },
    {
      title: "Đồ gá kẹp nhanh 4 vị trí",
      slug: "do-ga-4",
      category: "Công cụ sản xuất",
      year: "2024",
      client: "Cơ khí Phước Thịnh",
      role: "Thiết kế & nghiệm thu",
      summary: "Đồ gá phay một lần kẹp bốn phôi, chốt định vị thay nhanh cho dây chuyền CNC 3 ca.",
      specs: [
        { k: "Đế", v: "Thép C45, tôi bề mặt" },
        { k: "Thời gian gá", v: "40 s → 9 s" },
        { k: "Lặp lại vị trí", v: "±0,01 mm" },
        { k: "Phôi mỗi lần gá", v: "4" }
      ],
      tolerance: { symbol: "position", value: "Ø0,01", datum: "A B", note: "Vị trí chốt định vị" },
      result: { value: "4,4×", label: "nhanh hơn khi gá phôi" },
      cover: "img/photo/do-ga.jpg",
      coverAlt: "Ê tô kẹp phôi dưới mũi khoan trên bàn máy, phoi thép vương quanh",
      link: "#"
    },
    {
      title: "Vỏ máy lọc không khí LÁ",
      slug: "la",
      category: "Vỏ ép nhựa",
      year: "2023",
      client: "Lá Xanh Home",
      role: "Thiết kế vỏ & khuôn",
      summary: "Hai nửa vỏ cài khớp, không một con vít lộ ra ngoài, luồng gió đi thẳng từ đáy lên.",
      specs: [
        { k: "Vật liệu", v: "ABS chống cháy V-0" },
        { k: "Khuôn", v: "2 lòng, 38 giây/chu kỳ" },
        { k: "Lưu lượng gió", v: "320 m³/h" }
      ],
      tolerance: { symbol: "flatness", value: "0,1", note: "Độ phẳng mặt ghép hai nửa vỏ" },
      result: { value: "0", label: "con vít lộ ra ngoài" },
      cover: "img/photo/la.jpg",
      coverAlt: "Máy tính bảng hiện bản phác hai khối vỏ hình côn của máy lọc không khí",
      link: "#"
    }
  ],

  experience: [
    {
      company: "Kỹ thuật Hòa Lâm",
      role: "Trưởng nhóm thiết kế sản phẩm",
      period: "2021 – nay",
      location: "TP. Hồ Chí Minh",
      summary: "Dẫn nhóm 6 kỹ sư làm sản phẩm trọn gói cho thương hiệu gia dụng và khởi nghiệp phần cứng.",
      highlights: ["14 sản phẩm ra thị trường", "Lập bộ quy chuẩn GD&T cho cả công ty"]
    },
    {
      company: "Nhựa Kỹ thuật Đông Phong",
      role: "Kỹ sư thiết kế khuôn ép",
      period: "2018 – 2021",
      location: "Bình Dương",
      summary: "Thiết kế vỏ và khuôn ép nhựa cho thiết bị điện, theo từ mẫu T0 tới khi khách duyệt.",
      highlights: ["Giảm 27% chi phí khuôn trung bình"]
    },
    {
      company: "Cơ khí Phước Thịnh",
      role: "Kỹ sư công nghệ CNC",
      period: "2015 – 2018",
      location: "Đồng Nai",
      summary: "Lập quy trình gia công, thiết kế đồ gá và đứng máy cùng thợ ca đêm.",
      highlights: ["Rút thời gian gá phôi từ 40 xuống 9 giây"]
    }
  ],

  education: [
    { school: "Trường ĐH Kỹ thuật Nam Sơn", degree: "Kỹ sư Cơ khí chế tạo máy", period: "2010 – 2015", note: "Tốt nghiệp loại Giỏi" }
  ],

  awards: [
    { title: "Giải Vàng Thiết kế Sản phẩm Việt", issuer: "Hội Thiết kế Công nghiệp Phương Nam", year: "2026" },
    { title: "Chứng chỉ GD&T nâng cao (ASME Y14.5)", issuer: "Viện Đo lường Kỹ thuật Sài Gòn", year: "2022" }
  ],

  testimonials: [
    { quote: "Anh Đăng hỏi về dung sai trước khi hỏi về màu. Nhờ vậy lô khuôn đầu chạy được ngay, không phải sửa lần nào.", name: "Trịnh Mỹ Lan", role: "Giám đốc sản xuất, Sao Mai" },
    { quote: "Bản vẽ của anh ấy ra tới xưởng là gia công được, thợ không phải gọi điện hỏi lại.", name: "Phạm Văn Tài", role: "Quản đốc, Cơ khí Phước Thịnh" },
    { quote: "Mẫu thử thứ ba đã cầm sướng tay hơn mọi bản cũ. Khách đặt trước kín hàng sau hai tuần.", name: "Đỗ Khánh Vy", role: "Nhà sáng lập, Hạt Studio" }
  ],

  contact: {
    title: "Có bản vẽ cần thành sản phẩm?",
    email: "luchaidang@example.com",
    phone: "0900 000 000",
    message: "Gửi tôi bản phác, ảnh chụp hay file STEP. Trong 2 ngày làm việc tôi gửi lại hướng làm và ước tính giá thành.",
    links: [
      { label: "LinkedIn", url: "#", handle: "/in/luchaidang" },
      { label: "Behance", url: "#", handle: "@haidang.forge" },
      { label: "GrabCAD", url: "#", handle: "Lục Hải Đăng" }
    ]
  }
};
