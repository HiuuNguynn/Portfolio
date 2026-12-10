/* Nội dung demo: nhân vật, trường lớp và mọi tên đơn vị đều hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Template "kinder" dùng schema chung (docs/SCHEMA.md). Template chỉ hiện:
   4 số liệu (khối gỗ), 8 ô thời khoá biểu tranh, 3 kinh nghiệm, 2 hoạt động, 3 dự án, 3 lời nhắn phụ huynh.
   Dữ liệu có thể nhiều hơn, template tự chọn phần đầu danh sách.

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.prefix      Danh xưng trước tên: "Cô", "Thầy"                           (thiếu: không hiện)
   profile.accent      Phần tên tô màu sáp đỏ, ví dụ "Diệp"                          (thiếu: chữ cuối của tên)
   profile.greeting    Dòng viết tay phía trên tên                                   (thiếu: "Xin chào, mình là")
   profile.chips       3–5 chip có emoji dưới câu giới thiệu                          (thiếu: lấy từ skills)
   profile.badges      2–3 bong bóng lời nói bay quanh chân dung                      (thiếu: ẩn)
   profile.facts       [{ icon, label, text }] 2 nhãn dán nhỏ ở phần Giới thiệu       (thiếu: ẩn)
   profile.kidArt      { src, caption } Tranh một bạn nhỏ vẽ cô, kẹp ở phần Giới thiệu (thiếu: ẩn tranh)
   profile.avatar2     Chân dung thứ hai trên thiệp cảm ơn cuối trang                 (thiếu: dùng avatar)

   schedule            [{ time, pic, title, note, emoji? }] Thời khoá biểu bằng tranh, tối đa 8 ô.
                       pic là một trong: sun, stretch, book, ball, bowl, moon, paint, music, apple, house
                       (thiếu pic thì hiện emoji). Bấm vào ô để lật xem "các con học được gì".
                       Ô đang diễn ra theo giờ thật được đánh dấu "Bây giờ".     (thiếu: dựng từ skills, không có giờ)

   projects[].emoji    Biểu tượng sau tiêu đề dự án                                   (thiếu: ẩn)
   projects[].artist   Dòng chú thích dưới tranh, ví dụ "Tranh của bé Bơ, 5 tuổi"     (thiếu: ẩn)

   testimonials[]      Dùng làm "lời nhắn của phụ huynh" (quote, name, role)           (thiếu: ẩn phần này)

   contact.address     Nơi làm việc                                                   (thiếu: dùng profile.location)
   contact.hours       Giờ phụ huynh có thể gặp / gọi                                 (thiếu: ẩn dòng)
   contact.signoff     Lời nhắn viết tay cạnh ảnh trên thiệp cảm ơn                   (thiếu: ẩn)
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Cô Hồ Ngọc Diệp · Giáo viên mầm non",
    description: "Cô Hồ Ngọc Diệp, giáo viên mầm non lớp Chồi bảy năm đứng lớp: dạy các con qua chơi, qua màu sáp, vườn rau nhỏ và những câu chuyện mỗi sáng."
  },

  profile: {
    prefix: "Cô",
    name: "Hồ Ngọc Diệp",
    shortName: "Cô Diệp",
    accent: "Diệp",
    greeting: "Xin chào các con và ba mẹ, cô là",
    role: "Giáo viên mầm non",
    tagline: "Giáo viên mầm non lớp Chồi. Cô dạy các con qua chơi, qua màu sáp và những câu chuyện nhỏ mỗi sáng.",
    bio: [
      "Bảy năm nay, mỗi sáng của cô bắt đầu bằng mười mấy cái ôm ở cửa lớp.",
      "Cô tin trẻ năm tuổi học tốt nhất khi được sờ, được vẽ, được hỏi “vì sao” cả trăm lần.",
      "Ba mẹ gửi con cho cô, cô gửi lại ba mẹ một em bé tự tin hơn mỗi ngày."
    ],
    location: "Ninh Kiều, Cần Thơ",
    availability: "Nhận lớp vẽ sáp cuối tuần từ 01/2027",
    avatar: "img/avatar.svg",
    avatar2: "img/avatar-wave.svg",
    kidArt: { src: "img/kid-portrait.svg", caption: "Cô Diệp, tranh của bé Su (5 tuổi)" },
    chips: ["🧸 Học qua chơi", "📚 Kể chuyện mỗi sáng", "🌱 Vườn rau của lớp", "🤝 Gần gũi phụ huynh"],
    badges: ["🖍️ 1.200 bức tranh", "⭐ Lớp Chồi 2", "🧸 7 năm đứng lớp"],
    facts: [
      { icon: "🎯", label: "Năm học này", text: "Mỗi bạn tự kể trọn một câu chuyện trước lớp." },
      { icon: "💛", label: "Điều cô tin", text: "Không có bé hư, chỉ có bé chưa được hiểu." }
    ]
  },

  stats: [
    { value: "7", label: "năm đứng lớp" },
    { value: "180+", label: "bạn nhỏ đã dạy" },
    { value: "1.200", label: "bức tranh treo tường" },
    { value: "98%", label: "phụ huynh hài lòng" }
  ],

  schedule: [
    { time: "7:00", pic: "sun", title: "Đón bé", note: "Chào nhau bằng một cái ôm, tự cất dép và ba lô." },
    { time: "7:45", pic: "stretch", title: "Thể dục sáng", note: "Vận động theo nhạc, đếm nhịp đến mười." },
    { time: "8:30", pic: "book", title: "Giờ học", note: "Làm quen chữ cái, số đếm qua trò chơi." },
    { time: "9:30", pic: "ball", title: "Chơi ngoài trời", note: "Tưới vườn rau, chơi cát, chờ đến lượt." },
    { time: "10:30", pic: "bowl", title: "Ăn trưa", note: "Tự xúc cơm, mời cô mời bạn trước khi ăn." },
    { time: "11:30", pic: "moon", title: "Ngủ trưa", note: "Nghe truyện nhỏ, tự gấp chăn khi dậy." },
    { time: "14:30", pic: "paint", title: "Góc vẽ", note: "Tô sáp, cắt dán, kể lại tranh của mình." },
    { time: "16:30", pic: "house", title: "Về nhà", note: "Kể ba mẹ nghe một điều vui hôm nay." }
  ],

  skills: [
    { group: "Phương pháp", items: ["Học qua chơi", "Montessori cơ bản", "Kể chuyện tương tác"] },
    { group: "Năng khiếu", items: ["Vẽ sáp màu", "Hát múa thiếu nhi", "Làm đồ chơi tái chế"] },
    { group: "Chăm sóc", items: ["Sơ cứu trẻ em", "Dinh dưỡng mầm non", "Trao đổi với phụ huynh"] }
  ],

  experience: [
    {
      company: "Trường Mầm non Hạt Đậu Nhỏ",
      role: "Giáo viên chủ nhiệm lớp Chồi",
      period: "08/2021 – nay",
      location: "Ninh Kiều",
      summary: "Phụ trách lớp 28 bạn 4–5 tuổi, xây góc đọc, vườn rau và sổ liên lạc bằng tranh.",
      highlights: ["Giáo viên dạy giỏi cấp quận 2024", "Lớp có tỉ lệ bé tự phục vụ cao nhất khối"],
      tags: ["Lớp Chồi", "Học qua chơi"]
    },
    {
      company: "Nhóm trẻ Ong Vàng",
      role: "Giáo viên lớp Mầm (3–4 tuổi)",
      period: "06/2019 – 07/2021",
      location: "Cái Răng",
      summary: "Giúp các bé mới đi học làm quen lớp, nề nếp ăn ngủ và những người bạn đầu tiên.",
      highlights: ["Rút thời gian bé khóc khi tới lớp còn một tuần"],
      tags: ["Lớp Mầm", "Làm quen trường"]
    },
    {
      company: "Trung tâm Kỹ năng Cầu Vồng Tí Hon",
      role: "Trợ giảng lớp vẽ cuối tuần",
      period: "2018 – 2019",
      location: "Bình Thuỷ",
      summary: "Chuẩn bị màu, kể chuyện mở đầu buổi vẽ và giữ cho mười hai bạn nhỏ không ai bị bỏ quên.",
      tags: ["Vẽ sáp", "Kể chuyện"]
    }
  ],

  education: [
    { school: "Đại học Sư phạm Sông Hậu", degree: "Cử nhân Giáo dục Mầm non", period: "2014 – 2018", note: "Tốt nghiệp loại Giỏi" }
  ],

  activities: [
    { org: "Giờ kể chuyện thư viện phường", role: "Người kể chuyện tình nguyện, sáng thứ Bảy", period: "2022 – nay" },
    { org: "Lớp vẽ mùa hè cho trẻ vùng ven", role: "Tình nguyện viên", period: "Hè 2023, 2024" }
  ],

  projects: [
    {
      title: "Vườn rau lớp Chồi",
      slug: "vuon-rau",
      emoji: "🥕",
      category: "Trải nghiệm",
      year: "2025",
      summary: "Mỗi bạn nhỏ trồng và chăm một chậu rau có tên mình, rồi vẽ nhật ký cây mỗi tuần.",
      result: { value: "32", label: "chậu rau các con tự chăm" },
      steps: ["Xin thùng xốp cũ từ phụ huynh", "Mỗi bé nhận một chậu có tên", "Vẽ nhật ký cây thứ Sáu", "Thu hoạch, nấu canh cả lớp"],
      cover: "img/art-garden.svg",
      artist: "Tranh của bé Bơ, 5 tuổi",
      link: "#"
    },
    {
      title: "Túp lều đọc tí hon",
      slug: "lieu-doc",
      emoji: "📚",
      category: "Đọc sớm",
      year: "2024",
      summary: "Biến một góc lớp thành túp lều sách, nơi các con mượn truyện mang về đọc cùng ba mẹ.",
      result: { value: "140", label: "lượt mượn mỗi học kỳ" },
      steps: ["Dựng lều bằng vải cũ", "Phụ huynh góp 60 cuốn truyện", "Thẻ mượn sách có hình dán", "Bé kể lại truyện vào thứ Hai"],
      cover: "img/art-reading.svg",
      artist: "Tranh của bé Na, 5 tuổi"
    },
    {
      title: "Sổ liên lạc bằng tranh",
      slug: "so-lien-lac",
      emoji: "🖍️",
      category: "Kết nối gia đình",
      year: "2023",
      summary: "Thay lời nhận xét khô khan bằng một bức tranh nhỏ con tự vẽ về ngày của mình.",
      result: { value: "95%", label: "phụ huynh đọc mỗi tuần" },
      steps: ["Mỗi tuần một trang tranh", "Cô ghi một câu khen cụ thể", "Ba mẹ viết lại một dòng"],
      cover: "img/art-family.svg",
      artist: "Tranh của bé Su, 5 tuổi"
    }
  ],

  awards: [
    { title: "Giáo viên dạy giỏi cấp quận", issuer: "Phòng Giáo dục quận (hư cấu)", year: "2024" },
    { title: "Giải Nhì đồ dùng dạy học tự làm", issuer: "Hội thi cấp trường", year: "2023" }
  ],

  testimonials: [
    { quote: "Bé Su từng khóc cả tuần không chịu vào lớp. Giờ sáng nào cũng giục mẹ đi sớm để kịp tưới cây với cô Diệp.", name: "Mẹ bé Su", role: "Lớp Chồi 2" },
    { quote: "Sổ liên lạc bằng tranh làm ba bất ngờ. Tối nào hai ba con cũng ngồi đoán xem hôm nay con vẽ gì.", name: "Ba bé Bơ", role: "Lớp Chồi 2" },
    { quote: "Cô nhớ cháu thích màu gì, sợ gì, ăn món gì. Bà yên tâm lắm.", name: "Bà ngoại bé Na", role: "Lớp Chồi 1" }
  ],

  contact: {
    email: "ngocdiep.mamnon@example.com",
    phone: "0900 000 000",
    message: "Ba mẹ muốn hỏi về lớp, về cách cô dạy, hay chỉ muốn kể cô nghe về con, cứ nhắn cô nhé.",
    address: "Trường Mầm non Hạt Đậu Nhỏ, Ninh Kiều, Cần Thơ",
    hours: "Thứ Hai – Thứ Sáu, sau 16:45",
    signoff: "Cảm ơn ba mẹ đã gửi các con cho cô!",
    links: [
      { label: "Trang lớp Chồi 2", url: "#", handle: "Lớp Chồi 2 · Hạt Đậu Nhỏ" },
      { label: "Zalo", url: "#", handle: "Cô Diệp mầm non" }
    ]
  }
};
