/*
  wander · data.js
  Toàn bộ nội dung của trang nằm ở đây (window.PORTFOLIO). Xem docs/SCHEMA.md.
  Ảnh mẫu trong img/photo/ lấy từ Unsplash (ghi nguồn ở img/photo/CREDITS.md).
  Khi làm cho khách thật, thay bằng ảnh của chính khách.

  Trường riêng của mẫu "wander" (đều tuỳ chọn, thiếu thì tự ẩn):
  - profile.cover:    { src, alt, place?, date? } ảnh phong cảnh tràn màn hình ở hero (ảnh ngang, trời
                      thoáng ở phần trên để đặt tên). place + date in thành chú thích nhỏ góc dưới.
                      Thiếu ảnh thì hero chuyển sang nền giấy, tên vẫn in lớn.
  - profile.photo:    ảnh chân dung chính (dọc 4:5). Thiếu thì dùng profile.avatar, rồi tới chữ cái đầu.
  - profile.photoAlt, profile.photoCaption: mô tả ảnh và dòng chú thích dưới ảnh chân dung.
  - profile.aboutTitle: tiêu đề phần "Về mình"; bọc *chữ* để in nghiêng.
  - profile.tagline:  bọc *chữ* để in nghiêng có nét gạch tay màu san hô.
  - profile.intro:    một câu ngắn dưới tagline ở hero.
  - profile.coords:   toạ độ nhỏ cạnh địa điểm, ví dụ "16°04′B · 108°13′Đ".
  - profile.nextTrip: { place, date, note? } dòng "Chuyến tới" ở chân hero.
  - stats[]:          chỉ 2 số đầu được dùng, viết thành câu trong phần "Về mình" (label nên có ngữ cảnh).
  - partners[]:       tên thương hiệu / đối tác đã đồng hành (chuỗi), một dòng chữ trong phần "Về mình".
  - services[]:       { title, text, meta?, icon? } icon là "tent" | "camera" | "compass" | "map". Tối đa 4.
  - contact.cover:    { src, alt, place?, date? } ảnh nền phần liên hệ. Thiếu thì nền mực trơn.
  - projects[] là các chuyến đi (bưu thiếp), thêm:
      .cover, .alt  ảnh thật của chuyến đi và mô tả ảnh,
      .place  tên địa điểm in trên bản đồ và bưu thiếp,
      .lat, .lon  toạ độ để cắm ghim; chuyến không có toạ độ vẫn hiện bưu thiếp nhưng không nằm trên lộ trình,
      .days, .group  thời lượng và quy mô đoàn.
    Thứ tự trong mảng chính là thứ tự lộ trình được vẽ khi cuộn.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Dương Phong · Travel creator & trưởng đoàn",
    description: "Dương Phong dẫn những đoàn nhỏ đi chậm qua Việt Nam và kể lại bằng phim du ký trên kênh Gió Ngược."
  },

  profile: {
    name: "Dương Phong",
    shortName: "Phong",
    role: "Travel creator · Trưởng đoàn",
    tagline: "Đi chậm, nhìn kỹ, kể lại *Việt Nam*.",
    intro: "Tour nhóm nhỏ và phim du ký, từ Hà Giang đến Côn Đảo.",
    bio: [
      "Mình sinh ra ở Đà Nẵng, bỏ nghề kỹ sư năm 2017 để đeo balo đi hết 63 tỉnh thành.",
      "Giờ mình dẫn những đoàn không quá 12 người: đi chậm, ở nhà dân, ăn cơm cùng bà con.",
      "Mỗi chuyến đi được kể lại thành một tập phim ngắn trên kênh Gió Ngược."
    ],
    location: "Đà Nẵng",
    coords: "16°04′B · 108°13′Đ",
    availability: "Nhận hợp tác nội dung từ quý 1/2027.",
    aboutTitle: "Người đi trước đoàn *nửa bước*.",
    photo: "img/photo/phong-hoian.jpg",
    photoAlt: "Phong đứng nép bên tường vàng, giơ máy ảnh chụp một con phố Hội An lúc sáng sớm, xa xa có hai người đạp xe chở hàng",
    photoCaption: "Phố Trần Phú, Hội An · 6 giờ sáng, 03/2025",
    cover: {
      src: "img/photo/hero-hagiang.jpg",
      alt: "Thung lũng ruộng bậc thang ở Hà Giang nhìn từ trên đèo, một con đường nhỏ uốn lượn xuống chân núi dưới bầu trời mây nhạt",
      place: "Hoàng Su Phì, Hà Giang",
      date: "09/2026"
    },
    nextTrip: { place: "Tà Xùa săn mây", date: "14 – 17/01/2027", note: "Còn 4 chỗ" }
  },

  stats: [
    { value: "63/63", label: "tỉnh thành đã đặt chân, tính từ năm 2017" },
    { value: "148", label: "đoàn khách đã dẫn, chưa đoàn nào quá 12 người" }
  ],

  partners: ["Lữ hành Mây Trắng", "Balo Gió Lào", "Nhà Sàn A Páo", "Cà phê Đồi Thông", "Xe khách Hai Miền", "Thuyền Kayak Lan Hạ"],

  services: [
    { icon: "tent", title: "Tour nhóm nhỏ", text: "Tối đa 12 khách, ở nhà dân, có người dẫn bản địa đi cùng.", meta: "từ 6,9 triệu / khách" },
    { icon: "camera", title: "Nội dung cho thương hiệu", text: "Phim ngắn, series và ảnh cho điểm đến, homestay, đồ dã ngoại.", meta: "theo chiến dịch" },
    { icon: "compass", title: "Lộ trình thiết kế riêng", text: "Lịch trình chi tiết cho gia đình, nhóm bạn hay đoàn công ty.", meta: "từ 1,5 triệu / lộ trình" }
  ],

  skills: [
    { group: "Dẫn đoàn", items: ["Thiết kế lộ trình", "Sơ cứu vùng núi (WFR)", "Điều phối đoàn"] },
    { group: "Kể chuyện", items: ["Quay & dựng phim", "Flycam", "Viết du ký"] },
    { group: "Ngôn ngữ", items: ["Tiếng Anh", "Tiếng Hàn giao tiếp"] }
  ],

  projects: [
    {
      title: "Vòng cung đá Hà Giang", slug: "ha-giang", place: "Hà Giang", lat: 23.25, lon: 105.4,
      category: "Tour nhóm", year: "2026", days: "5 ngày 4 đêm", group: "12 khách",
      summary: "Xe máy qua Mã Pí Lèng, ngủ nhà trình tường và đi chợ phiên Đồng Văn sáng Chủ nhật.",
      result: { value: "38", label: "đoàn đã đi cùng" },
      tags: ["xe máy", "nhà dân"], cover: "img/photo/trip-hagiang.jpg",
      alt: "Con đèo uốn hình chữ S giữa hai sườn núi xanh, một người đi xe máy đang vào cua",
      link: "#"
    },
    {
      title: "Lúa chín Hoàng Su Phì", slug: "hoang-su-phi", place: "Hoàng Su Phì", lat: 22.75, lon: 104.68,
      category: "Tour nhóm", year: "2025", days: "4 ngày 3 đêm", group: "10 khách",
      summary: "Đi bộ qua các bản người Nùng và La Chí đúng tuần gặt, chiều về giúp nhà chủ phơi thóc.",
      result: { value: "9/10", label: "khách đăng ký đi lại năm sau" },
      tags: ["đi bộ", "mùa gặt"], cover: "img/photo/trip-hoangsuphi.jpg",
      alt: "Ruộng bậc thang vàng óng uốn quanh sườn đồi, giữa ruộng có hai chòi canh lúa nhỏ",
      link: "#"
    },
    {
      title: "Một năm ở Mù Cang Chải", slug: "mu-cang-chai", place: "Mù Cang Chải", lat: 21.85, lon: 104.1,
      category: "Series YouTube", year: "2025", days: "4 tập phim", group: "1 gia đình người Mông",
      summary: "Bốn tập phim theo chân một gia đình người Mông từ lúc cấy đến ngày gặt.",
      result: { value: "2,4M", label: "lượt xem cả series" },
      tags: ["phim du ký", "mùa lúa"], cover: "img/photo/trip-mucangchai.jpg",
      alt: "Một cụ già người Mông mặc áo chàm ngồi trên hiên nhà gỗ, sau lưng là sườn núi phủ ruộng bậc thang",
      link: "#"
    },
    {
      title: "Chèo kayak vịnh Lan Hạ", slug: "lan-ha", place: "Vịnh Lan Hạ", lat: 20.75, lon: 107.08,
      category: "Hợp tác thương hiệu", year: "2025", days: "3 ngày", group: "Thuyền Kayak Lan Hạ",
      summary: "Chiến dịch du lịch xanh cùng một đội thuyền ở Cát Bà: không nhựa dùng một lần suốt chuyến.",
      result: { value: "+62%", label: "lượt đặt mùa thấp điểm" },
      tags: ["du lịch xanh", "kayak"], cover: "img/photo/trip-halong.jpg",
      alt: "Mấy chiếc kayak chèo dưới vòm hang đá vôi, mặt nước xanh lấp lánh ánh sáng từ cửa hang",
      link: "#"
    },
    {
      title: "Hội An sau 9 giờ tối", slug: "hoi-an", place: "Hội An", lat: 15.88, lon: 108.33,
      category: "Tour đêm", year: "2024", days: "1 buổi tối", group: "8 khách",
      summary: "Đi bộ, ăn uống cùng người bán hàng rong khi phố cổ đã vãn khách.",
      result: { value: "4,9/5", label: "từ 310 đánh giá" },
      tags: ["ẩm thực", "đi bộ"], cover: "img/photo/trip-hoian.jpg",
      alt: "Cửa hàng đèn lồng sáng rực bên con phố cổ Hội An lúc chạng vạng, một người đạp xe ở cuối phố",
      link: "#"
    }
  ],

  experience: [
    { company: "Kênh Gió Ngược", role: "Người sáng lập & dẫn chuyện", period: "2019 – nay", summary: "Du ký về những vùng ít người tới, phát hành mỗi tháng hai tập." },
    { company: "Lữ hành Mây Trắng", role: "Trưởng đoàn tour mạo hiểm", period: "2018 – nay", summary: "Dẫn các tuyến trekking và xe máy phía Bắc, Tây Nguyên." },
    { company: "Nhóm Sơ cứu Vùng cao", role: "Tình nguyện viên huấn luyện", period: "2020 – 2023", summary: "Dạy sơ cứu cơ bản cho người dẫn đường bản địa." },
    { company: "Cơ khí Sông Hàn", role: "Kỹ sư thiết kế", period: "2014 – 2017", summary: "Công việc đầu tiên, trước khi đeo balo lên đường." }
  ],

  awards: [
    { title: "Nhà sáng tạo du lịch có trách nhiệm", issuer: "Giải Du ký Xanh", year: "2025" },
    { title: "Phim ngắn hay nhất hạng mục Bảo tồn", issuer: "Liên hoan Phim Lữ Khách", year: "2024" }
  ],

  testimonials: [
    { quote: "Đi với Phong, mình không thấy mình là khách du lịch. Bà cụ ở Lũng Cú còn gói cho cả đoàn một túi bánh tam giác mạch.", name: "Lê Thu Hà", role: "Khách đoàn Hà Giang, 10/2025" },
    { quote: "Sau chuyến quay của Phong, thuyền của tụi tôi kín lịch cả những tuần mưa.", name: "Trịnh Văn Khải", role: "Chủ Thuyền Kayak Lan Hạ, Cát Bà" },
    { quote: "Đoàn công ty 40 người, mọi thứ chạy đúng giờ, kể cả hôm mưa phải đổi kế hoạch.", name: "Phạm Ngọc Diệp", role: "Trưởng phòng nhân sự, Phần mềm Lam Sơn" }
  ],

  contact: {
    email: "phong.wander@example.com",
    phone: "0900 000 000",
    message: "Chuyến tiếp theo, mình đi *cùng nhau* nhé?",
    cover: {
      src: "img/photo/contact-quanba.jpg",
      alt: "Nắng chiều xuyên qua mây, rọi xuống những dãy núi đá tai mèo chồng lớp trong sương",
      place: "Quản Bạ, Hà Giang",
      date: "06/2025"
    },
    links: [
      { label: "YouTube", url: "#", handle: "Gió Ngược" },
      { label: "TikTok", url: "#", handle: "@gionguoc.phong" },
      { label: "Instagram", url: "#", handle: "@duongphong.di" },
      { label: "Facebook", url: "#", handle: "Dương Phong" }
    ]
  }
};
