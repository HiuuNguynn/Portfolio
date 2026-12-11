/* Nội dung demo, nhân vật hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.
   Ảnh trong img/photo/ là ảnh demo (Unsplash, ghi nguồn ở img/photo/CREDITS.md); ảnh thật của khách sẽ thay vào đúng các đường dẫn này.

   Template hiển thị tối đa: 2 số liệu (viết thành một câu ở hero), 6 kỹ năng, 3 kinh nghiệm, 3 bộ ảnh (dự án), 6 look, 3 câu phỏng vấn.
   Dữ liệu có thể nhiều hơn, template chỉ lấy những mục đầu tiên.

   Trường riêng của template "runway" (đều không bắt buộc, thiếu thì có giá trị dự phòng):
   - profile.photo        : ảnh chân dung thật, in như một tấm ảnh phóng to đặt lên tờ contact sheet và ở phần Liên hệ
                            (dự phòng: profile.avatar, rồi chữ cái đầu tên).
   - profile.aboutPhoto   : ảnh hậu trường ở phần Về mình (mặc định: profile.photo); profile.aboutCaption là chú thích ảnh.
   - profile.facts        : [{ label, value }] 2 dòng ở phần Về mình (mặc định: nơi làm việc và lịch nhận việc).
   - sheet                : tờ contact sheet ở hero.
       sheet.roll / sheet.date : chữ in ở mép tờ (mặc định: "Cuộn 01" và năm hiện tại).
       sheet.note              : một dòng ghi chú bút sáp ở lề dưới (mặc định: ẩn).
       sheet.frames            : [{ image, alt, mark?, label? }] tối đa 12 khung, 4 khung một dải phim.
                                 mark: "pick" (khoanh chọn), "x" (gạch bỏ) hoặc "ok" (đánh dấu); label: chữ ngắn cạnh khung.
                                 Mặc định: lấy ảnh bìa và ảnh phụ của các bộ ảnh, rồi ảnh lookbook.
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
    tagline: "Mình mặc cho câu chuyện trước, rồi mới mặc cho người mẫu, từ bìa tạp chí đến sàn diễn.",
    bio: [
      "Mình vào nghề từ hậu trường một show diễn, cầm kim băng và học cách thay đồ trong chín mươi giây.",
      "Giờ mình làm việc với hai chiếc vali, một đựng quần áo mượn, một đựng cọ và son, vì gương mặt và bộ đồ phải kể chung một câu chuyện."
    ],
    facts: [
      { label: "Đang làm việc tại", value: "TP. Hồ Chí Minh và Hà Nội" },
      { label: "Lịch nhận việc", value: "Nhận booking từ 01/2027" }
    ],
    location: "TP. Hồ Chí Minh và Hà Nội",
    availability: "Nhận booking từ 01/2027",
    photo: "img/photo/portrait.jpg",
    avatar: "img/photo/portrait.jpg",
    aboutPhoto: "img/photo/about-backstage.jpg",
    aboutCaption: "Phòng hoá trang, show Thu Đông 2025, Quận 1",
    cv: "#"
  },

  sheet: {
    roll: "Cuộn 05",
    date: "Hậu trường, Đông 2026",
    note: "khung 3 lên bìa, khung 8 giữ cho lookbook",
    frames: [
      { image: "img/photo/f-window.jpg", alt: "Diệp dặm nền cho người mẫu cạnh cửa sổ studio" },
      { image: "img/photo/f-hands.jpg", alt: "Kẻ mắt cho người mẫu, tay giữ nhẹ gương mặt" },
      { image: "img/photo/p-lua-cover.jpg", alt: "Người mẫu choàng voan lụa xanh lá trên nền xám", mark: "pick", label: "bìa" },
      { image: "img/photo/f-ring.jpg", alt: "Cận cảnh đánh phấn mắt xanh ánh nhũ" },
      { image: "img/photo/f-mask.jpg", alt: "Makeup artist đeo khẩu trang kẻ mắt cho người mẫu" },
      { image: "img/photo/p-show-cover.jpg", alt: "Trang điểm hậu trường trong studio tối" },
      { image: "img/photo/f-studio.jpg", alt: "Toàn cảnh studio, người mẫu đang được dặm phấn", mark: "x" },
      { image: "img/photo/look-1.jpg", alt: "Người mẫu tóc dài ôm khối lụa đỏ", mark: "pick" },
      { image: "img/photo/p-blush-cover.jpg", alt: "Cận cảnh phấn mắt hồng được đánh lên mí", mark: "ok" },
      { image: "img/photo/f-pose.jpg", alt: "Người mẫu tạo dáng trước đèn flash studio" },
      { image: "img/photo/look-2.jpg", alt: "Người mẫu sơ mi trắng giơ tay trước bầu trời" },
      { image: "img/photo/look-5.jpg", alt: "Gương mặt vẽ hoa, tóc cài hoa tươi", mark: "x" }
    ]
  },

  stats: [
    { value: "5", label: "năm làm nghề" },
    { value: "14", label: "show hậu trường" }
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
      slug: "mua-lua",
      category: "Bìa tạp chí",
      client: "Tạp chí Nhịp Mốt, số tháng 3",
      year: "2026",
      role: "Stylist, MUA và art direction",
      summary: "Câu chuyện bìa về lụa Việt mặc theo cách của người trẻ: trùm đầu, rộng, bay và không cần là phẳng.",
      quote: "Lụa không cần tạo dáng. Nó chỉ cần gió và một người mẫu dám đứng yên.",
      result: { value: "3 ngày", label: "bán hết bản in đầu" },
      steps: ["Chọn voan lụa nhuộm lá", "Trùm thành khăn quá khổ", "Makeup da thật, môi hồng đất", "Đứng máy cùng quạt gió"],
      credits: [
        { role: "Stylist", name: "Vũ Ngọc Diệp" },
        { role: "MUA", name: "Vũ Ngọc Diệp" },
        { role: "Ảnh", name: "Lâm Gia Huy" }
      ],
      cover: "img/photo/p-lua-cover.jpg",
      images: ["img/photo/p-lua-detail.jpg"],
      link: "#"
    },
    {
      title: "Kim loại mềm",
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
      cover: "img/photo/p-show-cover.jpg",
      images: ["img/photo/p-show-detail.jpg"],
      link: "#"
    },
    {
      title: "Má hồng san hô",
      slug: "ma-hong-san-ho",
      category: "Chiến dịch làm đẹp",
      client: "Mộc Phấn",
      year: "2026",
      role: "MUA và art direction",
      summary: "Chiến dịch ra mắt bốn màu phấn má thuần chay. Mỗi màu được đánh lên một gương mặt thật, không chỉnh da.",
      quote: "Một màu phấn đẹp nhất khi trông như được đánh vội trước gương lúc bảy giờ sáng.",
      result: { value: "+52%", label: "doanh số tháng đầu" },
      steps: ["Casting bốn người thật", "Phấn hồng lên cả mí mắt", "Chụp bột phấn vỡ trên nền kem"],
      credits: [
        { role: "MUA", name: "Vũ Ngọc Diệp" },
        { role: "Ảnh", name: "Phan Thục Anh" }
      ],
      cover: "img/photo/p-blush-cover.jpg",
      images: ["img/photo/p-blush-detail.jpg"],
      link: "#"
    },
    {
      title: "Giá đồ thêu tay",
      slug: "gia-do-theu",
      category: "Lookbook",
      client: "Nhà may Thu Vân",
      year: "2025",
      role: "Stylist và art direction",
      summary: "Lookbook cho dòng váy thêu tay: mười hai bộ, mượn ánh sáng tự nhiên của xưởng may lúc bốn giờ chiều.",
      quote: "Chúng mình không may lại quá khứ, chỉ mượn nó một buổi chiều.",
      result: { value: "320", label: "đơn đặt may tháng đầu" },
      steps: ["Lục album gia đình chủ tiệm", "Treo đồ theo bảng màu", "Chụp tại xưởng lúc 4 giờ chiều"],
      credits: [
        { role: "Stylist", name: "Vũ Ngọc Diệp" },
        { role: "Ảnh", name: "Phan Thục Anh" }
      ],
      cover: "img/photo/p-rack.jpg",
      images: [],
      link: "#"
    },
    {
      title: "Sáng ngày cưới",
      slug: "sang-ngay-cuoi",
      category: "Trang điểm cô dâu",
      client: "Bridal atelier Ngà",
      year: "2024",
      role: "Stylist và MUA",
      summary: "Trang điểm cho cô dâu ngay trong phòng khách sạn, giữ lớp nền mỏng để chịu được mười tiếng tiệc.",
      quote: "Cô dâu nên trông giống chính mình, vào buổi sáng đẹp nhất đời.",
      result: { value: "18", label: "cô dâu đặt lịch" },
      steps: ["Thử makeup trước một tuần", "Nền mỏng, má hồng kem", "Dặm lại giữa hai buổi lễ"],
      credits: [
        { role: "Stylist", name: "Vũ Ngọc Diệp" },
        { role: "Ảnh", name: "Lâm Gia Huy" }
      ],
      cover: "img/photo/p-bridal.jpg",
      images: [],
      link: "#"
    }
  ],

  lookbook: {
    title: "Lookbook Đông 2026",
    intro: "Sáu bộ phối cho mùa lạnh, chụp cùng một tuần ở Sài Gòn. Mỗi look có một chi tiết làm điểm nhấn.",
    looks: [
      { title: "Lụa đỏ son", note: "Một khối lụa ôm vai, tóc thẳng mái bằng", image: "img/photo/look-1.jpg", swatches: [{ name: "Đỏ son", hex: "#C8173A" }, { name: "Hồng da", hex: "#E9C3B6" }, { name: "Gỗ trầm", hex: "#4A2E2A" }] },
      { title: "Sơ mi gió trời", note: "Sơ mi trắng cổ đứng, kính gọng mảnh", image: "img/photo/look-2.jpg", swatches: [{ name: "Trắng", hex: "#F4F4F6" }, { name: "Xanh trời", hex: "#A9C4DA" }] },
      { title: "Đen tối giản", note: "Váy len đen, tất mỏng, ghế quầy bar", image: "img/photo/look-3.jpg", swatches: [{ name: "Đen", hex: "#1A1416" }, { name: "Trắng studio", hex: "#EDEDEF" }] },
      { title: "Sequin ánh bạc", note: "Đầm cổ sen đính sequin, tóc bob", image: "img/photo/look-4.jpg", swatches: [{ name: "Bạc", hex: "#C9C8CE" }, { name: "Hồng phấn", hex: "#E9B9B6" }, { name: "Nâu đỏ", hex: "#7A3324" }] },
      { title: "Hoa trên má", note: "Vẽ hoa bằng màu nước lên gò má", image: "img/photo/look-5.jpg", swatches: [{ name: "Cam hoa", hex: "#F08A4B" }, { name: "Hồng sen", hex: "#E0538E" }, { name: "Vàng nghệ", hex: "#F2C94C" }] },
      { title: "Bốt cổ thấp", note: "Váy đen, tất mỏng, bốt da ngồi bệt", image: "img/photo/look-6.jpg", swatches: [{ name: "Đen", hex: "#1A1416" }, { name: "Da bò", hex: "#5B3A2E" }] }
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
      question: "Vì sao chọn Diệp cho lookbook váy thêu?",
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
