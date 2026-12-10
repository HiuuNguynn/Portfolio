/*
  motor · data.js
  Toàn bộ nội dung của trang nằm ở đây (window.PORTFOLIO). Xem docs/SCHEMA.md.
  Ảnh trong img/photo/ là ảnh mẫu từ Unsplash (xem img/photo/CREDITS.md); thay bằng ảnh thật của anh chị.
  Ảnh xe nên che logo, biển số và bảng hiệu đại lý nếu không được phép dùng.

  Trường riêng của mẫu "motor" (đều tuỳ chọn, thiếu thì tự ẩn hoặc dùng giá trị mặc định):
  - profile.photo:        ảnh chân dung thật (dọc 4:5), hiện nhỏ cạnh tên ở hero. Thiếu thì dùng
                          profile.avatar, rồi tới chữ cái đầu của tên.
  - profile.photoAlt / photoCaption: mô tả ảnh và chú thích nhỏ dưới ảnh.
  - profile.showroom:     dòng nơi làm việc ở dòng đầu hero. Thiếu thì dùng location.
  - profile.rating:       { value: "4,9", count: "312 đánh giá" } hiện thành một dòng chữ ở dòng đầu hero.
  - profile.aboutTitle:   tiêu đề phần Giới thiệu. Thiếu thì dùng tên.
  - profile.workPhoto / workPhotoAlt / workPhotoCaption: ảnh nơi làm việc trong phần Giới thiệu.
  - showroom:             ảnh bìa và dải thông số của hero.
      .cover          ảnh nền toàn khung (ngang, nên có khoảng tối/yên ở bên trái cho chữ).
      .coverAlt       mô tả ảnh bìa. .coverCaption chú thích nhỏ góc phải (địa điểm, giờ).
      .coverPosition  object-position của ảnh bìa trên màn hình rộng, ví dụ "68% 50%".
      .kicker / .model  nhãn và tên xe ở ô đầu dải thông số (trùng tên một mẫu xe thì có link "Xem xe").
      .specs[]        { value, unit?, label } tối đa 3 ô.
      .note           chú thích nhỏ cho dấu * trong thông số.
  - stats[]:              tối đa 2 con số, viết thành câu có ngữ cảnh. Số đầu in lớn trong phần Giới thiệu.
  - services[]:           { title, text } dịch vụ, tối đa 4.
  - projects[] là các MẪU XE:
      .cover      ảnh xe (ngang 16:10). .alt mô tả ảnh.
      .category   dùng làm nút lọc (Điện, SUV, Sedan…).
      .price      giá niêm yết, số VNĐ (để nút "Tính trả góp" điền sẵn). Thiếu thì ẩn nút.
      .priceLabel chữ hiển thị, ví dụ "1,19 tỷ". Thiếu thì tự định dạng từ price.
      .specs[]    { k, v } tối đa 3 ô thông số trên thẻ.
      .badge      nhãn nhỏ góc ảnh, ví dụ "Bán chạy".
  - calculator:           { rate: 8.5 (%/năm), down: 20 (% trả trước), term: 60 (tháng),
                            terms: [12, 24, …] (tháng), note: "…" }. Thiếu thì dùng các số trên.
                            Đặt calculator: false để ẩn hẳn phần trả góp.
  - testimonials[].rating: số sao 1–5 (mặc định 5).
  - testDrive:            { slots: ["Sáng 9:00", …] } các khung giờ trong form lái thử.
  - profile.availability: một dòng chữ thường trong phần Lái thử.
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
    photo: "img/photo/portrait.jpg",
    photoAlt: "Âu Dương Nhật mặc áo polo đen, đeo kính, tựa lan can và nhìn sang phải",
    photoCaption: "Nhật, 2026",
    aboutTitle: "Tôi bán xe theo cách tôi muốn được bán",
    workPhoto: "img/photo/desk.jpg",
    workPhotoAlt: "Bàn tư vấn trắng với màn hình máy tính, phía sau là chiếc crossover đỏ đang trưng bày cạnh cửa kính",
    workPhotoCaption: "Bàn số 3, tầng trệt showroom Quận 7. Mọi bảng tính trả góp tôi gửi khách đều được lập ở đây.",
    rating: { value: "4,9", count: "312 đánh giá" },
    cv: "#"
  },

  showroom: {
    cover: "img/photo/hero-showroom.jpg",
    coverAlt: "Sảnh trưng bày nhìn qua lớp kính lúc chiều tối, một chiếc coupé điện màu đen đứng trước hàng xe",
    coverCaption: "Sảnh trưng bày Quận 7, 18:40",
    coverPosition: "70% 50%",
    kicker: "Mẫu xe của tháng",
    model: "Nimbus E7",
    specs: [
      { value: "5,9", unit: "giây", label: "Tăng tốc 0–100 km/h" },
      { value: "540", unit: "km", label: "Mỗi lần sạc đầy" },
      { value: "1,24", unit: "tỷ", label: "Lăn bánh ước tính*" }
    ],
    note: "*Tạm tính tại TP.HCM, gồm biển số, đăng kiểm và bảo hiểm bắt buộc; chưa trừ ưu đãi."
  },

  stats: [
    { value: "640", label: "chiếc xe tôi đã bàn giao tận tay từ năm 2017, phần lớn cho các gia đình mua chiếc xe đầu tiên." },
    { value: "72 giờ", label: "là thời gian trung bình từ lúc ký hợp đồng đến lúc có biển số, tính trên các xe bàn giao năm 2025." }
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
      summary: "Sedan điện dáng fastback, sạc nhanh 10–80% trong 28 phút. Chiếc tôi hay mời khách lái thử nhất tháng này.",
      cover: "img/photo/car-e7.jpg", alt: "Sedan đỏ dáng fastback trong showroom, nhìn từ hông trước, bên cạnh là hai xe bạc và xám",
      badge: "Mới về",
      price: 1190000000, priceLabel: "1,19 tỷ",
      specs: [{ k: "0–100 km/h", v: "5,9 s" }, { k: "Quãng đường", v: "540 km" }, { k: "Chỗ ngồi", v: "5" }]
    },
    {
      title: "Nimbus E5", slug: "nimbus-e5", category: "Điện", year: "2026",
      summary: "Crossover điện cỡ nhỏ, gầm cao 180 mm cho đường phố mùa mưa, cốp sau và cốp trước.",
      cover: "img/photo/car-e5.jpg", alt: "Crossover điện màu trắng đứng giữa sảnh trưng bày sáng, xung quanh là các xe trắng khác",
      price: 799000000, priceLabel: "799 triệu",
      specs: [{ k: "0–100 km/h", v: "7,8 s" }, { k: "Quãng đường", v: "430 km" }, { k: "Chỗ ngồi", v: "5" }]
    },
    {
      title: "Aster S7", slug: "aster-s7", category: "SUV", year: "2026",
      summary: "SUV gầm cao dẫn động bốn bánh, hàng ghế sau gập phẳng chở vừa hai xe đạp.",
      cover: "img/photo/car-s7.jpg", alt: "Hàng SUV màu xanh đậm và bạc đỗ thẳng trên bãi xe lúc hoàng hôn",
      badge: "Bán chạy",
      price: 1089000000, priceLabel: "1,089 tỷ",
      specs: [{ k: "Động cơ", v: "2.0 Turbo" }, { k: "Lít/100 km", v: "8,4 L" }, { k: "Dẫn động", v: "AWD" }]
    },
    {
      title: "Lyra L4", slug: "lyra-l4", category: "Sedan", year: "2025",
      summary: "Sedan hạng D 245 mã lực, vẫn đủ êm để đi làm mỗi ngày. Màu tím ánh kim chỉ có 12 xe.",
      cover: "img/photo/car-l4.jpg", alt: "Sedan màu tím ánh kim đỗ chéo trong showroom sáng, phía sau là một chiếc coupé xám",
      price: 1389000000, priceLabel: "1,389 tỷ",
      specs: [{ k: "Động cơ", v: "2.0 Turbo" }, { k: "Lít/100 km", v: "7,6 L" }, { k: "Cốp", v: "480 L" }]
    },
    {
      title: "Tera G5", slug: "tera-g5", category: "Sedan", year: "2025",
      summary: "Gran coupé bốn cửa, cốp mở cả kính sau. Ở showroom có sẵn cửa mẫu để xem màu sơn thật.",
      cover: "img/photo/car-g5.jpg", alt: "Sedan coupé bốn cửa màu đỏ trong sảnh gỗ, bên trái là hàng cửa mẫu sơn xanh đen, đỏ và bạc",
      price: 1099000000, priceLabel: "1,099 tỷ",
      specs: [{ k: "Động cơ", v: "2.5 Turbo" }, { k: "Lít/100 km", v: "8,1 L" }, { k: "Cốp", v: "406 L" }]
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
      quote: "Cả nhà được lái thử S7 ngay trước cửa, chất thử cả hai chiếc xe đạp vào cốp rồi mới quyết. Ba ngày sau đã có biển số.",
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
