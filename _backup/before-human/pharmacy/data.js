/* Nội dung demo, nhân vật và mọi tên đơn vị đều hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Template "pharmacy" dùng schema chung (templates/SCHEMA.md). Template chỉ hiện:
   4 số liệu, 7 ngăn hộp thuốc tuần, 3 kinh nghiệm, 2 hoạt động, 3 dự án (dữ liệu có thể nhiều hơn).

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.prefix      Danh xưng trước tên: "DS.", "BS.", "ĐD."                  (thiếu: không hiện)
   profile.accent      Phần tên in nghiêng màu tím, ví dụ "Ánh"                  (thiếu: chữ cuối của tên)
   profile.chips       3–5 chip có emoji dưới câu giới thiệu                       (thiếu: lấy từ skills)
   profile.badges      2–3 bong bóng nhỏ bay quanh ảnh chân dung                   (thiếu: ẩn)
   profile.avatarAlt   Ảnh thứ hai ở thẻ cảm ơn cuối trang                         (thiếu: dùng avatar)
   profile.label       Nhãn đơn thuốc dán trên lọ thuốc ở phần Giới thiệu         (thiếu: ẩn lọ thuốc)
     .no               số đơn in góc nhãn
     .rows             [{ k, v }] 2–4 dòng "Tên / Cách dùng / Số lượng"
     .note             dòng chữ viết tay cuối nhãn
   profile.facts       [{ icon, label, text }] 2 thẻ nhỏ mục tiêu / sự thật      (thiếu: ẩn)

   organiser           [{ day, emoji, title, note, kind? }] 7 ngăn hộp thuốc tuần (T2 → CN),
                       mở nắp ra là kỹ năng hoặc sự thật; kind: "fact" tô màu bạc hà
                                                                                  (thiếu: dựng từ skills)
   leaflet             Bìa tờ hướng dẫn gấp ở phần Dự án: { title, note }         (thiếu: chữ mặc định)

   projects[]          .emoji   biểu tượng sau tiêu đề                             (thiếu: ẩn)

   contact.address     Địa chỉ làm việc                                            (thiếu: ẩn dòng)
   contact.hours       Giờ tư vấn                                                  (thiếu: ẩn dòng)
   contact.signoff     Lời dặn viết tay cạnh ảnh cuối trang                        (thiếu: ẩn)
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "DS. Văn Ngọc Ánh · Dược sĩ lâm sàng",
    description: "DS. Văn Ngọc Ánh, dược sĩ lâm sàng sáu năm kinh nghiệm: rà soát đơn thuốc, tư vấn dùng thuốc cho người cao tuổi và đối chiếu thuốc khi ra viện."
  },

  profile: {
    prefix: "DS.",
    name: "Văn Ngọc Ánh",
    shortName: "Ngọc Ánh",
    accent: "Ánh",
    role: "Dược sĩ lâm sàng",
    tagline: "Dược sĩ lâm sàng. Mình rà từng đơn thuốc để người bệnh dùng đúng, đủ và hiểu vì sao mình uống.",
    bio: [
      "Mình học Dược năm năm, rồi chọn đứng giữa bác sĩ và người bệnh thay vì đứng sau quầy.",
      "Mỗi sáng mình đi buồng cùng ê-kíp, rà đơn, tính lại liều và ngồi xuống giải thích cho từng cô chú.",
      "Mình tin một lời dặn rõ ràng cũng quan trọng như một viên thuốc đúng."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Nhận tư vấn & đứng lớp ngoài giờ",
    avatar: "img/avatar.svg",
    avatarAlt: "img/avatar-tea.svg",
    cv: "#",
    chips: ["💊 Dược lâm sàng", "🧪 Tương tác thuốc", "👵 Người cao tuổi", "📋 Đối chiếu thuốc"],
    badges: ["Rà 12.000+ đơn ✨", "Tư vấn 1:1 💬", "Chứng chỉ hành nghề ✅"],
    label: {
      no: "Rx 0612",
      rows: [
        { k: "Tên", v: "DS. Văn Ngọc Ánh" },
        { k: "Chỉ định", v: "Đơn nhiều thuốc, người lớn tuổi, bệnh mạn tính" },
        { k: "Cách dùng", v: "Hỏi bất cứ khi nào còn băn khoăn" },
        { k: "Số lượng", v: "01 dược sĩ tận tâm" }
      ],
      note: "Không có tác dụng phụ ♡"
    },
    facts: [
      { icon: "🎯", label: "Mục tiêu 2027", text: "Hoàn thành chứng chỉ dược lâm sàng nâng cao về lão khoa." },
      { icon: "📖", label: "Sự thật nhỏ", text: "Mình đọc tờ hướng dẫn sử dụng kỹ như đọc truyện ngắn." }
    ]
  },

  stats: [
    { value: "6+", label: "năm hành nghề" },
    { value: "12k", label: "đơn thuốc đã rà" },
    { value: "1.400", label: "ca tư vấn 1:1" },
    { value: "−32%", label: "sai lệch khi ra viện" }
  ],

  organiser: [
    { day: "T2", emoji: "🔍", title: "Rà soát đơn", note: "Liều, đường dùng, trùng lặp" },
    { day: "T3", emoji: "🧪", title: "Tương tác thuốc", note: "Cảnh báo theo mức độ" },
    { day: "T4", emoji: "🫘", title: "Chỉnh liều theo thận", note: "Tính độ thanh thải" },
    { day: "T5", emoji: "💬", title: "Tư vấn người bệnh", note: "Dặn ngắn, hỏi lại để chắc" },
    { day: "T6", emoji: "📋", title: "Đối chiếu thuốc", note: "Khi nhập viện và ra viện" },
    { day: "T7", emoji: "🛎️", title: "Cảnh giác dược", note: "Ghi nhận phản ứng có hại" },
    { day: "CN", emoji: "🌿", title: "Ngày nghỉ", note: "Trồng sả, tía tô ngoài ban công", kind: "fact" }
  ],

  skills: [
    { group: "Chuyên môn", items: ["Rà soát đơn thuốc", "Tương tác thuốc", "Hiệu chỉnh liều", "Cảnh giác dược"] },
    { group: "Con người", items: ["Tư vấn người bệnh", "Đào tạo dược sĩ mới"] }
  ],

  experience: [
    {
      company: "Bệnh viện Đa khoa Hồng Lam",
      role: "Dược sĩ lâm sàng",
      period: "03/2023 – nay",
      location: "TP. Hồ Chí Minh",
      summary: "Đi buồng cùng khoa Nội tổng hợp, rà đơn hằng ngày và phụ trách đối chiếu thuốc khi ra viện.",
      highlights: ["Rà hơn 40 đơn mỗi ngày", "Đề xuất bảng tra tương tác cho khoa"],
      tags: ["Nội khoa", "Lão khoa"]
    },
    {
      company: "Chuỗi nhà thuốc Lá Tía",
      role: "Dược sĩ phụ trách chuyên môn",
      period: "06/2020 – 02/2023",
      location: "Quận 3, TP. HCM",
      summary: "Quản lý chuyên môn ba nhà thuốc, đào tạo nhân viên bán thuốc và mở góc tư vấn cho người cao tuổi.",
      highlights: ["Đào tạo 18 nhân viên", "Góc tư vấn miễn phí cuối tuần"],
      tags: ["Nhà thuốc", "Đào tạo"]
    },
    {
      company: "Khoa Dược, Bệnh viện Thanh Tâm",
      role: "Dược sĩ thực tập",
      period: "07/2019 – 05/2020",
      location: "Biên Hoà",
      summary: "Cấp phát thuốc nội trú, theo dõi phản ứng có hại và viết bản tin thuốc hằng tháng.",
      tags: ["Cấp phát", "Bản tin thuốc"]
    }
  ],

  education: [
    { school: "Trường Đại học Dược Sông Mây", degree: "Dược sĩ đại học", period: "2014 – 2019", note: "Tốt nghiệp loại Giỏi" }
  ],

  activities: [
    { org: "Câu lạc bộ Dược sĩ trẻ", role: "Người dẫn lớp \"Đọc đơn trong 5 phút\"", period: "2022 – nay" },
    { org: "Chương trình Tủ thuốc nhà mình", role: "Tình nguyện viên tư vấn ở phường", period: "2021 – nay" }
  ],

  projects: [
    {
      title: "Hộp nhắc thuốc cho ông bà",
      emoji: "👵",
      slug: "hop-nhac-thuoc",
      category: "Chăm sóc dược",
      year: "2025",
      summary: "Bộ lịch uống thuốc in chữ to kèm tin nhắn nhắc giờ cho người cao tuổi dùng từ năm loại thuốc trở lên.",
      result: { value: "−41%", label: "ca quên liều" },
      cover: "img/proj-reminder.svg",
      steps: ["Phỏng vấn 30 cô chú", "Gom liều theo bữa ăn", "In lịch chữ to", "Gọi lại sau 2 tuần"],
      link: "#"
    },
    {
      title: "Bảng tra tương tác tại khoa",
      emoji: "🧪",
      slug: "bang-tuong-tac",
      category: "An toàn thuốc",
      year: "2024",
      summary: "Một bảng màu một trang giúp bác sĩ và điều dưỡng tra nhanh các cặp thuốc hay gặp ở khoa Nội.",
      result: { value: "2 phút", label: "thay vì 9 phút tra" },
      cover: "img/proj-interaction.svg",
      steps: ["Lọc 60 cặp thuốc", "Xếp theo 3 mức", "Thử với 12 điều dưỡng", "Dán ở mọi xe thuốc"],
      link: "#"
    },
    {
      title: "Đối chiếu thuốc khi ra viện",
      emoji: "📋",
      slug: "doi-chieu-ra-vien",
      category: "Quy trình",
      year: "2023",
      summary: "Quy trình ba bước so đơn trước và sau nằm viện, để không ai về nhà với hai thuốc cùng tác dụng.",
      result: { value: "−32%", label: "sai lệch đơn thuốc" },
      cover: "img/proj-discharge.svg",
      steps: ["Lập mẫu đối chiếu", "Hỏi người nhà thuốc đang dùng", "Ký xác nhận với bác sĩ"],
      link: "#"
    }
  ],

  leaflet: {
    title: "Tờ hướng dẫn sử dụng",
    note: "Kéo xuống để mở từng nếp gấp"
  },

  contact: {
    email: "ngocanh.duocsi@example.com",
    phone: "0900 000 000",
    address: "Quận 3, TP. Hồ Chí Minh",
    hours: "Tối T3 & T5, 19:00 – 21:00",
    message: "Cần một dược sĩ rà đơn, tư vấn cho người nhà hay đứng lớp cho nhóm của bạn? Nhắn mình nhé, mình trả lời trong ngày.",
    signoff: "Nhớ uống đủ nước nha!",
    links: [
      { label: "LinkedIn", url: "#", handle: "in/ngocanh-duocsi" },
      { label: "Facebook", url: "#", handle: "Góc dược của Ánh" }
    ]
  }
};
