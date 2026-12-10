/* Nội dung demo: nhân vật, tiệm, thương hiệu đều hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.
   Ảnh trong img/photo/ là ảnh mẫu từ Unsplash (xem img/photo/CREDITS.md). Ảnh thật của khách thay vào đúng chỗ đó.

   Template "polish" dùng schema chung (docs/SCHEMA.md). Template chỉ hiện:
   2 con số (stats), 6 ô màu kỹ năng, 3 kinh nghiệm, 3 dự án, 6 dòng bảng giá (dữ liệu có thể nhiều hơn).

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   meta.photoCredit    Dòng ghi nguồn ảnh ở chân trang                             (thiếu: ẩn)

   profile.photo       Ảnh chân dung thật, nhỏ, cạnh dòng giới thiệu ở đầu trang
                                                         (thiếu: profile.avatar, rồi chữ cái đầu của tên)
   profile.photoAlt    Mô tả ảnh chân dung                                          (thiếu: "Chân dung <tên>")
   profile.headline    Một câu thật đậm dưới tên                                    (thiếu: câu đầu của tagline)
   profile.cover       Ảnh cận cảnh bộ móng ở đầu trang: { src, alt, caption }
                                                         (thiếu: ảnh bìa dự án đầu tiên, rồi ẩn khối ảnh)
   profile.studio      Ảnh làm việc ở phần Giới thiệu: { src, alt, caption }       (thiếu: ẩn)
   profile.facts       [{ label, text }] 2 dòng nhỏ: mục tiêu, điều mình giữ       (thiếu: ẩn)

   stats               Chỉ dùng 2 mục đầu. Mục 1 in thành con số lớn kèm chú thích,
                       mục 2 viết thành một câu. Viết label như một vế câu có bối cảnh.

   swatches            [{ color, name, note }] tối đa 6 ô màu, mỗi ô là một kỹ năng  (thiếu: dựng từ skills)

   projects[].cover    Ảnh bộ móng thật của dự án, hiện ở khung đổi mẫu             (thiếu: images[0], rồi ô màu sơn)
   projects[].coverAlt Mô tả ảnh                                                     (thiếu: "Bộ móng <tiêu đề>")
   projects[].caption  Chú thích ảnh: nơi chụp, năm                                  (thiếu: category · year)
   projects[].shade    Màu sơn chính, mã hex: ô màu trên nút chọn mẫu                (thiếu: nails.base, rồi màu mặc định)

   services            Bảng giá dịch vụ: { title?, note?, items: [{ name, detail?, price }] }
                                                                                       (thiếu: ẩn cả phần)
   testimonials[0]     Một lời khen dán băng keo cạnh bảng giá                       (thiếu: ẩn)

   contact.address     Địa chỉ tiệm                                                   (thiếu: dùng profile.location)
   contact.hours       Giờ mở cửa                                                     (thiếu: ẩn dòng)
   contact.photo       Ảnh góc tiệm trên cuống phiếu hẹn: { src, alt, caption }      (thiếu: ẩn ảnh)
   contact.signoff     Lời dặn viết tay trên cuống phiếu hẹn                         (thiếu: ẩn)
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Mã Kiều Oanh · Nail artist",
    description: "Mã Kiều Oanh, nail artist vẽ tay từ 2019: móng úp form, móng cô dâu và lớp vẽ móng cuối tuần ở Studio Quả Anh Đào, Quận 3, TP. Hồ Chí Minh.",
    photoCredit: "Ảnh mẫu: Unsplash"
  },

  profile: {
    name: "Mã Kiều Oanh",
    shortName: "Kiều Oanh",
    role: "Nail artist",
    headline: "Mười ngón tay, mười bức tranh nhỏ.",
    tagline: "Mình vẽ móng bằng cọ 0,5 mm ở một studio hai bàn trong hẻm Quận 3. Mỗi ngày chỉ nhận sáu khách, để có thời gian hỏi bạn sắp đi đâu, mặc gì, rồi mới chọn màu.",
    bio: [
      "Năm 2019 mình ngồi phụ ở Salon Ngọc Trai, Bình Thạnh: sửa da, sơn trơn, tối về tập vẽ trên móng giả đến khuya.",
      "Ba năm ở Tiệm Móng Mây Hồng dạy mình làm nhanh mà không ẩu. Tháng 3/2024 mình mở Studio Quả Anh Đào, hai bàn, chỉ nhận khách hẹn trước.",
      "Bộ móng mình thích nhất là bộ khách quên mất là đang đeo, cho tới khi có người hỏi mua ở đâu."
    ],
    location: "Quận 3, TP. Hồ Chí Minh",
    availability: "Nhận khách hẹn trước, lớp vẽ móng sáng thứ Bảy",
    photo: "img/photo/oanh-at-work.jpg",
    photoAlt: "Kiều Oanh cúi sát bàn, cầm cọ sơn lớp bóng cho móng của khách",
    cover: {
      src: "img/photo/nail-chrome-sculpt.jpg",
      alt: "Cận cảnh bộ móng nhọn đắp gel điêu khắc, tráng gương bạc và hồng, đính đá nhỏ",
      caption: "Móng điêu khắc tráng gương, bộ mẫu cho lớp nâng cao, 2026"
    },
    studio: {
      src: "img/photo/swatch-ring.jpg",
      alt: "Thợ nail xoè vòng mẫu màu sơn cho khách chọn trước khi làm",
      caption: "Chọn màu trên vòng mẫu trước khi cầm cọ"
    },
    cv: "",
    facts: [
      { label: "Mục tiêu 2027", text: "Mở lớp vẽ móng cơ bản cho người mới, mỗi khoá mười bạn." },
      { label: "Điều mình giữ", text: "Dụng cụ hấp sấy riêng cho từng khách, sơn không chứa formaldehyde." }
    ]
  },

  stats: [
    { value: "3.000", label: "bộ móng vẽ tay từ năm 2019, phần lớn cho khách quen ở Quận 3" },
    { value: "92%", label: "khách năm 2025 quay lại lần thứ hai" }
  ],

  skills: [
    { group: "Kỹ thuật", items: ["Vẽ tay nghệ thuật", "Gel & ombre", "Móng úp form", "Tráng gương chrome"] },
    { group: "Chăm sóc", items: ["Đính đá & charm", "Dưỡng da tay"] }
  ],

  swatches: [
    { color: "#D7263D", name: "Vẽ tay nghệ thuật", note: "Hoa, trái cây, chân dung thú cưng, vẽ bằng cọ 0,5 mm." },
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
      highlights: ["Nhiều lượt đặt lịch vẽ tay nhất tiệm năm 2023", "Kèm 3 thợ mới"],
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
      title: "Vỏ sò ngọc trai",
      slug: "vo-so-ngoc-trai",
      category: "Móng úp bán online",
      year: "2026",
      summary: "Bộ móng úp mùa hè: nền hồng sữa, vân vỏ sò ánh ngọc và vài hạt charm vàng, đóng hộp kèm một nhành bạch đàn khô.",
      result: { value: "1.800 bộ", label: "bán hết trong 6 tuần" },
      steps: ["Phác 12 mẫu vân vỏ sò", "Chọn 3 mẫu cùng khách quen", "Đắp vân, gắn charm từng bộ", "Quay video đeo thử"],
      cover: "img/photo/pearl-shell.jpg",
      coverAlt: "Bàn tay đeo móng úp hồng ngọc trai có vân vỏ sò và charm vàng, cầm nhành bạch đàn",
      caption: "Chụp ở studio, tháng 5/2026",
      shade: "#E9C6C8",
      link: "#"
    },
    {
      title: "Hoa cúc mùa cưới",
      slug: "hoa-cuc-mua-cuoi",
      category: "Gói móng cô dâu",
      year: "2025",
      summary: "French mảnh trên nền hồng nude, thử mẫu trước một tuần và làm lại sáng ngày cưới. Tay cầm hoa vẫn trông tự nhiên trong ảnh chụp gần.",
      result: { value: "40", label: "cô dâu trong mùa cưới 2025" },
      steps: ["Gặp cô dâu, xem váy và hoa cưới", "Thử mẫu trên móng giả", "Làm móng sáng ngày cưới"],
      cover: "img/photo/bridal-french.jpg",
      coverAlt: "Bàn tay sơn French đầu móng trắng mảnh trên nền nude, kẹp một bông cúc nhỏ",
      caption: "Buổi thử mẫu cho cô dâu Ngọc Hân, 11/2025",
      shade: "#F3E1D8",
      link: "#"
    },
    {
      title: "Đồi mồi sô-cô-la",
      slug: "doi-moi-socola",
      category: "Hợp tác mùa Valentine",
      year: "2025",
      summary: "Cùng tiệm cà phê Hạt Mơ: móng đen bóng xen vân đồi mồi nâu sô-cô-la, mỗi suất tặng kèm một ly cacao nóng.",
      result: { value: "+65%", label: "lịch đặt tháng Hai so với năm trước" },
      steps: ["Lên ba tông nâu cùng tiệm cà phê", "Chụp bộ ảnh tại quán", "Mở 60 suất đặt trước"],
      cover: "img/photo/tortoise-choc.jpg",
      coverAlt: "Bàn tay đeo nhẫn vàng, móng đen bóng xen móng vân đồi mồi nâu, tay áo len xám",
      caption: "Chụp tại Hạt Mơ, Quận 3, tháng 2/2025",
      shade: "#5A3530",
      link: "#"
    }
  ],

  services: {
    title: "Bảng giá dịch vụ",
    note: "Giá tham khảo cho 10 ngón, đã gồm sửa da và dưỡng tay.",
    items: [
      { name: "Sơn gel trơn", detail: "hơn 200 màu", price: "180k" },
      { name: "Ombre / tráng gương", detail: "chrome, mắt mèo", price: "250k" },
      { name: "Vẽ tay nghệ thuật", detail: "theo mẫu hoặc ý bạn", price: "từ 350k" },
      { name: "Móng úp form + vẽ", detail: "đo form từng ngón", price: "từ 420k" },
      { name: "Gói cô dâu", detail: "thử mẫu + ngày cưới", price: "1.200k" },
      { name: "Phá gel & dưỡng", detail: "đắp paraffin", price: "80k" }
    ]
  },

  testimonials: [
    { quote: "Bộ móng vỏ sò của Oanh làm mình bị hỏi suốt cả tuần. Ba tuần rồi vẫn bóng như mới.", name: "Chị Thảo Vy", role: "khách quen từ 2022" }
  ],

  contact: {
    email: "kieuoanh.nail@example.com",
    phone: "0900 000 000",
    address: "Hẻm 12, Quận 3, TP. Hồ Chí Minh",
    hours: "10:00 – 20:00, nghỉ thứ Hai",
    message: "Nhắn mình ngày bạn muốn ghé và một tấm ảnh bộ móng bạn thích, mình sẽ phác mẫu gửi bạn trước.",
    signoff: "Hẹn bạn tuần sau nhé",
    photo: {
      src: "img/photo/polish-wall.jpg",
      alt: "Kệ gỗ chéo trên tường studio, xếp kín các lọ sơn gel nhiều màu",
      caption: "Kệ sơn ở studio, hơn 200 màu"
    },
    links: [
      { label: "Instagram", url: "#", handle: "@kieuoanh.nails" },
      { label: "TikTok", url: "#", handle: "@oanhvemong" }
    ]
  }
};
