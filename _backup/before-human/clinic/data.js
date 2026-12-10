/* Nội dung demo, nhân vật hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Template "clinic" dùng schema chung (templates/SCHEMA.md). Template chỉ hiện:
   4 số liệu, 6 kỹ năng, 3 kinh nghiệm, 3 dự án, 4 chủ đề tờ dặn dò (dữ liệu có thể nhiều hơn).

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   meta.updated        Ngày cập nhật in trên thẻ hồ sơ                         (thiếu: ẩn)
   profile.prefix      Danh xưng trước tên: "BS.", "DS.", "ĐD."                 (thiếu: không hiện)
   profile.accent      Phần tên in nghiêng màu nhấn, ví dụ "Thảo Vy"             (thiếu: tên gọi cuối)
   profile.chips       3–5 chip có emoji dưới câu giới thiệu                     (thiếu: lấy từ skills)
   profile.record      [{ label, value }] 2–3 dòng trên thẻ hồ sơ ở đầu trang    (thiếu: ẩn)
   profile.verified    ["…"] bong bóng "đã xác minh" bay quanh ảnh               (thiếu: dùng awards[0])
   profile.citeName    Tên viết tắt trong trích dẫn, được in đậm                 (thiếu: không in đậm)

   credentials         [{ title, issuer, year, id?, verified? }]  Thẻ chứng chỉ có con dấu
                       xác minh ở phần Giới thiệu (hiện 1 thẻ + số chứng chỉ còn lại)  (thiếu: ẩn)

   projects[]          .emoji   biểu tượng sau tiêu đề                               (thiếu: ẩn)
                       .authors, .journal, .doi   dự án nghiên cứu hiện dạng trích dẫn
                                với chip DOI bấm để chép                               (thiếu: ẩn)

   healthTopics        [{ title, age?, summary, image?, points: ["…"] }]
                       "Đơn dặn dò" cho phụ huynh, hiện như một xấp giấy kê đơn      (thiếu: ẩn mục)

   booking             Phiếu hẹn khám (chỉ trình bày, bấm gửi sẽ mở email)          (thiếu: ẩn phiếu)
     .modes            [{ label, note? }]
     .weekdays         ngày làm việc, 0 = Chủ nhật … 6 = Thứ Bảy
     .daysAhead        số ngày hiển thị (mặc định 6)
     .slots            [{ label, times: ["18:00", …] }]
     .note             lời nhắc nhỏ dưới phiếu

   contact.address, contact.hours   Địa chỉ và giờ khám                             (thiếu: ẩn dòng)
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "BS. Nguyễn Thảo Vy – Bác sĩ Nhi khoa",
    description: "BS. Nguyễn Thảo Vy, bác sĩ Nhi khoa với sáu năm tại bệnh viện nhi thành phố, nghiên cứu hô hấp nhi và truyền thông sức khoẻ cho phụ huynh.",
    updated: "12/2026"
  },

  profile: {
    prefix: "BS.",
    name: "Nguyễn Thảo Vy",
    shortName: "Thảo Vy",
    accent: "Thảo Vy",
    citeName: "Nguyễn T. V.",
    role: "Bác sĩ Nhi khoa",
    tagline: "Bác sĩ Nhi khoa chuyên hô hấp, khám kỹ cho bé và giải thích thật dễ hiểu để bố mẹ yên tâm chăm con ở nhà.",
    bio: [
      "Mình học Y Dược sáu năm, nội trú Nhi ba năm, rồi gắn bó với Bệnh viện Nhi Hoà Bình từ khoa Cấp cứu đến khoa Hô hấp. Câu mình nghe nhiều nhất là \"Bác sĩ ơi, về nhà em phải làm gì?\", nên ngoài giờ khám mình viết tài liệu và đứng lớp cho cô giáo mầm non. Mình tin một gia đình được giải thích kỹ sẽ ít phải chạy vào cấp cứu lúc nửa đêm."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Đang nhận lịch tư vấn",
    avatar: "img/avatar.svg",
    cv: "#",
    chips: ["🫁 Hô hấp nhi", "🚑 Cấp cứu nhi", "🩺 Khám ngoài giờ", "📚 Giáo dục sức khoẻ"],
    record: [
      { label: "Số CCHN", value: "004512/HCM-CCHN" },
      { label: "Nơi công tác", value: "Bệnh viện Nhi Hoà Bình" }
    ],
    verified: [
      "✅ CCHN đã xác minh",
      "🏅 Bác sĩ trẻ tiêu biểu 2025",
      "🫶 Hội viên Hội Nhi khoa"
    ]
  },

  stats: [
    { value: "4.800+", label: "lượt khám mỗi năm" },
    { value: "62", label: "buổi truyền thông" },
    { value: "9", label: "bài báo khoa học" },
    { value: "6", label: "năm ở bệnh viện" }
  ],

  skills: [
    { group: "Chuyên môn", items: ["Hen và khò khè", "Viêm tiểu phế quản", "Cấp cứu nhi", "Siêu âm phổi", "Tư vấn phụ huynh", "Đào tạo sơ cứu"] }
  ],

  experience: [
    {
      company: "Bệnh viện Nhi Hoà Bình",
      role: "Bác sĩ điều trị, khoa Hô hấp",
      period: "09/2022 – nay",
      location: "TP. Hồ Chí Minh",
      summary: "Điều trị trẻ mắc bệnh hô hấp và phụ trách phòng khám hen trẻ em.",
      highlights: ["Phiếu theo dõi hen tại nhà cho hơn 600 trẻ"]
    },
    {
      company: "Phòng khám Nhi Mầm Xanh",
      role: "Bác sĩ khám ngoài giờ",
      period: "03/2023 – nay",
      location: "Quận 7",
      summary: "Khám buổi tối, tư vấn dinh dưỡng và tiêm chủng cho trẻ dưới 6 tuổi.",
      highlights: ["Mở gói tư vấn trực tuyến 20 phút"]
    },
    {
      company: "Bệnh viện Nhi Hoà Bình",
      role: "Bác sĩ khoa Cấp cứu",
      period: "10/2020 – 08/2022",
      location: "TP. Hồ Chí Minh",
      summary: "Trực cấp cứu nhi, phân loại và xử trí ban đầu trẻ bệnh nặng.",
      highlights: ["Đội phản ứng nhanh hai mùa sốt xuất huyết"]
    }
  ],

  education: [
    { school: "Đại học Y Dược TP. Hồ Chí Minh", degree: "Bác sĩ Nội trú Nhi khoa", period: "2017 – 2020", note: "Sau 6 năm Bác sĩ Đa khoa, tốt nghiệp loại Giỏi" }
  ],

  credentials: [
    { title: "Chứng chỉ hành nghề khám bệnh, chữa bệnh", issuer: "Sở Y tế TP. Hồ Chí Minh", year: "2020", id: "004512/HCM-CCHN" },
    { title: "Cấp cứu nhi nâng cao (PALS)", issuer: "Trung tâm Đào tạo Cấp cứu Nhi", year: "2025", id: "PALS-25-0873" },
    { title: "Siêu âm phổi tại giường cho trẻ em", issuer: "Hội Hô hấp Nhi khu vực phía Nam", year: "2024" },
    { title: "Tư vấn nuôi con bằng sữa mẹ", issuer: "Trung tâm Dinh dưỡng Thành phố", year: "2023" }
  ],

  projects: [
    {
      title: "Dấu hiệu sớm của viêm tiểu phế quản nặng",
      emoji: "🔬",
      slug: "vtpq-24-thang",
      category: "Nghiên cứu",
      year: "2024",
      authors: "Nguyễn T. V., Lê M. H., Phạm Q. A.",
      journal: "Tạp chí Nhi khoa Lâm sàng, 17(2)",
      doi: "10.0000/tnkls.2024.17.2.112",
      summary: "Tìm ra ba dấu hiệu giúp nhận biết sớm trẻ dưới 24 tháng cần thở oxy.",
      result: { value: "412", label: "trẻ tham gia" },
      steps: ["Theo dõi 412 ca", "Phân tích số liệu", "Viết khuyến cáo"],
      cover: "img/fig-bronchiolitis.svg",
      link: "#"
    },
    {
      title: "Sơ cứu 5 phút cho cô giáo",
      emoji: "🧸",
      slug: "so-cuu-mam-non",
      category: "Dự án cộng đồng",
      year: "2023 – nay",
      summary: "Lớp sơ cứu ngắn cho cô giáo mầm non: hóc dị vật, sốt cao co giật, bỏng.",
      result: { value: "1.300+", label: "cô giáo đã học" },
      steps: ["Soạn 3 tình huống", "Thực hành mô hình", "Thẻ nhắc dán lớp"],
      cover: "img/proj-firstaid.svg"
    },
    {
      title: "Hỏi bác sĩ Nhi lúc 9 giờ tối",
      emoji: "🌙",
      slug: "hoi-bac-si-nhi",
      category: "Truyền thông",
      year: "2024 – nay",
      summary: "Buổi hỏi đáp trực tuyến hằng tuần về sốt, ho, tiêu chảy và lịch tiêm.",
      result: { value: "18k", label: "phụ huynh theo dõi" },
      steps: ["Gom câu hỏi thật", "Trả lời trực tiếp", "Tóm tắt thành ảnh"],
      cover: "img/proj-qa.svg"
    }
  ],

  healthTopics: [
    {
      title: "Khi con sốt",
      age: "Mọi lứa tuổi",
      summary: "Theo dõi con, đừng chỉ nhìn con số trên nhiệt kế.",
      image: "img/info-fever.svg",
      points: [
        "Hạ sốt khi từ 38,5°C hoặc khi con quấy khó chịu",
        "Lau ấm, mặc thoáng, cho uống nhiều nước",
        "Đi khám ngay nếu bé dưới 3 tháng, co giật hoặc li bì"
      ]
    },
    {
      title: "Bù nước khi tiêu chảy",
      age: "Từ 6 tháng",
      summary: "Mất nước mới là điều nguy hiểm nhất.",
      image: "img/info-ors.svg",
      points: [
        "Pha cả gói oresol đúng lượng nước ghi trên bao",
        "Cho uống từng thìa nhỏ, mỗi 1–2 phút",
        "Đi khám nếu khóc không ra nước mắt, tiểu ít"
      ]
    },
    {
      title: "Lịch tiêm hai năm đầu",
      age: "0 – 24 tháng",
      summary: "Mang sổ tiêm mỗi lần đi khám để kiểm tra mũi còn thiếu.",
      image: "img/info-vaccine.svg",
      points: [
        "Sơ sinh: viêm gan B và lao",
        "2, 3, 4 tháng: các mũi phối hợp và rotavirus",
        "9, 12, 18 tháng: sởi, viêm não Nhật Bản, nhắc lại"
      ]
    },
    {
      title: "Giấc ngủ theo tuổi",
      age: "0 – 5 tuổi",
      summary: "Bé ngủ đủ sẽ ít ốm vặt và ăn ngon hơn.",
      image: "img/info-sleep.svg",
      points: [
        "1 – 2 tuổi: 11 đến 14 giờ mỗi ngày",
        "3 – 5 tuổi: 10 đến 13 giờ mỗi ngày",
        "Tắt màn hình một giờ trước khi ngủ"
      ]
    }
  ],

  awards: [
    { title: "Bác sĩ trẻ tiêu biểu", issuer: "Sở Y tế TP. Hồ Chí Minh", year: "2025" },
    { title: "Giải Nhì báo cáo khoa học trẻ", issuer: "Hội nghị Nhi khoa toàn quốc", year: "2024" }
  ],

  testimonials: [
    { quote: "Bác sĩ vẽ hình ra giấy cho tôi hiểu, dặn rõ dấu hiệu nào phải quay lại. Lần đầu tôi về nhà mà không còn hoang mang.", name: "Anh Đặng Quốc Huy", role: "Bố của bé Na, 14 tháng" },
    { quote: "Vy là người kiên nhẫn nhất khoa khi giải thích cho gia đình.", name: "ThS. BS. Lê Minh Hằng", role: "Trưởng khoa Hô hấp" }
  ],

  booking: {
    modes: [
      { label: "Tư vấn trực tuyến", note: "Gọi video 20 phút" },
      { label: "Khám tại phòng khám", note: "Phòng khám Nhi Mầm Xanh" }
    ],
    weekdays: [1, 2, 3, 4, 5, 6],
    daysAhead: 6,
    slots: [
      { label: "Sáng", times: ["08:00", "08:30", "09:00", "09:30"] },
      { label: "Tối", times: ["18:00", "18:30", "19:00", "19:30", "20:00"] }
    ],
    note: "Phòng khám sẽ gọi lại xác nhận trong ngày. Trường hợp khẩn cấp, hãy gọi 115."
  },

  contact: {
    email: "bs.thaovy@example.com",
    phone: "0900 000 000",
    address: "Phòng khám Nhi Mầm Xanh, Quận 7",
    hours: "T2 – T6 18:00 – 21:00, T7 08:00 – 11:00",
    message: "Bố mẹ có câu hỏi về sức khoẻ của con, hay trường mầm non muốn mở lớp sơ cứu? Nhắn mình nhé.",
    links: [
      { label: "Facebook", url: "#", handle: "Hỏi bác sĩ Nhi" },
      { label: "YouTube", url: "#", handle: "@bsthaovy" }
    ]
  }
};
