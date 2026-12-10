/*
 * lineart · data.js — mọi nội dung của trang nằm ở đây (window.PORTFOLIO).
 *
 * Trường riêng của mẫu này (đều tuỳ chọn, thiếu thì phần tương ứng tự ẩn):
 *   profile.tagline      Dùng ==chữ== để đánh dấu cụm từ được kẻ bút dạ xanh.
 *                        Cú pháp ==...== cũng dùng được trong process[].title và contact.message.
 *   profile.hello        Dòng chữ viết tay nhỏ phía trên tên (mặc định: "xin chào, mình là").
 *   heroNotes            [{ text, x, y, arrow }] ghi chú viết tay quanh tranh hero.
 *                        x, y = % theo khung tranh; arrow = "dl" | "dr" | "ul" | "ur" (hướng mũi tên).
 *   projects[].publisher Nhà xuất bản / studio, hiện dưới tên sách.
 *   projects[].pages     Ví dụ "32 trang".
 *   process              [{ title, text }] 2–4 bước; tranh minh hoạ vẽ dần theo từng bước khi cuộn.
 *   processArt           Ảnh dùng cho phần quy trình (mặc định "img/spread.svg").
 *   processCaption       Chú thích dưới tranh quy trình.
 *
 * Ảnh: img/*.svg là tranh nét. img/art.js chứa đúng các tranh đó dạng inline để nét bút
 * "tự vẽ" khi cuộn. Khi thay một ảnh bằng ảnh của khách (PNG/JPG/SVG khác), chỉ cần đổi
 * đường dẫn ở đây: ảnh không có trong art.js sẽ hiện như ảnh thường. Xoá art.js cũng được.
 */
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Bùi Thảo Nguyên · Hoạ sĩ minh hoạ sách thiếu nhi",
    description: "Portfolio của Bùi Thảo Nguyên, hoạ sĩ minh hoạ sách tranh thiếu nhi: nét mực đen, một màu xanh bút dạ."
  },

  profile: {
    name: "Bùi Thảo Nguyên",
    shortName: "Thảo Nguyên",
    role: "Hoạ sĩ minh hoạ sách thiếu nhi",
    hello: "xin chào, mình là",
    tagline: "Mình vẽ ==sách tranh== cho bạn đọc nhỏ, bằng nét mực đen và ==thật nhiều tưởng tượng==.",
    bio: [
      "Tốt nghiệp ngành Đồ hoạ, mình đã minh hoạ 24 đầu sách cho các nhà xuất bản và studio thiếu nhi.",
      "Mình phác bằng bút chì, lên nét bằng bút kim 0.3 và chỉ giữ một màu nhấn để trang sách luôn thoáng.",
      "Cuối tuần, mình dạy lớp vẽ minh hoạ cho các bạn nhỏ 8–12 tuổi."
    ],
    location: "Huế",
    availability: "Nhận dự án sách tranh từ 03/2027",
    avatar: "img/hero.svg",
    cv: "#"
  },

  heroNotes: [
    { text: "Mít, trợ lý trưởng", x: 1, y: 64, arrow: "dr" },
    { text: "bút kim 0.3", x: 40, y: 99, arrow: "ur" },
    { text: "nhân vật số 24", x: 32, y: 2, arrow: "dr" }
  ],

  stats: [
    { value: "24", label: "đầu sách đã minh hoạ" },
    { value: "180K", label: "bản in đến tay bạn đọc" },
    { value: "7", label: "nhà xuất bản & studio" },
    { value: "3", label: "giải thưởng minh hoạ" }
  ],

  skills: [
    {
      group: "Đồ nghề",
      items: ["Bút kim & mực nho", "Màu nước", "Procreate", "Thiết kế nhân vật", "Storyboard sách tranh", "Lettering tay", "Dàn trang & file in"]
    }
  ],

  projects: [
    {
      title: "Cá voi trên mái nhà", slug: "ca-voi", category: "Sách tranh", year: "2026",
      publisher: "NXB Cầu Vồng Nhỏ", pages: "32 trang",
      summary: "Cậu bé Tí nuôi một chú cá voi trên mái nhà phố cổ, 15 tranh đôi.",
      result: { value: "3 lần", label: "tái bản năm đầu" },
      cover: "img/cover-cavoi.svg", link: "#"
    },
    {
      title: "Bà ngoại trồng mây", slug: "trong-may", category: "Sách tranh", year: "2025",
      publisher: "Đom Đóm Books", pages: "28 trang",
      summary: "Bà tưới những chậu mây để cả xóm có mưa giữa mùa khô.",
      result: { value: "Giải Bạc", label: "Sách tranh Đom Đóm" },
      cover: "img/cover-may.svg", link: "#"
    },
    {
      title: "Mèo Mít đi chợ Tết", slug: "meo-mit", category: "Bộ sách nhân vật", year: "2025",
      publisher: "Nhà sách Hạt Đậu", pages: "4 tập",
      summary: "Bộ bốn cuốn theo chân chú mèo Mít qua bốn mùa lễ hội.",
      result: { value: "4 tập", label: "một nhân vật" },
      cover: "img/cover-meo.svg", link: "#"
    },
    {
      title: "Chiếc ô của Bin", slug: "o-cua-bin", category: "Sách tranh", year: "2024",
      publisher: "NXB Cầu Vồng Nhỏ", pages: "24 trang",
      summary: "Cơn mưa đầu mùa và chiếc ô to hơn cả người.",
      result: { value: "12.000", label: "bản in đầu tiên" },
      cover: "img/cover-o.svg", link: "#"
    },
    {
      title: "Đèn lồng của Thỏ", slug: "den-long", category: "Song ngữ Việt – Anh", year: "2024",
      publisher: "Studio Gió Nam", pages: "32 trang",
      summary: "Sách tranh song ngữ cho mùa Trung thu, kèm trang tự làm đèn.",
      cover: "img/cover-tho.svg", link: "#"
    },
    {
      title: "Thuyền giấy đi học", slug: "thuyen-giay", category: "Sách kỹ năng", year: "2023",
      publisher: "Giáo dục Bút Chì Xanh", pages: "48 trang",
      summary: "Bộ tranh cho sách kỹ năng lớp 1: chuẩn bị cặp sách, kết bạn, hỏi cô giáo.",
      cover: "img/cover-thuyen.svg", link: "#"
    }
  ],

  process: [
    { title: "Phác chì", text: "Đọc bản thảo, phác storyboard cả cuốn bằng bút chì mềm." },
    { title: "Lên nét mực", text: "Một nét bút kim, không tô lại, để giữ hơi thở của tay." },
    { title: "Thêm ==một màu==", text: "Chỉ một màu nhấn: in rẻ hơn, trang sách thoáng hơn." },
    { title: "Giao file in", text: "Tách lớp, căn lề xén, gửi nhà in kèm bản thử màu." }
  ],
  processArt: "img/spread.svg",
  processCaption: "Trang 14–15 · Cá voi trên mái nhà",

  experience: [
    { company: "Tự do", role: "Hoạ sĩ minh hoạ sách thiếu nhi", period: "2022 – nay", location: "Huế",
      summary: "Minh hoạ trọn cuốn và vẽ bìa cho nhà xuất bản, tác giả tự xuất bản." },
    { company: "NXB Cầu Vồng Nhỏ", role: "Hoạ sĩ cộng tác", period: "2019 – nay",
      summary: "Năm đầu sách tranh, hai lần tái bản kèm bìa mới." },
    { company: "Lớp vẽ Cuối Tuần", role: "Giảng viên minh hoạ", period: "2021 – nay",
      summary: "Lớp 12 bạn nhỏ, mỗi khoá làm chung một cuốn sách tranh." },
    { company: "Studio Gió Nam", role: "Hoạ sĩ phát triển nhân vật", period: "2019 – 2022", location: "TP. Hồ Chí Minh",
      summary: "Thiết kế nhân vật và bảng tỉ lệ cho phim hoạt hình ngắn." }
  ],

  awards: [
    { title: "Giải Bạc · Sách tranh Đom Đóm", issuer: "Đom Đóm Books", year: "2025" },
    { title: "Top 10 Minh hoạ trẻ", issuer: "Liên hoan Minh hoạ Hạt Đậu", year: "2024" },
    { title: "Bìa sách được yêu thích", issuer: "Hội đọc sách Cầu Vồng", year: "2023" }
  ],

  testimonials: [
    { quote: "Nguyên vẽ đúng phần mà chữ không nói hết. Đọc xong, bọn trẻ còn đòi vẽ theo.", name: "Lê Thu Hà", role: "Biên tập viên, NXB Cầu Vồng Nhỏ" },
    { quote: "Bản phác luôn đúng hẹn, sửa nhanh, và lúc nào cũng có một chi tiết nhỏ làm cả trang sống dậy.", name: "Phan Quốc Bảo", role: "Tác giả “Cá voi trên mái nhà”" },
    { quote: "Con gái mình tô lại từng trang Mèo Mít. Nét đơn giản mà ấm lắm.", name: "Ngọc Hân", role: "Phụ huynh, bạn đọc" }
  ],

  contact: {
    email: "thaonguyen.ve@example.com",
    phone: "0900 000 000",
    message: "Bạn có một câu chuyện ==cần hình vẽ==? Gửi mình bản thảo, mình phác thử một trang.",
    links: [
      { label: "Instagram", url: "#", handle: "@nguyen.netmuc" },
      { label: "Behance", url: "#", handle: "thaonguyen-ve" },
      { label: "Pinterest", url: "#", handle: "netmuc" }
    ]
  }
};
