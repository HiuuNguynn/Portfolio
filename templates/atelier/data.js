/*
  atelier · data.js
  Toàn bộ nội dung của trang nằm ở đây (window.PORTFOLIO). Xem docs/SCHEMA.md.

  Trường riêng của mẫu "atelier" (đều tuỳ chọn, thiếu thì tự ẩn):
  - profile.tagline: câu mở đầu ở hero. Có thể chèn {chip} để đặt chip ảnh chân dung nhỏ giữa câu,
                     và bọc *chữ* để in nghiêng màu đất nung. Không có {chip} thì chip đứng sau từ thứ ba.
  - profile.photo:    ảnh chân dung thật (chip ở hero + ảnh lớn ở phần Giới thiệu).
                     Thiếu thì dùng profile.avatar, thiếu nữa thì hiện chữ cái đầu.
  - profile.photoAlt, profile.photoCaption: mô tả ảnh và chú thích nhỏ dưới ảnh (nơi chụp, năm).
  - profile.detail, profile.detailAlt: ảnh chi tiết nhỏ đặt chồng góc ảnh chân dung (bàn vẽ, mô hình...).
  - profile.scene:    { src, alt, caption } một ảnh ngang tràn viền trước phần Liên hệ.
  - stats[]:          tối đa 2 con số, hiện thành một câu chú thích dưới hero (không thành hàng số).
  - profile.studio:   tên xưởng/văn phòng hiện ra trên logo (mặc định dùng profile.name).
  - profile.coords:   dòng toạ độ nhỏ ở chân hero, ví dụ "10°47′N · 106°41′E".
  - services[]:       { title, text } dịch vụ, tối đa 4.
  - projects[].location, .area, .plan:  nơi xây, diện tích, và ảnh mặt bằng (plan) mở trong bảng dự án.
                     Thiếu plan thì bảng chỉ hiện cover; thiếu cover thì xem trước dùng plan.
  - projects[].cover: ẢNH THẬT của công trình (jpg). Năm cover đầu tiên ghép thành tờ ảnh liên hoạn ở hero.
  - projects[].coverAlt: mô tả ảnh cover. projects[].coverPos: điểm lấy nét khi cắt ảnh, ví dụ "50% 40%".

  Ảnh trong img/photo/ là ảnh demo từ Unsplash (xem img/photo/CREDITS.md);
  khách hàng thay bằng ảnh chân dung và ảnh công trình của chính mình.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Trương Hoài An · Kiến trúc sư nhà ở",
    description: "KTS Trương Hoài An thiết kế nhà phố, nhà vườn và cải tạo căn hộ: nhỏ, sáng, mát và vừa túi tiền gia chủ."
  },

  profile: {
    name: "Trương Hoài An",
    shortName: "Hoài An",
    studio: "Xưởng Hoài An",
    role: "Kiến trúc sư nhà ở",
    tagline: "Tôi {chip} vẽ những ngôi nhà nhỏ, *sáng và mát*, nơi cả nhà muốn về sớm hơn mỗi chiều.",
    bio: [
      "Mười hai năm qua tôi chỉ làm một việc: nhà để ở, từ căn phố 4 mét đến nhà vườn ngoại ô.",
      "Tôi bắt đầu bằng một buổi ngồi ăn cơm với gia chủ, rồi mới mở bản vẽ, để nắng, gió và thói quen của từng người dẫn đường cho mặt bằng."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Đang nhận 2 công trình mới, khởi công từ quý 2/2027.",
    photo: "img/photo/an-portrait.jpg",
    photoAlt: "Trương Hoài An khoanh tay đứng trong xưởng, sau lưng là kệ sách trắng",
    photoCaption: "Tại xưởng, Quận 3, 2026",
    detail: "img/photo/ban-ve.jpg",
    detailAlt: "Bản vẽ mặt bằng tầng hai trên bàn, bên cạnh bút chì kim và cục tẩy",
    scene: {
      src: "img/photo/pho-ha-noi.jpg",
      alt: "Một dãy nhà ống nhiều tầng, mỗi căn một màu, giăng dây điện phía trước",
      caption: "Nhà ống ở Hà Nội. Mỗi căn rộng chừng bốn mét, và tôi vẫn học từ cách người ta sống trong chúng."
    },
    coords: "10°47′N · 106°41′E",
    cv: "#"
  },

  stats: [
    { value: "12", label: "năm hành nghề" },
    { value: "46", label: "ngôi nhà đã bàn giao" }
  ],

  services: [
    { title: "Thiết kế nhà mới", text: "Từ khảo sát đất đến hồ sơ xin phép và bản vẽ thi công." },
    { title: "Cải tạo nhà phố, căn hộ", text: "Giữ kết cấu cũ, đổi cách ánh sáng và gió đi trong nhà." },
    { title: "Nội thất đồng bộ", text: "Đồ gỗ đóng sẵn, vật liệu và đèn được chọn cùng lúc với kiến trúc." },
    { title: "Giám sát tác giả", text: "Mỗi tuần một buổi ở công trường cho tới ngày dọn vào." }
  ],

  skills: [
    { group: "Công cụ", items: ["Revit", "AutoCAD", "SketchUp", "Enscape", "Rhino", "Vẽ tay"] }
  ],

  experience: [
    {
      company: "Xưởng Hoài An",
      role: "Kiến trúc sư chủ trì, sáng lập",
      period: "2019 – nay",
      location: "TP. Hồ Chí Minh",
      summary: "Xưởng 5 người chuyên nhà ở gia đình, mỗi năm nhận 6 đến 8 công trình."
    },
    {
      company: "Công ty Kiến trúc Lam Viên",
      role: "Kiến trúc sư chính",
      period: "2016 – 2019",
      location: "TP. Hồ Chí Minh",
      summary: "Phụ trách mảng nhà phố và biệt thự, 21 công trình hoàn thành."
    },
    {
      company: "Văn phòng Mộc Hiên",
      role: "Kiến trúc sư",
      period: "2013 – 2016",
      location: "Đà Nẵng",
      summary: "Nhà vườn và homestay vùng biển, học cách làm việc với vật liệu địa phương."
    }
  ],

  education: [
    { school: "Đại học Kiến trúc (giả định)", degree: "Kiến trúc sư, chuyên ngành Kiến trúc dân dụng", period: "2008 – 2013" }
  ],

  awards: [
    { title: "Công trình nhà ở tiêu biểu", issuer: "Giải thưởng Kiến trúc Trẻ (giả định)", year: "2025" },
    { title: "Giải Nhì, nhà ở tiết kiệm năng lượng", issuer: "Cuộc thi Nhà Xanh Phương Nam", year: "2023" },
    { title: "Top 10 nhà phố đẹp", issuer: "Tạp chí Nhà & Phố (giả định)", year: "2021" }
  ],

  projects: [
    {
      title: "Nhà Gạch Thở",
      slug: "nha-gach-tho",
      category: "Nhà phố",
      year: "2025",
      location: "Gò Vấp, TP.HCM",
      area: "4 × 20 m · 240 m² sàn",
      role: "Thiết kế & giám sát",
      summary: "Nhà ống ba tầng cho gia đình năm người, mặt tiền là một lớp gạch hoa gió tự làm mát.",
      problem: "Nhà hướng Tây, kẹp giữa hai nhà cao tầng, buổi chiều nóng tới mức phải đóng kín cửa.",
      idea: "Một lớp gạch thông gió lùi 1,2 m khỏi mặt tiền cùng một giếng trời giữa nhà tạo luồng gió xuyên suốt.",
      result: { value: "−3,5°C", label: "trong nhà so với ngoài trời lúc 14 giờ" },
      tags: ["Gạch thông gió", "Giếng trời", "Hướng Tây"],
      cover: "img/photo/nha-pho-go-vap.jpg",
      coverAlt: "Dãy nhà phố ba tầng ở Gò Vấp dưới nắng trưa, cây kiểng xếp trước hiên",
      coverPos: "45% 55%",
      plan: "img/plan-gach.svg",
      link: "#"
    },
    {
      title: "Nhà Hiên Xanh",
      slug: "nha-hien-xanh",
      category: "Cải tạo nhà cổ",
      year: "2024",
      location: "Bến Lức, Long An",
      area: "14 × 9 m · 126 m² sàn",
      role: "Thiết kế & giám sát",
      summary: "Căn nhà ngói ông bà xây năm 1938. Chúng tôi giữ mặt tiền, cửa lá sách xanh và lớp vôi cũ, làm lại bên trong để hai vợ chồng nghỉ hưu sống trọn một tầng.",
      problem: "Mái dột, nền thấp hơn mặt đường 30 cm, các con đã tính đập đi xây mới.",
      idea: "Nâng nền phía sau, thay kèo gỗ mục bằng thép mảnh, lợp lại ngói cũ và mở một sân trong để phòng giữa có nắng sớm.",
      result: { value: "80%", label: "ngói cũ được tháo xuống, rửa sạch và lợp lại" },
      tags: ["Nhà cổ", "Mái ngói", "Sân trong"],
      cover: "img/photo/nha-vuon-hien.jpg",
      coverAlt: "Mặt tiền nhà ngói cũ tường vàng, hai cánh cửa gỗ sơn xanh, bậc thềm phủ cỏ",
      coverPos: "50% 45%",
      plan: "img/plan-vuon.svg",
      link: "#"
    },
    {
      title: "Căn hộ 62 m² cho bốn người",
      slug: "can-ho-62",
      category: "Cải tạo căn hộ",
      year: "2024",
      location: "Thủ Đức, TP.HCM",
      area: "62 m² · 9 × 7 m",
      role: "Kiến trúc & nội thất",
      summary: "Cải tạo căn hộ hai phòng ngủ thành chỗ ở cho bốn người mà vẫn còn góc đọc sách.",
      problem: "Hai con lớn dần, căn hộ thiếu một phòng ngủ nhưng gia đình chưa muốn chuyển nhà.",
      idea: "Một khối tủ gỗ dài suốt tường gom hết đồ đạc; phía trên là gác ngủ cho con lớn, có thang gấp.",
      result: { value: "+1", label: "phòng ngủ trên cùng diện tích" },
      tags: ["Gác lửng", "Tủ âm tường", "Nội thất gỗ"],
      cover: "img/photo/can-ho-thu-duc.jpg",
      coverAlt: "Bếp căn hộ với tủ trắng kịch trần, tường gạch ô cờ và bàn ăn gỗ có ghế băng",
      coverPos: "60% 60%",
      plan: "img/plan-canho.svg",
      link: "#"
    },
    {
      title: "Nhà Ống Ba Thế Hệ",
      slug: "nha-ong-ba-the-he",
      category: "Nhà phố",
      year: "2023",
      location: "Hải Châu, Đà Nẵng",
      area: "5 × 18 m · 270 m² sàn",
      role: "Thiết kế & giám sát",
      summary: "Ông bà ở tầng trệt, bố mẹ và con ở trên, hai giếng trời nối cả nhà bằng ánh sáng và tiếng gọi nhau.",
      problem: "Ba thế hệ cần riêng tư nhưng không muốn mỗi tầng là một căn hộ khép kín.",
      idea: "Hai giếng trời lệch nhau cho phép nhìn xuyên tầng; phòng ông bà ở trệt, sát vườn sau.",
      result: { value: "2", label: "giếng trời, đèn ban ngày gần như không bật" },
      tags: ["Nhiều thế hệ", "Giếng trời", "Mặt cắt"],
      cover: "img/photo/gieng-troi.jpg",
      coverAlt: "Giếng trời trồng chuối cảnh, ban công lan can mảnh và cửa kính tầng trệt",
      coverPos: "40% 50%",
      plan: "img/plan-ong.svg",
      link: "#"
    },
    {
      title: "Homestay Đồi Thông",
      slug: "homestay-doi-thong",
      category: "Lưu trú nhỏ",
      year: "2022",
      location: "Đà Lạt, Lâm Đồng",
      area: "1.800 m² đất · 6 phòng",
      role: "Quy hoạch & thiết kế",
      summary: "Sáu căn nhà mái chữ A nhỏ men theo đường đồng mức trên một đồi cà phê bỏ hoang.",
      problem: "Khu đất dốc 18%, chủ đầu tư muốn nhiều phòng nhưng không muốn san phẳng đồi.",
      idea: "Chia nhỏ thành sáu căn đặt trên móng cột, mái dốc phủ vật liệu địa phương, nối bằng một lối mòn và một nhà chung dưới chân dốc.",
      result: { value: "92%", label: "công suất phòng năm đầu" },
      tags: ["Mái chữ A", "Đất dốc", "Trồng lại đồi"],
      cover: "img/photo/doi-thong.jpg",
      coverAlt: "Căn nhà mái chữ A tường trắng trên sườn đồi cỏ, cây con mới trồng quanh nhà",
      coverPos: "50% 40%",
      plan: "img/plan-doi.svg",
      link: "#"
    }
  ],

  testimonials: [
    {
      quote: "Chị An hỏi nhà tôi ăn tối mấy giờ, ai dậy sớm nhất. Giờ mới hiểu vì sao bếp lại đón nắng sáng đẹp như vậy.",
      name: "Anh Lê Minh Quân",
      role: "Gia chủ Nhà Gạch Thở"
    },
    {
      quote: "Bản vẽ rõ, dự toán sát. Công trình xong đúng hẹn, chênh chưa tới 4% so với ngân sách.",
      name: "Chị Hồ Thanh Vân",
      role: "Chủ đầu tư Homestay Đồi Thông"
    }
  ],

  contact: {
    email: "hoaian.studio@example.com",
    phone: "0900 000 000",
    message: "Bạn có một mảnh đất, hay một căn nhà cũ muốn sống khác đi? Kể tôi nghe trong một buổi cà phê.",
    links: [
      { label: "Behance", url: "#", handle: "@hoaian.studio" },
      { label: "Instagram", url: "#", handle: "@xuonghoaian" },
      { label: "LinkedIn", url: "#", handle: "truong-hoai-an" }
    ]
  }
};
