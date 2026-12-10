/* Nội dung demo: nhân vật, khách sạn, khách lưu trú đều hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Template "concierge" dùng schema chung (templates/SCHEMA.md). Template chỉ hiện:
   4 số liệu (móc chìa khoá), 5 ngôn ngữ, 3 kinh nghiệm (thẻ treo cửa), 2 hoạt động, 2 giải thưởng,
   3 dự án, 4 nhận xét của khách (dữ liệu có thể nhiều hơn).

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.accent      Phần tên in nghiêng màu đào, ví dụ "Ngân"                     (thiếu: chữ cuối của tên)
   profile.chips       3–5 chip có emoji dưới câu giới thiệu                          (thiếu: lấy từ skills)
   profile.badges      2–3 bong bóng nhỏ bay quanh chân dung                          (thiếu: ẩn)
   profile.greetings   Lời chào hiện trong bong bóng mỗi lần bấm chuông              (thiếu: lấy languages[].hello,
                       ["Xin chào!", "Hello!"]                                          rồi tới "Xin chào!")
   profile.avatarAlt   Ảnh thứ hai trong thẻ "Chào mừng" cuối trang                   (thiếu: dùng avatar)
   profile.facts       [{ icon, label, text }] 2 thẻ nhỏ mục tiêu / sự thật          (thiếu: ẩn)
   profile.keycard     Thẻ khoá phòng ở phần Giới thiệu, bấm để lật                   (thiếu: dựng từ name/role)
     .hotel            tên in trên thẻ (hư cấu)
     .room             "số phòng" in to, ví dụ "0719"
     .since            dòng "Hiệu lực" nhỏ
     .back             câu viết tay ở mặt sau thẻ

   languages           [{ code, name, level, dots (1–5), hello }] chip ngôn ngữ, không dùng cờ
                                                                                     (thiếu: ẩn hàng ngôn ngữ)
   shifts              Bảng phân ca tuần ở phần "Lịch ca"                             (thiếu: ẩn bảng, chỉ còn hoạt động)
     .note             dòng viết tay dưới bảng
     .days             [{ day: "T2", shift: "sang" | "chieu" | "dem" | "nghi", time? }] 7 ngày T2 → CN
                       Cột của hôm nay được đánh dấu tự động theo ngày trên máy người xem.

   projects[].emoji    biểu tượng sau tiêu đề                                         (thiếu: ẩn)
   testimonials[].stars  số sao 1–5                                                    (thiếu: 5)
   testimonials[].room   dòng nhỏ trên phiếu, ví dụ "Phòng 1204 · 03/2026"           (thiếu: ẩn)
   reviews             Tổng điểm hiện cạnh tiêu đề tường nhận xét: { score, count }  (thiếu: ẩn)

   contact.address     Nơi làm việc                                                   (thiếu: dùng profile.location)
   contact.hours       Giờ nhận lịch hẹn                                              (thiếu: ẩn dòng)
   contact.signoff     Lời chúc viết tay cạnh ảnh cuối trang                          (thiếu: ẩn)
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Lâm Khánh Ngân · Lễ tân & Guest Relations",
    description: "Lâm Khánh Ngân, lễ tân và guest relations bảy năm trong khách sạn bốn, năm sao: check-in nhanh, nói bốn ngoại ngữ, xử lý phàn nàn ngay trong ca."
  },

  profile: {
    name: "Lâm Khánh Ngân",
    shortName: "Khánh Ngân",
    accent: "Ngân",
    role: "Lễ tân & Guest Relations",
    tagline: "Lễ tân & Guest Relations. Mình nhớ tên khách từ lần đầu, nói bốn ngoại ngữ và giữ quầy luôn bình tĩnh, kể cả giờ cao điểm.",
    bio: [
      "Bảy năm đứng quầy dạy mình rằng khách nhớ cảm giác được chào đón lâu hơn nhớ căn phòng.",
      "Mình lo từ lúc xe vừa đỗ trước sảnh đến khi khách gửi lại thẻ phòng, kèm vài lời dặn quán ăn ngon gần đó.",
      "Có chuyện không vui, mình xử lý ngay trong ca thay vì để khách phải nhắc lần hai."
    ],
    location: "Đà Nẵng",
    availability: "Sẵn sàng cho vị trí Guest Relations Manager",
    avatar: "img/avatar.svg",
    avatarAlt: "img/avatar-wave.svg",
    cv: "#",
    chips: ["🛎️ Trưởng ca lễ tân", "🌏 4 ngoại ngữ", "💬 Chăm sóc khách VIP", "🔑 Thành thạo PMS"],
    badges: ["4,9★ từ khách lưu trú", "Check-in 3 phút ⏱", "VI · EN · JA · KO · FR"],
    greetings: ["Xin chào quý khách! 🙂", "Hello & welcome!", "Konnichiwa! 🙇‍♀️", "Annyeonghaseyo!", "Bonjour, bienvenue!"],
    keycard: {
      hotel: "Lưu Ly Hotel",
      room: "0719",
      since: "Hiệu lực từ 2019",
      back: "Nhặt được thẻ này? Gọi Ngân, mình mời bạn ly trà chiều ♡"
    },
    facts: [
      { icon: "🎯", label: "Mục tiêu 2027", text: "Dẫn dắt đội Guest Relations của một resort ven biển." },
      { icon: "📒", label: "Sự thật nhỏ", text: "Mình giữ một cuốn sổ tay ghi sở thích của khách quen." }
    ]
  },

  stats: [
    { value: "7", label: "năm đứng quầy" },
    { value: "4,9", label: "điểm đánh giá khách" },
    { value: "18k", label: "lượt check-in" },
    { value: "15'", label: "xử lý một phàn nàn" }
  ],

  languages: [
    { code: "VI", name: "Tiếng Việt", level: "Bản ngữ", dots: 5, hello: "Xin chào" },
    { code: "EN", name: "Tiếng Anh", level: "IELTS 7.5", dots: 5, hello: "Hello" },
    { code: "JA", name: "Tiếng Nhật", level: "JLPT N3", dots: 3, hello: "Konnichiwa" },
    { code: "KO", name: "Tiếng Hàn", level: "Giao tiếp", dots: 3, hello: "Annyeong" },
    { code: "FR", name: "Tiếng Pháp", level: "Cơ bản", dots: 2, hello: "Bonjour" }
  ],

  skills: [
    { group: "Quầy lễ tân", items: ["Check-in / check-out", "Hệ thống PMS", "Xử lý đặt phòng"] },
    { group: "Chăm sóc khách", items: ["Đón khách VIP", "Xử lý phàn nàn", "Tư vấn điểm đến"] }
  ],

  experience: [
    {
      company: "Lưu Ly Hotel",
      role: "Trưởng ca Guest Relations",
      period: "04/2023 – nay",
      location: "Đà Nẵng",
      summary: "Phụ trách đón khách VIP, đoàn Nhật – Hàn và một ca sáu bạn lễ tân.",
      highlights: ["Điểm hài lòng 4,9/5", "Đào tạo 11 lễ tân mới"],
      tags: ["VIP", "Đoàn khách"]
    },
    {
      company: "Khu nghỉ dưỡng Đồi Cát Vàng",
      role: "Lễ tân chính",
      period: "08/2020 – 03/2023",
      location: "Hội An",
      summary: "Check-in cho 140 phòng, xếp xe đưa đón và giải quyết yêu cầu đặc biệt.",
      highlights: ["Rút check-in còn 3 phút", "Nhân viên của quý ×3"],
      tags: ["Resort", "PMS"]
    },
    {
      company: "Khách sạn Mây Ngàn",
      role: "Nhân viên lễ tân",
      period: "06/2019 – 07/2020",
      location: "Huế",
      summary: "Đứng quầy ca xoay, trả lời tổng đài và hỗ trợ khách đặt tour trong thành phố.",
      tags: ["Tổng đài", "Tour"]
    }
  ],

  education: [
    { school: "Trường Cao đẳng Du lịch Sông Hàn", degree: "Quản trị khách sạn", period: "2016 – 2019", note: "Tốt nghiệp loại Giỏi" }
  ],

  shifts: {
    note: "Ca của mình đổi theo tuần, lịch hẹn nên đặt trước một ngày nhé.",
    days: [
      { day: "T2", shift: "sang", time: "06–14h" },
      { day: "T3", shift: "sang", time: "06–14h" },
      { day: "T4", shift: "chieu", time: "14–22h" },
      { day: "T5", shift: "chieu", time: "14–22h" },
      { day: "T6", shift: "dem", time: "22–06h" },
      { day: "T7", shift: "nghi" },
      { day: "CN", shift: "sang", time: "06–14h" }
    ]
  },

  activities: [
    { org: "Lớp tiếng Anh cho lễ tân trẻ", role: "Đứng lớp tối thứ Bảy", period: "2022 – nay" },
    { org: "Lễ hội pháo hoa thành phố", role: "Tình nguyện viên đón khách quốc tế", period: "2023, 2025" }
  ],

  awards: [
    { title: "Nhân viên xuất sắc của năm", issuer: "Lưu Ly Hotel", year: "2025" },
    { title: "Cuộc thi Lễ tân tài năng miền Trung", issuer: "Giải Nhì", year: "2022" }
  ],

  projects: [
    {
      title: "Check-in trong 3 phút",
      emoji: "⏱",
      slug: "check-in-3-phut",
      category: "Quy trình quầy",
      year: "2022",
      summary: "Gom giấy tờ, thẻ phòng và nước chào mừng lên một khay chuẩn bị sẵn trước khi khách tới.",
      result: { value: "−62%", label: "thời gian chờ ở sảnh" },
      cover: "img/proj-arrival.svg",
      steps: ["Bấm giờ 200 lượt", "Soạn khay đón khách", "Gửi form trước 1 ngày", "Tập cả đội 2 tuần"],
      link: "#"
    },
    {
      title: "Xử lý phàn nàn trong ca",
      emoji: "🤝",
      slug: "xu-ly-phan-nan",
      category: "Chăm sóc khách",
      year: "2024",
      summary: "Bốn bước nghe, xin lỗi, sửa và gọi lại, để không lời phàn nàn nào bị chuyển sang ca sau.",
      result: { value: "96%", label: "khách hài lòng sau khi xử lý" },
      cover: "img/proj-recovery.svg",
      steps: ["Viết kịch bản 4 bước", "Trao quyền tặng bù nhỏ", "Gọi lại sau 2 giờ"],
      link: "#"
    },
    {
      title: "Bản đồ ăn ngon quanh khách sạn",
      emoji: "🗺️",
      slug: "ban-do-an-ngon",
      category: "Trải nghiệm",
      year: "2025",
      summary: "Một tấm bản đồ gấp và mã QR với 24 quán địa phương mình tự đi thử, có ghi chú ba thứ tiếng.",
      result: { value: "1.200", label: "bản đồ khách mang về" },
      cover: "img/proj-guide.svg",
      steps: ["Đi thử 40 quán", "Chọn 24 quán ngon", "Dịch EN · JA · KO", "In bản gấp túi áo"],
      link: "#"
    }
  ],

  reviews: { score: "4,9", count: "2.300+ đánh giá" },

  testimonials: [
    { quote: "Chị Ngân nhớ con gái tôi dị ứng đậu phộng từ lần trước và dặn bếp trước khi chúng tôi kịp nói.", name: "Chị Thu Hà", role: "Khách quen từ Hà Nội", room: "Phòng 1204 · 03/2026", stars: 5 },
    { quote: "She found us a late-night pharmacy and called a taxi in two minutes. Calm, kind, perfect English.", name: "Mr. Daniel R.", role: "Khách từ Melbourne", room: "Phòng 0816 · 11/2025", stars: 5 },
    { quote: "Ngân-san giải thích lịch tàu bằng tiếng Nhật rất dễ hiểu, cả đoàn mười hai người không ai lạc.", name: "Bà Sato K.", role: "Trưởng đoàn từ Osaka", room: "Đoàn 12 khách · 08/2025", stars: 5 },
    { quote: "Phòng có trục trặc lúc nửa đêm, mười lăm phút sau chúng tôi đã có phòng mới và một bình trà nóng.", name: "Anh Minh Quân", role: "Khách công tác", room: "Phòng 0503 · 01/2026", stars: 5 }
  ],

  contact: {
    email: "khanhngan.frontdesk@example.com",
    phone: "0900 000 000",
    address: "Sơn Trà, Đà Nẵng",
    hours: "Nhận lịch hẹn 15:00 – 17:00 hằng ngày",
    message: "Bạn cần một người giữ quầy lễ tân ấm áp và chỉn chu? Ghé quầy của mình nhé, mình trả lời trong ngày.",
    signoff: "Chúc bạn một ngày thật dễ chịu!",
    links: [
      { label: "LinkedIn", url: "#", handle: "in/khanhngan-gr" },
      { label: "Facebook", url: "#", handle: "Quầy lễ tân của Ngân" }
    ]
  }
};
