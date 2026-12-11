/* Nội dung demo: nhân vật, trường lớp và mọi tên đơn vị đều hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.
   Ảnh trong img/photo/ là ảnh minh hoạ từ Unsplash (xem img/photo/CREDITS.md); ảnh thật của khách thay vào đúng các đường dẫn này.
   Ảnh có trẻ em: chỉ dùng ảnh chụp lưng, bàn tay, tranh vẽ, hoặc làm mờ mặt các bé trước khi đăng.

   Template "kinder" dùng schema chung (docs/SCHEMA.md). Template chỉ hiện:
   2 con số (khối gỗ), 8 ô thời khoá biểu tranh, 3 kinh nghiệm, 2 hoạt động, 3 dự án, 3 lời nhắn phụ huynh.
   Dữ liệu có thể nhiều hơn, template tự chọn phần đầu danh sách.

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.photo         Ảnh chính trong hero: cô cùng các con ở lớp      (thiếu: profile.avatar, rồi chữ cái đầu tên)
   profile.photoAlt      Mô tả ảnh chính                                  (thiếu: "Ảnh <tên> ở lớp")
   profile.photoCaption  Chú thích viết tay dưới ảnh chính                (thiếu: ẩn)
   profile.scenes        [{ src, alt, caption }] tối đa 2 ảnh nhỏ dán cạnh ảnh chính:
                         lớp học, tranh/đôi tay các bé                    (thiếu: ẩn)
   profile.prefix        Danh xưng trước tên: "Cô", "Thầy"                 (thiếu: không hiện)
   profile.accent        Phần tên được gạch chân bằng sáp, ví dụ "Diệp"    (thiếu: chữ cuối của tên)
   profile.chips         3 điều cô làm, in thành một dòng dưới câu giới thiệu   (thiếu: lấy từ skills)
   profile.facts         [{ icon, label, text }] 2 thẻ nhỏ ở phần Giới thiệu.
                         icon là một trong: target, heart, star, book      (thiếu icon: theo thứ tự; thiếu facts: ẩn)
   profile.kidArt        { src, caption, alt } Ảnh tranh/quà các bé tặng cô, kẹp ở phần Giới thiệu (thiếu: ẩn)
   profile.avatar2       Chân dung trên thiệp cảm ơn cuối trang            (thiếu: dùng profile.photo)

   stats                 Hiện 2 số đầu tiên, mỗi số kèm một câu ngữ cảnh trong label.

   schedule              [{ time, pic, title, note }] Thời khoá biểu bằng tranh, tối đa 8 ô.
                         pic là một trong: sun, stretch, book, ball, bowl, moon, paint, music, apple, house
                         (thiếu pic thì dùng tranh theo thứ tự). Bấm vào ô để lật xem "các con học được gì".
                         Ô đang diễn ra theo giờ thật được đánh dấu "Bây giờ".     (thiếu: dựng từ skills, không có giờ)

   projects[].cover      Ảnh dự án (tranh của các bé, góc lớp)
   projects[].coverAlt   Mô tả ảnh dự án                                   (thiếu: "Ảnh dự án <tên>")
   projects[].artist     Dòng chú thích dưới ảnh, ví dụ "Tranh của bé Bơ, 5 tuổi" (thiếu: ẩn)

   testimonials[]        Dùng làm "lời nhắn của phụ huynh" (quote, name, role)           (thiếu: ẩn phần này)

   contact.address       Nơi làm việc                                                   (thiếu: dùng profile.location)
   contact.hours         Giờ phụ huynh có thể gặp / gọi                                 (thiếu: ẩn dòng)
   contact.signoff       Lời nhắn viết tay cạnh ảnh trên thiệp cảm ơn                   (thiếu: ẩn)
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
    role: "Giáo viên mầm non, lớp Chồi 2",
    tagline: "Cô dạy các bạn 4–5 tuổi qua chơi, qua màu sáp, một vườn rau trồng trong thùng xốp và câu chuyện kể mỗi sáng.",
    bio: [
      "Bảy năm nay, mỗi sáng của cô bắt đầu bằng mười mấy cái ôm ở cửa lớp.",
      "Cô tin trẻ năm tuổi học tốt nhất khi được sờ, được vẽ, được hỏi “vì sao” cả trăm lần.",
      "Ba mẹ gửi con cho cô, cô gửi lại ba mẹ một em bé tự tin hơn mỗi ngày."
    ],
    location: "Ninh Kiều, Cần Thơ",
    availability: "Nhận lớp vẽ sáp cuối tuần từ 01/2027",
    photo: "img/photo/diep.jpg",
    photoAlt: "Cô Diệp ngồi xếp bằng trên sàn lớp, giơ khối hình con bò cho các bạn nhỏ đang ngồi quay lưng lại",
    photoCaption: "Giờ đoán con vật, sáng thứ Ba lớp Chồi 2",
    scenes: [
      { src: "img/photo/lop-hoc.jpg", alt: "Phòng lớp sáng nắng với bàn hình bông hoa, ghế vàng và rèm hoa", caption: "Lớp mình lúc 6:45, trước giờ đón bé" },
      { src: "img/photo/goc-ve.jpg", alt: "Bàn tay một bạn nhỏ đang tô màu nước rực rỡ lên giấy", caption: "Góc vẽ 14:30" }
    ],
    avatar2: "img/photo/diep-chan-dung.jpg",
    kidArt: { src: "img/photo/tranh-ban-tay.jpg", alt: "Hai dấu bàn tay màu cam úp vào nhau, ở giữa là trái tim đỏ", caption: "Bé Su in tay tặng cô ngày 20/11" },
    chips: ["Học qua chơi", "Kể chuyện mỗi sáng", "Vườn rau của lớp", "Sổ liên lạc bằng tranh"],
    facts: [
      { icon: "target", label: "Năm học này", text: "Mỗi bạn tự kể trọn một câu chuyện trước lớp." },
      { icon: "heart", label: "Điều cô tin", text: "Không có bé hư, chỉ có bé chưa được hiểu." }
    ]
  },

  stats: [
    { value: "7", label: "năm đứng lớp, bốn năm gần nhất với các bạn lớp Chồi ở Hạt Đậu Nhỏ" },
    { value: "28", label: "bạn nhỏ 4–5 tuổi trong lớp Chồi 2 năm học này, mỗi bạn một chậu rau có tên" }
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
      category: "Trải nghiệm",
      year: "2025",
      summary: "Mỗi bạn nhỏ trồng và chăm một chậu rau có tên mình, rồi vẽ nhật ký cây mỗi tuần.",
      result: { value: "32", label: "chậu rau các con tự chăm" },
      steps: ["Xin thùng xốp cũ từ phụ huynh", "Mỗi bé nhận một chậu có tên", "Vẽ nhật ký cây thứ Sáu", "Thu hoạch, nấu canh cả lớp"],
      cover: "img/photo/tranh-vuon.jpg",
      coverAlt: "Tranh màu nước một hàng hoa đỏ, tím, vàng mọc trên bãi cỏ",
      artist: "“Vườn nhà mình”, tranh của bé Bơ, 5 tuổi",
      link: "#"
    },
    {
      title: "Túp lều đọc tí hon",
      slug: "lieu-doc",
      category: "Đọc sớm",
      year: "2024",
      summary: "Biến một góc lớp thành túp lều sách, nơi các con mượn truyện mang về đọc cùng ba mẹ.",
      result: { value: "140", label: "lượt mượn mỗi học kỳ" },
      steps: ["Dựng lều bằng vải cũ", "Phụ huynh góp 60 cuốn truyện", "Thẻ mượn sách có hình dán", "Bé kể lại truyện vào thứ Hai"],
      cover: "img/photo/goc-doc.jpg",
      coverAlt: "Góc lớp có túp lều đọc sách hình ngôi nhà, đệm xám và gối xanh lá",
      artist: "Túp lều đọc, góc trái phòng lớp"
    },
    {
      title: "Sổ liên lạc bằng tranh",
      slug: "so-lien-lac",
      category: "Kết nối gia đình",
      year: "2023",
      summary: "Thay lời nhận xét khô khan bằng một bức tranh nhỏ con tự vẽ về ngày của mình.",
      result: { value: "95%", label: "phụ huynh đọc mỗi tuần" },
      steps: ["Mỗi tuần một trang tranh", "Cô ghi một câu khen cụ thể", "Ba mẹ viết lại một dòng"],
      cover: "img/photo/tuong-tranh.jpg",
      coverAlt: "Tường lớp dán kín tranh sáp và màu nước của các bé: cầu vồng, mặt trời, trái tim",
      artist: "Trang tranh tuần 12, trước khi gửi về nhà"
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
