/* =========================================================
   lens · data.js
   Toàn bộ nội dung nằm ở đây. index.html chỉ đọc window.PORTFOLIO.
   Nhân vật demo là hư cấu.

   Trường RIÊNG của mẫu lens (đều không bắt buộc, thiếu thì mẫu tự ẩn hoặc dùng giá trị thay thế):
   profile.chips       ["💍 Ảnh cưới", …]  3–5 chip ở trang đầu. Thiếu: lấy category của dự án.
   profile.badges      ["📷 6 năm cầm máy", …]  2–3 bong bóng nổi cạnh ảnh. Thiếu: dựng từ stats.
   profile.hero        ảnh trong khung ngắm ở trang đầu. Thiếu: ảnh cover dự án đầu tiên.
   profile.heroCaption chú thích viết tay dưới khung ngắm. Thiếu: ẩn.
   profile.exposure    thông số phơi sáng trong khung ngắm. Thiếu: "f/2.8 · 1/250 · ISO 200".
   profile.aboutHeading tiêu đề phần Về mình, đặt cụm nhấn trong *dấu sao*. Thiếu: tiêu đề mặc định.
   statsImage          ảnh lớn cạnh các con số. Thiếu: ảnh cover dự án thứ hai.
   skills[].icon       emoji cho nhóm thiết bị (chỉ hiện tối đa 6 chip).
   projects[].emoji    emoji sau tên series.
   projects[].featured true để chọn series hiện ra (tối đa 3). Thiếu: lấy 3 series đầu.
   projects[].film     chữ in mép phim, ví dụ "KODAK PORTRA 400". Thiếu: "SAFETY FILM".
   projects[].images   có thể là chuỗi "img/…" hoặc { src, caption, exif:{camera,lens,aperture,shutter,iso,focal,place} }.
   projects[].exif     thông số mặc định cho mọi khung của series.
   projects[].selects  vị trí các khung được khoanh bút sáp (bắt đầu từ 0). Thiếu: [0].
   projects[].note     chữ viết tay cạnh vòng khoanh. Thiếu: "chọn".
   testimonials[].project  slug của series để lời khen hiện thành phụ đề dưới cuộn phim đó.
   ========================================================= */
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Hồ Nhật Minh · Nhiếp ảnh & phim",
    description: "Portfolio của Hồ Nhật Minh, nhiếp ảnh gia và nhà làm phim tự do: ảnh cưới vùng cao, chiến dịch thời trang, thương hiệu khách sạn và phim tài liệu ngắn."
  },

  profile: {
    name: "Hồ Nhật Minh",
    shortName: "Minh",
    role: "Nhiếp ảnh gia & nhà làm phim",
    tagline: "Mình chụp đám cưới, chiến dịch thương hiệu và làm phim tài liệu ngắn, thích nhất là thứ ánh sáng lúc năm giờ sáng.",
    bio: [
      "Sáu năm cầm máy tự do, mình đã theo các cặp đôi lên đồi chè, theo người thợ gốm thức canh lò và theo những thương hiệu nhỏ đi tìm hình ảnh của riêng họ. Mình làm việc chậm, quan sát nhiều và luôn trả ảnh kèm một cuộn phim ngắn kể lại ngày hôm đó."
    ],
    location: "Đà Lạt & TP. Hồ Chí Minh",
    availability: "Còn nhận lịch cưới mùa thu – đông 2027",
    avatar: "img/avatar.svg",
    photos: [
      { src: "img/street-alley.svg", caption: "Hàng Bạc, 6h sáng" },
      { src: "img/doc-river.svg", caption: "Bãi giữa sông Hồng" }
    ],
    chips: ["💍 Ảnh cưới", "📸 Thương mại", "🎬 Phim tài liệu", "✈️ Du ký"],
    badges: ["📷 6 năm cầm máy", "🎞️ 9 lần vào liên hoan", "💍 140+ đám cưới"],
    hero: "img/hero.svg",
    heroCaption: "Tà Xùa, 05:42 — biển mây sau mưa",
    exposure: "f/2.8 · 1/250 · ISO 200",
    aboutHeading: "Mình kể chuyện bằng *ánh sáng thật*"
  },

  stats: [
    { value: "140+", label: "đám cưới đã chụp" },
    { value: "60", label: "thương hiệu đồng hành" },
    { value: "9", label: "liên hoan tuyển chọn" },
    { value: "6", label: "năm làm tự do" }
  ],
  statsImage: "img/wedding-sunset.svg",

  skills: [
    { group: "Máy ảnh", icon: "📷", items: ["Sony A7 IV", "Fujifilm X-T5"] },
    { group: "Ống kính", icon: "🔭", items: ["35mm f/1.4", "85mm f/1.8"] },
    { group: "Quay phim", icon: "🎬", items: ["DJI RS 3", "DaVinci Resolve"] }
  ],

  experience: [
    {
      company: "Minh Hồ Films",
      role: "Nhiếp ảnh gia & đạo diễn tự do",
      period: "2021 – nay",
      location: "Đà Lạt",
      summary: "Studio một người: ảnh cưới vùng cao, chiến dịch thương hiệu và phim ngắn cho khách sạn.",
      images: ["img/wedding-hills.svg"]
    },
    {
      company: "Studio Mây Trắng",
      role: "Nhiếp ảnh chính, mảng cưới",
      period: "2019 – 2021",
      location: "TP. Hồ Chí Minh",
      summary: "Dẫn ê-kíp ba người, chụp hơn 70 đám cưới và dựng quy trình trả ảnh trong 10 ngày.",
      images: ["img/wedding-pines.svg"]
    },
    {
      company: "Hãng phim Ánh Sông",
      role: "Quay phim & trợ lý đạo diễn",
      period: "2018 – 2019",
      location: "Hà Nội",
      summary: "Theo đoàn làm phim tài liệu về làng nghề, học cách kể chuyện bằng hình ảnh từ hiện trường.",
      images: ["img/doc-kiln.svg"]
    }
  ],

  projects: [
    {
      title: "Cưới trên đồi chè",
      emoji: "💍",
      slug: "doi-che",
      category: "Ảnh cưới",
      year: "2026",
      role: "Chụp ảnh & quay phim ngắn",
      summary: "Một đám cưới nhỏ ở Mộc Châu, chụp trọn từ sương sớm tới lúc mặt trời lặn sau đỉnh đồi.",
      result: { value: "620", label: "khung hình trả về" },
      steps: ["🗺️ Đi khảo sát đồi trước 2 ngày", "🌅 Canh giờ vàng theo app", "🎞️ Dựng phim 3 phút"],
      film: "KODAK PORTRA 400",
      exif: { camera: "Sony A7 IV", lens: "85mm f/1.8", place: "Mộc Châu, Sơn La" },
      selects: [0],
      note: "in to!",
      cover: "img/wedding-sunset.svg",
      images: [
        { src: "img/wedding-sunset.svg", caption: "Khoảnh khắc mặt trời chạm đỉnh đồi", exif: { aperture: "f/4", shutter: "1/1000", iso: "100", focal: "85mm" } },
        { src: "img/wedding-pines.svg", caption: "Rừng thông sau buổi lễ", exif: { aperture: "f/2", shutter: "1/320", iso: "200", focal: "35mm", lens: "35mm f/1.4" } },
        { src: "img/wedding-veil.svg", caption: "Cô dâu bên cửa sổ nhà sàn", exif: { aperture: "f/1.8", shutter: "1/200", iso: "400", focal: "85mm" } },
        { src: "img/wedding-hills.svg", caption: "Lối đất đỏ giữa đồi chè", exif: { aperture: "f/8", shutter: "1/500", iso: "100", focal: "24mm", lens: "24–70mm f/2.8" } }
      ]
    },
    {
      title: "Lụa mùa gió",
      emoji: "🧣",
      slug: "lua-mua-gio",
      category: "Chiến dịch thời trang",
      year: "2025",
      role: "Nhiếp ảnh chính",
      summary: "Bộ ảnh chiến dịch cho một nhãn lụa tơ tằm, đi từ studio phông màu ra tới đồi cát Mũi Né.",
      result: { value: "3,2M", label: "lượt xem chiến dịch" },
      steps: ["🎨 Lên moodboard màu nghệ", "💡 Đèn viền cam trong studio", "🏜️ Chụp ngoại cảnh lúc 17h"],
      film: "FUJI PRO 400H",
      exif: { camera: "Fujifilm X-T5", lens: "56mm f/1.2", place: "Studio Q.3, TP.HCM" },
      selects: [0, 2],
      note: "bìa",
      cover: "img/fashion-silk.svg",
      images: [
        { src: "img/fashion-silk.svg", caption: "Dải lụa nghệ bay trong gió quạt", exif: { aperture: "f/5.6", shutter: "1/250", iso: "160", focal: "56mm" } },
        { src: "img/fashion-portrait.svg", caption: "Chân dung đèn viền cam", exif: { aperture: "f/2", shutter: "1/160", iso: "320", focal: "56mm" } },
        { src: "img/fashion-dunes.svg", caption: "Đồi cát Mũi Né lúc hoàng hôn", exif: { aperture: "f/8", shutter: "1/640", iso: "100", focal: "23mm", lens: "23mm f/1.4", place: "Mũi Né, Bình Thuận" } }
      ]
    },
    {
      title: "Người giữ lửa",
      emoji: "🔥",
      slug: "nguoi-giu-lua",
      category: "Phim tài liệu ngắn",
      year: "2024",
      role: "Đạo diễn & quay phim",
      summary: "Phim ngắn 12 phút về người thợ gốm cuối cùng còn đốt lò củi ở Bát Tràng.",
      result: { value: "4", label: "liên hoan tuyển chọn" },
      steps: ["🏺 Sống cùng xưởng 3 tuần", "🌙 Quay trọn một đêm canh lò", "🎧 Thu tiếng lò bằng mic tiếp xúc", "✂️ Dựng và chỉnh màu"],
      film: "KODAK VISION3 500T",
      exif: { camera: "Sony FX3", lens: "35mm f/1.4", place: "Bát Tràng, Hà Nội" },
      selects: [0],
      note: "poster",
      cover: "img/doc-kiln.svg",
      images: [
        { src: "img/doc-kiln.svg", caption: "Ông Toàn mở cửa lò lúc 2h sáng", exif: { aperture: "f/1.4", shutter: "1/50", iso: "3200", focal: "35mm" } },
        { src: "img/doc-river.svg", caption: "Chở đất sét qua sông Hồng", exif: { aperture: "f/5.6", shutter: "1/500", iso: "200", focal: "70mm", lens: "24–70mm f/2.8" } },
        { src: "img/doc-pots.svg", caption: "Mẻ bình ra lò sau 36 giờ", exif: { aperture: "f/4", shutter: "1/60", iso: "800", focal: "50mm" } }
      ]
    },
    {
      title: "Nhà An Biển",
      emoji: "🌊",
      slug: "nha-an-bien",
      category: "Thương hiệu khách sạn",
      year: "2025",
      summary: "Bộ ảnh nhận diện cho một khu nghỉ ven biển: hồ bơi, phòng nghỉ và tĩnh vật quà tặng.",
      result: { value: "+41%", label: "lượt đặt phòng trực tiếp" },
      steps: ["☀️ Chụp theo lịch nắng", "🍋 Dựng tĩnh vật tại chỗ", "🌆 Hồ bơi lúc chạng vạng"],
      film: "KODAK EKTAR 100",
      exif: { camera: "Sony A7 IV", lens: "24–70mm f/2.8", place: "Hội An, Quảng Nam" },
      cover: "img/hotel-pool.svg",
      images: ["img/hotel-pool.svg", "img/hotel-still.svg", "img/hotel-room.svg"]
    },
    {
      title: "Hà Nội năm giờ sáng",
      emoji: "🌧️",
      slug: "ha-noi-5h",
      category: "Series đường phố",
      year: "2023",
      summary: "Series cá nhân chụp phố cũ trong một tháng mưa phùn, trước khi thành phố thức dậy.",
      result: { value: "28", label: "khung hình triển lãm" },
      steps: ["🚲 Đạp xe 5h sáng mỗi ngày", "☔ Chụp dưới mưa phùn", "🖼️ Tự in và triển lãm"],
      film: "ILFORD HP5",
      cover: "img/street-rain.svg",
      images: ["img/street-rain.svg", "img/street-alley.svg", "img/street-bridge.svg"]
    }
  ],

  awards: [
    { title: "Tuyển chọn chính thức", issuer: "LHP Ngắn Hà Nội", year: "2024" },
    { title: "Giải Vàng ảnh cưới", issuer: "Hội ảnh cưới châu Á", year: "2025" },
    { title: "Tuyển chọn tài liệu", issuer: "LHP Quốc tế Huế", year: "2025" }
  ],

  testimonials: [
    { project: "doi-che", quote: "Xem lại phim cưới mà cả nhà khóc, như được sống lại buổi chiều hôm đó.", name: "Thu Hà & Quang", role: "Cô dâu chú rể" },
    { project: "lua-mua-gio", quote: "Minh hiểu chất liệu lụa hơn cả đội của tụi mình.", name: "Lê Diệp Anh", role: "Giám đốc sáng tạo" },
    { project: "nguoi-giu-lua", quote: "Một bộ phim im lặng mà ấm, đúng như cái lò của ông.", name: "Phạm Khôi", role: "Giám tuyển LHP" }
  ],

  contact: {
    email: "minh.ho@example.com",
    phone: "0900 000 000",
    message: "Kể mình nghe về ngày quan trọng của bạn, mình sẽ hẹn một buổi cà phê để cùng lên kịch bản ánh sáng.",
    links: [
      { label: "Instagram", url: "#", handle: "@minhho.films" },
      { label: "Vimeo", url: "#", handle: "vimeo.com/minhho" }
    ]
  }
};
