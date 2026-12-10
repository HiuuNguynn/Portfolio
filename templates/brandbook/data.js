/*
  brandbook · data.js
  Toàn bộ nội dung của trang nằm ở đây (window.PORTFOLIO). Xem docs/SCHEMA.md.

  Trường riêng của mẫu "brandbook" (đều tuỳ chọn, thiếu thì có giá trị dự phòng hoặc tự ẩn):
  - profile.mission:  câu sứ mệnh lớn ở chương 01. Thiếu thì dùng profile.tagline.
  - profile.edition:  dòng ấn bản trên bìa, ví dụ "Ấn bản 2026". Thiếu thì dùng "Ấn bản <năm hiện tại>".
  - brand.monogram:   1–3 ký tự in trên logo tròn. Thiếu thì lấy chữ cái đầu của hai từ cuối trong tên.
  - brand.logo:       đường dẫn ảnh logo riêng (SVG/PNG nền trong). Có thì thay logo chữ lồng mặc định.
  - brand.colors[]:   { name, hex, word?, use?, ratio? } tối đa 5 màu. RGB và CMYK được tính tự động từ hex.
                      word = giá trị mà màu đại diện, use = nơi dùng, ratio = % tỉ lệ dùng (thiếu thì chia đều).
                      Thiếu cả mảng thì dùng 4 màu của mẫu.
  - brand.voice[]:    { is, isnt } các cặp "là / không là" ở chương Giọng nói. Thiếu thì chỉ hiện lời nhận xét.
  - projects[].client: tên khách hàng/nhãn hàng hiện trên thẻ ứng dụng.
  - skills[].items:   mỗi mục được in thành một cỡ chữ trong thang chữ (tối đa 6 mục).
  - profile.photo:        ảnh chân dung thật, được "dán" lên bìa như một tấm ảnh in. Thiếu thì dùng profile.avatar,
                          thiếu nữa thì in chữ lồng (brand.monogram) lên tấm ảnh.
  - profile.photoCaption: chú thích dưới ảnh bìa, ví dụ "Hình 0.1 · Hà Nội, 2026". Thiếu thì tự ghép tên và nơi ở.
  - stats[]:          tối đa 2 con số, mỗi con số đi kèm một câu có ngữ cảnh (label).
  - projects[].cover:    ảnh thật của ứng dụng (bao bì, ấn phẩm, biển quảng cáo...), nên ở img/photo/.
  - projects[].alt:      mô tả ảnh cho người dùng trình đọc màn hình. Thiếu thì dùng "Ứng dụng: <title>".
  - projects[].coverPos: object-position của ảnh trong khung, ví dụ "50% 70%". Thiếu thì căn giữa.
  - projects[].images[]: ảnh phụ, hiện thêm trong hộp thoại chi tiết.

  Ảnh mẫu lấy từ Unsplash (xem img/photo/CREDITS.md). Ảnh của khách hàng sẽ thay thế các ảnh này.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Doãn Mai Chi · Quản lý thương hiệu",
    description: "Doãn Mai Chi, quản lý thương hiệu hàng tiêu dùng: tái định vị, bao bì, chiến dịch Tết và thương hiệu nhà tuyển dụng."
  },

  profile: {
    name: "Doãn Mai Chi",
    shortName: "Mai Chi",
    role: "Quản lý thương hiệu",
    tagline: "Tôi giữ cho một thương hiệu nói cùng một giọng, từ kệ siêu thị đến màn hình điện thoại.",
    mission: "Giúp hàng Việt được nhận ra ngay trong ba giây đầu tiên, và được nhớ lâu hơn một mùa quảng cáo.",
    bio: [
      "Chín năm qua tôi làm thương hiệu cho hàng tiêu dùng Việt: sữa hạt, mỹ phẩm, trà.",
      "Tôi bắt đầu từ người mua đứng trước kệ hàng, rồi mới tới logo, bao bì và khẩu hiệu."
    ],
    location: "Hà Nội",
    availability: "Nhận tư vấn tái định vị từ 03/2027",
    photo: "img/photo/maichi-portrait.jpg",
    photoCaption: "Hình 0.1 · Mai Chi ở văn phòng Đồng Xanh, Hà Nội, 2026",
    edition: "Ấn bản 2026",
    cv: "#"
  },

  brand: {
    monogram: "MC",
    colors: [
      { name: "Cà tím", hex: "#3B1F3F", word: "Chiến lược", use: "Chữ, nền bìa", ratio: 50 },
      { name: "Giấy dó", hex: "#F4F1EC", word: "Rõ ràng", use: "Nền trang", ratio: 30 },
      { name: "Hoa đào", hex: "#F7B7A3", word: "Đồng cảm", use: "Điểm nhấn mềm", ratio: 12 },
      { name: "Nghệ", hex: "#D99A2B", word: "Bền bỉ", use: "Số liệu, chi tiết", ratio: 8 }
    ],
    voice: [
      { is: "Ấm áp", isnt: "Sến súa" },
      { is: "Thẳng thắn", isnt: "Phũ phàng" },
      { is: "Có số liệu", isnt: "Khô như báo cáo" },
      { is: "Tự tin", isnt: "Khoe khoang" }
    ]
  },

  stats: [
    { value: "9", label: "năm làm thương hiệu cho hàng tiêu dùng Việt, từ sữa hạt đến kem dưỡng da." },
    { value: "14", label: "chiến dịch toàn quốc đã lên kệ và lên sóng, trong đó có ba lần ra mắt sản phẩm mới." }
  ],

  skills: [
    { group: "Chiến lược", items: ["Định vị thương hiệu", "Kiến trúc thương hiệu"] },
    { group: "Thực thi", items: ["Chiến dịch tích hợp", "Bao bì và điểm bán"] },
    { group: "Đo lường", items: ["Brand health tracking", "Nghiên cứu người mua, phỏng vấn tại kệ, A/B bao bì"] }
  ],

  experience: [
    {
      company: "Thực phẩm Đồng Xanh",
      role: "Quản lý thương hiệu",
      period: "2022 – nay",
      location: "Hà Nội",
      summary: "Phụ trách ngành hàng sữa hạt, ngân sách truyền thông 28 tỉ đồng mỗi năm.",
      highlights: ["Dẫn dắt tái định vị toàn bộ dòng sản phẩm", "Lập bộ chỉ số sức khoẻ thương hiệu theo quý"]
    },
    {
      company: "Mỹ phẩm Sen Hạ",
      role: "Chuyên viên thương hiệu cao cấp",
      period: "2019 – 2022",
      location: "TP. Hồ Chí Minh",
      summary: "Đưa bao bì không nhựa vào 3 dòng chăm sóc da chủ lực.",
      highlights: ["Làm việc với 4 nhà in và 2 xưởng giấy trong nước"]
    },
    {
      company: "Hạt Mây Agency",
      role: "Chuyên viên khách hàng",
      period: "2016 – 2019",
      location: "Hà Nội",
      summary: "Theo 9 nhãn hàng F&B, từ đề xuất ý tưởng đến nghiệm thu ở điểm bán."
    }
  ],

  education: [
    { school: "Học viện Truyền thông Hà Thành", degree: "Cử nhân Marketing", period: "2012 – 2016", note: "Tốt nghiệp loại Giỏi" },
    { school: "Viện Thương hiệu Phương Nam", degree: "Chứng chỉ Quản trị thương hiệu", period: "2021" }
  ],

  awards: [
    { title: "Tái định vị của năm", issuer: "Giải Ngọn Hải Đăng", year: "2024" },
    { title: "Bao bì vì môi trường", issuer: "Diễn đàn Bao bì Xanh", year: "2021" },
    { title: "30 marketer dưới 30", issuer: "Tạp chí Nhịp Thị Trường", year: "2020" }
  ],

  projects: [
    {
      title: "Một ngụm xanh",
      slug: "dong-xanh-tai-dinh-vi",
      client: "Sữa hạt Đồng Xanh",
      category: "Tái định vị",
      year: "2024",
      role: "Trưởng dự án thương hiệu",
      summary: "Đưa sữa hạt từ góc ăn kiêng ra kệ đồ uống hằng ngày của cả nhà.",
      problem: "Người mua nghĩ sữa hạt là đồ uống cho người ăn kiêng, đắt và nhạt.",
      idea: "Đổi chai sang màu lá non, nói về bữa sáng thay vì calo, và đặt hàng cạnh sữa tươi.",
      result: { value: "+41%", label: "doanh số kênh siêu thị sau 6 tháng" },
      tags: ["Định vị", "Bao bì", "OOH"],
      cover: "img/photo/dongxanh-ooh.jpg",
      alt: "Áp phích Một ngụm xanh của sữa hạt Đồng Xanh trong hộp đèn bên đường, cạnh trạm chờ tàu điện"
    },
    {
      title: "Hộp giấy, không nhựa",
      slug: "sen-ha-bao-bi",
      client: "Mỹ phẩm Sen Hạ",
      category: "Bao bì",
      year: "2021",
      role: "Chuyên viên thương hiệu cao cấp",
      summary: "Thay hộp nhựa bằng giấy ép bã mía cho 3 dòng chăm sóc da.",
      problem: "Khách yêu sản phẩm nhưng phàn nàn về lớp nhựa bọc ngoài.",
      idea: "Hộp giấy ép in một màu, hoa sen dập nổi, hướng dẫn tái chế ngay trên nắp.",
      result: { value: "−62%", label: "nhựa trên mỗi bộ sản phẩm" },
      tags: ["Bao bì", "Bền vững"],
      cover: "img/photo/senha-box.jpg",
      alt: "Hai hộp giấy kraft màu bò, hộp lớn mở hé thấy túi vải lanh bên trong",
      coverPos: "40% 55%"
    },
    {
      title: "Tết ở nhà",
      slug: "tet-o-nha",
      client: "Sữa hạt Đồng Xanh",
      category: "Chiến dịch",
      year: "2025",
      role: "Quản lý thương hiệu",
      summary: "Hộp quà Tết, phim ngắn và loạt bài mạng xã hội về bữa sáng mùng Một.",
      problem: "Mùa Tết, quảng cáo đồ uống na ná nhau: đỏ, ồn ào, toàn quà biếu.",
      idea: "Kể chuyện nhỏ: người con về muộn, mẹ vẫn để phần ly sữa ấm trên bàn.",
      result: { value: "18 triệu", label: "lượt xem phim Tết trong 3 tuần" },
      tags: ["Phim ngắn", "Mạng xã hội"],
      cover: "img/photo/tet-giftbox.jpg",
      alt: "Hộp quà Tết màu xanh lá mở nắp, bên trong là chiếc cốc sứ trắng vẽ những người tí hon",
      coverPos: "50% 72%"
    },
    {
      title: "Nhận diện quán Mộc Sơn",
      slug: "moc-son-nhan-dien",
      client: "Trà Mộc Sơn",
      category: "Nhận diện",
      year: "2018",
      role: "Chuyên viên khách hàng",
      summary: "Bảng màu, bảng hiệu, ly giấy và thực đơn cho chuỗi trà 40 quán.",
      result: { value: "120", label: "điểm bán thay bảng hiệu trong 2 tháng" },
      tags: ["Nhận diện", "Điểm bán"],
      cover: "img/photo/mocson-swatches.jpg",
      alt: "Bàn làm việc với các thẻ màu cam đào và xanh lam, bút chì và trang phác thảo hình khối"
    },
    {
      title: "Về Đồng Xanh làm việc",
      slug: "dong-xanh-tuyen-dung",
      client: "Thực phẩm Đồng Xanh",
      category: "Thương hiệu tuyển dụng",
      year: "2023",
      role: "Quản lý thương hiệu",
      summary: "Bộ quà nhân viên mới và chiến dịch tuyển dụng nói bằng giọng của chính nhân viên.",
      result: { value: "×2,3", label: "hồ sơ ứng tuyển so với năm trước" },
      tags: ["Employer brand", "Quà tặng"],
      cover: "img/photo/careers-kit.jpg",
      alt: "Bộ quà nhân viên mới bày trên mặt gỗ: thiệp chào, sổ lò xo, sticker đồng xanh, bút và áo thun"
    }
  ],

  testimonials: [
    { quote: "Chi là người duy nhất mang được cả bảng số liệu lẫn mẫu bao bì vào cùng một cuộc họp.", name: "Lưu Quang Thịnh", role: "Giám đốc Marketing, Đồng Xanh" },
    { quote: "Brief của Chi ngắn, rõ, và luôn có một câu khiến cả đội sáng tạo muốn làm ngay.", name: "Tạ Bích Ngân", role: "Giám đốc sáng tạo, Hạt Mây" }
  ],

  contact: {
    email: "maichi.brand@example.com",
    phone: "0900 000 000",
    message: "Thương hiệu của bạn cần thêm một chương mới? Mình cùng viết.",
    links: [
      { label: "LinkedIn", url: "#", handle: "/in/doanmaichi" },
      { label: "Behance", url: "#", handle: "@maichi.brand" },
      { label: "Bản tin", url: "#", handle: "Ghi chép thương hiệu" }
    ]
  }
};
