/* Nội dung demo: nhân vật, tiệm, thương hiệu đều hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Template "polish" dùng schema chung (templates/SCHEMA.md). Template chỉ hiện:
   4 lọ sơn (stats), 6 ô màu trên bánh xe, 3 kinh nghiệm, 3 dự án, 6 dòng bảng giá (dữ liệu có thể nhiều hơn).

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.accent      Phần tên in nghiêng màu đỏ cherry, ví dụ "Oanh"            (thiếu: chữ cuối của tên)
   profile.chips       3–5 chip có emoji dưới câu giới thiệu                        (thiếu: lấy từ skills)
   profile.badges      2–3 bong bóng nhỏ bay quanh ảnh chân dung                    (thiếu: ẩn)
   profile.avatarAlt   Ảnh thứ hai ở phiếu hẹn cuối trang                           (thiếu: dùng avatar)
   profile.facts       [{ icon, label, text }] 2 thẻ nhỏ mục tiêu / sự thật       (thiếu: ẩn)

   stats[].shade       Màu sơn trong lọ, mã hex                                     (thiếu: bảng màu mặc định)

   swatches            [{ color, name, note }] tối đa 6 ô màu trên bánh xe màu ở phần Giới thiệu,
                       mỗi ô là một kỹ năng                                          (thiếu: dựng từ skills)

   projects[].emoji    biểu tượng sau tiêu đề                                         (thiếu: ẩn)
   projects[].nails    Mẫu móng hiện trên bàn tay minh hoạ khi xem dự án:
                       { base, accent, art }
                       base   màu sơn nền các ngón trơn
                       accent màu nền của ngón điểm (ngón cái + ngón áp út)
                       art    hoạ tiết ngón điểm: "cherry" | "flower" | "heart" | "french" | "dots" | "chrome" | "solid"
                                                                                       (thiếu: mẫu mặc định theo thứ tự)

   services            Bảng giá dịch vụ: { title?, note?, items: [{ emoji?, name, detail?, price }] }
                                                                                       (thiếu: ẩn cả phần)

   testimonials[0]     Một lời khen viết tay dán cạnh bảng giá                       (thiếu: ẩn)

   contact.address     Địa chỉ tiệm                                                   (thiếu: dùng profile.location)
   contact.hours       Giờ mở cửa                                                     (thiếu: ẩn dòng)
   contact.signoff     Lời dặn viết tay trên cuống phiếu hẹn                         (thiếu: ẩn)
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Mã Kiều Oanh · Nail artist",
    description: "Mã Kiều Oanh, nail artist bảy năm cầm cọ: vẽ tay nghệ thuật, móng úp form, móng cô dâu và lớp vẽ móng cuối tuần tại TP. Hồ Chí Minh."
  },

  profile: {
    name: "Mã Kiều Oanh",
    shortName: "Kiều Oanh",
    accent: "Oanh",
    role: "Nail artist",
    tagline: "Nail artist vẽ tay. Mình biến mười đầu ngón tay thành mười bức tranh nhỏ, bền màu ba tuần và hợp đúng tính cách bạn.",
    bio: [
      "Mình cầm cọ vẽ móng từ năm mười chín tuổi, bắt đầu bằng việc ngồi phụ ở một tiệm nhỏ trong hẻm.",
      "Giờ mình có một góc studio riêng, mỗi ngày chỉ nhận sáu khách để có thời gian ngồi nói chuyện và vẽ thật kỹ.",
      "Mình tin bộ móng đẹp nhất là bộ khiến bạn mỉm cười mỗi lần cầm ly cà phê."
    ],
    location: "Quận 3, TP. Hồ Chí Minh",
    availability: "Nhận khách hẹn trước & lớp vẽ móng cuối tuần",
    avatar: "img/avatar.svg",
    avatarAlt: "img/avatar-bottle.svg",
    cv: "",
    chips: ["🎨 Vẽ tay", "💅 Móng úp form", "💍 Móng cô dâu", "✨ Tráng gương"],
    badges: ["3.000+ bộ móng 💅", "Bền màu 3 tuần ✨", "100% vẽ tay 🍒"],
    facts: [
      { icon: "🌱", label: "Mục tiêu 2027", text: "Mở lớp vẽ móng cơ bản cho người mới, mỗi khoá mười bạn." },
      { icon: "🧴", label: "Điều mình giữ", text: "Dụng cụ hấp sấy riêng cho từng khách, sơn không chứa formaldehyde." }
    ]
  },

  stats: [
    { value: "7+", label: "năm cầm cọ", shade: "#D7263D" },
    { value: "3.000+", label: "bộ móng đã vẽ", shade: "#A9CB98" },
    { value: "92%", label: "khách quay lại", shade: "#7A4A3E" },
    { value: "120", label: "học viên lớp vẽ", shade: "#F0A7A0" }
  ],

  skills: [
    { group: "Kỹ thuật", items: ["Vẽ tay nghệ thuật", "Gel & ombre", "Móng úp form", "Tráng gương chrome"] },
    { group: "Chăm sóc", items: ["Đính đá & charm", "Dưỡng da tay"] }
  ],

  swatches: [
    { color: "#D7263D", name: "Vẽ tay nghệ thuật", note: "Hoa, trái cây, chân dung thú cưng: vẽ bằng cọ 0,5 mm." },
    { color: "#F0A7A0", name: "Gel & ombre", note: "Chuyển màu mượt, giữ bền ba tuần không bong." },
    { color: "#CFE3C4", name: "Móng úp form", note: "Đo form từng ngón, nhẹ và tự nhiên như móng thật." },
    { color: "#B99A8B", name: "Tráng gương chrome", note: "Bột gương ánh bạc, ánh hồng, ánh sô-cô-la." },
    { color: "#F6D9A6", name: "Đính đá & charm", note: "Đá nhỏ chọn lọc, gắn chắc, không vướng tóc." },
    { color: "#7A4A3E", name: "Dưỡng da tay", note: "Đắp paraffin, massage mười phút cho mỗi khách." }
  ],

  experience: [
    {
      company: "Studio Quả Anh Đào",
      role: "Chủ studio & nail artist chính",
      period: "03/2024 – nay",
      location: "Quận 3",
      summary: "Mở studio nhỏ hai bàn, chỉ nhận khách hẹn trước và tự thiết kế từng bộ sưu tập theo mùa.",
      highlights: ["Kín lịch trước hai tuần", "4 bộ sưu tập móng úp mỗi năm"],
      tags: ["Studio riêng", "Thiết kế mẫu"]
    },
    {
      company: "Tiệm Móng Mây Hồng",
      role: "Nail artist vẽ tay",
      period: "06/2021 – 02/2024",
      location: "Quận 1",
      summary: "Phụ trách các bộ móng vẽ tay khó nhất của tiệm và kèm ba bạn thợ mới vào nghề.",
      highlights: ["Đứng đầu lượt đặt lịch vẽ tay", "Kèm 3 thợ mới"],
      tags: ["Vẽ tay", "Đào tạo"]
    },
    {
      company: "Salon Ngọc Trai",
      role: "Thợ phụ & học việc",
      period: "2019 – 2021",
      location: "Bình Thạnh",
      summary: "Học từ việc sửa da, sơn trơn đến gel; tối về tập vẽ trên móng giả đến khuya.",
      highlights: ["Vẽ xong 500 móng giả để luyện tay"],
      tags: ["Sơn gel", "Chăm sóc da"]
    }
  ],

  projects: [
    {
      title: "Cherry Picnic",
      slug: "cherry-picnic",
      category: "Móng úp bán online",
      year: "2026",
      emoji: "🍒",
      summary: "Bộ sưu tập móng úp mùa hè: nền kem sữa, trái anh đào vẽ tay và một ngón đỏ cherry bóng loáng.",
      result: { value: "1.800 bộ", label: "bán hết trong 6 tuần" },
      steps: ["Phác 12 mẫu trái cây", "Chọn 3 mẫu cùng khách quen", "Vẽ tay từng bộ, đóng hộp quà", "Quay video đeo thử"],
      cover: "img/proj-cherry.svg",
      nails: { base: "#D7263D", accent: "#FBF4EA", art: "cherry" },
      link: "#"
    },
    {
      title: "Vườn Pistachio",
      slug: "vuon-pistachio",
      category: "Gói móng cô dâu",
      year: "2025",
      emoji: "💍",
      summary: "Gói móng cô dâu tông xanh pistachio với hoa nhí vẽ tay, thử mẫu trước một tuần và làm lại sáng ngày cưới.",
      result: { value: "40", label: "cô dâu trong một mùa cưới" },
      steps: ["Gặp cô dâu, xem váy và hoa cưới", "Vẽ thử trên móng giả", "Làm móng sáng ngày cưới"],
      cover: "img/proj-bridal.svg",
      nails: { base: "#CFE3C4", accent: "#FFFBF5", art: "flower" },
      link: "#"
    },
    {
      title: "Sô-cô-la tráng gương",
      slug: "socola-trang-guong",
      category: "Hợp tác mùa Valentine",
      year: "2025",
      emoji: "🍫",
      summary: "Hợp tác với tiệm cà phê Hạt Mơ: móng nâu sô-cô-la tráng gương, điểm tim đỏ, tặng kèm một ly cacao nóng.",
      result: { value: "+65%", label: "lịch đặt tháng Hai" },
      steps: ["Lên ba tông nâu cùng tiệm cà phê", "Chụp bộ ảnh tại quán", "Mở 60 suất đặt trước"],
      cover: "img/proj-choco.svg",
      nails: { base: "#5A3530", accent: "#B98A7A", art: "chrome" },
      link: "#"
    }
  ],

  services: {
    title: "Bảng giá dịch vụ",
    note: "Giá tham khảo cho 10 ngón, đã gồm sửa da và dưỡng tay.",
    items: [
      { emoji: "💅", name: "Sơn gel trơn", detail: "hơn 200 màu", price: "180k" },
      { emoji: "🌈", name: "Ombre / tráng gương", detail: "chrome, mắt mèo", price: "250k" },
      { emoji: "🎨", name: "Vẽ tay nghệ thuật", detail: "theo mẫu hoặc ý bạn", price: "từ 350k" },
      { emoji: "🍒", name: "Móng úp form + vẽ", detail: "đo form từng ngón", price: "từ 420k" },
      { emoji: "💍", name: "Gói cô dâu", detail: "thử mẫu + ngày cưới", price: "1.200k" },
      { emoji: "🧴", name: "Phá gel & dưỡng", detail: "đắp paraffin", price: "80k" }
    ]
  },

  testimonials: [
    { quote: "Bộ móng cherry của Oanh làm mình được hỏi suốt cả tuần. Ba tuần rồi vẫn bóng như mới!", name: "Chị Thảo Vy", role: "khách quen từ 2022" }
  ],

  contact: {
    email: "kieuoanh.nail@example.com",
    phone: "0900 000 000",
    address: "Hẻm 12, Quận 3, TP. Hồ Chí Minh",
    hours: "10:00 – 20:00, nghỉ thứ Hai",
    message: "Nhắn mình ngày bạn muốn ghé và một tấm ảnh bộ móng bạn thích, mình sẽ phác mẫu gửi bạn trước.",
    signoff: "Hẹn bạn tuần sau nhé ♡",
    links: [
      { label: "Instagram", url: "#", handle: "@kieuoanh.nails" },
      { label: "TikTok", url: "#", handle: "@oanhvemong" }
    ]
  }
};
