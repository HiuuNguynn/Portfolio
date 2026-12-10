/*
  marble · data.js
  Toàn bộ nội dung của trang nằm ở đây (window.PORTFOLIO). Xem templates/SCHEMA.md.

  Trường riêng của mẫu "marble" (đều tuỳ chọn, thiếu thì tự ẩn hoặc dùng giá trị mặc định):
  - profile.tagline:   câu lớn ở hero. Bọc *chữ* để in nghiêng màu xanh xô thơm.
  - profile.lead:      một dòng ngắn dưới câu lớn. Viết {name} để chèn tên đậm. Thiếu thì dùng "{name} · role".
  - profile.studio:    tên hiện trên logo (mặc định profile.shortName hoặc profile.name).
  - profile.heroRoom:  ảnh phòng trong vòm lớn ở hero (mặc định: cover của dự án đầu tiên).
  - profile.heroNote:  nhãn nhỏ dưới vòm lớn, ví dụ "Căn hộ Mây Trắng · 2026".
  - services[]:        { title, text } tối đa 4 dịch vụ.
  - projects[].location, .area:  nơi làm và diện tích, hiện trên thẻ vòm và trong khung chi tiết.
  - transform:         khối "Trước & sau" có thanh kéo so sánh.
                       { title, location?, caption?, before, after, beforeLabel?, afterLabel? }
                       Thiếu before hoặc after thì ẩn cả khối.
  - materials[]:       dải mẫu vật liệu kéo ngang. { name, kind, note?, image }
                       Ảnh vuông (SVG/ảnh chụp mẫu thật đều được). Thiếu image thì bỏ qua mẫu đó.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Châu Bảo Ngọc · Thiết kế nội thất",
    description: "Châu Bảo Ngọc thiết kế nội thất căn hộ, nhà phố và quán nhỏ bằng vật liệu thật: gỗ, đá, vải lanh, đồng thau và ánh sáng tự nhiên."
  },

  profile: {
    name: "Châu Bảo Ngọc",
    shortName: "Bảo Ngọc",
    studio: "Bảo Ngọc Interiors",
    role: "Nhà thiết kế nội thất",
    tagline: "Những căn phòng *mềm*, ấm và giống bạn hơn.",
    lead: "{name} thiết kế nội thất bằng gỗ, đá, vải lanh và ánh nắng thật.",
    bio: [
      "Mười một năm qua, tôi làm căn hộ, nhà phố và vài quán nhỏ ở Sài Gòn, Đà Lạt.",
      "Tôi bắt đầu bằng một ngày sống của gia chủ, rồi mới chọn vật liệu: ít loại, nhưng là đồ thật, để căn phòng đẹp lên theo năm tháng."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Nhận 3 công trình mới từ tháng 03/2027",
    avatar: "img/avatar.svg",
    heroRoom: "img/room-may-trang.svg",
    heroNote: "Căn hộ Mây Trắng · 2026",
    cv: "#"
  },

  stats: [
    { value: "11", label: "năm thiết kế nội thất" },
    { value: "84", label: "không gian đã bàn giao" },
    { value: "96%", label: "khách giới thiệu người quen" },
    { value: "3 tuần", label: "có phương án 3D đầu tiên" }
  ],

  services: [
    { title: "Trọn gói căn hộ", text: "Mặt bằng, vật liệu, đồ rời và đèn trong một bộ hồ sơ." },
    { title: "Cải tạo nhà phố cũ", text: "Giữ kết cấu, đổi cách ánh sáng đi trong nhà." },
    { title: "Quán nhỏ dưới 80 m²", text: "Café, trà, tiệm hoa: chỗ ngồi đẹp nhất là chỗ khách quay lại." },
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
      title: "Căn hộ Mây Trắng",
      slug: "may-trang",
      category: "Căn hộ",
      year: "2026",
      location: "Thảo Điền, TP. Thủ Đức",
      area: "92 m²",
      summary: "Căn hộ ba phòng cho gia đình trẻ: tường vôi, gỗ sồi và sofa xanh xô thơm.",
      problem: "Phòng khách tối, bếp bị vách ngăn, đồ đạc chất kín lối đi.",
      idea: "Bỏ vách bếp, dùng tường vôi sáng và rèm lanh để nắng đi sâu vào nhà.",
      result: { value: "+40%", label: "ánh sáng tự nhiên ở phòng khách" },
      tags: ["Tường vôi", "Gỗ sồi", "Vải lanh"],
      cover: "img/room-may-trang.svg",
      link: "#"
    },
    {
      title: "Nhà phố Hẻm Lụa",
      slug: "hem-lua",
      category: "Nhà phố",
      year: "2025",
      location: "Quận 3",
      area: "4 × 16 m",
      summary: "Bếp và phòng ăn tầng trệt nhà phố 4 mét, tủ óc chó và mặt đá travertine.",
      problem: "Bếp cũ nóng, thiếu chỗ chứa, bàn ăn chen giữa lối đi.",
      idea: "Dồn tủ về một vách, kéo bàn ăn ra cạnh giếng trời.",
      result: { value: "2,4 m", label: "tủ chứa thêm trên cùng một vách" },
      tags: ["Óc chó", "Travertine", "Đồng thau"],
      cover: "img/room-hem-lua.svg"
    },
    {
      title: "Phòng ngủ Sương Sớm",
      slug: "suong-som",
      category: "Phòng ngủ",
      year: "2025",
      location: "Phú Nhuận",
      area: "18 m²",
      summary: "Đầu giường vòm bọc vải, ánh sáng gián tiếp và màu xô thơm dịu mắt.",
      result: { value: "0", label: "đèn trần, toàn ánh sáng gián tiếp" },
      tags: ["Bọc vải", "Đèn hắt", "Sơn khoáng"],
      cover: "img/room-suong-som.svg"
    },
    {
      title: "Quán trà Bên Hiên",
      slug: "ben-hien",
      category: "Quán nhỏ",
      year: "2024",
      location: "Đà Lạt",
      area: "64 m²",
      summary: "Quán trà nhìn ra đồi thông, ghế mây, sàn terrazzo và bàn gỗ thấp.",
      problem: "Mặt bằng hẹp, khách ngồi quay lưng ra khung cảnh đẹp nhất.",
      idea: "Xoay toàn bộ chỗ ngồi về khung cửa vòm lớn hướng đồi.",
      result: { value: "62%", label: "khách quay lại trong tháng đầu" },
      tags: ["Terrazzo", "Mây đan", "Gỗ thông"],
      cover: "img/room-ben-hien.svg"
    },
    {
      title: "Phòng tắm Đá Muối",
      slug: "da-muoi",
      category: "Phòng tắm",
      year: "2024",
      location: "Quận 7",
      area: "7 m²",
      summary: "Đá cẩm thạch vân mềm, lavabo gỗ treo tường và vòi đồng thau mờ.",
      result: { value: "7 m²", label: "mà vẫn có bồn rửa đôi" },
      tags: ["Cẩm thạch", "Đồng thau", "Óc chó"],
      cover: "img/room-da-muoi.svg"
    },
    {
      title: "Góc đọc Gác Xép",
      slug: "gac-xep",
      category: "Phòng đọc",
      year: "2023",
      location: "Bình Thạnh",
      area: "12 m²",
      summary: "Tủ sách âm tường, ghế bành vải bouclé và một ô cửa sổ để đọc tới chiều.",
      result: { value: "420", label: "cuốn sách có chỗ đứng riêng" },
      tags: ["Gỗ sồi", "Bouclé", "Tủ âm tường"],
      cover: "img/room-gac-xep.svg"
    }
  ],

  transform: {
    title: "Căn hộ tập thể 1987, *mười hai tuần sau*.",
    location: "Khu tập thể Thanh Đa, Bình Thạnh · 46 m²",
    caption: "Giữ ô cửa sổ, bỏ trần thạch cao, thay gạch men bằng sàn gỗ sồi xương cá.",
    before: "img/before.svg",
    after: "img/after.svg",
    beforeLabel: "Trước",
    afterLabel: "Sau"
  },

  materials: [
    { name: "Gỗ sồi trắng", kind: "Gỗ", note: "Sàn, Mây Trắng", image: "img/swatch-oak.svg" },
    { name: "Đá travertine", kind: "Đá", note: "Mặt bếp, Hẻm Lụa", image: "img/swatch-travertine.svg" },
    { name: "Vải lanh mộc", kind: "Vải", note: "Rèm, Sương Sớm", image: "img/swatch-linen.svg" },
    { name: "Đồng thau mờ", kind: "Kim loại", note: "Vòi, Đá Muối", image: "img/swatch-brass.svg" },
    { name: "Cẩm thạch vân mây", kind: "Đá", note: "Tường, Đá Muối", image: "img/swatch-marble.svg" },
    { name: "Gỗ óc chó", kind: "Gỗ", note: "Tủ bếp, Hẻm Lụa", image: "img/swatch-walnut.svg" },
    { name: "Mây đan mắt cáo", kind: "Sợi tự nhiên", note: "Ghế, Bên Hiên", image: "img/swatch-rattan.svg" },
    { name: "Terrazzo hạt nhỏ", kind: "Đá mài", note: "Sàn, Bên Hiên", image: "img/swatch-terrazzo.svg" }
  ],

  testimonials: [
    {
      quote: "Ngọc hỏi cả nhà mình ăn sáng ở đâu, phơi đồ lúc nào. Giờ căn hộ chạy đúng như cách tụi mình sống.",
      name: "Lâm Thu Hà",
      role: "Gia chủ, Căn hộ Mây Trắng"
    },
    {
      quote: "Mở quán ba tuần, đã có khách quay lại chỉ để ngồi đúng góc cửa vòm đó.",
      name: "Vũ Đình Khang",
      role: "Chủ quán trà Bên Hiên"
    },
    {
      quote: "Bảng vật liệu được mang đến tận nhà. Chạm vào rồi chọn, không phải đoán qua màn hình.",
      name: "Mai Thanh Tâm",
      role: "Gia chủ, Nhà phố Hẻm Lụa"
    }
  ],

  contact: {
    email: "baongoc.studio@example.com",
    phone: "0900 000 000",
    message: "Kể tôi nghe về căn phòng của bạn. Tôi sẽ mang bảng vật liệu đến.",
    links: [
      { label: "Instagram", url: "#", handle: "@baongoc.interiors" },
      { label: "Behance", url: "#", handle: "baongoc" },
      { label: "Pinterest", url: "#", handle: "baongoc.moodboard" }
    ]
  }
};
