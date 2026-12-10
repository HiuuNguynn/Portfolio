/* Nội dung demo, nhân vật hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Template "orbit" dùng schema chung (docs/SCHEMA.md). Template hiện tối đa:
   2 số liệu (thành chú thích), 6 dự án, 8 chip kỹ năng, 4 kinh nghiệm, 3 lời nhận xét, 4 giải thưởng.

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.headline        Câu lớn ở đầu trang                          (thiếu: dùng profile.role)
   profile.headlineAccent  Cụm từ trong headline tô màu tinh vân          (thiếu: không nhấn)
   profile.toy             false để tắt trò lái tàu nhỏ ở đầu trang       (thiếu: bật)

   projects[].platform     Nền tảng, hiện cạnh thể loại, vd. "Mobile"   (thiếu: ẩn)
                           Thể loại lấy từ projects[].category.

   services   [{ title, text }] Việc mình nhận làm, hiện cạnh phần kỹ năng (thiếu: ẩn)

   ẢNH THẬT (ảnh demo từ Unsplash, xem img/photo/CREDITS.md; khách thay bằng ảnh của mình):
   profile.photo           Chân dung chính ở phần Về mình. Thiếu: dùng profile.avatar, rồi chữ viết tắt.
   profile.photoAlt        Mô tả ảnh chân dung cho trình đọc màn hình
   profile.photoCaption    Chú thích dưới chân dung                      (thiếu: ẩn)
   photos.hero  { src, alt, caption }  Ảnh bầu trời đêm làm nền đầu trang; ảnh tối, nhiều sao là đẹp nhất.
                                       Thiếu: đầu trang chỉ còn nền sao.
   photos.sky   "đường dẫn"            Ảnh trời sao mờ làm nền cả trang, trôi chậm khi cuộn (thiếu: nền chàm trơn)
   photos.desk  { src, alt, caption }  Ảnh chi tiết nhỏ (góc làm việc) chồng lên chân dung (thiếu: ẩn)
   photos.horizon { src, alt, caption } Dải ảnh đêm cuối phần liên hệ (thiếu: ẩn)

   stats: chỉ 2 số đầu được hiện, thành một dòng chú thích dưới tiểu sử.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Lạc Thiên Phúc · Game Developer (Unity)",
    description: "Lạc Thiên Phúc, lập trình viên game Unity ở Đà Nẵng. Mười hai game đã phát hành, từ mobile casual đến PC indie."
  },

  profile: {
    name: "Lạc Thiên Phúc",
    shortName: "Phúc",
    role: "Game Developer · Unity",
    headline: "Mình làm những game nhỏ khiến người chơi nhớ lâu.",
    headlineAccent: "nhớ lâu",
    tagline: "Sáu năm với Unity, mười hai game đã phát hành, từ mobile casual đến PC indie.",
    bio: [
      "Mình bắt đầu làm game từ một bản mod hồi lớp 10 và chưa dừng lại từ đó.",
      "Hiện mình dẫn nhóm gameplay ở Sao Băng Studio, chăm chút vòng lặp chơi gọn, cảm giác điều khiển mượt và tối ưu cho máy tầm trung."
    ],
    location: "Đà Nẵng",
    availability: "Nhận dự án freelance từ 02/2027",
    photo: "img/photo/phuc-portrait.jpg",
    photoAlt: "Phúc ngồi quay lưng trước hai màn hình, cầm điện thoại thử bản build trong căn phòng ánh đèn cam",
    photoCaption: "Thử bản build trên điện thoại trước khi gửi cho đội QA.",
    cv: "#"
  },

  photos: {
    hero: {
      src: "img/photo/sky-milkyway.jpg",
      alt: "",
      caption: "Ảnh nền: dải Ngân Hà trên rừng thông, chụp phơi sáng lâu."
    },
    sky: "img/photo/sky-stars.jpg",
    desk: {
      src: "img/photo/desk.jpg",
      alt: "Màn hình cong và bàn phím phát sáng xanh tím trên bàn làm việc",
      caption: "Bàn làm việc ở nhà"
    },
    horizon: {
      src: "img/photo/city-night.jpg",
      alt: "Một người đứng trên đồi nhìn xuống thành phố biển lên đèn về đêm",
      caption: "Thành phố biển lúc lên đèn"
    }
  },

  stats: [
    { value: "12", label: "game đã phát hành" },
    { value: "2,1 tr", label: "lượt tải" },
    { value: "4,7/5", label: "điểm store trung bình" },
    { value: "6 năm", label: "làm việc với Unity" }
  ],

  skills: [
    { group: "Engine", items: ["Unity", "C#", "URP & Shader Graph"] },
    { group: "Âm thanh & hình", items: ["Blender", "FMOD", "DOTween"] },
    { group: "Vận hành", items: ["Firebase", "Git LFS"] }
  ],

  services: [
    { title: "Prototype chơi được", text: "Từ ý tưởng trên giấy đến bản chơi thử trong hai tuần." },
    { title: "Gameplay & hệ thống", text: "Điều khiển, AI kẻ địch, kinh tế trong game, lưu và tải." },
    { title: "Tối ưu & port", text: "Giữ 60 fps trên máy tầm trung, giảm dung lượng bản build." }
  ],

  experience: [
    {
      company: "Sao Băng Studio",
      role: "Lead Gameplay Programmer",
      period: "03/2023 – nay",
      location: "Đà Nẵng",
      summary: "Dẫn nhóm năm lập trình viên, giữ 60 fps trên Android tầm trung cho ba tựa game.",
      highlights: ["Rút thời gian build từ 40 xuống 12 phút"]
    },
    {
      company: "Mây Xanh Games",
      role: "Unity Developer",
      period: "06/2021 – 02/2023",
      location: "TP. Hồ Chí Minh · từ xa",
      summary: "Làm bốn game casual, hai game vào top 10 thể loại trên store.",
      highlights: ["Viết hệ thống A/B test cấu hình màn chơi"]
    },
    {
      company: "Lò Pixel",
      role: "Game Developer (thực tập → junior)",
      period: "09/2019 – 05/2021",
      location: "Đà Nẵng",
      summary: "Viết công cụ dựng màn chơi giúp đội thiết kế tự làm level không cần lập trình."
    }
  ],

  projects: [
    {
      title: "Mèo Phi Hành",
      slug: "meo-phi-hanh",
      category: "Endless runner",
      platform: "Mobile",
      year: "2025",
      role: "Lead gameplay",
      summary: "Chú mèo lái tên lửa né thiên thạch. Mỗi lượt chỉ 90 giây nhưng ai cũng bấm “chơi lại”.",
      result: { value: "1,2 tr", label: "lượt tải năm đầu" },
      tags: ["Unity", "C#", "Addressables"],
      cover: "img/game-meo.svg",
      link: "#"
    },
    {
      title: "Rừng Đom Đóm",
      slug: "rung-dom-dom",
      category: "Puzzle platformer",
      platform: "PC",
      year: "2024",
      role: "Gameplay & ánh sáng",
      summary: "Dẫn bầy đom đóm thắp lối đi, ánh sáng vừa là công cụ vừa là câu đố.",
      result: { value: "94%", label: "đánh giá tích cực" },
      tags: ["URP 2D Lights", "Shader Graph"],
      cover: "img/game-dom.svg",
      link: "#"
    },
    {
      title: "Phố Hàng Rong",
      slug: "pho-hang-rong",
      category: "Cozy sim",
      platform: "Mobile",
      year: "2023",
      role: "Hệ thống kinh tế",
      summary: "Quản lý xe bánh mì, chè và cà phê muối trên một con phố đổi màu theo giờ.",
      result: { value: "38 phút", label: "chơi mỗi ngày" },
      tags: ["ScriptableObject", "Firebase"],
      cover: "img/game-pho.svg",
      link: "#"
    },
    {
      title: "Lân Ơi!",
      slug: "lan-oi",
      category: "Rhythm",
      platform: "Mobile",
      year: "2024",
      role: "Đồng bộ nhịp",
      summary: "Gõ trống theo nhịp múa lân đêm Trung Thu, lệch âm dưới 15 mili giây.",
      result: { value: "<15 ms", label: "độ trễ âm thanh" },
      tags: ["FMOD", "Timeline"],
      cover: "img/game-lan.svg",
      link: "#"
    },
    {
      title: "Đảo Gió",
      slug: "dao-gio",
      category: "Khám phá 3D",
      platform: "PC",
      year: "2022",
      role: "Game jam · 48 giờ",
      summary: "Lái tàu lượn giấy qua quần đảo low-poly, gió là thứ duy nhất bạn điều khiển.",
      result: { value: "Giải Nhất", label: "Game Jam Sông Hàn" },
      tags: ["Cinemachine", "Physics"],
      cover: "img/game-dao.svg",
      link: "#"
    }
  ],

  awards: [
    { title: "Giải Nhất", issuer: "Game Jam Sông Hàn", year: "2022" },
    { title: "Top 10 Indie Showcase", issuer: "Hội chợ Game Indie Sài Gòn", year: "2024" }
  ],

  testimonials: [
    {
      quote: "Phúc biến bản nháp trên giấy thành bản chơi được chỉ sau mười ngày, cảm giác điều khiển đúng như tụi mình tưởng tượng.",
      name: "Ngô Thảo Vân",
      role: "Game Designer, Sao Băng Studio"
    },
    {
      quote: "Code của Phúc đọc như sách hướng dẫn. Người mới vào đội đọc một buổi là hiểu.",
      name: "Trịnh Minh Khôi",
      role: "Tech Lead, Mây Xanh Games"
    },
    {
      quote: "Bản port chạy mượt cả trên máy 3 GB RAM, điều mà nhiều đội khác bảo là không thể.",
      name: "Lý Hoàng Yến",
      role: "Producer, Nhà phát hành Cánh Diều"
    }
  ],

  contact: {
    email: "phuc.lac@example.com",
    phone: "0900 000 000",
    message: "Có ý tưởng game, hay một bản prototype đang cần người lái? Gửi tín hiệu cho mình.",
    links: [
      { label: "itch.io", url: "#", handle: "@thienphuc" },
      { label: "GitHub", url: "#", handle: "@lacthienphuc" },
      { label: "YouTube", url: "#", handle: "Devlog hằng tháng" },
      { label: "LinkedIn", url: "#", handle: "/in/lacthienphuc" }
    ]
  }
};
