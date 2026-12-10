/*
  motor · data.js
  Toàn bộ nội dung của trang nằm ở đây (window.PORTFOLIO). Xem templates/SCHEMA.md.

  Trường riêng của mẫu "motor" (đều tuỳ chọn, thiếu thì tự ẩn hoặc dùng giá trị mặc định):
  - profile.showroom:  dòng nơi làm việc trên hero, ví dụ "Showroom … · Quận 7". Thiếu thì dùng location.
  - profile.rating:    { value: "4,9", count: "312 đánh giá" } hiện cạnh tên ở hero.
  - showroom:          xe trưng bày ở hero.
      .model    tên xe chữ lớn phía sau (thiếu thì ẩn chữ nền).
      .kicker   nhãn nhỏ phía trên tên xe.
      .image    ảnh xe riêng (SVG/PNG nền trong). Có ảnh thì ẩn bảng chọn màu và dùng ảnh này
                thay cho xe vẽ sẵn.
      .paints[] { name, hex } các màu sơn để bấm đổi màu xe vẽ sẵn (tối đa 6).
      .specs[]  { value, unit?, label } dải thông số dưới hero (tối đa 4).
      .note     chú thích nhỏ cho dấu * trong thông số.
  - services[]:        { title, text } dịch vụ, tối đa 4.
  - projects[] là các MẪU XE:
      .category  dùng làm nút lọc (Điện, SUV, Sedan…).
      .price     giá niêm yết, số VNĐ (để nút "Tính trả góp" điền sẵn). Thiếu thì ẩn nút.
      .priceLabel  chữ hiển thị, ví dụ "1,19 tỷ". Thiếu thì tự định dạng từ price.
      .specs[]   { k, v } tối đa 3 ô thông số trên thẻ.
      .badge     nhãn nhỏ góc ảnh, ví dụ "Bán chạy".
  - calculator:        { rate: 8.5 (%/năm), down: 20 (% trả trước), term: 60 (tháng),
                         terms: [12, 24, …] (tháng), note: "…" }. Thiếu thì dùng các số trên.
                         Đặt calculator: false để ẩn hẳn phần trả góp.
  - testimonials[].rating: số sao 1–5 (mặc định 5).
  - testDrive:         { slots: ["Sáng 9:00", …] } các khung giờ trong form lái thử.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Âu Dương Nhật · Tư vấn bán ô tô",
    description: "Âu Dương Nhật tư vấn chọn xe, tính trả góp minh bạch và lo trọn thủ tục từ buổi lái thử đến ngày nhận biển số."
  },

  profile: {
    name: "Âu Dương Nhật",
    shortName: "Nhật",
    role: "Tư vấn bán hàng ô tô",
    tagline: "Chọn đúng xe, đúng ngân sách. Tôi đi cùng anh chị từ buổi lái thử đến ngày nhận biển số.",
    bio: [
      "Tám năm đứng showroom dạy tôi rằng chiếc xe tốt nhất là chiếc hợp với cách cả nhà đi lại, không phải chiếc đắt nhất.",
      "Tôi so sánh thẳng thắn từng phiên bản, gửi bảng tính lãi trước khi ký và lo trọn hồ sơ đăng ký, để anh chị chỉ việc cầm lái."
    ],
    location: "TP. Hồ Chí Minh",
    showroom: "Showroom Nam Sài Gòn Auto · Quận 7",
    availability: "Nhận lịch lái thử cả thứ Bảy, Chủ nhật",
    avatar: "img/avatar.svg",
    rating: { value: "4,9", count: "312 đánh giá" },
    cv: "#"
  },

  showroom: {
    kicker: "Mẫu xe của tháng",
    model: "Nimbus E7",
    paints: [
      { name: "Đỏ Racing", hex: "#E10600" },
      { name: "Bạc Ánh Trăng", hex: "#C9CED6" },
      { name: "Trắng Ngọc Trai", hex: "#EEF1F5" },
      { name: "Xanh Nửa Đêm", hex: "#22406F" },
      { name: "Đen Graphite", hex: "#2E333D" }
    ],
    specs: [
      { value: "5,9", unit: "giây", label: "Tăng tốc 0–100 km/h" },
      { value: "540", unit: "km", label: "Quãng đường mỗi lần sạc" },
      { value: "1,24", unit: "tỷ", label: "Giá lăn bánh ước tính*" }
    ],
    note: "*Tạm tính tại TP.HCM, gồm biển số, đăng kiểm và bảo hiểm bắt buộc; chưa trừ ưu đãi."
  },

  stats: [
    { value: "8", label: "năm tư vấn tại showroom" },
    { value: "640+", label: "xe đã bàn giao tận tay" },
    { value: "4,9★", label: "điểm hài lòng sau bàn giao" },
    { value: "72h", label: "hoàn tất hồ sơ ra biển số" }
  ],

  services: [
    { title: "So sánh & chọn xe", text: "Đặt 2–3 mẫu cạnh nhau theo nhu cầu, quãng đường và ngân sách thật." },
    { title: "Trả góp minh bạch", text: "Làm việc với 6 ngân hàng, gửi bảng tính lãi trước khi ký hợp đồng." },
    { title: "Lái thử tận nhà", text: "Đưa xe đến tận nơi trong nội thành, kể cả cuối tuần." },
    { title: "Thu cũ đổi mới", text: "Định giá xe cũ trong 30 phút, trừ thẳng vào giá xe mới." }
  ],

  skills: [
    { group: "Chuyên môn", items: ["Xe điện & trạm sạc", "SUV gia đình", "Hồ sơ trả góp", "Định giá xe cũ", "Bảo hiểm vật chất", "Đăng ký, đăng kiểm"] }
  ],

  projects: [
    {
      title: "Nimbus E7", slug: "nimbus-e7", category: "Điện", year: "2026",
      summary: "Sedan điện dáng fastback, sạc nhanh 10–80% trong 28 phút.",
      cover: "img/car-e7.svg", badge: "Mới về",
      price: 1190000000, priceLabel: "1,19 tỷ",
      specs: [{ k: "0–100 km/h", v: "5,9 s" }, { k: "Quãng đường", v: "540 km" }, { k: "Chỗ ngồi", v: "5" }]
    },
    {
      title: "Nimbus E5", slug: "nimbus-e5", category: "Điện", year: "2026",
      summary: "Crossover điện cỡ nhỏ, gầm cao 180 mm cho đường phố mùa mưa.",
      cover: "img/car-e5.svg",
      price: 799000000, priceLabel: "799 triệu",
      specs: [{ k: "0–100 km/h", v: "7,8 s" }, { k: "Quãng đường", v: "430 km" }, { k: "Chỗ ngồi", v: "5" }]
    },
    {
      title: "Aster S7", slug: "aster-s7", category: "SUV", year: "2026",
      summary: "SUV ba hàng ghế, hàng thứ ba vẫn đủ chỗ cho người lớn.",
      cover: "img/car-s7.svg", badge: "Bán chạy",
      price: 1089000000, priceLabel: "1,089 tỷ",
      specs: [{ k: "Động cơ", v: "2.0 Turbo" }, { k: "Lít/100 km", v: "8,4 L" }, { k: "Chỗ ngồi", v: "7" }]
    },
    {
      title: "Tera X5", slug: "tera-x5", category: "SUV", year: "2025",
      summary: "SUV dáng coupé, hỗ trợ lái giữ làn có trên mọi phiên bản.",
      cover: "img/car-x5.svg",
      price: 869000000, priceLabel: "869 triệu",
      specs: [{ k: "Động cơ", v: "1.5 Turbo" }, { k: "Lít/100 km", v: "6,9 L" }, { k: "Chỗ ngồi", v: "5" }]
    },
    {
      title: "Lyra L4", slug: "lyra-l4", category: "Sedan", year: "2025",
      summary: "Sedan hạng C êm và tiết kiệm, cốp 510 lít cho gia đình trẻ.",
      cover: "img/car-l4.svg",
      price: 689000000, priceLabel: "689 triệu",
      specs: [{ k: "Động cơ", v: "1.5 i" }, { k: "Lít/100 km", v: "5,8 L" }, { k: "Cốp", v: "510 L" }]
    },
    {
      title: "Pico H3", slug: "pico-h3", category: "Hatchback", year: "2025",
      summary: "Hatchback đô thị, quay đầu gọn trong bán kính 4,8 m.",
      cover: "img/car-h3.svg",
      price: 459000000, priceLabel: "459 triệu",
      specs: [{ k: "Động cơ", v: "1.2 i" }, { k: "Lít/100 km", v: "5,1 L" }, { k: "Quay đầu", v: "4,8 m" }]
    }
  ],

  calculator: {
    rate: 8.5,
    down: 20,
    term: 60,
    terms: [12, 24, 36, 48, 60, 72, 84, 96],
    note: "Lãi suất cố định cả kỳ, chỉ để tham khảo. Lãi suất, phí và hạn mức thực tế do ngân hàng duyệt theo hồ sơ."
  },

  experience: [
    {
      company: "Nam Sài Gòn Auto", role: "Trưởng nhóm tư vấn bán hàng", period: "2022 – nay",
      summary: "Dẫn nhóm 6 tư vấn viên, phụ trách dòng xe điện và khách doanh nghiệp."
    },
    {
      company: "Nam Sài Gòn Auto", role: "Tư vấn bán hàng", period: "2019 – 2022",
      summary: "Ba năm liền trong nhóm 3 người có doanh số cao nhất khu vực phía Nam."
    },
    {
      company: "Bến Thành Motor", role: "Tư vấn bán hàng", period: "2017 – 2019",
      summary: "Bắt đầu với xe gia đình cỡ nhỏ và hồ sơ trả góp cho khách lần đầu mua xe."
    }
  ],

  education: [
    { school: "Trường Đại học Thương mại Phương Nam", degree: "Cử nhân Quản trị kinh doanh", period: "2012 – 2016" }
  ],

  awards: [
    { title: "Tư vấn viên xuất sắc khu vực phía Nam", issuer: "Hệ thống Nam Sài Gòn Auto", year: "2025" },
    { title: "Chứng chỉ chuyên viên xe điện", issuer: "Học viện Kỹ thuật Ô tô Sao Việt", year: "2024" }
  ],

  testimonials: [
    {
      quote: "Anh Nhật lập ba phương án trả góp, nói rõ cả phần lãi. Lúc ký không có khoản nào bất ngờ.",
      name: "Chị Lâm Thu Trang", role: "Mua Nimbus E5 · 03/2026", rating: 5
    },
    {
      quote: "Cả nhà được lái thử S7 ngay trước cửa, ngồi đủ ba hàng ghế rồi mới quyết. Ba ngày sau đã có biển số.",
      name: "Anh Đoàn Minh Phúc", role: "Mua Aster S7 · 11/2025", rating: 5
    },
    {
      quote: "Xe cũ được định giá nhanh, sát giá thị trường. Nhận xe mới đúng hẹn, đã dán phim và đăng kiểm xong.",
      name: "Anh Tạ Quốc Huy", role: "Đổi sang Lyra L4 · 08/2025", rating: 5
    }
  ],

  testDrive: {
    slots: ["Sáng · 9:00", "Trưa · 11:00", "Chiều · 14:30", "Tối · 18:30"]
  },

  contact: {
    email: "nhat.tuvan@example.com",
    phone: "0900 000 000",
    message: "Hẹn một buổi lái thử 30 phút. Chưa mua cũng không sao, anh chị sẽ biết mình hợp với chiếc nào.",
    links: [
      { label: "Zalo", url: "#", handle: "0900 000 000" },
      { label: "Facebook", url: "#", handle: "/nhat.tuvanxe" },
      { label: "TikTok", url: "#", handle: "@nhat.laithu" }
    ]
  }
};
