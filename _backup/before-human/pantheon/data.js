/* Nội dung demo, nhân vật hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Template "pantheon" dùng schema chung (templates/SCHEMA.md). Template hiện tối đa:
   4 số liệu, 6 hiện vật (dự án), 3 trụ cột kỹ năng (tổng 8 chip), 4 kinh nghiệm,
   4 giải thưởng, 3 lời khen.

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.headline        Câu lớn ở đầu trang, ánh vàng                 (thiếu: dùng profile.role)
   profile.headlineAccent  Cụm từ trong headline in sáng hơn             (thiếu: không nhấn)
   profile.plaque          Chữ khắc trên bệ tượng                         (thiếu: dùng profile.name)
   profile.plaqueNote      Dòng nhỏ dưới chữ khắc, ví dụ năm La Mã         (thiếu: ẩn)
   profile.epigraph        Một câu tâm niệm in lớn ở phần giới thiệu     (thiếu: ẩn)
   profile.avatar          Nên là tượng bán thân nền trong suốt; thiếu thì bệ tượng hiện chữ lồng

   projects[].client       Tên nhãn hàng trên thẻ hiện vật               (thiếu: dùng category)
   projects[].medium       "Chất liệu": các hạng mục đã làm              (thiếu: nối tags)
   projects[].cover        Nên tỉ lệ 4:5 (đứng)                           (thiếu: khung hiện tên dự án)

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
      "Tôi bắt đầu là một người vẽ chữ, rồi học cách đặt câu hỏi trước khi cầm bút.",
      "Hôm nay tôi dẫn một đội hai mươi người, làm từ định vị đến phim, và chỉ nhận việc khi tin thương hiệu đó có điều đáng giữ."
    ],
    epigraph: "Thương hiệu tốt không cần nói to. Nó đứng yên, và người ta tự dừng lại.",
    location: "Hà Nội",
    availability: "Nhận 2 dự án tái định vị trong quý I/2027",
    avatar: "img/bust.svg",
    plaque: "GIA KHIÊM",
    plaqueNote: "MMXII — MMXXVI"
  },

  stats: [
    { value: "14", label: "năm làm nghề" },
    { value: "60+", label: "chiến dịch đã dựng" },
    { value: "11", label: "giải sáng tạo" },
    { value: "×2,4", label: "nhận biết thương hiệu" }
  ],

  projects: [
    {
      title: "Tĩnh",
      slug: "tra-sen-moc",
      client: "Trà Sen Mộc",
      category: "Tái định vị thương hiệu",
      year: "2025",
      role: "Creative Director",
      medium: "Định vị, bao bì, phim 45 giây",
      summary: "Đưa một hộp trà sen gia truyền từ quầy chợ lên kệ quà biếu, bằng một chữ duy nhất: tĩnh.",
      result: { value: "+64%", label: "doanh thu mùa quà Tết" },
      cover: "img/exhibit-tra-sen.svg",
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
      summary: "Ra mắt dòng xe điện đầu tiên của Sao Mai bằng thứ xe xăng không có: sự yên lặng lúc nửa đêm.",
      result: { value: "38 triệu", label: "lượt xem phim trong 3 tuần" },
      cover: "img/exhibit-sao-mai.svg",
      link: "#"
    },
    {
      title: "Men lam",
      slug: "gom-lam-thuy",
      client: "Gốm Lam Thủy",
      category: "Hệ nhận diện",
      year: "2023",
      role: "Brand Strategist",
      medium: "Logo, màu men, sách thương hiệu",
      summary: "Một xưởng gốm làng nghề cần hệ nhận diện đủ mềm cho tay thợ, đủ chặt cho xuất khẩu.",
      result: { value: "×2,3", label: "nhận biết tại hội chợ" },
      cover: "img/exhibit-gom-lam.svg",
      link: "#"
    },
    {
      title: "Mặn mà từ biển",
      slug: "cua-bien",
      client: "Nước mắm Cửa Biển",
      category: "Làm mới di sản",
      year: "2022",
      role: "Creative Director",
      medium: "Nhãn chai, câu chuyện, điểm bán",
      summary: "Giữ nguyên con cá trên nhãn bảy mươi năm, chỉ vẽ lại để nó kể chuyện cho người trẻ.",
      result: { value: "+41%", label: "điểm phân phối mới" },
      cover: "img/exhibit-cua-bien.svg",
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
      quote: "Anh Khiêm hỏi chúng tôi một câu mà ba đời nhà trà chưa ai hỏi. Câu trả lời trở thành thương hiệu.",
      name: "Bà Trịnh Thu Sen",
      role: "Chủ hiệu Trà Sen Mộc"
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
    links: [
      { label: "Behance", url: "#", handle: "@giakhiem" },
      { label: "LinkedIn", url: "#", handle: "in/giakhiem" },
      { label: "Instagram", url: "#", handle: "@khiem.studio" }
    ]
  }
};
