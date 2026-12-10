/*
  bloom · data.js
  Toàn bộ nội dung của trang nằm ở đây (window.PORTFOLIO). Xem docs/SCHEMA.md.

  Trường riêng của mẫu "bloom" (đều tuỳ chọn, thiếu thì tự ẩn hoặc dùng mặc định):

  - profile.shop:      tên tiệm, hiện trên logo và chân trang (mặc định: profile.name).
  - profile.photo:     ảnh chân dung thật (ảnh nhỏ ở hero và ảnh lớn ở mục "Về tôi").
                       Thiếu thì dùng profile.avatar, thiếu nữa thì hero hiện chữ cái đầu
                       và mục "Về tôi" chỉ còn chữ.
    profile.photoAbout?: ảnh lớn riêng cho mục "Về tôi" (mặc định: profile.photo).
    profile.photoAlt?, profile.photoCaption?: mô tả ảnh và chú thích dưới ảnh ở "Về tôi".
  - profile.cover:     ảnh nền tràn màn hình ở hero (chợ hoa, xe hoa, tiệm...). Chữ nằm ở
                       phần trên và góc dưới bên phải, có lớp phủ tối nên ảnh nào cũng đọc được.
                       Thiếu thì hero thành bìa chữ trên nền kem.
    profile.coverAlt?, profile.coverCaption?: mô tả ảnh và chú thích nhỏ góc dưới.
  - profile.headline:  câu ngắn dưới tên ở hero, bọc *chữ* để in nghiêng.
                       profile.tagline là đoạn nhỏ ở góc dưới hero.
  - profile.aboutTitle?: tiêu đề mục "Về tôi", bọc *chữ* để in nghiêng (mặc định: profile.name).
  - stats[]:           chỉ dùng 2 mục đầu, hiện thành câu ngắn trong mục "Về tôi".

  Ảnh trong img/photo/ là ảnh mẫu từ Unsplash (xem img/photo/CREDITS.md).
  Khi giao cho khách, thay bằng ảnh thật của khách với cùng tên tệp hoặc sửa đường dẫn.

  - bouquet:           mục "Tự bó một bó" ngay sau hero. Thiếu bouquet.flowers thì ẩn cả mục.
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
    projects[].cover:    ảnh chụp tác phẩm (dọc 4:5 là đẹp nhất). projects[].alt? mô tả ảnh.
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
    aboutTitle: "Mỗi bó bắt đầu từ *chợ Quảng An*",
    bio: [
      "Tôi học nghề ở một xưởng hoa nhỏ trên Đà Lạt, rồi về Hà Nội mở tiệm năm 2021.",
      "Bốn giờ sáng tôi đã ở chợ hoa Quảng An, chọn thứ đang đẹp nhất. Không ép mùa, không nhuộm màu, không xốp cắm hoa.",
      "Tiệm chỉ có tôi và một bạn phụ việc, nên mỗi tuần tôi nhận vừa đủ đơn để bó nào cũng tự tay làm."
    ],
    location: "Hà Nội",
    availability: "Đang nhận lịch hoa cưới mùa xuân 2027.",
    photo: "img/photo/nhien-chan-dung.jpg",
    photoAbout: "img/photo/nhien-o-tiem.jpg",
    photoAlt: "Diệp An Nhiên đeo tạp dề nâu, đứng sau bàn gỗ trong tiệm hoa nhiều cây xanh",
    photoCaption: "Ở tiệm, phố Thụy Khuê, một chiều tháng Mười",
    cover: "img/photo/hero-xe-hoa.jpg",
    coverAlt: "Hai người phụ nữ chọn hoa bên chiếc xe đạp chở thúng hoa cúc và cẩm chướng, cạnh bức tường cũ ở Hà Nội",
    coverCaption: "Xe hoa buổi sáng, phố cổ Hà Nội",
    cv: "#"
  },

  stats: [
    { value: "86", label: "đám cưới tôi đã cắm hoa, từ bó cô dâu đến cổng lễ đường" },
    { value: "9", label: "năm đi chợ hoa lúc trời còn tối, từ Đà Lạt về Hà Nội" }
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
      summary: "Bó tròn hồng phấn và hồng kem, gói giấy lụa trắng cho một lễ cưới ở Sóc Sơn. Cô dâu cầm suốt bốn tiếng không mỏi tay.",
      tags: ["Hồng phấn", "Hồng kem", "Cúc mẫu đơn"], palette: ["#F4A6B8", "#F6D2C0", "#E9A15B", "#9DBBA6"],
      result: { value: "42", label: "cành trong một bó" },
      cover: "img/photo/work-cuoi.jpg", alt: "Bó hồng phấn gói giấy lụa trắng đặt trên ghế gỗ ngoài vườn", link: "#"
    },
    {
      title: "Bữa tối ra mắt Mộc Lam", slug: "bua-toi-moc-lam", category: "Sự kiện", year: "2026",
      summary: "Bình hoa tông đỏ rượu cho bữa tối ra mắt bộ gốm mới của xưởng Mộc Lam: mao lương, hải vương và hoa phong quỳ, cắm thấp để khách vẫn nhìn thấy nhau.",
      tags: ["Mao lương", "Hải vương", "Phong quỳ"], palette: ["#C8283E", "#E8743B", "#6F5BB8", "#3E5A3F"],
      result: { value: "14", label: "bình trên bàn dài" },
      cover: "img/photo/work-ban.jpg", alt: "Bình hoa mao lương đỏ, hải vương cam và phong quỳ tím trên nền tối", link: "#"
    },
    {
      title: "Sân Tết quán Gác Mái", slug: "san-tet-gac-mai", category: "Trang trí Tết", year: "2025",
      summary: "Bốn mươi chậu mào gà đỏ vàng xếp bậc ở sân trước quán cà phê Gác Mái, đón nắng chiều suốt tháng Chạp.",
      tags: ["Mào gà", "Chậu đất nung"], palette: ["#D8452B", "#E9B23C", "#4E7A3A", "#FFF8F0"],
      result: { value: "40", label: "chậu mào gà" },
      cover: "img/photo/work-tet.jpg", alt: "Những chậu hoa mào gà đỏ và vàng xếp hàng dưới nắng chiều", link: "#"
    },
    {
      title: "Bó kraft ngày 20/10", slug: "bo-kraft-20-10", category: "Quà tặng", year: "2025",
      summary: "Bó nhỏ hoa phi yến, tulip và mõm sói gói giấy kraft, đặt sẵn cho một công ty kiến trúc tặng toàn bộ nhân viên nữ.",
      tags: ["Phi yến", "Tulip", "Mõm sói"], palette: ["#D9B78F", "#B58BC4", "#F2A7A0", "#F6E7C8"],
      result: { value: "120", label: "bó giao trong một sáng" },
      cover: "img/photo/work-bo-kraft.jpg", alt: "Nhiều bó hoa nhỏ gói giấy kraft xếp sát nhau, nhìn từ trên xuống", link: "#"
    },
    {
      title: "Sen Tây Hồ", slug: "sen-tay-ho", category: "Cắm hoa nghệ thuật", year: "2025",
      summary: "Một búp sen nở hé trong bát gốm men ngọc, đặt ở quầy lễ tân một homestay phố Quảng Bá. Thay mỗi sáng trong mùa sen.",
      tags: ["Sen Tây Hồ", "Lá sen", "Bát gốm"], palette: ["#F2A0B6", "#FBE1E8", "#2E5E5C", "#EDE3D3"],
      cover: "img/photo/work-sen.jpg", alt: "Bông sen hồng nở trên nền xanh thẫm", link: "#"
    },
    {
      title: "Bình sảnh khai trương", slug: "binh-sanh-khai-truong", category: "Hoa sự kiện", year: "2024",
      summary: "Bình cao hướng dương, cẩm tú cầu và hồng cam cho ngày khai trương một tiệm sách ở Hàng Bông. Khách chụp ảnh trước bình nhiều hơn trước biển hiệu.",
      tags: ["Hướng dương", "Cẩm tú cầu", "Hồng cam"], palette: ["#F2B33D", "#F0A07A", "#F4C2C2", "#7FA36B"],
      result: { value: "1,4 m", label: "chiều cao bình" },
      cover: "img/photo/work-su-kien.jpg", alt: "Bình hoa lớn với hướng dương, hồng cam và cẩm tú cầu hồng", link: "#"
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
