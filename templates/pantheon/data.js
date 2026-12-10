/* Nội dung demo, nhân vật hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.
   Ảnh demo lấy từ Unsplash (xem img/photo/CREDITS.md); ảnh thật của khách thay vào đúng các đường dẫn này.

   Template "pantheon" dùng schema chung (docs/SCHEMA.md). Template hiện tối đa:
   6 hiện vật (dự án), 2 số liệu (in thành dòng trong phần giới thiệu), 3 trụ cột kỹ năng
   (tổng 8 chip), 4 kinh nghiệm, 4 giải thưởng, 3 lời khen.

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.photo           Ảnh chân dung thật, nên đứng 4:5, nền tối. Treo trong khung mạ vàng ở đầu trang
                           (thiếu: dùng profile.avatar; thiếu cả hai: khung hiện chữ lồng tên)
   profile.photoAlt        Mô tả ảnh chân dung                            (thiếu: "Chân dung <tên>")
   profile.photoCaption    Dòng chú thích trên nhãn bảo tàng cạnh ảnh     (thiếu: ẩn)
   profile.photoPos        Điểm lấy nét khi cắt ảnh, ví dụ "50% 30%"      (thiếu: "50% 30%")
   profile.workPhoto       { src, alt?, caption? } ảnh lúc làm việc ở phần giới thiệu   (thiếu: ẩn)
   profile.headline        Câu lớn ở đầu trang, ánh vàng                 (thiếu: dùng profile.role)
   profile.headlineAccent  Cụm từ trong headline in sáng hơn             (thiếu: không nhấn)
   profile.plaque          Chữ khắc trên biển đồng dưới khung tranh       (thiếu: dùng profile.name)
   profile.plaqueNote      Dòng nhỏ dưới chữ khắc, ví dụ năm La Mã         (thiếu: ẩn)
   profile.epigraph        Một câu tâm niệm in lớn ở phần giới thiệu     (thiếu: ẩn)

   projects[].client       Tên nhãn hàng trên thẻ hiện vật               (thiếu: dùng category)
   projects[].medium       "Chất liệu": các hạng mục đã làm              (thiếu: nối tags)
   projects[].cover        Ảnh thật, nên tỉ lệ 4:5 (đứng)                 (thiếu: khung hiện tên dự án)
   projects[].coverAlt     Mô tả ảnh                                      (thiếu: "Ảnh chiến dịch <tên>")
   projects[].coverPos     Điểm lấy nét khi cắt ảnh                        (thiếu: giữa ảnh)

   contact.photo           { src, alt?, caption? } ảnh cạnh phần liên hệ  (thiếu: ẩn)

   skills                  Mỗi nhóm là một "trụ cột" (nên 3 nhóm, tối đa 3 mục mỗi nhóm).
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Ông Gia Khiêm · Creative Director",
    description: "Ông Gia Khiêm, Creative Director và Brand Strategist tại Hà Nội. Mười bốn năm dựng thương hiệu và chiến dịch cho nhãn hàng Việt."
  },

  profile: {
    name: "Ông Gia Khiêm",
    shortName: "Khiêm",
    role: "Creative Director · Brand Strategist",
    headline: "Thương hiệu đáng được trưng bày.",
    headlineAccent: "trưng bày",
    tagline: "Mười bốn năm tìm ra điều đáng nói cho nhãn hàng Việt, rồi nói nó theo cách người ta muốn giữ lại.",
    bio: [
      "Tôi bắt đầu là người vẽ chữ bìa cho một tạp chí ở Sài Gòn, rồi học cách đặt câu hỏi trước khi cầm bút.",
      "Hôm nay tôi dẫn một đội hai mươi người ở Hà Nội, làm từ định vị đến phim, và chỉ nhận việc khi tin thương hiệu đó có điều đáng giữ."
    ],
    epigraph: "Thương hiệu tốt không cần nói to. Nó đứng yên, và người ta tự dừng lại.",
    location: "Hà Nội",
    availability: "Nhận 2 dự án tái định vị trong quý I/2027",
    photo: "img/photo/portrait.jpg",
    photoAlt: "Ông Gia Khiêm đeo kính gọng đen, khoanh tay, mỉm cười trước phông tối",
    photoCaption: "Chân dung chụp tại studio Đông Phương, Hà Nội, 2026",
    photoPos: "50% 28%",
    workPhoto: {
      src: "img/photo/work.jpg",
      alt: "Phim trường đen trắng, máy quay điện ảnh trên cần trục, một người đứng nhìn màn hình kiểm tra",
      caption: "Phim trường “Đi êm như đêm”, đêm quay thứ ba, Hà Nội 2024"
    },
    plaque: "GIA KHIÊM",
    plaqueNote: "MMXII — MMXXVI"
  },

  stats: [
    { value: "14 năm", label: "Làm nghề" },
    { value: "11 giải", label: "Sáng tạo trong nước" }
  ],

  projects: [
    {
      title: "Đỏ son",
      slug: "may-chieu",
      client: "Thời trang Mây Chiều",
      category: "Chiến dịch Thu–Đông",
      year: "2025",
      role: "Creative Director",
      medium: "Bộ ảnh, lookbook, OOH",
      summary: "Một nhãn thời trang Hà Nội muốn thôi dịu dàng. Chúng tôi chụp cả bộ sưu tập trên một tấm phông màu son, không đạo cụ, không lọc màu.",
      result: { value: "+63%", label: "đơn online mùa Thu–Đông 2025" },
      cover: "img/photo/ex-do-son.jpg",
      coverAlt: "Người mẫu áo sơ mi jean, váy xanh ngọc bước một chân lên trước phông giấy màu son trong studio",
      coverPos: "45% 50%",
      link: "#"
    },
    {
      title: "Đi êm như đêm",
      slug: "sao-mai",
      client: "Xe điện Sao Mai",
      category: "Chiến dịch ra mắt",
      year: "2024",
      role: "Creative Director",
      medium: "Phim ra mắt, OOH, mạng xã hội",
      summary: "Ra mắt dòng xe điện đầu tiên của Sao Mai bằng thứ xe xăng không có: sự yên lặng của một ngã tư lúc nửa đêm.",
      result: { value: "38 triệu", label: "lượt xem phim trong 3 tuần" },
      cover: "img/photo/ex-sao-mai.jpg",
      coverAlt: "Ngã tư vắng lúc nửa đêm, một cột quảng cáo sáng trắng giữa vỉa hè, một công nhân áo cam đi ngang",
      link: "#"
    },
    {
      title: "Phòng đỏ",
      slug: "lam-thuy",
      client: "Phòng tranh Lam Thủy",
      category: "Nhận diện & chỉ dẫn",
      year: "2023",
      role: "Brand Strategist",
      medium: "Logo, biển chỉ dẫn, nhãn tranh",
      summary: "Một phòng tranh tư nhân mở cửa lại sau sáu năm. Hệ nhận diện phải đủ lặng để không tranh lời với tranh.",
      result: { value: "×2,3", label: "lượt khách năm đầu mở lại" },
      cover: "img/photo/ex-phong-do.jpg",
      coverAlt: "Bức tường sơn đỏ với ô cửa mở sang dãy phòng trưng bày, cuối hành lang là một bức chân dung khung vàng",
      link: "#"
    },
    {
      title: "Nếp da",
      slug: "moc-lam",
      client: "Xưởng da Mộc Lâm",
      category: "Làm mới di sản",
      year: "2022",
      role: "Creative Director",
      medium: "Bao bì, ảnh sản phẩm, điểm bán",
      summary: "Giữ nguyên con dấu bảy mươi năm của xưởng, chỉ kể lại bằng ảnh để người trẻ thấy đôi tay đã bện từng sợi.",
      result: { value: "+41%", label: "điểm bán mới sau một năm" },
      cover: "img/photo/ex-nep-da.jpg",
      coverAlt: "Ba chiếc thắt lưng da bện màu nâu vắt trên cuộn giấy trắng, khoá kim loại mờ",
      link: "#"
    }
  ],

  skills: [
    { group: "Chiến lược", items: ["Định vị thương hiệu", "Nghiên cứu insight", "Kiến trúc thương hiệu"] },
    { group: "Sáng tạo", items: ["Ý tưởng chiến dịch", "Nhận diện hình ảnh", "Phim & nội dung"] },
    { group: "Dẫn dắt", items: ["Đội sáng tạo 20 người", "Thuyết trình với CEO"] }
  ],

  experience: [
    {
      company: "Đông Phương Creative",
      role: "Creative Director",
      period: "2021 – nay",
      location: "Hà Nội",
      summary: "Dẫn bộ phận sáng tạo, phụ trách 9 thương hiệu tiêu dùng và di sản."
    },
    {
      company: "Mộc Bản Studio",
      role: "Associate Creative Director",
      period: "2017 – 2021",
      location: "Hà Nội",
      summary: "Dựng phòng chiến lược thương hiệu đầu tiên của studio, từ 3 lên 11 người."
    },
    {
      company: "Lửa Hồng Communications",
      role: "Senior Art Director",
      period: "2014 – 2017",
      location: "TP. Hồ Chí Minh",
      summary: "Làm chiến dịch Tết và ra mắt sản phẩm cho các nhãn hàng thực phẩm."
    },
    {
      company: "Tạp chí Nét Việt",
      role: "Họa sĩ trình bày",
      period: "2012 – 2014",
      location: "TP. Hồ Chí Minh",
      summary: "Vẽ chữ bìa và dàn trang cho số báo hằng tháng."
    }
  ],

  awards: [
    { title: "Giải Vàng · Bao bì", issuer: "Liên hoan Rồng Sáng Tạo", year: "2025" },
    { title: "Chiến dịch của năm", issuer: "Tạp chí Nhãn Hiệu Việt", year: "2024" },
    { title: "Giải Bạc · Nhận diện", issuer: "Giải thiết kế Lam Ngọc", year: "2023" }
  ],

  testimonials: [
    {
      quote: "Anh Khiêm bảo chúng tôi cất hết đạo cụ đi, chỉ giữ lại một màu. Bộ ảnh đó bán hàng tốt nhất ba năm nay.",
      name: "Chị Trịnh Thu Sen",
      role: "Nhà sáng lập, Thời trang Mây Chiều"
    },
    {
      quote: "Bản trình bày ngắn nhất tôi từng nghe, và là bản duy nhất hội đồng quản trị duyệt ngay.",
      name: "Ông Lạc Minh Phú",
      role: "CEO, Xe điện Sao Mai"
    },
    {
      quote: "Làm việc với anh, đội tôi học cách bỏ đi chín ý hay để giữ lại một ý đúng.",
      name: "Chị Đàm Ngọc Hà",
      role: "Art Director, Đông Phương Creative"
    }
  ],

  contact: {
    email: "giakhiem@example.com",
    phone: "0900 000 000",
    message: "Có một thương hiệu đang chờ được nhìn thấy? Hãy để tôi dựng cho nó một phòng trưng bày.",
    photo: {
      src: "img/photo/contact.jpg",
      alt: "Một người đứng quay lưng trước bức tường trưng bày được rọi sáng trong căn phòng tối",
      caption: "Phòng kế tiếp, còn để trống"
    },
    links: [
      { label: "Behance", url: "#", handle: "@giakhiem" },
      { label: "LinkedIn", url: "#", handle: "in/giakhiem" },
      { label: "Instagram", url: "#", handle: "@khiem.studio" }
    ]
  }
};
