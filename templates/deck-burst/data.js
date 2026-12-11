/*
  deck-burst · dữ liệu demo (nhân vật hư cấu)
  ------------------------------------------------------------------
  Theo SCHEMA.md chung. Ảnh demo là ảnh thật từ Unsplash (xem img/photo/CREDITS.md); ảnh của khách thay vào cùng chỗ.
  Mọi ảnh được hiển thị đen trắng bằng CSS, nên ảnh màu của khách cũng tự ăn theo tông của mẫu.

  profile.photo     Ảnh người tách nền (PNG trong suốt) cho bìa. Dự phòng: deck.figures.cover, rồi profile.avatar,
                    rồi chữ cái đầu tên trên starburst.

  Các trường RIÊNG của mẫu này (đều tuỳ chọn, có giá trị dự phòng):
  deck.coverLines   ["Portfolio", "Khánh"]     Dòng nhỏ trên nét cọ + chữ khổng lồ ở bìa. Dự phòng: ["Portfolio", profile.shortName].
  deck.backdrop     "BRAND · PACKAGING · TYPE"  Chữ viền chạy nền ở bìa.
  deck.closing      ["LET'S CREATE", ...]      Chữ khổng lồ ở slide liên hệ (mỗi phần tử 1 dòng). Dự phòng: ["LIÊN HỆ"].
  deck.thanks       "THANK YOU"                Dòng cảm ơn nhỏ cuối trang.
  deck.figures      { cover, voices, background?, skills?, contact? }
                    Ảnh người tách nền (PNG trong suốt, nên cùng một người, cùng bộ đồ) cho từng slide.
                    Thiếu ảnh nào thì slide đó dùng ảnh khung (deck.photos) hoặc không có hình người.
  deck.figureAlt    { cover, voices, ... }     Mô tả ảnh (alt) cho từng ảnh tách nền.
  deck.photos       { background, skills }     Ảnh khung đen trắng dán băng keo: { src, alt, caption }.
                    Chỉ hiện khi slide đó không có ảnh tách nền.
  deck.best         slug của dự án được dựng thành slide "brand board". Dự phòng: dự án đầu tiên có "board", rồi dự án đầu tiên.

  projects[].cover / coverAlt   Ảnh thẻ dự án và mô tả ảnh.
  projects[].board  { palette: [{ hex, name }], type: [{ name, use }], captions: ["…", "…", "…"] }
                    Chỉ dùng cho dự án nổi bật. images[0..2] là ba ô ảnh của brand board (logo, biển hiệu, vật phẩm),
                    captions là chú thích tương ứng. Thiếu palette/type thì ô đó tự ẩn.
  experience[].highlights  slide timeline chỉ hiện tối đa 2 ý / công ty.
  contact.links     2 liên kết đầu tiên được hiện cùng email + điện thoại (đủ 4 ô liên hệ).
  profile.availability     một dòng chữ thường ở slide liên hệ (không phải nhãn trạng thái).
  stats             không hiển thị trong mẫu này; số liệu nên viết thẳng vào bio.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Mai Quốc Khánh · Graphic Designer & Art Director",
    description: "Portfolio của Mai Quốc Khánh, graphic designer và art director 5 năm kinh nghiệm: nhận diện thương hiệu, bao bì, bìa sách và website."
  },

  profile: {
    name: "Mai Quốc Khánh",
    shortName: "Khánh",
    role: "Graphic Designer & Art Director",
    tagline: "Mình làm thương hiệu cho những quán nhỏ, sản phẩm Việt và những ý tưởng muốn được nhìn thấy từ xa.",
    bio: [
      "Năm năm làm nghề, mình đi từ một studio nhỏ ở Bình Thạnh tới vị trí art director, thiết kế cho hơn 60 thương hiệu, phần lớn là quán ăn và hàng Việt.",
      "Mình thích chữ to, màu dứt khoát và những hệ thống nhận diện đủ chặt để cả team cùng dùng."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Nhận dự án nhận diện từ 02/2027",
    photo: "img/photo/fig-heart.png",
    cv: "#"
  },

  stats: [
    { value: "5+", label: "năm làm nghề" },
    { value: "60+", label: "thương hiệu" },
    { value: "4", label: "giải thưởng" }
  ],

  skills: [
    { group: "Thiết kế", items: ["Nhận diện thương hiệu", "Typography", "Bao bì", "Minh hoạ"] },
    { group: "Công cụ", items: ["Illustrator", "Photoshop", "Figma", "After Effects"] },
    { group: "Làm việc", items: ["Art direction", "Thuyết trình ý tưởng", "Dẫn dắt team", "In ấn & gia công"] }
  ],

  experience: [
    {
      company: "Studio Mộc",
      role: "Junior Graphic Designer",
      period: "2020 – 2021",
      location: "Bình Thạnh",
      summary: "Thiết kế ấn phẩm cho quán ăn, tiệm bánh và cửa hàng địa phương.",
      highlights: ["Làm 40+ bộ menu, poster và bao bì cho F&B", "Học in offset từ xưởng, tự lên file in"]
    },
    {
      company: "Nhà In Ý Tưởng",
      role: "Graphic Designer",
      period: "2021 – 2022",
      location: "Quận 3",
      summary: "Agency nhỏ chuyên nhận diện cho thương hiệu mới khởi nghiệp.",
      highlights: ["12 bộ nhận diện cho thương hiệu địa phương", "Dựng thư viện template mạng xã hội cho khách"]
    },
    {
      company: "Brandhouse Saigon",
      role: "Senior Designer",
      period: "2022 – 2024",
      location: "Quận 1",
      summary: "Rebrand chuỗi bán lẻ và hàng tiêu dùng.",
      highlights: ["Dẫn dắt rebrand chuỗi 30 cửa hàng trà sữa", "Hướng dẫn 3 designer mới vào nghề"]
    },
    {
      company: "Studio Nắng Gắt",
      role: "Art Director",
      period: "2024 – nay",
      location: "Thủ Đức",
      summary: "Phụ trách hình ảnh cho nhóm khách F&B và xuất bản.",
      highlights: ["Quản lý team 5 designer và 2 illustrator", "2 giải Vietnam Design Week 2025"]
    }
  ],

  education: [
    { school: "ĐH Kiến trúc TP.HCM", degree: "Cử nhân Thiết kế Đồ hoạ", period: "2016 – 2020", note: "Tốt nghiệp loại Giỏi, đồ án 9.2" },
    { school: "Học viện Thương hiệu Sài Gòn", degree: "Chứng chỉ Brand Strategy", period: "2022" },
    { school: "Saigon Type Lab", degree: "Workshop thiết kế chữ Việt", period: "2023", note: "Font hiển thị 'Gác' dùng cho 3 dự án" }
  ],

  projects: [
    {
      title: "Phin House",
      slug: "phin-house",
      category: "Nhận diện quán cà phê",
      year: "2025",
      role: "Art Director & Designer",
      summary: "Bộ nhận diện cho quán cà phê phin trong hẻm Quận 3, từ logo, biển hiệu tới ly mang đi.",
      problem: "Quán ngon nhưng nằm sâu trong hẻm, khách đi ngang không nhận ra.",
      idea: "Lấy chiếc phin làm biểu tượng, đặt trong vòng cam đọc được từ đầu hẻm.",
      result: { value: "+62%", label: "khách quay lại sau 3 tháng" },
      steps: ["Biển treo đầu hẻm, nhìn rõ từ ngoài đường lớn", "Ly, túi, thẻ thành viên chung một hệ màu", "Bộ hướng dẫn 24 trang cho nhân viên tự làm ấn phẩm"],
      tags: ["Logo", "Biển hiệu", "Bao bì"],
      cover: "img/photo/proj-phin.jpg",
      coverAlt: "Phin cà phê nhỏ giọt trên ly thuỷ tinh, đặt trên bàn gỗ ngoài hiên",
      images: ["img/cafe-logo.svg", "img/photo/proj-phin-hem.jpg", "img/photo/proj-phin-ly.jpg"],
      board: {
        palette: [
          { hex: "#FF4A1C", name: "Cam lò rang" },
          { hex: "#2B1D16", name: "Phin đen" },
          { hex: "#F2EBDF", name: "Sữa đặc" },
          { hex: "#BDB9B2", name: "Tường hẻm" }
        ],
        type: [
          { name: "Gác Display", use: "Logo, biển hiệu" },
          { name: "Manrope", use: "Menu, ấn phẩm" }
        ],
        captions: ["Logo vòng cam", "Biển treo đầu hẻm", "Ly giấy mang đi"]
      },
      link: "#"
    },
    {
      title: "BẬT Fitness",
      slug: "bat-fitness",
      category: "Website phòng tập",
      year: "2024",
      role: "Art Director",
      summary: "Website và hệ hình ảnh cho phòng tập boxing, HIIT ở Thủ Đức, chữ to như tiếng hô.",
      problem: "Trang cũ tối, khó đặt lịch, khách bỏ ngang ở bước chọn lớp.",
      idea: "Chữ khổng lồ, một nút đặt lịch luôn nằm trong tầm ngón cái.",
      result: { value: "+47%", label: "lượt đăng ký tập thử" },
      tags: ["Web", "UI", "Art direction"],
      cover: "img/photo/proj-bat.jpg",
      coverAlt: "Một võ sĩ tung cú đấm vào bao cát trong phòng tập boxing",
      link: "#"
    },
    {
      title: "Tủ sách Thành Phố",
      slug: "tu-sach-thanh-pho",
      category: "Bìa sách",
      year: "2024",
      role: "Designer",
      summary: "Bộ ba bìa tản văn về Sài Gòn, Hà Nội, Huế, mỗi thành phố một hình khối.",
      idea: "Mỗi bìa chỉ dùng hai màu và một hình khối gợi thành phố.",
      result: { value: "12.000", label: "bản in đợt đầu" },
      tags: ["Bìa sách", "Minh hoạ"],
      cover: "img/photo/proj-sach.jpg",
      coverAlt: "Hai cuốn sách bìa ảnh đồi núi nằm chồng lên nhau dưới vệt nắng",
      link: "#"
    },
    {
      title: "COCO Bến Tre",
      slug: "coco-ben-tre",
      category: "Bao bì kẹo dừa",
      year: "2025",
      role: "Designer",
      summary: "Làm mới bao bì kẹo dừa truyền thống để lên kệ siêu thị và làm quà du lịch.",
      problem: "Bao bì cũ lẫn vào hàng chục nhãn kẹo dừa khác trên kệ.",
      result: { value: "+35%", label: "doanh số kênh siêu thị" },
      tags: ["Bao bì", "Hệ màu"],
      cover: "img/photo/proj-coco.jpg",
      coverAlt: "Kẹo dừa tròn phủ dừa nạo trong nửa gáo dừa trên nền xanh",
      link: "#"
    }
  ],

  awards: [
    { title: "Vietnam Design Week · Nhận diện", issuer: "VNDW", year: "2025" },
    { title: "Vietnam Design Week · Bao bì", issuer: "VNDW", year: "2025" }
  ],

  testimonials: [
    { quote: "Khánh biến một quán nhỏ trong hẻm thành chỗ khách tới chụp ảnh mỗi ngày.", name: "Lê Thu Hà", role: "Chủ quán Phin House" },
    { quote: "Gửi brief buổi sáng, chiều đã có ba hướng rõ ràng, nét nào cũng có lý do.", name: "Đỗ Minh Tuấn", role: "Founder, BẬT Fitness" },
    { quote: "Một art director biết lắng nghe, giữ team vui mà deadline vẫn đúng hẹn.", name: "Phạm Ngọc Diệp", role: "Creative Director, Brandhouse Saigon" }
  ],

  contact: {
    email: "khanh.mai@example.com",
    phone: "0900 000 000",
    message: "Bạn có một thương hiệu cần được nhìn thấy? Gửi mình vài dòng, mình trả lời trong 24 giờ.",
    links: [
      { label: "Website", url: "#", handle: "khanhmai.design" },
      { label: "Behance", url: "#", handle: "@khanhmai" },
      { label: "Instagram", url: "#", handle: "@khanh.draws" }
    ]
  },

  deck: {
    coverLines: ["Portfolio", "Khánh"],
    backdrop: "BRAND · PACKAGING · TYPE",
    closing: ["LET'S CREATE", "SOMETHING", "GREAT"],
    thanks: "THANK YOU",
    best: "phin-house",
    figures: {
      cover: "img/photo/fig-heart.png",
      voices: "img/photo/fig-wow.png"
    },
    figureAlt: {
      cover: "Mai Quốc Khánh mặc sơ mi denim, hai tay đặt lên ngực, nghiêng đầu cười",
      voices: "Mai Quốc Khánh ôm đầu, tròn mắt ngạc nhiên"
    },
    photos: {
      background: { src: "img/photo/studio-mau.jpg", alt: "Bàn làm việc với sách mẫu màu, thẻ giấy màu và máy tính bảng phác bảng phối màu", caption: "Bàn làm việc, Thủ Đức · 2025" },
      skills: { src: "img/photo/studio-phac-thao.jpg", alt: "Tay cầm bút vẽ phác nhân vật trên máy tính bảng", caption: "Phác thảo trên máy tính bảng" }
    }
  }
};
