/* Nội dung demo: nhân vật, phòng khám và mọi ca điều trị đều hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Template "smile" dùng schema chung (templates/SCHEMA.md). Template chỉ hiện:
   4 số liệu, 6 kỹ năng (in trên tuýp kem), 3 kinh nghiệm, 4 bước hành trình, 3 ca trước/sau.
   Các trường education, activities, awards, testimonials không hiện ở template này.

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.prefix      Danh xưng trước tên: "BS.", "ThS. BS."                     (thiếu: không hiện)
   profile.accent      Phần tên in nghiêng màu xanh, ví dụ "Tú"                  (thiếu: chữ cuối của tên)
   profile.chips       3–5 chip có emoji dưới câu giới thiệu                       (thiếu: lấy từ skills)
   profile.badges      2–3 bong bóng nhỏ bay quanh ảnh chân dung                   (thiếu: ẩn)
   profile.avatarAlt   Ảnh thứ hai trên cuống phiếu hẹn cuối trang               (thiếu: dùng avatar)
   profile.facts       [{ icon, label, text }] 2 thẻ nhỏ mục tiêu / sự thật      (thiếu: ẩn)
   profile.tube        Tuýp kem đánh răng ở phần Giới thiệu: { brand, note }      (thiếu: tên ngắn + chữ mặc định;
                       kỹ năng in thành "thành phần" trên nhãn; không có skills thì ẩn tuýp)

   journey             [{ emoji, title, time, text }] các bước điều trị, nên là 4 bước
                       (khám → lấy dấu → niềng → tháo niềng). Hình hàm răng bên cạnh
                       tự chuyển trạng thái theo bước đang đọc.                    (thiếu: ẩn cả phần)

   projects[]          .emoji   biểu tượng trước tên ca                            (thiếu: ẩn)
                       .before / .after  ảnh trước / sau cho thanh kéo so sánh    (thiếu: images[0] / images[1];
                                                                                   chỉ có một ảnh thì hiện ảnh tĩnh)
                       .short   nhãn ngắn trên nút chọn ca                         (thiếu: category)

   contact.address     Địa chỉ phòng khám                                          (thiếu: ẩn dòng)
   contact.hours       Giờ làm việc                                                (thiếu: ẩn dòng)
   contact.slots       ["T3 · 09:30", …] 2–4 khung giờ gợi ý trên phiếu hẹn       (thiếu: ẩn phần chọn giờ)
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "BS. Lục Thanh Tú · Nha sĩ thẩm mỹ & chỉnh nha",
    description: "Portfolio của BS. Lục Thanh Tú, nha sĩ thẩm mỹ và chỉnh nha tại TP. Hồ Chí Minh: hành trình niềng răng, các ca trước/sau và lịch hẹn tư vấn."
  },

  profile: {
    prefix: "BS.",
    name: "Lục Thanh Tú",
    shortName: "Tú",
    accent: "Tú",
    role: "Nha sĩ thẩm mỹ & chỉnh nha",
    tagline: "Nha sĩ thẩm mỹ & chỉnh nha, giúp bạn có nụ cười đều, khoẻ và tự nhiên, nhẹ nhàng ngay từ buổi khám đầu tiên.",
    bio: [
      "Mình là Tú, nha sĩ ở TP. Hồ Chí Minh, tập trung vào chỉnh nha và thẩm mỹ nụ cười.",
      "Mình tin nụ cười đẹp trước hết phải khoẻ, nên luôn giải thích kỹ, đưa vài phương án và không ép bạn điều trị.",
      "Cuối tuần, mình hay cùng nhóm bạn đi khám răng miễn phí cho các em ở trường tiểu học vùng ven."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Nhận lịch tư vấn thứ 2 – thứ 7",
    avatar: "img/avatar.svg",
    avatarAlt: "img/avatar-happy.svg",
    chips: ["🦷 Chỉnh nha", "😁 Niềng trong suốt", "✨ Dán sứ veneer", "🧸 Nha khoa trẻ em"],
    badges: ["Khám kỹ, không vội 💙", "Quét 3D, khỏi lấy dấu ✨", "Chỉnh nha 8 năm 🦷"],
    facts: [
      { icon: "🎯", label: "Mục tiêu 2027", text: "Hoàn thành khoá nâng cao về chỉnh nha khay trong suốt." },
      { icon: "🪥", label: "Câu mình hay dặn", text: "Chải răng đủ 2 phút, tối nào cũng nhớ dùng chỉ nha khoa." }
    ],
    tube: { brand: "Tú Smile", note: "Cười tươi mỗi ngày" }
  },

  stats: [
    { value: "8+", label: "năm làm nha khoa" },
    { value: "1.200+", label: "ca chỉnh nha, thẩm mỹ" },
    { value: "4,9", label: "điểm hài lòng" },
    { value: "300", label: "em nhỏ khám miễn phí" }
  ],

  skills: [
    { group: "Chỉnh nha", items: ["Niềng mắc cài", "Khay trong suốt", "Chỉnh nha trẻ em"] },
    { group: "Thẩm mỹ", items: ["Dán sứ veneer", "Tẩy trắng", "Thiết kế nụ cười số"] },
    { group: "Khác", items: ["Quét 3D trong miệng", "Tư vấn cho người sợ nha"] }
  ],

  experience: [
    {
      company: "Nha khoa Mây Trắng",
      role: "Bác sĩ chỉnh nha chính",
      period: "2022 – nay",
      location: "Quận 3, TP. HCM",
      summary: "Phụ trách các ca khay trong suốt và thiết kế nụ cười số; xây quy trình tư vấn 3 bước cho khách sợ nha.",
      tags: ["Khay trong suốt", "Quét 3D"]
    },
    {
      company: "Phòng khám Răng Hàm Mặt Hoa Sứ",
      role: "Bác sĩ răng hàm mặt",
      period: "2019 – 2022",
      location: "Đà Nẵng",
      summary: "Điều trị tổng quát và niềng mắc cài; mở góc khám vui cho trẻ em với ghế hình cá voi.",
      tags: ["Niềng mắc cài", "Trẻ em"]
    },
    {
      company: "Bệnh viện Đa khoa Ánh Dương",
      role: "Bác sĩ nội trú, khoa RHM",
      period: "2017 – 2019",
      location: "Cần Thơ",
      summary: "Trực khoa răng hàm mặt, hỗ trợ phẫu thuật nhỏ và học chỉnh nha từ các bác sĩ đi trước.",
      tags: ["Nội trú", "Phẫu thuật nhỏ"]
    },
    {
      company: "Nha khoa Cầu Vồng",
      role: "Thực tập sinh",
      period: "2016 – 2017",
      location: "TP. HCM",
      summary: "Phụ tá ghế khám, chụp phim và hướng dẫn chăm sóc răng tại nhà."
    }
  ],

  education: [
    { school: "Trường Đại học Y khoa Phương Nam (hư cấu)", degree: "Bác sĩ Răng Hàm Mặt", period: "2011 – 2017" },
    { school: "Viện Chỉnh nha Sao Mai (hư cấu)", degree: "Chứng chỉ chỉnh nha lâm sàng", period: "2020" }
  ],

  journey: [
    { emoji: "🔍", title: "Khám & tư vấn", time: "Buổi đầu · khoảng 45 phút",
      text: "Chụp phim, xem khớp cắn và nghe bạn muốn gì. Mình nói rõ các phương án, không ép làm ngay." },
    { emoji: "🦷", title: "Lấy dấu răng", time: "Quét 3D · khoảng 10 phút",
      text: "Quét 3D trong miệng thay cho khay cao su. Bạn xem mô phỏng răng sau điều trị, chỉ để tham khảo." },
    { emoji: "😁", title: "Niềng răng", time: "Thường 12 – 20 tháng",
      text: "Gắn mắc cài hoặc đeo khay trong suốt, tái khám 4 – 6 tuần một lần. Mỗi lần mình chụp ảnh để bạn thấy răng đi." },
    { emoji: "✨", title: "Tháo niềng", time: "Rồi đeo hàm duy trì",
      text: "Tháo niềng, đeo hàm duy trì để răng giữ chỗ. Kết quả tuỳ cơ địa và việc đeo duy trì đều đặn." }
  ],

  projects: [
    {
      title: "Khay trong suốt cho răng chen chúc",
      slug: "chen-chuc",
      category: "Chỉnh nha",
      short: "Răng chen chúc",
      emoji: "😁",
      year: "2025",
      summary: "Chị khách 28 tuổi ngại cười vì răng cửa chen chúc, muốn niềng mà vẫn đi làm, đi gặp khách bình thường.",
      result: { value: "14 tháng", label: "tháo khay đúng hẹn" },
      steps: ["Quét 3D, mô phỏng", "22 bộ khay trong suốt", "Tái khám 6 tuần/lần", "Hàm duy trì ban đêm"],
      before: "img/case1-before.svg",
      after: "img/case1-after.svg",
      link: "#"
    },
    {
      title: "Đóng khe thưa răng cửa",
      slug: "khe-thua",
      category: "Thẩm mỹ",
      short: "Khe thưa, mẻ răng",
      emoji: "🦷",
      year: "2025",
      summary: "Bạn sinh viên có khe thưa giữa hai răng cửa và một góc răng mẻ, muốn sửa mà giữ răng thật nhiều nhất.",
      result: { value: "2 buổi", label: "trám thẩm mỹ, không mài" },
      steps: ["Chụp ảnh, đo khe", "Thử mẫu sáp", "Trám composite", "Dặn chăm sóc"],
      before: "img/case2-before.svg",
      after: "img/case2-after.svg",
      link: "#"
    },
    {
      title: "Cạo vôi và làm trắng",
      slug: "lam-trang",
      category: "Làm trắng",
      short: "Răng ố vàng",
      emoji: "🪥",
      year: "2026",
      summary: "Chú tài xế 52 tuổi có nhiều vôi răng và răng ố vì cà phê, muốn cười tự tin hơn trong đám cưới con gái.",
      result: { value: "+4 tông", label: "sáng hơn bảng màu" },
      steps: ["Cạo vôi, đánh bóng", "Tẩy trắng tại ghế", "Máng tẩy tại nhà", "Hẹn kiểm tra 6 tháng"],
      before: "img/case3-before.svg",
      after: "img/case3-after.svg",
      link: "#"
    }
  ],

  contact: {
    email: "bs.thanhtu@example.com",
    phone: "0900 000 000",
    message: "Có điều gì làm bạn ngại cười? Đặt một buổi khám, mình cùng xem thật kỹ nhé.",
    address: "Nha khoa Mây Trắng, Quận 3, TP. HCM",
    hours: "Thứ 2 – thứ 7 · 8:00 – 19:00",
    slots: ["Thứ 3 · 09:30", "Thứ 5 · 14:00", "Thứ 7 · 10:00"],
    links: [
      { label: "Zalo", url: "#", handle: "0900 000 000" },
      { label: "Facebook", url: "#", handle: "Nha sĩ Tú" }
    ]
  }
};
