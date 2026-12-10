/*
  cargo · data.js
  Toàn bộ nội dung của trang nằm ở đây (window.PORTFOLIO). Xem docs/SCHEMA.md.

  Trường riêng của mẫu "cargo" (đều tuỳ chọn, thiếu thì tự ẩn hoặc dùng giá trị mặc định):
  - profile.headline:  câu lớn dưới tên ở hero. Bọc *một cụm* để có nét gạch tay màu vàng.
  - profile.port:      dòng cảng nhà trên dòng đầu trang, ví dụ "Cát Lái · VNSGN".
  - profile.photo:     ảnh chân dung thật (nhỏ, cạnh chú thích ở hero). Thiếu thì dùng profile.avatar, rồi tới chữ cái đầu.
  - profile.photoAlt, profile.photoCaption: mô tả ảnh chân dung và dòng chú thích nhỏ dưới tên.
  - profile.cover:     ảnh cảng lớn đặt trong hero (tỉ lệ 3:2). Thiếu thì phần chữ tự giãn rộng.
  - profile.coverAlt, profile.coverCaption: mô tả và chú thích ảnh cảng.
  - profile.tracking:  dòng "đang theo dõi" dưới ảnh cảng { ref, from, to, eta, progress (0–100) }.
  - profile.factIntro: mở đầu câu số liệu ở phần Về tôi, ví dụ "Năm 2025:".
  - stats[]:           chỉ 2 mục đầu được dùng, viết thành một câu ở phần Về tôi (không có hàng số liệu).
  - incoterms[]:       mã Incoterms bạn làm thạo, ví dụ ["EXW","FOB","CIF","DDP"].
                       Mẫu tự biết tên tiếng Việt và mức trách nhiệm của người bán cho 11 mã Incoterms 2020.
  - services[]:        { title, text, icon } tối đa 4; icon là "box" | "stamp" | "reefer" | "crane" | "plan".
  - route:             bản đồ tuyến biển ghim khi cuộn, tàu chạy từ cảng này sang cảng khác.
                       { title, vessel, ref, ports: [{ code, name, lon, lat, day, title, text, via? }], others? }
                       lon/lat là kinh độ, vĩ độ thật (Đông +, Bắc +). Bản đồ vẽ sẵn vùng kinh độ −20…145, vĩ độ −11…62
                       (châu Âu, châu Phi, Trung Đông, châu Á). via = các điểm trên biển nối từ cảng trước tới cảng này,
                       để đường tàu không cắt qua đất liền. others = các cảng khác đã giao [{ code, lon, lat }], chỉ để trang trí.
  - projects[].box:    số container in trên thân, 4 chữ + 6 số (vd "HDLU 204718"); mẫu tự tính số kiểm tra ISO 6346.
  - projects[].pol, .pod, .incoterm, .cargo, .size:  cảng đi, cảng đến, điều kiện giao hàng, mặt hàng, loại cont.
  - projects[].cover, .coverAlt, .caption: ảnh thật của lô hàng (cảng, tàu, kho), mô tả ảnh, chú thích trong manifest.
                       Thiếu cover thì thẻ hiện mặt hông container theo màu, in số container.
  - experience[].code: mã cảng/văn phòng nhỏ cạnh mỗi vai trò.
  - testimonials[].company: tên công ty của khách.
  - contact.photo, contact.photoCaption: ảnh nền khối liên hệ (phủ lớp xanh đậm để chữ dễ đọc) và chú thích.

  Ảnh trong img/photo/ là ảnh mẫu từ Unsplash (xem img/photo/CREDITS.md). Thay bằng ảnh thật của bạn,
  giữ nguyên tên file hoặc sửa đường dẫn bên dưới.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Khúc Đình Long · Logistics & Xuất nhập khẩu",
    description: "Khúc Đình Long điều phối hàng xuất nhập khẩu bằng đường biển: cước FCL/LCL, thông quan, chuỗi lạnh và hàng dự án, đi 38 cảng."
  },

  profile: {
    name: "Khúc Đình Long",
    shortName: "Đình Long",
    role: "Logistics & Xuất nhập khẩu",
    headline: "Hàng đi đúng tàu, *về đúng ngày*.",
    tagline: "Mười một năm đưa hàng Việt từ Cát Lái đi 38 cảng, đủ chứng từ và không phát sinh phí lưu bãi.",
    bio: [
      "Tôi bắt đầu ở bãi container Cát Lái, đếm từng chì niêm phong trước khi biết đọc một vận đơn.",
      "Giờ tôi lo trọn chuyến hàng cho các xưởng thuỷ sản, gỗ và cơ khí: chọn tuyến, giữ chỗ, thông quan và báo tin trước khi khách kịp hỏi."
    ],
    location: "TP. Hồ Chí Minh",
    port: "Cát Lái · VNSGN",
    availability: "Nhận thêm 3 khách hàng xuất khẩu từ 02/2027",
    photo: "img/photo/portrait.jpg",
    photoAlt: "Khúc Đình Long đội mũ bảo hộ xanh, mặc áo phản quang, nói vào bộ đàm ở hiện trường",
    photoCaption: "Điều phối xe vào bãi, sáng thứ Hai",
    cover: "img/photo/port-aerial.jpg",
    coverAlt: "Bãi container nhìn từ trên cao: hàng nghìn container xếp khối, cẩu bờ đang làm hàng cho hai tàu ở cầu cảng",
    coverCaption: "Giờ làm hàng ở một cảng nước sâu. Mỗi khối màu là một lô của ai đó.",
    tracking: { ref: "HDL-2048", from: "VNSGN", to: "NLRTM", eta: "14/01", progress: 62 },
    factIntro: "Năm 2025:",
    cv: "#"
  },

  stats: [
    { value: "12.400 TEU", label: "qua tay đội tôi" },
    { value: "98,6%", label: "lô hàng cập cảng đúng hẹn" }
  ],

  incoterms: ["EXW", "FCA", "FOB", "CFR", "CIF", "DAP", "DDP"],

  skills: [
    { group: "Nghiệp vụ", items: ["Cước biển FCL/LCL", "Khai hải quan VNACCS", "Chuỗi lạnh reefer", "Hàng dự án, quá khổ", "C/O ưu đãi EVFTA", "Đàm phán hãng tàu"] },
    { group: "Công cụ", items: ["ECUS5", "Excel Power Query"] }
  ],

  services: [
    { icon: "box", title: "Cước biển FCL và LCL", text: "So giá năm hãng tàu, giữ chỗ cả mùa cao điểm và gom hàng lẻ cho xưởng nhỏ." },
    { icon: "stamp", title: "Thông quan trọn gói", text: "Mã HS, C/O, kiểm dịch và tờ khai trong một đầu mối, có người ra cảng." },
    { icon: "reefer", title: "Chuỗi lạnh xuất khẩu", text: "Container lạnh âm 18 độ, theo dõi nhiệt độ từng giờ từ kho tới cảng đến." },
    { icon: "crane", title: "Hàng dự án, quá khổ", text: "Khảo sát tuyến, phương án chằng buộc và cẩu cho máy móc, kết cấu thép." }
  ],

  route: {
    title: "Một lô hàng đi qua tay tôi",
    vessel: "MV Sao Biển",
    ref: "HDL-2048 · 2×40'RF · Cá tra phi lê đông lạnh",
    ports: [
      { code: "VNSGN", name: "Cát Lái, TP.HCM", lon: 106.78, lat: 10.76, day: "Ngày 0",
        title: "Đóng hàng, thông quan", text: "Cắm điện container lạnh từ tối hôm trước, kẹp chì và mở tờ khai luồng xanh trước giờ cắt máng." },
      { code: "SGSIN", name: "Singapore", lon: 103.75, lat: 1.26, day: "Ngày 3",
        via: [[107.2, 10.15], [107.0, 8.2], [105.8, 5.2], [104.7, 2.4], [104.25, 1.12]],
        title: "Chuyển tải sang tàu mẹ", text: "Theo dõi lệnh xếp container lên tàu lớn, sẵn phương án đổi chuyến nếu tàu trễ cửa." },
      { code: "LKCMB", name: "Colombo", lon: 79.84, lat: 6.95, day: "Ngày 9",
        via: [[103.2, 1.15], [102.2, 1.95], [101.0, 2.75], [99.8, 3.9], [98.4, 5.4], [95.6, 6.3], [88.0, 6.1], [82.0, 5.3], [80.2, 5.6]],
        title: "Kiểm tra nhiệt độ", text: "Đối chiếu nhật ký nhiệt độ với hãng tàu, gửi khách bảng −18,2°C ổn định suốt chặng." },
      { code: "SAJED", name: "Jeddah", lon: 39.17, lat: 21.48, day: "Ngày 17",
        via: [[78.6, 7.6], [74.0, 9.6], [62.0, 12.6], [52.0, 12.7], [46.0, 12.2], [43.35, 12.6], [41.9, 14.8], [40.3, 18.0]],
        title: "Qua biển Đỏ", text: "Chuẩn bị bộ chứng từ gốc và C/O mẫu EUR.1 để người mua kịp làm thủ tục ở châu Âu." },
      { code: "EGPSD", name: "Port Said, kênh Suez", lon: 32.3, lat: 31.26, day: "Ngày 21",
        via: [[38.2, 22.6], [36.2, 25.3], [34.4, 27.6], [33.2, 28.9], [32.57, 29.93], [32.36, 30.6]],
        title: "Qua kênh Suez", text: "Báo khách lịch qua kênh và cập nhật ETA mới chỉ trong một tin nhắn." },
      { code: "NLRTM", name: "Rotterdam", lon: 4.05, lat: 51.95, day: "Ngày 30",
        via: [[29.5, 32.4], [24.0, 33.9], [18.5, 35.2], [15.3, 36.25], [11.7, 37.35], [7.5, 37.75], [2.0, 37.3], [-2.2, 36.2], [-5.48, 35.93], [-7.5, 36.3], [-9.7, 37.4], [-9.9, 40.5], [-9.6, 43.6], [-6.0, 48.4], [-2.2, 49.95], [0.9, 50.45], [1.7, 51.0], [2.9, 51.6]],
        title: "Cập cảng, giao hàng", text: "Container lạnh dỡ lên bãi trong 6 giờ, người mua nhận hàng sớm hơn hợp đồng hai ngày." }
    ],
    others: [
      { code: "KRPUS", lon: 129.04, lat: 35.1 }, { code: "CNSHA", lon: 121.8, lat: 31.2 }, { code: "HKHKG", lon: 114.15, lat: 22.3 },
      { code: "JPYOK", lon: 139.64, lat: 35.44 }, { code: "INNSA", lon: 72.95, lat: 18.95 }, { code: "AEJEA", lon: 55.03, lat: 25.0 },
      { code: "DEHAM", lon: 9.93, lat: 53.54 }, { code: "ITGOA", lon: 8.92, lat: 44.4 }, { code: "THLCH", lon: 100.89, lat: 13.08 },
      { code: "IDJKT", lon: 106.88, lat: -6.1 }, { code: "VNHPH", lon: 106.7, lat: 20.85 }
    ]
  },

  projects: [
    {
      title: "Chuỗi lạnh cá tra đi châu Âu",
      slug: "chuoi-lanh-ca-tra", category: "Chuỗi lạnh", year: "2026", role: "Trưởng tuyến châu Âu",
      box: "HDLU 204718", size: "40'RF",
      pol: "VNSGN", pod: "NLRTM", incoterm: "CIF", cargo: "Cá tra phi lê, −18°C",
      summary: "Đưa 260 container lạnh mỗi năm cho Thuỷ sản Sông Hậu mà không lô nào bị trả về.",
      problem: "Hai lô năm trước bị nhà nhập khẩu từ chối vì nhiệt độ dao động lúc chuyển tải.",
      idea: "Chọn tuyến chỉ chuyển tải một lần và gắn thiết bị ghi nhiệt độ gửi số liệu theo giờ.",
      steps: ["Chấm điểm 4 tuyến theo số lần chuyển tải", "Ký hợp đồng giữ chỗ cả năm với hãng tàu", "Gửi khách nhật ký nhiệt độ mỗi sáng"],
      result: { value: "0", label: "lô bị trả về trong 2 năm" },
      tags: ["Reefer", "EVFTA", "Chuyển tải"], cover: "img/photo/ship-aerial.jpg",
      coverAlt: "Tàu container nhìn từ trên cao, rẽ một vệt sóng trắng trên biển xanh",
      caption: "Chặng biển Singapore – Colombo", link: "#"
    },
    {
      title: "Gom hàng lẻ cho 14 xưởng gỗ",
      slug: "gom-hang-go", category: "Gom hàng LCL", year: "2025", role: "Điều phối gom hàng",
      box: "HDLU 318062", size: "40'HC",
      pol: "VNSGN", pod: "USLAX", incoterm: "FOB", cargo: "Bàn ghế gỗ, 58 m³",
      summary: "Gộp hàng của 14 xưởng nhỏ Bình Dương thành container đầy, giảm cước cho từng xưởng.",
      problem: "Xưởng nhỏ đi hàng lẻ chịu giá cao và chờ ghép chuyến tới 10 ngày.",
      idea: "Lập lịch gom cố định thứ Ba hằng tuần và sơ đồ xếp pallet trước khi hàng về kho.",
      steps: ["Lịch gom cố định mỗi tuần", "Sơ đồ xếp pallet đạt 96% thể tích", "Một vận đơn chủ cho cả nhóm"],
      result: { value: "−31%", label: "cước mỗi m³ cho xưởng" },
      tags: ["LCL", "Load plan"], cover: "img/photo/warehouse-boxes.jpg",
      coverAlt: "Kho gom hàng với hàng trăm thùng carton xếp trên khay vàng, kệ cao phía sau",
      caption: "Kho gom hàng, sáng thứ Ba", link: "#"
    },
    {
      title: "Thông quan trong nửa ngày",
      slug: "thong-quan-nhanh", category: "Hải quan", year: "2025", role: "Trưởng nhóm chứng từ",
      box: "HDLU 455120", size: "20'GP",
      pol: "CNSHA", pod: "VNSGN", incoterm: "DAP", cargo: "Linh kiện cơ khí",
      summary: "Chuẩn hoá mã HS và bộ chứng từ cho Cơ khí Tân Phú, rút thời gian thông quan từ 3 ngày còn nửa ngày.",
      problem: "Mỗi lô nhập bị phân luồng vàng vì mô tả hàng hoá không thống nhất.",
      idea: "Xây thư viện mã HS và mẫu mô tả cho 420 linh kiện, kiểm tra chéo trước khi khai.",
      steps: ["Thư viện 420 mã HS", "Kiểm tra chéo hai người", "Báo cáo luồng xanh hằng tháng"],
      result: { value: "82%", label: "tờ khai luồng xanh" },
      tags: ["HS code", "VNACCS"], cover: "img/photo/container-yard.jpg",
      coverAlt: "Hai dãy container xếp chồng trong bãi, cọc tiêu cam trên lối đi giữa",
      caption: "Bãi chờ kiểm hoá", link: "#"
    },
    {
      title: "Cánh quạt gió về Cà Ná",
      slug: "canh-quat-gio", category: "Hàng dự án", year: "2024", role: "Quản lý dự án vận tải",
      box: "HDLU 502276", size: "Breakbulk",
      pol: "CNSHA", pod: "VNCNA", incoterm: "DDP", cargo: "18 cánh quạt, dài 76 m",
      summary: "Đưa 18 cánh quạt điện gió từ tàu xuống bãi và lên công trường mà không một vết xước.",
      problem: "Cánh dài 76 m, cảng chưa từng nhận hàng quá khổ cỡ này.",
      idea: "Mô phỏng phương án cẩu đôi và khảo sát từng khúc cua trên 42 km đường bộ.",
      steps: ["Bản vẽ chằng buộc trên tàu", "Cẩu đôi hai cần trục 400 tấn", "Chạy đêm có xe dẫn đường"],
      result: { value: "18/18", label: "cánh giao nguyên vẹn" },
      tags: ["Breakbulk", "Lashing"], cover: "img/photo/ship-crane.jpg",
      coverAlt: "Tàu chở đầy container cập cầu, cẩu bờ màu cam vươn ra trên boong, núi phía xa",
      caption: "Cầu cảng, chờ cẩu đôi", link: "#"
    },
    {
      title: "Kho ngoại quan Long Hậu",
      slug: "kho-ngoai-quan", category: "Kho bãi", year: "2023", role: "Tư vấn vận hành",
      box: "HDLU 611034", size: "20'GP",
      pol: "VNSGN", pod: "VNSGN", incoterm: "EXW", cargo: "Hàng tiêu dùng, 2.400 pallet",
      summary: "Bố trí lại sơ đồ kho và cửa xuất cho Kho Vận Phương Nam để xuất hàng nhanh hơn.",
      problem: "Xe container xếp hàng chờ hơn 2 tiếng vì hàng xuất nằm sâu trong kho.",
      idea: "Chia vùng theo tốc độ xuất và mở thêm hai cửa nhận hàng xuyên kho.",
      steps: ["Phân nhóm ABC 2.400 mã hàng", "Sơ đồ kho mới, 12 cửa", "Hẹn giờ xe qua Zalo"],
      result: { value: "38 phút", label: "thời gian chờ xe" },
      tags: ["Cross-dock", "ABC"], cover: "img/photo/warehouse-racks.jpg",
      coverAlt: "Kho kệ cao màu xanh, lối đi rộng dẫn tới dãy cửa xuất hàng",
      caption: "Kho Long Hậu sau khi chia vùng", link: "#"
    }
  ],

  experience: [
    { company: "Hải Đăng Logistics", role: "Trưởng phòng vận hành", period: "2021 – nay", location: "TP.HCM", code: "VNSGN",
      summary: "Đội 12 người, 12.400 TEU mỗi năm, tuyến châu Âu và Bắc Mỹ." },
    { company: "Vận tải Biển Bạc", role: "Trưởng nhóm chứng từ", period: "2018 – 2021", location: "Hải Phòng", code: "VNHPH",
      summary: "Bộ chứng từ xuất khẩu cho 60 khách, tỉ lệ sửa vận đơn dưới 1%." },
    { company: "Đại lý Hàng hải Mũi Né", role: "Nhân viên hiện trường", period: "2015 – 2018", location: "Cát Lái", code: "VNCLI",
      summary: "Giám sát đóng hàng, kẹp chì và làm thủ tục tại bãi." }
  ],

  education: [
    { school: "Học viện Vận tải Biển Phương Nam", degree: "Cử nhân Kinh tế vận tải biển", period: "2011 – 2015" }
  ],

  awards: [
    { title: "Chứng chỉ nghiệp vụ khai hải quan", issuer: "Khoá đào tạo nghiệp vụ", year: "2016" },
    { title: "Giải vận hành xuất sắc", issuer: "Hội Giao nhận Phương Nam", year: "2024" }
  ],

  testimonials: [
    { quote: "Anh Long báo tàu trễ trước cả hãng tàu. Hai năm rồi chúng tôi chưa phải gọi hỏi hàng đang ở đâu.",
      name: "Bà Lâm Ngọc Hà", role: "Giám đốc xuất khẩu", company: "Thuỷ sản Sông Hậu" },
    { quote: "Xưởng tôi chỉ có 6 khối hàng. Nhờ gom chung, giá cước gần bằng xưởng lớn.",
      name: "Ông Mạc Văn Toàn", role: "Chủ xưởng", company: "Gỗ Mộc Phương Nam" }
  ],

  contact: {
    email: "dinhlong@example.com",
    phone: "0900 000 000",
    message: "Gửi tôi cảng đi, cảng đến và ngày hàng sẵn sàng. Bạn có báo giá trong 24 giờ.",
    photo: "img/photo/saigon-river.jpg",
    photoCaption: "Sông Sài Gòn, quận 1",
    links: [
      { label: "LinkedIn", url: "#", handle: "in/khucdinhlong" },
      { label: "Zalo", url: "#", handle: "0900 000 000" }
    ]
  }
};
