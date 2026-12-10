/*
  quanan · data.js
  Toàn bộ nội dung của trang nằm ở đây (window.PORTFOLIO). Xem templates/SCHEMA.md.

  Trường riêng của mẫu "quanan" (đều tuỳ chọn, thiếu thì tự ẩn hoặc dùng giá trị mặc định):
  - shop: {
      name      tên trên bảng hiệu (mặc định: profile.shortName hoặc profile.name)
      sub       dòng nhỏ dưới tên, ví dụ "Bún bò Huế · Cơm nhà" (mặc định: profile.role)
      since     năm mở quán, hiện trong con dấu tròn trên bảng hiệu
      address   địa chỉ in trên dải giấy của bảng hiệu và thẻ bản đồ (mặc định: profile.location)
      hoursText giờ in trên bảng hiệu, ví dụ "6:00 – 20:30" (mặc định: tự tính từ hours)
      timeZone  múi giờ để tính "Đang mở / Đã đóng" (mặc định "Asia/Ho_Chi_Minh")
      special   miếng dán giá ở hero: { label: "Tô đặc biệt", price: "55K" }
      art       ảnh hero (mặc định "img/hero-bowl.svg"); hơi nước được vẽ đè lên bằng CSS
    }
  - hours: đúng 7 dòng theo thứ tự Thứ Hai → Chủ Nhật: { day, slots: ["06:00–13:30", "16:30–20:30"] }.
           slots rỗng = ngày nghỉ. Thiếu hours thì ẩn huy hiệu giờ mở cửa.
  - menu:  [{ group, note?, items: [{ name, desc?, price, tag?, soldOut? }] }]
           price là số (55000) để cộng tiền; 0 hiện "Miễn phí"; chuỗi thì chỉ hiển thị, không thêm vào phiếu.
  - projects[] dùng cho "Món bán chạy"; thêm projects[].price (số) để có nút "Thêm vào phiếu".
  - testimonials[].stars: 1–5 (mặc định 5).
  - experience[] hiện thành "Hành trình của quán": period = năm, role = cột mốc, summary = một câu.
  - map: { image, link, note, pin: [x%, y%] } vị trí ghim trên ảnh bản đồ.
  - contact.zalo: link Zalo (ví dụ "https://zalo.me/0900000000").
  - contact.orderGreeting / contact.orderClosing: câu mở và câu kết của tin nhắn đặt món được sao chép.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Quán Cô Bảy · Bún bò Huế & cơm nhà",
    description: "Quán Cô Bảy: bún bò Huế nấu từ 3 giờ sáng và cơm nhà đổi món mỗi ngày. Xem bảng giá, giờ mở cửa và đặt món qua Zalo."
  },

  profile: {
    name: "Bùi Thị Hồng Nhung",
    shortName: "Cô Bảy",
    role: "Chủ quán bún bò & cơm nhà",
    tagline: "Nồi bún bò nấu từ 3 giờ sáng, mâm cơm nhà đổi món theo chợ, giữa con hẻm nhỏ suốt hai mươi tám năm.",
    bio: [
      "Cô Bảy học nấu bún bò từ má ở Huế, vô Sài Gòn năm 1996 với một gánh bún và hai cái ghế nhựa.",
      "Giờ quán có thêm con gái phụ bếp, nhưng nồi nước lèo vẫn do Cô Bảy nêm, và khách quen vẫn được hỏi: “Hôm nay ăn cay không con?”"
    ],
    location: "42/7 đường Số 9, P. Tân Hoà, TP. HCM",
    avatar: "img/avatar.svg"
  },

  shop: {
    name: "Quán Cô Bảy",
    sub: "Bún bò Huế · Cơm nhà",
    since: "1996",
    address: "42/7 đường Số 9, P. Tân Hoà, TP. HCM",
    hoursText: "6:00 – 20:30",
    timeZone: "Asia/Ho_Chi_Minh",
    special: { label: "Tô đặc biệt", price: "55K" },
    art: "img/hero-bowl.svg"
  },

  stats: [
    { value: "28 năm", label: "đứng bếp nồi bún bò" },
    { value: "300+", label: "tô bán mỗi buổi sáng" },
    { value: "16", label: "món trên bảng giá" },
    { value: "4,8/5", label: "điểm khách quen chấm" }
  ],

  hours: [
    { day: "Thứ Hai", slots: ["06:00–13:30", "16:30–20:30"] },
    { day: "Thứ Ba", slots: ["06:00–13:30", "16:30–20:30"] },
    { day: "Thứ Tư", slots: ["06:00–13:30", "16:30–20:30"] },
    { day: "Thứ Năm", slots: ["06:00–13:30", "16:30–20:30"] },
    { day: "Thứ Sáu", slots: ["06:00–13:30", "16:30–20:30"] },
    { day: "Thứ Bảy", slots: ["06:00–13:30", "16:30–20:30"] },
    { day: "Chủ Nhật", slots: ["06:00–13:30"] }
  ],

  menu: [
    {
      group: "Bún bò Huế",
      note: "Nước lèo hầm xương 8 tiếng, thơm sả và mắm ruốc.",
      items: [
        { name: "Bún bò đặc biệt", desc: "Giò heo, chả cua, bò tái, bắp bò, huyết", price: 55000, tag: "Bán chạy" },
        { name: "Bún bò tái nạm", desc: "Bò tái chín tới, nạm mềm", price: 45000 },
        { name: "Bún bò giò heo", desc: "Giò khoanh hầm rục", price: 45000 },
        { name: "Bún bò chả cua", desc: "Chả cua viên nhà làm", price: 45000 },
        { name: "Bún bò chay", desc: "Chỉ ngày Rằm và mùng 1", price: 35000 },
        { name: "Thêm giò, chả hoặc huyết", price: 10000 }
      ]
    },
    {
      group: "Cơm nhà",
      note: "Đổi món theo chợ mỗi sáng · có từ 10:30.",
      items: [
        { name: "Cơm sườn nướng trứng", desc: "Sườn ướp sả mật ong, nướng than", price: 45000, tag: "Bán chạy" },
        { name: "Cơm cá kho tộ", desc: "Kèm chén canh chua", price: 50000 },
        { name: "Cơm thịt kho trứng", desc: "Thịt ba rọi, trứng vịt", price: 40000 },
        { name: "Cơm gà xé phay", desc: "Gà ta, rau răm, hành phi", price: 45000 },
        { name: "Mâm cơm nhà 2 người", desc: "Cá kho, canh chua, rau xào, cơm", price: 120000 },
        { name: "Canh chua cá lóc (tô)", price: 35000, soldOut: true }
      ]
    },
    {
      group: "Nước & chè",
      note: "Trà đá rót thoải mái.",
      items: [
        { name: "Trà đá", price: 0 },
        { name: "Trà tắc", price: 12000 },
        { name: "Sâm bí đao nhà nấu", price: 15000 },
        { name: "Chè đậu xanh nước cốt dừa", price: 18000 }
      ]
    }
  ],

  projects: [
    {
      title: "Bún bò đặc biệt",
      slug: "bun-bo-dac-biet",
      category: "Món chủ lực",
      year: "2026",
      summary: "Tô đầy đủ nhất quán: giò heo, chả cua, bò tái, huyết, nước lèo sả thơm cay nhẹ.",
      result: { value: "300+", label: "tô mỗi sáng" },
      price: 55000,
      cover: "img/bun-bo.svg"
    },
    {
      title: "Cơm sườn nướng trứng",
      slug: "com-suon",
      category: "Cơm trưa",
      year: "2026",
      summary: "Sườn ướp sả, mật ong, nướng than mỗi trưa, ăn cùng trứng ốp và đồ chua.",
      result: { value: "120", label: "đĩa mỗi trưa" },
      price: 45000,
      cover: "img/com-suon.svg"
    },
    {
      title: "Cơm cá kho tộ",
      slug: "ca-kho-to",
      category: "Cơm nhà",
      year: "2026",
      summary: "Cá kho tiêu trong tộ đất, nước màu tự thắng, đậm mà không mặn.",
      result: { value: "4 giờ", label: "kho lửa riu riu" },
      price: 50000,
      cover: "img/ca-kho.svg"
    },
    {
      title: "Mâm cơm nhà 2 người",
      slug: "mam-com-nha",
      category: "Cơm văn phòng",
      year: "2026",
      summary: "Cá kho, canh chua, rau muống xào tỏi và cơm trắng, như bữa cơm ở nhà.",
      result: { value: "60+", label: "mâm mỗi tuần" },
      price: 120000,
      cover: "img/mam-com.svg"
    }
  ],

  experience: [
    { period: "1996", role: "Gánh bún đầu hẻm", company: "Quán Cô Bảy", summary: "Một gánh, hai ghế nhựa, bán hết 40 tô là dọn về." },
    { period: "2004", role: "Mở quán trong nhà", company: "Quán Cô Bảy", summary: "Dời vào căn nhà mặt hẻm, treo tấm bảng hiệu tôn đỏ đầu tiên." },
    { period: "2015", role: "Thêm cơm nhà buổi trưa", company: "Quán Cô Bảy", summary: "Con gái về phụ, thêm cơm sườn và mâm cơm cho dân văn phòng." },
    { period: "2024", role: "Nhận đặt qua Zalo", company: "Quán Cô Bảy", summary: "Đặt trước rồi ghé lấy, hoặc giao trong bán kính 3 km." }
  ],

  awards: [
    { title: "Quán quen của khu phố", issuer: "Bình chọn của tổ dân phố", year: "2023" },
    { title: "Bếp sạch, khách yên tâm", issuer: "Kiểm tra vệ sinh định kỳ", year: "2025" }
  ],

  testimonials: [
    { quote: "Ăn ở đây từ hồi còn đi học, giờ dắt con đi ăn. Nước lèo vẫn thơm sả y như hồi đó.", name: "Chú Tư Hải", role: "Khách quen 20 năm", stars: 5 },
    { quote: "Văn phòng tụi mình đặt mâm cơm mỗi thứ Sáu. Cô còn nhớ ai ăn không cay nữa.", name: "Chị Thanh Vy", role: "Đặt cơm văn phòng", stars: 5 },
    { quote: "Tô đặc biệt đầy ụ. Sáng sớm ngồi ghế đỏ đầu hẻm, gió mát, ăn xong mới chịu đi làm.", name: "Anh Minh Quân", role: "Tài xế giao hàng", stars: 5 }
  ],

  map: {
    image: "img/map.svg",
    link: "#",
    note: "Vào hẻm 42 chừng 50 mét, quán bên tay phải, cạnh tiệm tạp hoá. Có chỗ để xe máy.",
    pin: [55.2, 36.5]
  },

  contact: {
    email: "cobay@example.com",
    phone: "0900 000 000",
    zalo: "#",
    message: "Gọi món trước, ghé lấy khỏi chờ.",
    orderGreeting: "Chào Cô Bảy, con muốn đặt món ạ:",
    orderClosing: "Con ghé lấy lúc: ",
    links: [
      { label: "Facebook", url: "#", handle: "Quán Cô Bảy" },
      { label: "Zalo", url: "#", handle: "0900 000 000" }
    ]
  }
};
