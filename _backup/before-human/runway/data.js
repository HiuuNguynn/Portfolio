/* Nội dung demo, nhân vật hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Template hiển thị tối đa: 4 số liệu, 6 kỹ năng, 3 kinh nghiệm, 3 bộ ảnh (dự án), 6 look, 3 câu phỏng vấn.
   Dữ liệu có thể nhiều hơn, template chỉ lấy những mục đầu tiên.

   Trường riêng của template "runway" (đều không bắt buộc, thiếu thì có giá trị dự phòng):
   - profile.coverFigure  : hình người tách nền đứng trên bìa tạp chí (mặc định: profile.avatar).
   - profile.chips        : 3–5 chip có emoji dưới tên (mặc định: tên các nhóm kỹ năng).
   - profile.facts        : [{ label, value }] 2 thẻ nhỏ ở phần Về mình (mặc định: nơi làm việc và lịch nhận việc).
   - cover.issue / cover.season : số báo và mùa in trên bìa (mặc định: "Số 01" và năm hiện tại).
   - cover.lines          : 2–3 dòng tít ngắn quanh bìa, mỗi dòng ≤ 4 chữ (mặc định: lấy từ số liệu).
   - cover.price          : { label, value } nhãn giá tròn trên bìa (mặc định: ẩn).
   - cover.barcode        : chuỗi số dưới mã vạch (mặc định: tạo từ số báo).
   - projects[].emoji     : emoji đứng sau tên bộ ảnh.
   - projects[].client    : tên khách hàng / ấn phẩm.
   - projects[].quote     : một câu trích lớn trong trang bộ ảnh (mặc định: không hiện).
   - projects[].credits   : [{ role, name }] dòng ghi công "Stylist · MUA · Ảnh".
   - lookbook             : { title, intro, looks: [{ title, image, note?, swatches: [{ name, hex }] }] }.
   - testimonials[].question : câu hỏi trong khung phỏng vấn (mặc định: "Làm việc cùng mình thế nào?").
   - contact.agency       : { name, person?, email?, phone? } đơn vị đại diện nhận booking.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Vũ Ngọc Diệp · Stylist & Makeup Artist",
    description: "Portfolio của Vũ Ngọc Diệp, stylist thời trang và makeup artist: năm năm làm bìa tạp chí, lookbook nhãn hàng, hậu trường sàn diễn và trang điểm cô dâu."
  },

  profile: {
    name: "Vũ Ngọc Diệp",
    shortName: "Diệp",
    role: "Stylist thời trang & Makeup Artist",
    tagline: "Stylist kiêm makeup artist. Mình mặc cho câu chuyện trước, rồi mới mặc cho người mẫu, từ bìa tạp chí đến sàn diễn.",
    bio: [
      "Mình vào nghề từ hậu trường một show diễn, cầm kim băng và học cách thay đồ trong chín mươi giây.",
      "Giờ mình làm việc với hai chiếc vali, một đựng quần áo mượn, một đựng cọ và son, vì gương mặt và bộ đồ phải kể chung một câu chuyện."
    ],
    chips: ["👗 Styling", "💄 Makeup", "📸 Art direction", "💐 Cô dâu"],
    facts: [
      { label: "Đang làm việc tại", value: "TP. Hồ Chí Minh và Hà Nội" },
      { label: "Lịch nhận việc", value: "Nhận booking từ 01/2027" }
    ],
    location: "TP. Hồ Chí Minh và Hà Nội",
    availability: "Nhận booking từ 01/2027",
    avatar: "img/avatar.svg",
    coverFigure: "img/cover-figure.svg",
    cv: "#"
  },

  cover: {
    issue: "Số 05",
    season: "Đông 2026",
    lines: ["Số đặc biệt ✦", "12 bộ ảnh", "Phỏng vấn độc quyền"],
    price: { label: "Giá bìa", value: "1 cuộc hẹn" },
    barcode: "8 936052 026051"
  },

  stats: [
    { value: "5", label: "năm làm nghề" },
    { value: "60+", label: "bộ ảnh và lookbook" },
    { value: "14", label: "show hậu trường" },
    { value: "30+", label: "nhãn hàng hợp tác" }
  ],

  skills: [
    { group: "Styling", items: ["Styling editorial", "Lookbook thương mại", "Áo dài đương đại"] },
    { group: "Makeup", items: ["Makeup editorial", "Makeup cô dâu"] },
    { group: "Art direction", items: ["Moodboard và bảng màu", "Casting người mẫu"] }
  ],

  experience: [
    {
      company: "Studio Diệp",
      role: "Stylist và makeup artist tự do",
      period: "06/2023 – nay",
      location: "TP. Hồ Chí Minh",
      summary: "Nhận trọn gói styling, makeup và chỉ đạo hình ảnh cho tạp chí, nhà mốt và nhãn mỹ phẩm.",
      highlights: ["22 lookbook, 9 chiến dịch làm đẹp", "70% khách quay lại"]
    },
    {
      company: "Tạp chí Nhịp Mốt",
      role: "Fashion editor kiêm stylist",
      period: "03/2021 – 05/2023",
      location: "Hà Nội",
      summary: "Phụ trách trang thời trang và bìa của 26 số báo, từ ý tưởng, mượn đồ đến đứng máy.",
      highlights: ["11 trang bìa", "3 số bán hết bản in đầu"]
    },
    {
      company: "Mây Production",
      role: "Trợ lý stylist và makeup hậu trường",
      period: "08/2019 – 02/2021",
      location: "TP. Hồ Chí Minh",
      summary: "Thay đồ nhanh và dặm makeup giữa các lượt ra sàn cho show diễn, sự kiện ra mắt.",
      highlights: ["14 show diễn", "Quy trình thay đồ 90 giây"]
    }
  ],

  education: [
    { school: "Học viện Thời trang Ánh Dương", degree: "Cao đẳng Thiết kế thời trang", period: "2016 – 2019" }
  ],

  projects: [
    {
      title: "Mùa lụa trở về",
      emoji: "🌾",
      slug: "mua-lua",
      category: "Bìa tạp chí",
      client: "Tạp chí Nhịp Mốt, số tháng 3",
      year: "2026",
      role: "Stylist, MUA và art direction",
      summary: "Câu chuyện bìa về lụa Việt mặc theo cách của người trẻ: rộng, bay và không cần là phẳng.",
      quote: "Lụa không cần tạo dáng. Nó chỉ cần gió và một người mẫu dám đứng yên.",
      result: { value: "3 ngày", label: "bán hết bản in đầu" },
      steps: ["Chọn lụa nhuộm bùn", "May khối áo choàng quá khổ", "Makeup da thật, môi đỏ gạch", "Đứng máy cùng quạt gió"],
      credits: [
        { role: "Stylist", name: "Vũ Ngọc Diệp" },
        { role: "MUA", name: "Vũ Ngọc Diệp" },
        { role: "Ảnh", name: "Lâm Gia Huy" }
      ],
      cover: "img/p-lua-cover.svg",
      images: ["img/p-lua-detail.svg"],
      link: "#"
    },
    {
      title: "Áo dài 1960",
      emoji: "🌸",
      slug: "ao-dai-1960",
      category: "Lookbook",
      client: "Nhà may Thu Vân",
      year: "2025",
      role: "Stylist và art direction",
      summary: "Lookbook hồi sinh áo dài Sài Gòn thập niên 60: cổ thuyền, tà ngắn ngang gối, vải hoa nhí.",
      quote: "Chúng mình không may lại quá khứ, chỉ mượn nó một buổi sáng.",
      result: { value: "320", label: "đơn đặt may tháng đầu" },
      steps: ["Lục album gia đình chủ tiệm", "Giữ cổ thuyền và tà ngắn", "Tóc bồng, kính mắt mèo", "Chụp phố cổ lúc sáng sớm"],
      credits: [
        { role: "Stylist", name: "Vũ Ngọc Diệp" },
        { role: "MUA", name: "Trần Bảo Ngọc" },
        { role: "Ảnh", name: "Phan Thục Anh" }
      ],
      cover: "img/p-aodai-cover.svg",
      images: ["img/p-aodai-pair.svg"],
      link: "#"
    },
    {
      title: "Kim loại mềm",
      emoji: "✨",
      slug: "kim-loai-mem",
      category: "Show thời trang",
      client: "Tuần lễ Thời trang Phương Nam, Thu Đông 2025",
      year: "2025",
      role: "Trưởng nhóm makeup hậu trường",
      summary: "36 lượt ra sàn với makeup ánh bạc, đổi từ da mờ sang da gương chỉ trong một lần thay đồ.",
      quote: "Khán giả nghĩ đó là ánh đèn. Thật ra là một lớp nhũ được đánh số.",
      result: { value: "36", label: "look trong 40 phút" },
      steps: ["Chia makeup thành 3 lớp", "Đánh số theo lượt diễn", "Thêm nhũ bạc khi thay đồ", "Dẫn nhóm 6 makeup artist"],
      credits: [
        { role: "Trưởng nhóm MUA", name: "Vũ Ngọc Diệp" },
        { role: "Thiết kế", name: "Đoàn Minh Khôi" },
        { role: "Ảnh", name: "Lâm Gia Huy" }
      ],
      cover: "img/p-show-runway.svg",
      images: ["img/p-show-chart.svg"],
      link: "#"
    },
    {
      title: "Môi kể chuyện",
      emoji: "💄",
      slug: "moi-ke-chuyen",
      category: "Chiến dịch làm đẹp",
      client: "Mộc Son",
      year: "2026",
      role: "MUA và art direction",
      summary: "Chiến dịch ra mắt sáu màu son thuần chay, mỗi màu gắn với một người phụ nữ ngoài đời.",
      quote: "Một thỏi son đẹp nhất khi trông như đã được dùng hằng ngày.",
      result: { value: "+52%", label: "doanh số tháng đầu" },
      steps: ["Casting sáu người thật", "Chỉ nhấn màu son", "Chụp son trên nền bạc"],
      credits: [
        { role: "MUA", name: "Vũ Ngọc Diệp" },
        { role: "Ảnh", name: "Phan Thục Anh" }
      ],
      cover: "img/p-son-products.svg",
      images: ["img/p-son-face.svg"],
      link: "#"
    },
    {
      title: "Cưới giữa mùa sen",
      emoji: "🪷",
      slug: "cuoi-mua-sen",
      category: "Bộ sưu tập cưới",
      client: "Bridal atelier Ngà",
      year: "2024",
      role: "Stylist và MUA",
      summary: "Bộ sưu tập váy cưới lấy cảm hứng từ đầm sen tháng sáu, chụp lúc bình minh ở Đồng Tháp.",
      quote: "Cô dâu nên trông giống chính mình, vào buổi sáng đẹp nhất đời.",
      result: { value: "18", label: "cô dâu đặt lịch" },
      steps: ["Voan dài tạo sương sớm", "Búi thấp cài sen khô", "Makeup bền mười tiếng"],
      credits: [
        { role: "Stylist", name: "Vũ Ngọc Diệp" },
        { role: "Ảnh", name: "Lâm Gia Huy" }
      ],
      cover: "img/p-cuoi-cover.svg",
      images: ["img/p-cuoi-detail.svg"],
      link: "#"
    }
  ],

  lookbook: {
    title: "Lookbook Đông 2026",
    intro: "Sáu bộ phối cho mùa lạnh, mỗi look có một chi tiết ánh kim.",
    looks: [
      { title: "Măng tô nhung mận", note: "Khăn lụa bạc buộc cổ", image: "img/look-1.svg", swatches: [{ name: "Mận chín", hex: "#5A1E3A" }, { name: "Bạc", hex: "#C9C8CE" }, { name: "Hồng phấn", hex: "#F2D5D2" }] },
      { title: "Vest đỏ son", note: "Môi cùng tông với áo", image: "img/look-2.svg", swatches: [{ name: "Đỏ son", hex: "#C8173A" }, { name: "Đen mận", hex: "#2B1222" }] },
      { title: "Váy lụa ánh bạc", note: "Khoác cardigan len thô", image: "img/look-3.svg", swatches: [{ name: "Bạc", hex: "#BDBCC4" }, { name: "Kem", hex: "#EFE6DC" }, { name: "Mận", hex: "#5A1E3A" }] },
      { title: "Áo dài nhung", note: "Hoa tai giọt bạc", image: "img/look-4.svg", swatches: [{ name: "Đen nhung", hex: "#1E0F18" }, { name: "Trắng ngà", hex: "#F6F1EA" }, { name: "Bạc", hex: "#C9C8CE" }] },
      { title: "Len hồng phấn", note: "Bốt cao, thắt lưng kim loại", image: "img/look-5.svg", swatches: [{ name: "Hồng phấn", hex: "#E9B9B6" }, { name: "Đen mận", hex: "#2B1222" }] },
      { title: "Dạ hội kim loại", note: "Găng tay dài đỏ son", image: "img/look-6.svg", swatches: [{ name: "Bạc", hex: "#C9C8CE" }, { name: "Đỏ son", hex: "#C8173A" }, { name: "Đen mận", hex: "#2B1222" }] }
    ]
  },

  awards: [
    { title: "Stylist trẻ của năm", issuer: "Giải thưởng Phong cách Nhịp Mốt", year: "2025" },
    { title: "Bộ ảnh bìa đẹp nhất", issuer: "Giải Báo chí Thời trang", year: "2026" },
    { title: "Top 10 MUA triển vọng", issuer: "Hội Trang điểm phía Nam", year: "2024" }
  ],

  testimonials: [
    {
      question: "Làm việc với Diệp trên trường quay thế nào?",
      quote: "Diệp đến sớm hơn cả đèn. Khi tôi dựng máy xong thì đồ đã là, người mẫu đã makeup và trên tường có sẵn bảng màu.",
      name: "Lâm Gia Huy",
      role: "Nhiếp ảnh gia thời trang"
    },
    {
      question: "Vì sao chọn Diệp cho lookbook áo dài?",
      quote: "Cô ấy là người duy nhất xin xem album cũ của gia đình tôi trước khi bàn đến váy vóc.",
      name: "Bà Nguyễn Thu Vân",
      role: "Chủ nhà may Thu Vân"
    },
    {
      question: "Hậu trường show có căng không?",
      quote: "Bốn mươi phút cho ba mươi sáu gương mặt, vậy mà không ai phải chạy. Hậu trường yên tĩnh nhất tôi từng có.",
      name: "Đoàn Minh Khôi",
      role: "Nhà thiết kế, đạo diễn show"
    }
  ],

  contact: {
    email: "diep.stylist@example.com",
    phone: "0900 000 000",
    message: "Mình đang nhận lịch mùa cưới và chiến dịch Tết 2027. Gửi mình moodboard và ngày chụp nhé!",
    agency: { name: "Mây Talent", person: "Chị Hoàng Mai", email: "booking@example.com", phone: "0900 000 000" },
    links: [
      { label: "Instagram", url: "#", handle: "@ngocdiep.styles" },
      { label: "TikTok", url: "#", handle: "@diep.backstage" }
    ]
  }
};
