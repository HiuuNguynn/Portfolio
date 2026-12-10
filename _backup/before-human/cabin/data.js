/* Nội dung demo, nhân vật và các hãng bay đều hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Template "cabin" dùng schema chung (templates/SCHEMA.md). Template chỉ hiện:
   4 số liệu, 6 kỹ năng (thẻ an toàn), 3 kinh nghiệm (thẻ hành lý), 4 chứng chỉ (huy hiệu cài áo),
   2 hoạt động, 3 dự án (màn hình sau ghế). Dữ liệu có thể nhiều hơn.

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.greeting   Dòng viết tay trên tên                       (thiếu: "Xin chào, mình là")
   profile.accent     Phần tên in nghiêng màu nhấn                  (thiếu: tên gọi cuối)
   profile.chips      3–5 chip có emoji dưới câu giới thiệu         (thiếu: lấy từ skills)
   profile.badges     2–3 bong bóng bay quanh chân dung              (thiếu: lấy từ stats)
   profile.avatar2    Chân dung thứ hai ở thẻ cảm ơn                 (thiếu: dùng avatar)

   goal               { label, title, note?, done?, total? }  Thẻ "đôi cánh kế tiếp" ở phần Giới thiệu,
                      done/total vẽ thành các chấm tiến độ          (thiếu: ẩn thẻ)
   languages          [{ name, level, hello? }]  Thẻ ngoại ngữ ở phần Giới thiệu (tối đa 4)  (thiếu: ẩn thẻ)

   skills[].items     Có thể là chuỗi hoặc { name, icon? }. icon là một trong:
                      exit, mask, vest, firstaid, tray, speak, care, crew
                      (thiếu: tự đoán theo từ khoá, rồi theo thứ tự)

   experience[].base  Mã sân bay căn cứ in lớn trên thẻ hành lý, ví dụ "SGN"  (thiếu: ẩn)
   awards[].icon      Emoji trên huy hiệu chứng chỉ                 (thiếu: 🎖️)
   activities[].icon  Emoji của hoạt động                           (thiếu: ✦)
   projects[].emoji   Emoji sau tiêu đề                             (thiếu: ẩn)
   contact.links[].icon  Emoji ở ô biểu tượng                       (thiếu: chữ cái đầu)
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
    accent: "Hoàng Yến",
    greeting: "Xin chào quý khách, mình là",
    role: "Tiếp viên hàng không · Khoang thương gia",
    tagline: "Sáu năm giữ cho từng chuyến bay an toàn, ấm áp và đúng giờ. Giờ mình sẵn sàng dẫn dắt cả một tổ bay.",
    bio: [
      "Mình là Yến, tiếp viên khoang thương gia ở TP. Hồ Chí Minh, đã bay hơn 6.800 giờ qua 27 sân bay.",
      "Điều mình giỏi nhất là nhận ra hành khách cần gì trước khi họ kịp bấm chuông, và giữ bình tĩnh cho cả khoang khi trời nhiều mây."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Sẵn sàng cho vị trí trưởng tiếp viên từ 2027",
    avatar: "img/avatar.svg",
    avatar2: "img/avatar-2.svg",
    cv: "#",
    chips: ["🛟 An toàn bay", "🥂 Khoang thương gia", "🗣️ 3 ngoại ngữ", "🧸 Khách đặc biệt"],
    badges: ["🕊️ 6.800 giờ bay", "⭐ 4,9/5 hài lòng", "🎖️ Đang học Purser"]
  },

  stats: [
    { value: "6.800", label: "giờ bay" },
    { value: "27", label: "sân bay đã đến" },
    { value: "4,9", label: "điểm hài lòng /5" },
    { value: "40", label: "tiếp viên đã kèm" }
  ],

  goal: {
    label: "Đôi cánh kế tiếp",
    title: "Trưởng tiếp viên · 2027",
    note: "Đã xong 3/4 học phần Purser",
    done: 3,
    total: 4
  },

  languages: [
    { name: "Tiếng Anh", level: "TOEIC 945", hello: "Hello" },
    { name: "Tiếng Nhật", level: "JLPT N3", hello: "Konnichiwa" },
    { name: "Tiếng Hàn", level: "TOPIK 2", hello: "Annyeong" }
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

  experience: [
    {
      company: "Mây Ngàn Air",
      base: "SGN",
      role: "Tiếp viên chính, khoang thương gia",
      period: "03/2023 – nay",
      location: "TP. Hồ Chí Minh",
      summary: "Phục vụ khoang thương gia trên các chặng đi Nhật, Hàn, Úc và kèm cặp tiếp viên mới.",
      highlights: ["Điểm hài lòng khoang 4,9/5", "Kèm 40 tiếp viên mới"]
    },
    {
      company: "Hải Âu Air",
      base: "DAD",
      role: "Tiếp viên khoang phổ thông",
      period: "06/2020 – 02/2023",
      location: "Đà Nẵng",
      summary: "Bay nội địa và khu vực, phụ trách cửa thoát hiểm phía sau và khách cần hỗ trợ.",
      highlights: ["2 lần sơ cứu thành công", "Nhân viên của quý III/2022"]
    },
    {
      company: "Khách sạn Vịnh Ngọc",
      base: "CXR",
      role: "Lễ tân & quan hệ khách hàng",
      period: "07/2018 – 05/2020",
      location: "Nha Trang",
      summary: "Đón khách quốc tế, xử lý yêu cầu đặc biệt và học cách mỉm cười thật lòng lúc 3 giờ sáng.",
      highlights: ["Đón hơn 9.000 lượt khách"]
    }
  ],

  education: [
    { school: "Trung tâm Huấn luyện Bay Mây Ngàn", degree: "Chứng chỉ tiếp viên hàng không", period: "2020" },
    { school: "Đại học Ngoại ngữ (hư cấu)", degree: "Cử nhân Ngôn ngữ Anh", period: "2014 – 2018" }
  ],

  awards: [
    { title: "An toàn bay định kỳ", issuer: "Trung tâm Huấn luyện Mây Ngàn", year: "2026", icon: "🛟" },
    { title: "Sơ cứu, CPR & AED", issuer: "Hội Sơ cứu Cộng đồng", year: "2025", icon: "❤️‍🩹" },
    { title: "Phục vụ hạng thương gia", issuer: "Học viện Dịch vụ Bay", year: "2024", icon: "🥂" },
    { title: "Hàng nguy hiểm (DG)", issuer: "Trung tâm Huấn luyện Mây Ngàn", year: "2025", icon: "📦" }
  ],

  activities: [
    {
      org: "Dự án \"Bé bay an toàn\"",
      role: "Tình nguyện viên dạy kỹ năng",
      period: "2022 – nay",
      icon: "🧒",
      highlights: ["Dạy kỹ năng an toàn cho 1.200 học sinh tiểu học"]
    },
    {
      org: "CLB Tiếng Nhật của tổ bay",
      role: "Người dẫn buổi luyện nói",
      period: "2023 – nay",
      icon: "🗾",
      highlights: ["Mỗi tháng 2 buổi, 25 tiếp viên tham gia"]
    }
  ],

  projects: [
    {
      title: "Thẻ giao tiếp cho khách khiếm thính",
      emoji: "🤟",
      slug: "the-giao-tiep",
      category: "Dịch vụ hoà nhập",
      year: "2025",
      summary: "Bộ 24 thẻ hình giúp khách khiếm thính gọi nước, chăn hay báo khó chịu mà không cần viết ra giấy.",
      result: { value: "4,9/5", label: "khách đánh giá" },
      steps: ["Hỏi 12 khách khiếm thính", "Vẽ 24 thẻ hình", "Thử trên 30 chuyến", "Đưa vào quy trình"],
      cover: "img/case-cards.svg"
    },
    {
      title: "Kèm cặp tiếp viên mới",
      emoji: "🧭",
      slug: "kem-cap",
      category: "Đào tạo",
      year: "2024",
      summary: "Chương trình 6 chuyến bay kèm cặp, có checklist cho từng chặng và buổi rút kinh nghiệm 10 phút.",
      result: { value: "−32%", label: "lỗi quy trình" },
      steps: ["Soạn checklist chặng", "Bay kèm 6 chuyến", "Rút kinh nghiệm ngắn", "Chấm điểm tự tin"],
      cover: "img/case-mentor.svg"
    },
    {
      title: "Túi quà cho bé bay một mình",
      emoji: "🧸",
      slug: "be-bay-mot-minh",
      category: "Trải nghiệm",
      year: "2026",
      summary: "Túi nhỏ có hộ chiếu đóng dấu, bút màu và thư tay để bé bay một mình thấy vui thay vì sợ.",
      result: { value: "98%", label: "phụ huynh hài lòng" },
      steps: ["Hỏi ý kiến phụ huynh", "Thiết kế hộ chiếu bé", "Thử trên chặng nội địa"],
      cover: "img/case-kids.svg"
    }
  ],

  contact: {
    email: "hoangyen@example.com",
    phone: "0900 000 000",
    message: "Nếu đội bay của bạn cần một người giữ nhịp bình tĩnh và ấm áp cho cả khoang, mình rất muốn nói chuyện.",
    links: [
      { label: "LinkedIn", url: "#", handle: "/in/hoangyen", icon: "💼" },
      { label: "Zalo", url: "#", handle: "0900 000 000", icon: "💬" }
    ]
  }
};
