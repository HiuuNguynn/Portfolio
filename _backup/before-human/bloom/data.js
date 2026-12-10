/*
  bloom · data.js
  Toàn bộ nội dung của trang nằm ở đây (window.PORTFOLIO). Xem templates/SCHEMA.md.

  Trường riêng của mẫu "bloom" (đều tuỳ chọn, thiếu thì tự ẩn hoặc dùng mặc định):

  - profile.shop:      tên tiệm, hiện trên logo và chân trang (mặc định: profile.name).
  - profile.headline:  câu lớn ở hero, bọc *chữ* để in nghiêng màu lá (mặc định: profile.name).
                       profile.tagline là câu nhỏ bên dưới.
  - profile.badge:     chữ chạy vòng quanh huy hiệu cạnh chân dung (mặc định: shop · location).

  - bouquet:           khung "Tự bó một bó" ở hero. Thiếu bouquet.flowers thì hero chỉ hiện
                       một bó hoa minh hoạ tĩnh, không có giá và nút bấm.
      flowers[]:  { id, name, kind, color, price, note? }
                  kind là kiểu vẽ: peony | rose | daisy | tulip | hydrangea | lisianthus |
                  eucalyptus | gypsophila | blossom | lotus (kiểu lạ sẽ vẽ như hoa cúc).
                  color là mã hex của cánh hoa. price là số nguyên (đồng / cành).
      wraps[]?:   { name, color, price }  giấy gói; thiếu thì dùng giấy kraft 0đ.
      start[]?:   danh sách id hoa có sẵn trong bó lúc mở trang (mặc định: 5 cành đầu tiên).
      max?:       số cành tối đa, từ 1 đến 18 (mặc định 18).
      currency?:  hậu tố giá (mặc định "đ").
      orderEmail?: email nhận đơn (mặc định contact.email).

  - seasons:           lịch mùa hoa. Thiếu seasons.flowers thì ẩn cả mục.
      flowers[]:  { name, kind, color, months: [1..12], peak?: [..], origin? }
      notes?:     { "1": "ghi chú cho tháng 1", … }  hiện ở thẻ bên phải khi chọn tháng.
      month?:     tháng chọn sẵn (mặc định: tháng hiện tại).

  - projects[].palette?: mảng mã hex, hiện thành chấm màu dưới thẻ tác phẩm.
    projects[].tags?:    tên hoa dùng trong tác phẩm.
  - services[]?:       { title, text?, price? } bảng giá dịch vụ, tối đa 6.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Diệp An Nhiên · Florist, Tiệm hoa Nhiên",
    description: "Diệp An Nhiên cắm hoa cưới, hoa sự kiện và bó tặng theo mùa tại Hà Nội. Tự bó thử một bó và xem lịch mùa hoa."
  },

  profile: {
    name: "Diệp An Nhiên",
    shortName: "An Nhiên",
    shop: "Tiệm hoa Nhiên",
    role: "Florist · Cắm hoa nghệ thuật",
    headline: "Hoa theo mùa, *bó bằng tay.*",
    tagline: "Tiệm hoa nhỏ ở Thụy Khuê. Tôi cắm hoa cưới, hoa sự kiện và bó tặng đúng mùa đang nở.",
    bio: [
      "Tôi học nghề ở một xưởng hoa nhỏ trên Đà Lạt, rồi về Hà Nội mở tiệm năm 2021.",
      "Mỗi bó bắt đầu từ chợ hoa lúc bốn giờ sáng: chọn thứ đang đẹp nhất, không ép mùa, không nhuộm màu."
    ],
    location: "Hà Nội",
    availability: "Nhận lịch hoa cưới mùa xuân 2027",
    avatar: "img/avatar.svg",
    badge: "Tiệm hoa Nhiên · cắm hoa từ 2016 · ",
    cv: "#"
  },

  stats: [
    { value: "9", label: "năm cắm hoa" },
    { value: "1.200+", label: "bó hoa đã giao" },
    { value: "86", label: "đám cưới đã trang trí" },
    { value: "4,9★", label: "từ 310 đánh giá" }
  ],

  bouquet: {
    currency: "đ",
    max: 18,
    flowers: [
      { id: "mau-don", name: "Mẫu đơn", kind: "peony", color: "#F4A6B8", price: 85000, note: "Hà Lan" },
      { id: "hong-kem", name: "Hồng kem", kind: "rose", color: "#F6D2C0", price: 45000 },
      { id: "cuc-hoa-mi", name: "Cúc hoạ mi", kind: "daisy", color: "#FFFDF6", price: 15000 },
      { id: "tulip", name: "Tulip", kind: "tulip", color: "#F7B7A3", price: 40000 },
      { id: "cam-tu-cau", name: "Cẩm tú cầu", kind: "hydrangea", color: "#B8C5EA", price: 70000 },
      { id: "cat-tuong", name: "Cát tường", kind: "lisianthus", color: "#C3A6DE", price: 35000 },
      { id: "bach-dan", name: "Bạch đàn", kind: "eucalyptus", color: "#9DBBA6", price: 20000 },
      { id: "baby", name: "Baby", kind: "gypsophila", color: "#FFFFFF", price: 25000 }
    ],
    wraps: [
      { name: "Giấy kraft", color: "#D9B78F", price: 30000 },
      { name: "Hồng phấn", color: "#F7CBD5", price: 40000 },
      { name: "Lụa kem", color: "#EFE3CF", price: 50000 }
    ],
    start: ["mau-don", "hong-kem", "mau-don", "cam-tu-cau", "cat-tuong", "cuc-hoa-mi", "tulip", "hong-kem", "bach-dan", "baby"]
  },

  seasons: {
    flowers: [
      { name: "Hoa đào", kind: "blossom", color: "#F29AB0", months: [12, 1, 2], peak: [1], origin: "Nhật Tân" },
      { name: "Tulip", kind: "tulip", color: "#F7B7A3", months: [12, 1, 2, 3], peak: [1, 2], origin: "Đà Lạt" },
      { name: "Hồng", kind: "rose", color: "#E98A9B", months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], peak: [2, 3], origin: "Đà Lạt" },
      { name: "Cẩm tú cầu", kind: "hydrangea", color: "#A9B9E6", months: [3, 4, 5, 6, 7], peak: [5, 6], origin: "Đà Lạt" },
      { name: "Mẫu đơn", kind: "peony", color: "#F4A6B8", months: [4, 5, 6], peak: [5], origin: "nhập khẩu" },
      { name: "Sen", kind: "lotus", color: "#F2A0B6", months: [5, 6, 7, 8], peak: [6, 7], origin: "Tây Hồ" },
      { name: "Cát tường", kind: "lisianthus", color: "#C3A6DE", months: [8, 9, 10, 11], peak: [10], origin: "Đà Lạt" },
      { name: "Cúc hoạ mi", kind: "daisy", color: "#FFFDF6", months: [10, 11, 12], peak: [11], origin: "Nhật Tân" }
    ],
    notes: {
      "1": "Tháng Tết: đào thế, tulip và hồng nhung. Nên đặt trước hai tuần.",
      "2": "Valentine và rằm tháng Giêng, hồng lên giá nhưng đẹp nhất năm.",
      "3": "Hồng còn rộ, cẩm tú cầu bắt đầu về.",
      "4": "Mẫu đơn đầu mùa, bó cưới tháng Tư đẹp và nhẹ.",
      "5": "Tháng của mẫu đơn và cẩm tú cầu: hợp bó cô dâu tông hồng, xanh.",
      "6": "Sen Tây Hồ nở rộ. Tôi cắm sen bát gốm theo đơn đặt trước.",
      "7": "Sen cuối mùa, cẩm tú cầu vẫn đẹp cho tiệc ngoài trời.",
      "8": "Cát tường về, thay cho mẫu đơn trong bó cưới mùa thu.",
      "9": "Mùa cưới mùa thu bắt đầu, nên chốt hoa trước một tháng.",
      "10": "Cát tường rộ nhất, cúc hoạ mi bắt đầu xuống phố.",
      "11": "Tháng của cúc hoạ mi: bó nhỏ, giá dễ chịu, chụp ảnh rất đẹp.",
      "12": "Cúc hoạ mi cuối mùa, đào và tulip Tết bắt đầu về tiệm."
    }
  },

  projects: [
    {
      title: "Bó cưới Hồng Nhung", slug: "bo-cuoi-hong-nhung", category: "Hoa cưới", year: "2026",
      summary: "Bó tròn mẫu đơn và hồng kem, buông ruy băng lụa dài cho một lễ cưới ở Sóc Sơn.",
      tags: ["Mẫu đơn", "Hồng kem", "Cát tường"], palette: ["#F4A6B8", "#F6D2C0", "#C3A6DE", "#9DBBA6"],
      result: { value: "42", label: "cành trong một bó" }, cover: "img/work-cuoi.svg", link: "#"
    },
    {
      title: "Bàn tiệc sân vườn", slug: "ban-tiec-san-vuon", category: "Sự kiện", year: "2026",
      summary: "Dải hoa thấp chạy dọc bàn dài 12 mét cho bữa tối ra mắt của xưởng gốm Mộc Lam.",
      tags: ["Hồng", "Bạch đàn", "Nến sáp ong"], palette: ["#F6D2C0", "#F4A6B8", "#9DBBA6", "#3E7B4F"],
      result: { value: "12 m", label: "hoa trên bàn tiệc" }, cover: "img/work-ban.svg", link: "#"
    },
    {
      title: "Sảnh Tết khách sạn Lá Sen", slug: "sanh-tet-la-sen", category: "Trang trí sảnh", year: "2025",
      summary: "Hai bình đào thế cao gần ba mét, thay nước mỗi sáng suốt mười lăm ngày Tết.",
      tags: ["Đào Nhật Tân", "Bình gốm men lam"], palette: ["#F29AB0", "#6B4A3A", "#2F5D8C", "#FFF8F0"],
      result: { value: "2,8 m", label: "chiều cao bình đào" }, cover: "img/work-tet.svg", link: "#"
    },
    {
      title: "Hộp hoa Valentine", slug: "hop-hoa-valentine", category: "Quà tặng", year: "2026",
      summary: "Hộp tròn hai mươi lăm bông hồng, bán hết ba trăm hộp trong ba ngày.",
      tags: ["Hồng", "Hộp giấy mỹ thuật"], palette: ["#E98A9B", "#F4A6B8", "#2A2420", "#FFF8F0"],
      result: { value: "300", label: "hộp trong 3 ngày" }, cover: "img/work-hop.svg", link: "#"
    },
    {
      title: "Sen trong bát gốm", slug: "sen-bat-gom", category: "Cắm hoa nghệ thuật", year: "2025",
      summary: "Một bát gốm men ngọc, ba búp sen Tây Hồ và thật nhiều khoảng trống.",
      tags: ["Sen Tây Hồ", "Lá sen", "Bát gốm"], palette: ["#F2A0B6", "#8DB6A0", "#3E7B4F", "#EDE3D3"],
      cover: "img/work-sen.svg", link: "#"
    },
    {
      title: "Cổng hoa lễ đường", slug: "cong-hoa-le-duong", category: "Hoa cưới", year: "2024",
      summary: "Vòm hoa lệch một bên bằng cẩm tú cầu và bạch đàn cho lễ cưới ngoài trời ở Ba Vì.",
      tags: ["Cẩm tú cầu", "Bạch đàn", "Baby"], palette: ["#B8C5EA", "#F4A6B8", "#9DBBA6", "#FFFFFF"],
      result: { value: "1 ngày", label: "dựng và tháo" }, cover: "img/work-vom.svg", link: "#"
    }
  ],

  services: [
    { title: "Hoa cưới trọn gói", text: "Bó cô dâu, hoa cài áo, cổng và bàn tiệc", price: "từ 8.500.000đ" },
    { title: "Hoa sự kiện", text: "Khai trương, ra mắt sản phẩm, tiệc tối", price: "từ 4.000.000đ" },
    { title: "Hoa định kỳ", text: "Bình mới mỗi tuần cho văn phòng, quán cà phê", price: "từ 1.200.000đ/tháng" },
    { title: "Lớp cắm hoa", text: "Nhóm 6 người, 3 giờ, mang bình hoa về", price: "650.000đ/người" }
  ],

  experience: [
    { company: "Tiệm hoa Nhiên", role: "Chủ tiệm, florist chính", period: "2021 – nay", location: "Hà Nội",
      summary: "Bó tặng mỗi ngày, hoa cưới và hoa sự kiện cho khoảng 80 khách mỗi tháng." },
    { company: "Khách sạn Lá Sen", role: "Florist sảnh và tiệc", period: "2018 – 2021", location: "Hà Nội",
      summary: "Thay hoa sảnh mỗi tuần, cắm hoa cho hơn 40 tiệc cưới." },
    { company: "Xưởng hoa Mây", role: "Học việc", period: "2016 – 2018", location: "Đà Lạt",
      summary: "Hai năm học chọn hoa, giữ hoa tươi và bó tay ngay tại vườn." }
  ],

  testimonials: [
    { quote: "Bó cưới nhẹ tay, cầm suốt buổi lễ không mỏi, ảnh lên màu rất thật.", name: "Lam Thục Anh", role: "Cô dâu tháng 5/2026" },
    { quote: "Chị Nhiên đọc brief một lần là hiểu. Khách hỏi hoa của ai suốt buổi tối.", name: "Âu Gia Khang", role: "Xưởng gốm Mộc Lam" },
    { quote: "Bình hoa văn phòng thay mỗi thứ Hai, chưa tuần nào giống tuần nào.", name: "Văn Hải Yến", role: "Quản lý văn phòng, Công ty Cầu Gỗ" }
  ],

  contact: {
    email: "annhien@example.com",
    phone: "0900 000 000",
    message: "Kể tôi nghe về ngày của bạn, tôi sẽ chọn hoa.",
    links: [
      { label: "Instagram", url: "#", handle: "@tiemhoanhien" },
      { label: "Facebook", url: "#", handle: "Tiệm hoa Nhiên" },
      { label: "Zalo", url: "#", handle: "0900 000 000" }
    ]
  }
};
