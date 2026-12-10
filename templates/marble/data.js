/*
  marble · data.js
  Toàn bộ nội dung của trang nằm ở đây (window.PORTFOLIO). Xem docs/SCHEMA.md.

  Ảnh mẫu trong img/photo/ lấy từ Unsplash (xem img/photo/CREDITS.md).
  Khi dùng thật, thay bằng ảnh chụp chính các công trình và chân dung của bạn.

  Trường riêng của mẫu "marble" (đều tuỳ chọn, thiếu thì tự ẩn hoặc dùng giá trị mặc định):
  - profile.photo:       ảnh chân dung thật (khung vòm nhỏ ở hero). Thiếu thì dùng profile.avatar, rồi tới chữ viết tắt.
  - profile.photoAlt:    mô tả ảnh chân dung cho người dùng trình đọc màn hình.
  - profile.photoFocus:  điểm lấy nét khi cắt ảnh chân dung, dạng CSS object-position, ví dụ "42% 30%".
  - profile.photoNote:   chú thích nhỏ dưới ảnh chân dung.
  - profile.tagline:     một câu ngắn cạnh tên ở hero. Bọc *chữ* để in nghiêng.
  - profile.lead:        đoạn ngắn dưới dải ảnh. Viết {name} để chèn tên đậm.
  - profile.studio:      tên hiện trên logo (mặc định profile.shortName hoặc profile.name).
  - profile.since:       năm mở studio, hiện ở dòng đầu hero ("Từ 2020").
  - profile.heroRoom:    ảnh phòng thật chạy ngang thành dải ở hero (mặc định: cover của dự án đầu tiên).
                         Nên dùng ảnh ngang; phần trên ảnh (trần, tường) nên sáng và yên vì tên chạm vào mép đó.
  - profile.heroAlt:     mô tả ảnh dải hero.
  - profile.heroFocus:   object-position của dải ảnh, ví dụ "50% 56%".
  - profile.heroNote:    chú thích dưới dải ảnh, ví dụ "Căn hộ Hướng Biển · Vũng Tàu, 2026".
  - profile.aboutTitle:  tiêu đề khối giới thiệu.
  - stats[]:             chỉ 2 con số đầu được dùng, viết thành một câu trong khối giới thiệu.
  - services[]:          { title, text } tối đa 4 dịch vụ.
  - projects[].location, .area:  nơi làm và diện tích, hiện trên thẻ và trong khung chi tiết.
  - projects[].alt:      mô tả ảnh cover. Thiếu thì dùng tên dự án.
  - projects[].focus:    object-position khi cắt ảnh cover vào khung vòm hoặc khung ngang.
                         Thẻ chẵn (1, 4, 5…) là khung vòm đứng, thẻ lẻ là khung ngang: nên xếp ảnh dọc/ngang cho khớp.
  - transform:           khối "Trước & sau" có thanh kéo so sánh. Hai ảnh nên chụp cùng một góc máy.
                         { title, location?, caption?, before, after, beforeLabel?, afterLabel?, beforeAlt?, afterAlt?,
                           focus?, zoom?, start? }  zoom (1–2) phóng cả hai ảnh quanh focus;
                         start (0–100) là vị trí thanh kéo lúc đầu, mặc định 50.
                         Thiếu before hoặc after thì ẩn cả khối.
  - materials[]:         dải mẫu vật liệu kéo ngang. { name, kind, note?, image, focus?, zoom? }
                         image là ảnh chụp mẫu thật. focus là tâm vùng cắt ("x% y%" trên ảnh gốc),
                         zoom là độ phóng (4 = lấy 1/4 cạnh ngắn của ảnh). Nhờ vậy có thể cắt cận
                         vân đá, mặt gỗ ngay từ ảnh công trình. Thiếu image thì bỏ qua mẫu đó.
  - contact.photo, contact.photoFocus: ảnh nhìn qua ô cửa vòm ở khối liên hệ (chỉ để trang trí, nên chọn ảnh có khung cảnh).
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Châu Bảo Ngọc · Thiết kế nội thất",
    description: "Châu Bảo Ngọc thiết kế nội thất căn hộ, nhà phố và homestay ở Sài Gòn, Vũng Tàu, Đà Lạt bằng vật liệu thật: gỗ, đá, vải lanh, đồng thau và ánh sáng tự nhiên."
  },

  profile: {
    name: "Châu Bảo Ngọc",
    shortName: "Bảo Ngọc",
    studio: "Bảo Ngọc Interiors",
    role: "Thiết kế nội thất",
    since: "2020",
    tagline: "Những căn phòng *mềm*, ấm, và giống người ở hơn.",
    lead: "{name} thiết kế căn hộ, nhà phố và homestay ở Sài Gòn, Vũng Tàu, Đà Lạt. Ít vật liệu, nhưng là đồ thật, để căn phòng đẹp lên theo năm tháng.",
    aboutTitle: "Tôi bắt đầu từ một ngày sống của gia chủ.",
    bio: [
      "Trước khi vẽ, tôi hỏi cả nhà ăn sáng ở đâu, phơi đồ lúc mấy giờ, ai về muộn nhất. Mặt bằng đi theo những câu trả lời đó.",
      "Rồi mới tới vật liệu. Tôi mang bảng mẫu đến tận nhà, đặt dưới đúng thứ ánh sáng của căn phòng, và chỉ chọn những thứ sẽ đẹp hơn sau mười năm."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Lịch khảo sát mới mở từ tháng 03/2027, mỗi tháng 3 công trình.",
    photo: "img/photo/portrait.jpg",
    photoAlt: "Châu Bảo Ngọc ngồi ở bàn gỗ cạnh cửa sổ, đang ghi chép bên ấm trà",
    photoFocus: "40% 30%",
    photoNote: "Ở bàn làm việc, Quận 3",
    heroRoom: "img/photo/can-ho-huong-bien.jpg",
    heroAlt: "Căn hộ sáng với vách kính sát trần nhìn ra phố và núi Lớn, bàn ăn gỗ sồi và sofa xám cạnh cửa sổ",
    heroFocus: "50% 58%",
    heroNote: "Căn hộ Hướng Biển · Vũng Tàu, 2026",
    cv: "#"
  },

  stats: [
    { value: "11", label: "năm làm nội thất" },
    { value: "84", label: "không gian đã bàn giao" }
  ],

  services: [
    { title: "Trọn gói căn hộ", text: "Mặt bằng, vật liệu, đồ rời và đèn trong một bộ hồ sơ." },
    { title: "Cải tạo nhà phố cũ", text: "Giữ kết cấu, đổi cách ánh sáng đi trong nhà." },
    { title: "Homestay và quán nhỏ", text: "Dưới 80 m²: chỗ ngồi đẹp nhất là chỗ khách quay lại." },
    { title: "Tư vấn vật liệu tại nhà", text: "Mang bảng mẫu đến tận nơi, chốt lựa chọn trong 2 giờ." }
  ],

  skills: [
    { group: "Công cụ", items: ["AutoCAD", "SketchUp", "3ds Max", "Corona Render", "Photoshop", "Màu nước"] }
  ],

  experience: [
    {
      company: "Bảo Ngọc Interiors",
      role: "Sáng lập, thiết kế chính",
      period: "2020 – nay",
      location: "TP. Hồ Chí Minh",
      summary: "Studio 4 người, mỗi năm nhận 10 đến 12 công trình nhà ở và quán nhỏ."
    },
    {
      company: "Nội thất Mộc An",
      role: "Thiết kế nội thất chính",
      period: "2017 – 2020",
      location: "TP. Hồ Chí Minh",
      summary: "Phụ trách 31 căn hộ cao cấp, từ phương án đến giám sát lắp đặt."
    },
    {
      company: "Văn phòng Thiết kế Lam Hiên",
      role: "Thiết kế viên",
      period: "2014 – 2017",
      location: "Đà Lạt",
      summary: "Homestay, quán café và nhà nghỉ dưỡng gỗ thông."
    }
  ],

  education: [
    { school: "ĐH Kiến trúc TP. Hồ Chí Minh", degree: "Cử nhân Thiết kế nội thất", period: "2009 – 2014" }
  ],

  projects: [
    {
      title: "Phòng khách Mây Trắng",
      slug: "may-trang",
      category: "Căn hộ",
      year: "2026",
      location: "Thảo Điền, TP. Thủ Đức",
      area: "92 m²",
      summary: "Phòng khách cho gia đình trẻ: tường sơn khoáng xanh nhạt, sofa vải lanh, bàn trà gỗ nguyên khối và đôn len đan.",
      problem: "Phòng khách tối, bếp bị vách ngăn, đồ đạc chất kín lối đi.",
      idea: "Bỏ vách bếp, dùng tường sáng và rèm lanh để nắng đi sâu vào nhà.",
      result: { value: "+40%", label: "ánh sáng tự nhiên ở phòng khách" },
      tags: ["Sơn khoáng", "Vải lanh", "Gỗ nguyên khối"],
      cover: "img/photo/phong-khach-may-trang.jpg",
      alt: "Phòng khách tường xanh nhạt, sofa xám phủ chăn lanh, hai bàn trà gỗ tròn và đôn len trên thảm đay",
      focus: "50% 62%",
      link: "#"
    },
    {
      title: "Căn hộ Hướng Biển",
      slug: "huong-bien",
      category: "Căn hộ nghỉ dưỡng",
      year: "2026",
      location: "Vũng Tàu",
      area: "48 m²",
      summary: "Căn studio tầng 9 nhìn ra núi Lớn: vách kính sát trần, sàn gỗ sồi sáng, bàn ăn bốn ghế kê sát cửa sổ.",
      problem: "Giường chiếm giữa phòng, khách thuê chỉ thấy tường và tủ.",
      idea: "Đưa bàn ăn và sofa ra sát kính, giường lùi vào trong, rèm hai lớp để ngủ trưa vẫn tối.",
      result: { value: "4,9", label: "điểm đánh giá trung bình của khách thuê sau 6 tháng" },
      tags: ["Gỗ sồi", "Rèm hai lớp", "Đèn hắt trần"],
      cover: "img/photo/can-ho-huong-bien.jpg",
      alt: "Căn hộ studio với vách kính nhìn ra phố và núi, bàn ăn gỗ, sofa xám và bàn tròn cạnh cửa",
      focus: "56% 60%"
    },
    {
      title: "Bếp nhà phố Hẻm Lụa",
      slug: "hem-lua",
      category: "Nhà phố",
      year: "2025",
      location: "Quận 3",
      area: "4 × 16 m",
      summary: "Bếp tầng trệt nhà phố 4 mét: tủ sơn trắng chạm trần, đảo bếp đá vân mây và một cửa sổ nhìn ra giếng trời.",
      problem: "Bếp cũ nóng, thiếu chỗ chứa, bàn ăn chen giữa lối đi.",
      idea: "Dồn tủ về một vách, làm đảo bếp kiêm bàn ăn ngay dưới giếng trời.",
      result: { value: "2,4 m", label: "tủ chứa thêm trên cùng một vách" },
      tags: ["Đá vân mây", "Tủ sơn trắng", "Vòi rút"],
      cover: "img/photo/bep-hem-lua.jpg",
      alt: "Bếp trắng với đảo bếp mặt đá vân mây, vòi rút inox và cành hoa vàng bên cửa sổ",
      focus: "60% 55%"
    },
    {
      title: "Phòng tắm Đá Muối",
      slug: "da-muoi",
      category: "Phòng tắm",
      year: "2025",
      location: "Quận 7",
      area: "7 m²",
      summary: "Đá cẩm thạch vân mạnh ốp kín tường, gương bầu dục viền đồng thau và lavabo đặt trên kệ treo.",
      result: { value: "7 m²", label: "mà vẫn có chỗ cho bồn rửa và hốc tủ âm" },
      tags: ["Cẩm thạch", "Đồng thau", "Kệ treo"],
      cover: "img/photo/phong-tam-da-muoi.jpg",
      alt: "Phòng tắm ốp đá cẩm thạch vân xám, gương bầu dục viền đồng và lavabo sứ trắng trên kệ đá",
      focus: "50% 30%"
    },
    {
      title: "Homestay Bên Hiên",
      slug: "ben-hien",
      category: "Homestay",
      year: "2024",
      location: "Đà Lạt",
      area: "64 m²",
      summary: "Phòng khách trần bê tông mộc, vách kính mở thẳng ra đồi thông, sofa trắng kê theo hướng nhìn.",
      problem: "Mặt bằng hẹp, khách ngồi quay lưng ra khung cảnh đẹp nhất.",
      idea: "Xoay toàn bộ chỗ ngồi về vách kính hướng đồi, giấu tivi vào tường ốp đá.",
      result: { value: "62%", label: "khách đặt lại phòng trong năm đầu" },
      tags: ["Bê tông mộc", "Kính sát sàn", "Đá ốp"],
      cover: "img/photo/homestay-ben-hien.jpg",
      alt: "Phòng khách trần bê tông với vách kính nhìn ra đồi cây, sofa trắng dài và bàn trà bầu dục",
      focus: "60% 62%"
    },
    {
      title: "Phòng ngủ Sương Sớm",
      slug: "suong-som",
      category: "Phòng ngủ",
      year: "2024",
      location: "Bãi Sau, Vũng Tàu",
      area: "18 m²",
      summary: "Đổi bức tường xám lạnh sau đầu giường thành sơn khoáng xanh xô thơm, giữ nguyên giường và tủ gỗ sồi.",
      result: { value: "1", label: "bức tường đổi màu, cả căn phòng ấm hơn" },
      tags: ["Sơn khoáng", "Gỗ sồi", "Rèm che sáng"],
      cover: "img/photo/phong-ngu-sau.jpg",
      alt: "Phòng ngủ có tường đầu giường màu xanh xô thơm, giường gỗ sồi trải ga trắng và cửa kính nhìn ra biển",
      focus: "36% 50%"
    }
  ],

  transform: {
    title: "Cùng một phòng ngủ, *đổi một bức tường*.",
    location: "Phòng ngủ Sương Sớm · Bãi Sau, Vũng Tàu · 18 m²",
    caption: "Ảnh chụp hôm khảo sát, và cùng tấm ảnh đó sau khi phủ thử màu sơn khoáng. Gia chủ chọn màu trên ảnh trước khi thợ mở thùng sơn.",
    before: "img/photo/phong-ngu-truoc.jpg",
    after: "img/photo/phong-ngu-sau.jpg",
    beforeLabel: "Hiện trạng",
    afterLabel: "Phương án",
    beforeAlt: "Phòng ngủ hiện trạng với tường đầu giường sơn xám lông chuột",
    afterAlt: "Cùng phòng ngủ với tường đầu giường đổi sang sơn khoáng xanh xô thơm",
    focus: "0% 46%",
    zoom: 1.3,
    start: 42
  },

  materials: [
    { name: "Gỗ sồi trắng", kind: "Gỗ", note: "Sàn, Hướng Biển", image: "img/photo/can-ho-huong-bien.jpg", focus: "55% 72%", zoom: 5 },
    { name: "Đá vân mây", kind: "Đá", note: "Đảo bếp, Hẻm Lụa", image: "img/photo/bep-hem-lua.jpg", focus: "70% 90%", zoom: 3 },
    { name: "Vải lanh mộc", kind: "Vải", note: "Chăn phủ sofa, Mây Trắng", image: "img/photo/phong-khach-may-trang.jpg", focus: "74% 66%", zoom: 7 },
    { name: "Đồng thau mờ", kind: "Kim loại", note: "Vòi lavabo, Đá Muối", image: "img/photo/phong-tam-da-muoi.jpg", focus: "40% 50%", zoom: 6 },
    { name: "Cẩm thạch vân mạnh", kind: "Đá", note: "Tường, Đá Muối", image: "img/photo/phong-tam-da-muoi.jpg", focus: "75% 40%", zoom: 5 },
    { name: "Bê tông mộc", kind: "Trần", note: "Phòng khách, Bên Hiên", image: "img/photo/homestay-ben-hien.jpg", focus: "62% 4%", zoom: 6 },
    { name: "Đá xanh ngọc", kind: "Mẫu đá", note: "Đang thử cho bếp mới", image: "img/photo/mau-da.jpg", focus: "84% 67%", zoom: 4.5 },
    { name: "Đá vân gỗ xám", kind: "Mẫu đá", note: "Đang thử cho lavabo", image: "img/photo/mau-da.jpg", focus: "19% 36%", zoom: 4.5 }
  ],

  testimonials: [
    {
      quote: "Ngọc hỏi cả nhà mình ăn sáng ở đâu, phơi đồ lúc nào. Giờ căn hộ chạy đúng như cách tụi mình sống.",
      name: "Lâm Thu Hà",
      role: "Gia chủ, Phòng khách Mây Trắng"
    },
    {
      quote: "Khách đặt phòng xong hay nhắn hỏi đúng một câu: ghế sofa nhìn ra đồi còn trống không.",
      name: "Vũ Đình Khang",
      role: "Chủ homestay Bên Hiên"
    },
    {
      quote: "Bảng vật liệu được mang đến tận nhà. Chạm vào rồi chọn, không phải đoán qua màn hình.",
      name: "Mai Thanh Tâm",
      role: "Gia chủ, Bếp nhà phố Hẻm Lụa"
    }
  ],

  contact: {
    email: "baongoc.studio@example.com",
    phone: "0900 000 000",
    message: "Kể tôi nghe về căn phòng của bạn. Tôi sẽ mang bảng vật liệu đến.",
    photo: "img/photo/homestay-ben-hien.jpg",
    photoFocus: "62% 42%",
    links: [
      { label: "Instagram", url: "#", handle: "@baongoc.interiors" },
      { label: "Behance", url: "#", handle: "baongoc" },
      { label: "Pinterest", url: "#", handle: "baongoc.moodboard" }
    ]
  }
};
