/* Nội dung demo, nhân vật và các hãng bay đều hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Ảnh trong img/photo/ là ảnh minh hoạ từ Unsplash (xem img/photo/CREDITS.md).
   Khi giao cho khách, thay bằng ảnh thật của chính họ: chân dung, nơi làm việc, ảnh dự án.

   Template "cabin" dùng schema chung (docs/SCHEMA.md). Template chỉ hiện:
   2 số liệu đầu (viết thành một câu dưới con số lớn), 6 kỹ năng (thẻ an toàn), 4 kinh nghiệm,
   5 chứng chỉ, 3 hoạt động, 3 dự án (màn hình sau ghế). Dữ liệu có thể nhiều hơn.
   Emoji trong dữ liệu cũ sẽ bị bỏ qua; template dùng icon SVG riêng.

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.photo         Chân dung chính, in thành ảnh lồng khung ở hero (tỉ lệ 4:5 đẹp nhất)
                         (thiếu: dùng profile.avatar, rồi tới chữ viết tắt tên)
   profile.photoAlt      Mô tả ảnh chân dung                            (thiếu: "Chân dung" + tên)
   profile.photoNote     Dòng viết tay trên nhãn ảnh                    (thiếu: ẩn)
   profile.photoCaption  Chú thích nhãn ảnh: nơi chụp, thời gian         (thiếu: ẩn nhãn nếu cả hai trống)
   profile.cover         Ảnh nền hero, ảnh ngang                        (thiếu: ảnh biển mây có sẵn)
   profile.coverMobile   Ảnh nền hero trên điện thoại, ảnh dọc          (thiếu: ảnh ô cửa sổ có sẵn, hoặc cover)
   profile.coverCaption  Chú thích nhỏ góc phải hero                    (thiếu: chú thích của ảnh có sẵn; "" để ẩn)
   profile.sky           Ảnh bầu trời trong các ô cửa sổ máy bay; giờ trong ngày được chỉnh màu theo cuộn
                         (thiếu: img/photo/sky-above-clouds.jpg)
   profile.statNote      Ghi chú sau câu số liệu, ví dụ "tính đến 11/2026"   (thiếu: ẩn)
   profile.aboutTitle, skillsNote, experienceTitle, projectsTitle   Đổi tiêu đề/câu dẫn mặc định

   experiencePhoto       { src, alt, caption, label? }  Ảnh nơi làm việc cạnh phần Hành trình (thiếu: ẩn)
   goal                  { label, title, note?, done?, total? }  Mục tiêu ở phần Giới thiệu   (thiếu: ẩn)
   languages             [{ name, level }]  Ngoại ngữ ở phần Giới thiệu (tối đa 4)             (thiếu: ẩn)
   skills[].items        Chuỗi hoặc { name, icon? }. icon là một trong:
                         exit, mask, vest, firstaid, tray, speak, care, crew   (thiếu: tự đoán theo từ khoá)
   experience[].base     Mã sân bay căn cứ, ví dụ "SGN"                  (thiếu: ẩn)
   projects[].cover      Ảnh trên màn hình sau ghế; coverAlt mô tả ảnh   (thiếu: hiện số thứ tự dự án)
   contact.title         Tiêu đề phần liên hệ                            (thiếu: "Hạ cánh rồi, mình trò chuyện nhé?")
   photoCredit           Dòng ghi nguồn ảnh ở chân trang                 (thiếu: "Ảnh minh hoạ: Unsplash"; "" để ẩn)
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Thạch Hoàng Yến · Tiếp viên hàng không",
    description: "Portfolio của Thạch Hoàng Yến, tiếp viên khoang thương gia sáu năm, đang trên đường trở thành trưởng tiếp viên."
  },

  profile: {
    name: "Thạch Hoàng Yến",
    shortName: "Yến",
    role: "Tiếp viên hàng không · Khoang thương gia",
    tagline: "Sáu năm trên các chặng đi Tokyo, Seoul và Sydney. Việc của mình là giữ khoang thương gia yên, đúng giờ, và không ai phải bấm chuông tới lần thứ hai.",
    bio: [
      "Mình là Yến, tiếp viên khoang thương gia ở TP. Hồ Chí Minh. Mình vào nghề năm 2020, sau hai năm làm lễ tân ở Nha Trang, nơi mình học cách mỉm cười thật lòng lúc ba giờ sáng.",
      "Điều mình làm tốt nhất là đọc được hành khách cần gì trước khi họ kịp nói ra, và giữ giọng bình thường khi máy bay rung qua vùng mây dày trên biển Đông."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Sẵn sàng cho vị trí trưởng tiếp viên từ tháng 3/2027.",
    photo: "img/photo/yen-portrait.jpg",
    photoAlt: "Chân dung Thạch Hoàng Yến trong đồng phục tiếp viên, đeo kính, mỉm cười, ngồi ở hàng ghế xanh trong khoang tập",
    photoNote: "ảnh hồ sơ, 10/2026",
    photoCaption: "Khoang tập của trung tâm huấn luyện, Tân Bình",
    sky: "img/photo/sky-above-clouds.jpg",
    statNote: "tính đến tháng 11/2026",
    cv: "#"
  },

  stats: [
    { value: "6.800", label: "giờ bay" },
    { value: "27", label: "sân bay" },
    { value: "4,9", label: "điểm hài lòng /5" },
    { value: "40", label: "tiếp viên đã kèm" }
  ],

  goal: {
    label: "Đôi cánh kế tiếp",
    title: "Trưởng tiếp viên, năm 2027",
    note: "Đã xong 3/4 học phần Purser, còn phần quản lý tổ bay.",
    done: 3,
    total: 4
  },

  languages: [
    { name: "Tiếng Anh", level: "TOEIC 945" },
    { name: "Tiếng Nhật", level: "JLPT N3" },
    { name: "Tiếng Hàn", level: "TOPIK 2" }
  ],

  skills: [
    { group: "An toàn", items: [
      { name: "Thoát hiểm & sơ tán", icon: "exit" },
      { name: "Sơ cứu, CPR & AED", icon: "firstaid" }
    ] },
    { group: "Phục vụ", items: [
      { name: "Phục vụ hạng thương gia", icon: "tray" },
      { name: "Giao tiếp đa ngôn ngữ", icon: "speak" }
    ] },
    { group: "Con người", items: [
      { name: "Chăm sóc khách đặc biệt", icon: "care" },
      { name: "Điều phối tổ bay (CRM)", icon: "crew" }
    ] },
    { group: "Khác", items: ["Pha chế đồ uống", "Xử lý khiếu nại"] }
  ],

  experiencePhoto: {
    src: "img/photo/tarmac-tan-son-nhat.jpg",
    alt: "Sân đỗ máy bay buổi trưa: một nhân viên mặt đất đội nón dắt xe đạp cạnh xe kéo màu vàng, phía xa là một chiếc máy bay",
    label: "Tân Sơn Nhất",
    caption: "Sân đỗ lúc 11 giờ trưa. Mọi ca bay của mình bắt đầu từ đây, cách nhà hai mươi phút xe máy."
  },

  experience: [
    {
      company: "Mây Ngàn Air",
      base: "SGN",
      role: "Tiếp viên chính, khoang thương gia",
      period: "03/2023 – nay",
      location: "TP. Hồ Chí Minh",
      summary: "Phục vụ khoang thương gia trên các chặng đi Nhật, Hàn, Úc. Từ 2024 mình kèm cặp tiếp viên mới trong sáu chuyến đầu tiên của họ.",
      highlights: ["Điểm hài lòng khoang 4,9/5 trong năm 2025", "Kèm 40 tiếp viên mới, chưa ai phải bay lại chặng kiểm tra"]
    },
    {
      company: "Hải Âu Air",
      base: "DAD",
      role: "Tiếp viên khoang phổ thông",
      period: "06/2020 – 02/2023",
      location: "Đà Nẵng",
      summary: "Bay nội địa và khu vực, phụ trách cửa thoát hiểm phía sau và hành khách cần hỗ trợ.",
      highlights: ["Hai lần sơ cứu thành công trên chặng DAD–HAN", "Nhân viên của quý III/2022"]
    },
    {
      company: "Khách sạn Vịnh Ngọc",
      base: "CXR",
      role: "Lễ tân & quan hệ khách hàng",
      period: "07/2018 – 05/2020",
      location: "Nha Trang",
      summary: "Đón khách quốc tế ca đêm, xử lý yêu cầu đặc biệt, và lần đầu dùng tiếng Nhật với khách thật.",
      highlights: ["Đón hơn 9.000 lượt khách trong hai năm"]
    }
  ],

  education: [
    { school: "Trung tâm Huấn luyện Bay Mây Ngàn", degree: "Chứng chỉ tiếp viên hàng không", period: "2020" },
    { school: "Đại học Ngoại ngữ (hư cấu)", degree: "Cử nhân Ngôn ngữ Anh", period: "2014 – 2018" }
  ],

  awards: [
    { title: "An toàn bay định kỳ", issuer: "Trung tâm Huấn luyện Mây Ngàn", year: "2026" },
    { title: "Sơ cứu, CPR & AED", issuer: "Hội Sơ cứu Cộng đồng", year: "2025" },
    { title: "Hàng nguy hiểm (DG)", issuer: "Trung tâm Huấn luyện Mây Ngàn", year: "2025" },
    { title: "Phục vụ hạng thương gia", issuer: "Học viện Dịch vụ Bay", year: "2024" }
  ],

  activities: [
    {
      org: "Dự án \"Bé bay an toàn\"",
      role: "Tình nguyện viên dạy kỹ năng",
      period: "2022 – nay",
      highlights: ["Dạy cách thắt dây an toàn và đọc thẻ thoát hiểm cho 1.200 học sinh tiểu học ở Quận 8 và Thủ Đức."]
    },
    {
      org: "CLB Tiếng Nhật của tổ bay",
      role: "Người dẫn buổi luyện nói",
      period: "2023 – nay",
      highlights: ["Hai buổi mỗi tháng ở phòng nghỉ tổ bay, thường có khoảng 25 người."]
    }
  ],

  projects: [
    {
      title: "Thẻ giao tiếp cho khách khiếm thính",
      slug: "the-giao-tiep",
      category: "Dịch vụ hoà nhập",
      year: "2025",
      summary: "Bộ 24 thẻ hình giúp khách khiếm thính gọi nước, xin chăn hay báo khó chịu mà không phải viết ra giấy giữa lúc khoang tối đèn.",
      result: { value: "4,9/5", label: "điểm khách khiếm thính chấm sau 30 chuyến thử" },
      steps: ["Hỏi 12 khách khiếm thính", "Vẽ 24 thẻ hình", "Thử trên 30 chuyến", "Đưa vào quy trình"],
      cover: "img/photo/cabin-passengers.jpg",
      coverAlt: "Khoang phổ thông nhìn từ cuối máy bay, hành khách ngồi kín các hàng ghế có màn hình sau lưng"
    },
    {
      title: "Kèm cặp tiếp viên mới",
      slug: "kem-cap",
      category: "Đào tạo",
      year: "2024",
      summary: "Chương trình sáu chuyến bay kèm cặp, có checklist cho từng chặng và buổi rút kinh nghiệm mười phút ngay sau khi hạ cánh.",
      result: { value: "−32%", label: "lỗi quy trình trong ba tháng đầu" },
      steps: ["Soạn checklist chặng", "Bay kèm 6 chuyến", "Rút kinh nghiệm ngắn", "Chấm điểm tự tin"],
      cover: "img/photo/crew-aisle.jpg",
      coverAlt: "Một nữ tiếp viên đeo khẩu trang và khăn quàng cổ, cúi xuống kiểm tra hàng ghế trong lối đi"
    },
    {
      title: "Túi quà cho bé bay một mình",
      slug: "be-bay-mot-minh",
      category: "Trải nghiệm",
      year: "2026",
      summary: "Túi nhỏ có hộ chiếu đóng dấu, bút màu và thư tay của tổ bay, để bé bay một mình thấy vui thay vì sợ.",
      result: { value: "98%", label: "phụ huynh hài lòng" },
      steps: ["Hỏi ý kiến phụ huynh", "Thiết kế hộ chiếu bé", "Thử trên chặng nội địa"],
      cover: "img/photo/cabin-aisle.jpg",
      coverAlt: "Lối đi giữa khoang máy bay sáng đèn, hai bên là hàng ghế có hành khách"
    }
  ],

  contact: {
    email: "hoangyen@example.com",
    phone: "0900 000 000",
    message: "Nếu tổ bay của bạn cần một người giữ nhịp bình tĩnh cho cả khoang, mình rất muốn được nói chuyện. Mình trả lời email trong ngày, trừ hôm bay chặng dài.",
    links: [
      { label: "LinkedIn", url: "#", handle: "/in/hoangyen" },
      { label: "Zalo", url: "#", handle: "0900 000 000" }
    ]
  }
};
