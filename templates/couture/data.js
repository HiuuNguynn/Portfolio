/*
  couture · data.js
  Toàn bộ nội dung của trang nằm ở đây (window.PORTFOLIO). Xem docs/SCHEMA.md.

  Trường riêng của mẫu "couture" (đều tuỳ chọn, thiếu thì tự ẩn hoặc dùng giá trị thay thế):
  - profile.figure:   hình người mẫu cao, nền trong suốt, đứng giữa hero (tỉ lệ ~ 3:8).
                      Thiếu thì dùng profile.avatar; thiếu cả hai thì hero chỉ còn chữ.
  - profile.season:   dòng nhỏ về bộ sưu tập hiện tại ở góc hero, ví dụ "Quỹ Đạo · Xuân Hè 2027".
  - profile.studio:   tên atelier hiện trên logo và chân trang (mặc định dùng profile.name).
  - profile.heroName: chữ khổng lồ trong hero (mặc định dùng profile.shortName, rồi profile.name).
                      Từ đầu nằm trên, các từ còn lại nằm dưới bên phải.
  - projects[]:       mỗi dự án là một khung trên cuộn phim lookbook; nên dùng ảnh dọc 3:4 (cover).
  - fabrics[]:        { code?, name, note?, texture? } — mẫu vải trong mục Chất liệu, tối đa 8.
                      texture là một trong: organza, silk, chrome, pleat, quilt, mesh, brocade, felt.
                      Thiếu fabrics thì mẫu vải được dựng từ skills[].items với hoa văn xoay vòng.
  - shows[]:          { date, title, venue?, looks? } — các show diễn trên đường băng, xếp theo thời gian cũ → mới.
                      Thiếu shows thì mục Show diễn bị ẩn.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Phí Ngân Hà · Nhà thiết kế thời trang",
    description: "Phí Ngân Hà thiết kế thời trang đương đại tại Hà Nội: cấu trúc chrome, organza tái chế, may đo và váy cưới đặt riêng."
  },

  profile: {
    name: "Phí Ngân Hà",
    shortName: "Ngân Hà",
    heroName: "Ngân Hà",
    studio: "Atelier Ngân Hà",
    role: "Nhà thiết kế thời trang",
    tagline: "Tôi may những bộ trang phục như một quỹ đạo: cấu trúc sắc lạnh bên ngoài, mềm mại bên trong, khâu tay tại Hà Nội.",
    bio: [
      "Tôi lớn lên giữa tiếng máy may của mẹ ở phố Hàng Gai, rồi học cắt rập trước khi học vẽ.",
      "Mỗi bộ sưu tập bắt đầu từ một mảnh vải bị bỏ đi, và kết thúc trên đường băng."
    ],
    location: "Hà Nội",
    availability: "Nhận may đo & đặt riêng từ 02/2027",
    season: "Quỹ Đạo · Xuân Hè 2027",
    cover: "img/photo/cover-aodai.jpg",
    coverCutout: "img/photo/cover-aodai-cut.webp",
    coverAlt: "Người mẫu mặc áo dài đen, đeo chuỗi ngọc trai dài, hai tay nâng chiếc nón lá trên một con phố cũ",
    coverCaption: "Look 07 · áo dài đen, chụp tại phố cổ, 09/2026",
    photo: "img/photo/atelier.jpg",
    photoAlt: "Nhà thiết kế cúi xuống máy may, trên bàn là rập giấy và những tấm vải bông màu ngà",
    photoCaption: "Ở bàn cắt của atelier, 2026",
    cv: "#"
  },

  stats: [
    { value: "9", label: "bộ sưu tập ra mắt từ 2022" },
    { value: "70%", label: "chất liệu là vải tái chế hoặc vải tồn kho" }
  ],

  skills: [
    { group: "Tay nghề", items: ["Draping trên ma-nơ-canh", "Dựng rập 3D (CLO)", "May đo cao cấp", "Xếp ly nhiệt", "Phối chất liệu tái chế", "Chỉ đạo lookbook"] }
  ],

  fabrics: [
    { code: "F-01", name: "Organza tái chế", note: "Sợi từ chai nhựa · 40 gsm", image: "img/photo/fab-organza.jpg", texture: "organza" },
    { code: "F-02", name: "Lụa tơ tằm Bảo Lộc", note: "Nhuộm tro rơm, vỏ hành · 16 momme", image: "img/photo/fab-silk.jpg", texture: "silk" },
    { code: "F-03", name: "Gấm hoa văn", note: "Dệt jacquard · nền ngà", image: "img/photo/fab-brocade.jpg", texture: "brocade" },
    { code: "F-04", name: "Len may vest", note: "Sọc chì · 260 gsm", image: "img/photo/fab-suiting.jpg", texture: "felt" },
    { code: "F-05", name: "Voan lụa Vạn Phúc", note: "Xanh ngọc · 8 momme", image: "img/photo/fab-satin.jpg", texture: "silk" },
    { code: "F-06", name: "Đũi dệt thô", note: "Dệt tay tại Nam Định", image: "img/photo/fab-weave.jpg", texture: "mesh" }
  ],

  projects: [
    {
      title: "Quỹ Đạo",
      slug: "quy-dao",
      category: "Bộ sưu tập Xuân Hè",
      year: "2027",
      role: "Thiết kế & chỉ đạo sáng tạo",
      summary: "24 look lấy cảm hứng từ đường bay vệ tinh: váy organza xếp tầng chuyển màu, mũ hoa dựng từ vải thừa của chính bộ sưu tập.",
      idea: "Mỗi tầng váy là một vòng quỹ đạo: ôm lấy người mặc mà không chạm vào da.",
      result: { value: "18/24", label: "look được đặt may sau show" },
      tags: ["Organza tái chế", "Xếp tầng", "Hoa từ vải thừa"],
      cover: "img/photo/look-quydao.jpg",
      coverAlt: "Người mẫu đội mũ hoa lớn, mặc váy xếp tầng nhiều lớp, bước trên sân khấu dưới đèn tím",
      link: "#"
    },
    {
      title: "Sương Thép",
      slug: "suong-thep",
      category: "Bộ sưu tập Thu Đông",
      year: "2025",
      role: "Thiết kế chính",
      summary: "Đồ đen cắt khoét, áo khoác vai dựng như giàn thép, quần dệt caro; 20 look diễn trong nhà máy dệt cũ.",
      result: { value: "+42%", label: "doanh thu so với mùa trước" },
      tags: ["Dạ tái chế", "Vai dựng", "Dệt caro"],
      cover: "img/photo/look-suongthep.jpg",
      coverAlt: "Hàng người mẫu mặc đồ đen cắt khoét và áo khoác vai dựng nối nhau bước ra đường băng",
      link: "#"
    },
    {
      title: "Tơ Nhện",
      slug: "to-nhen",
      category: "Capsule hợp tác",
      year: "2024",
      role: "Thiết kế · hợp tác Xưởng dệt Làng Vạn",
      summary: "Váy organza trong suốt tay phồng phủ ngoài lớp lưới dệt kim, may hoàn toàn từ vải tồn kho.",
      result: { value: "300", label: "sản phẩm bán hết trong 6 ngày" },
      tags: ["Organza", "Lưới dệt kim", "Vải tồn kho"],
      cover: "img/photo/look-tonhen.jpg",
      coverAlt: "Người mẫu mặc váy organza trong suốt tay phồng đi giữa hai hàng khán giả"
    },
    {
      title: "Áo Dài 2077",
      slug: "ao-dai-2077",
      category: "Áo dài đương đại",
      year: "2024",
      role: "Thiết kế & may mẫu",
      summary: "Áo dài trắng giữ dáng truyền thống, tà sau dài thêm 40 cm để trải trên bậc thềm như một vạt sáng.",
      result: { value: "Top 5", label: "Cuộc thi Áo dài Đương đại" },
      tags: ["Lụa tơ tằm", "Tà dài 40 cm"],
      cover: "img/photo/look-aodai.jpg",
      coverAlt: "Người mẫu mặc áo dài trắng ngồi trên bậc đá trước cánh cổng gỗ đỏ, tà áo trải dài"
    },
    {
      title: "Cô Dâu Sao",
      slug: "co-dau-sao",
      category: "Váy cưới đặt riêng",
      year: "2025",
      role: "May đo cao cấp",
      summary: "Váy cúp ngực bốn lớp organza xếp bèo, đính 1.200 hạt cườm như bầu trời đêm.",
      result: { value: "36", label: "váy cưới may đo trong năm" },
      tags: ["Organza xếp bèo", "Đính cườm tay"],
      cover: "img/photo/look-codau.jpg",
      coverAlt: "Người mẫu mặc váy dài cúp ngực đính cườm, xếp bèo, đứng dưới giàn đèn sân khấu"
    }
  ],

  shows: [
    { date: "06/2022", title: "Show tốt nghiệp", venue: "Học viện Thiết kế Lam Sơn", looks: "8 looks" },
    { date: "11/2024", title: "Áo Dài 2077", venue: "Lễ hội Mốt Phương Nam, TP.HCM", looks: "12 looks" },
    { date: "04/2025", title: "Sương Thép · AW25", venue: "Nhà máy dệt cũ, Nam Định", looks: "20 looks" },
    { date: "10/2026", title: "Quỹ Đạo · SS27", venue: "Tuần lễ Thời trang Sông Hồng", looks: "24 looks" }
  ],

  experience: [
    { company: "Atelier Ngân Hà", role: "Nhà sáng lập & thiết kế chính", period: "2023 – nay", location: "Hà Nội", summary: "Ba bộ sưu tập mỗi năm, may đo và váy cưới đặt riêng." },
    { company: "Nhà mốt Sương Sớm", role: "Thiết kế viên cao cấp", period: "2021 – 2023", location: "TP. Hồ Chí Minh", summary: "Phụ trách dòng dạ hội và hai mùa trình diễn." },
    { company: "Xưởng may đo Hàng Gai 18", role: "Thợ rập & may mẫu", period: "2018 – 2021", location: "Hà Nội", summary: "Cắt rập tay cho hơn 400 bộ vest và áo dài." }
  ],

  education: [
    { school: "Học viện Thiết kế Lam Sơn", degree: "Cử nhân Thiết kế thời trang", period: "2018 – 2022", note: "Tốt nghiệp loại Xuất sắc" }
  ],

  awards: [
    { title: "Nhà thiết kế trẻ của năm", issuer: "Giải Mốt Đương Đại", year: "2025" },
    { title: "Giải Chất liệu bền vững", issuer: "Tuần lễ Thời trang Sông Hồng", year: "2026" }
  ],

  testimonials: [
    { quote: "Váy cưới của Hà nhẹ như không mặc gì, vậy mà khách nào cũng hỏi may ở đâu.", name: "Chị Lan Phương", role: "Cô dâu, 12/2025" },
    { quote: "Hà đến buổi chụp với cả va li rập giấy, sửa từng nếp ly ngay tại phim trường.", name: "Anh Đỗ Khải", role: "Đạo diễn hình ảnh, tạp chí Mốt Bắc" },
    { quote: "Quỹ Đạo là show kín ghế nhất mùa của chúng tôi.", name: "Chị Mai Thảo", role: "Ban tổ chức Tuần lễ Thời trang Sông Hồng" }
  ],

  contact: {
    email: "nganha.atelier@example.com",
    phone: "0900 000 000",
    message: "Đặt lịch fitting riêng tại atelier, hoặc hẹn trao đổi cho show tiếp theo.",
    links: [
      { label: "Instagram", url: "#", handle: "@nganha.atelier" },
      { label: "Behance", url: "#", handle: "/nganha" },
      { label: "Lookbook PDF", url: "#" }
    ]
  }
};
