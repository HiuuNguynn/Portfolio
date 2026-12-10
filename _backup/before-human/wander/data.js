/*
  wander · data.js
  Toàn bộ nội dung của trang nằm ở đây (window.PORTFOLIO). Xem templates/SCHEMA.md.

  Trường riêng của mẫu "wander" (đều tuỳ chọn, thiếu thì tự ẩn):
  - profile.tagline:  bọc *chữ* để in nghiêng có nét gạch chân màu san hô.
  - profile.intro:    một câu ngắn dưới tiêu đề hero.
  - profile.now:      nơi đang đứng, hiện thành nhãn nhỏ cạnh người leo núi trong phong cảnh hero.
  - profile.coords:   toạ độ nhỏ cạnh địa điểm, ví dụ "16°04′B · 108°13′Đ".
  - profile.nextTrip: { place, date, note? } thẻ "Chuyến tới" trên hero.
  - partners[]:       tên thương hiệu / đối tác đã đồng hành (chuỗi), hiện dưới dải số liệu.
  - services[]:       { title, text, meta?, icon? } icon là "tent" | "camera" | "compass" | "map". Tối đa 4.
  - projects[] là các chuyến đi (bưu thiếp), thêm:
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
    now: "Lũng Cú, Hà Giang",
    availability: "Nhận hợp tác nội dung từ quý 1/2027",
    avatar: "img/avatar.svg",
    nextTrip: { place: "Tà Xùa săn mây", date: "14 – 17/01/2027", note: "Còn 4 chỗ" }
  },

  stats: [
    { value: "63/63", label: "tỉnh thành đã đặt chân" },
    { value: "148", label: "đoàn khách đã dẫn" },
    { value: "420K", label: "người theo dõi Gió Ngược" },
    { value: "4,9★", label: "điểm đánh giá từ khách" }
  ],

  partners: ["Lữ hành Mây Trắng", "Balo Gió Lào", "Nhà Sàn A Páo", "Cà phê Đồi Thông", "Xe khách Hai Miền", "Nhà Đá Tràng An"],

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
      tags: ["xe máy", "nhà dân"], cover: "img/trip-hagiang.svg", link: "#"
    },
    {
      title: "Mùa vàng Mù Cang Chải", slug: "mu-cang-chai", place: "Mù Cang Chải", lat: 21.85, lon: 104.1,
      category: "Series YouTube", year: "2025", days: "4 tập phim", group: "1 gia đình người Mông",
      summary: "Bốn tập phim theo chân một gia đình người Mông từ lúc cấy đến ngày gặt.",
      result: { value: "2,4M", label: "lượt xem cả series" },
      tags: ["phim du ký", "mùa lúa"], cover: "img/trip-mucangchai.svg", link: "#"
    },
    {
      title: "Chèo thuyền Tràng An", slug: "trang-an", place: "Tràng An", lat: 20.25, lon: 105.9,
      category: "Hợp tác thương hiệu", year: "2025", days: "3 ngày", group: "Nhà Đá Tràng An",
      summary: "Chiến dịch du lịch xanh cùng một homestay ven núi: không nhựa dùng một lần suốt chuyến.",
      result: { value: "+62%", label: "đặt phòng mùa thấp điểm" },
      tags: ["du lịch xanh"], cover: "img/trip-trangan.svg", link: "#"
    },
    {
      title: "Hội An sau 9 giờ tối", slug: "hoi-an", place: "Hội An", lat: 15.88, lon: 108.33,
      category: "Tour đêm", year: "2024", days: "1 buổi tối", group: "8 khách",
      summary: "Đi bộ, ăn uống cùng người bán hàng rong khi phố cổ đã vãn khách.",
      result: { value: "4,9★", label: "từ 310 đánh giá" },
      tags: ["ẩm thực", "đi bộ"], cover: "img/trip-hoian.svg", link: "#"
    },
    {
      title: "Băng rừng Bidoup", slug: "bidoup", place: "Bidoup", lat: 12.1, lon: 108.6,
      category: "Trekking", year: "2026", days: "3 ngày 2 đêm", group: "10 khách",
      summary: "Xuyên rừng thông và rừng rêu, cắm trại cạnh suối cùng kiểm lâm bản địa.",
      result: { value: "0 kg", label: "rác để lại trong rừng" },
      tags: ["cắm trại", "rừng"], cover: "img/trip-bidoup.svg", link: "#"
    },
    {
      title: "Đêm rùa lên Côn Đảo", slug: "con-dao", place: "Côn Đảo", lat: 8.68, lon: 106.6,
      category: "Phim tài liệu ngắn", year: "2024", days: "10 đêm quay", group: "Tình nguyện viên VQG",
      summary: "Mười đêm canh rùa biển lên bờ đẻ trứng cùng tình nguyện viên vườn quốc gia.",
      result: { value: "1,1M", label: "lượt xem, 18K chia sẻ" },
      tags: ["biển", "bảo tồn"], cover: "img/trip-condao.svg", link: "#"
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
    { quote: "Series của Phong giúp homestay kín phòng cả mùa mưa.", name: "Trịnh Văn Khải", role: "Chủ Nhà Đá Tràng An" },
    { quote: "Đoàn công ty 40 người, mọi thứ chạy đúng giờ, kể cả hôm mưa phải đổi kế hoạch.", name: "Phạm Ngọc Diệp", role: "Trưởng phòng nhân sự, Phần mềm Lam Sơn" }
  ],

  contact: {
    email: "phong.wander@example.com",
    phone: "0900 000 000",
    message: "Chuyến tiếp theo, mình đi cùng nhau nhé?",
    links: [
      { label: "YouTube", url: "#", handle: "Gió Ngược" },
      { label: "TikTok", url: "#", handle: "@gionguoc.phong" },
      { label: "Instagram", url: "#", handle: "@duongphong.di" },
      { label: "Facebook", url: "#", handle: "Dương Phong" }
    ]
  }
};
