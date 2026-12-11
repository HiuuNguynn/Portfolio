/* =========================================================
   deck-sale · data.js
   Toàn bộ nội dung nằm ở đây. index.html chỉ đọc window.PORTFOLIO.
   Nhân vật, shop, nhãn hàng và địa chỉ trong bản demo đều là hư cấu.
   Ảnh demo là ảnh thật từ Unsplash (xem img/photo/CREDITS.md); ảnh của khách thay vào cùng chỗ.
   Người mẫu trong ảnh demo chỉ minh họa, không phải "Hoa Ngọc Bích".

   Trường RIÊNG của mẫu deck-sale (đều không bắt buộc; thiếu thì mẫu tự ẩn hoặc dùng giá trị thay thế):
   profile.coverWord   chữ khổng lồ ở trang bìa. Thiếu: "PORTFOLIO".
   profile.coverDate   tháng/năm ở góc bìa, ví dụ "12 / 2026". Thiếu: tháng/năm hiện tại.
   profile.shop        tên shop, hiện ở logo góc trái và nhãn giá trên bìa. Thiếu: shortName.
   profile.liveTime    giờ livestream cố định, ví dụ "20:00". Có thì hiện huy hiệu "LIVE 20:00" ở bìa
                       và trong khung livestream trang Về mình. Thiếu: chỉ hiện chữ LIVE.
   profile.comments    2–3 bình luận mẫu chạy trong khung livestream trang Về mình. Thiếu: không hiện.
   profile.photo       ảnh người đã tách nền (PNG/WebP trong suốt) cho bìa. Dự phòng: profile.avatar.
                       Không có ảnh nào thì bìa chỉ còn chữ khổng lồ và starburst.
   profile.photoAlt    mô tả ảnh bìa (alt). Thiếu: tên và vai trò.
   profile.figures     ảnh tách nền riêng cho từng trang: { cover, about, skills, contact }.
                       Thiếu cover/about/skills thì dùng profile.photo rồi profile.avatar; không có thì trang đó không có hình.
                       contact chỉ dùng khi được khai báo; thiếu thì trang Liên hệ hiện profile.contactPhoto.
   profile.liveScene   ảnh nền trong khung livestream (trang Về mình), ví dụ góc kho hay giá treo đồ. Thiếu: nền hồng nhạt.
   profile.contactPhoto ảnh khung dán nhãn giá ở trang Liên hệ: { src, alt, caption }. Thiếu: không hiện.
   stats               tối đa 2 con số, mỗi số kèm ngữ cảnh trong label.
   projects[].featured true để chọn dự án ở trang "Tâm đắc". Thiếu: dự án đầu tiên.
   projects[].timer    chuỗi giờ "03:00:00" hiện thành đồng hồ đếm ngược ở trang "Tâm đắc". Thiếu: ẩn đồng hồ.
   contact.links       phần tử có label "Website" hiện ở dòng Website; phần tử đầu tiên còn lại là mạng xã hội.
   ========================================================= */
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Hoa Ngọc Bích · Chủ shop thời trang online",
    description: "Portfolio của Hoa Ngọc Bích, chủ shop thời trang online và host livestream bán hàng tại TP. Hồ Chí Minh."
  },

  profile: {
    name: "Hoa Ngọc Bích",
    shortName: "Bích",
    role: "Chủ shop thời trang online · Host livestream",
    tagline: "Mỗi tối 8 giờ, mình lên live thử đồ thật, nói thật về chất vải và chốt đơn cho hàng nghìn chị em.",
    bio: [
      "Mình bắt đầu bán quần áo online từ năm 2018 với một cái điện thoại và mười mẫu áo.",
      "Giờ Bích Closet có kho riêng, đội năm người và phiên live mỗi tối trên các sàn thương mại điện tử.",
      "Mình tin khách quay lại vì được tư vấn thật, giao nhanh và đổi trả không làm khó."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Nhận hợp tác livestream từ 01/2027",
    photo: "img/photo/fig-ao-dai.webp",
    photoAlt: "Hoa Ngọc Bích mặc áo dài hồng cài hoa trên tóc, nhìn sang bên",
    avatar: "img/photo/fig-ao-dai.webp",
    coverWord: "PORTFOLIO",
    coverDate: "12 / 2026",
    shop: "Bích Closet",
    liveTime: "20:00",
    comments: [
      { name: "thu.ha", text: "Chị ơi size M còn màu vàng không ạ?" },
      { name: "my.nguyen", text: "Chốt 2 cái nha chị!" },
      { name: "lan_anh", text: "Vải mát thật, em mặc rồi" }
    ],
    figures: {
      cover: "img/photo/fig-ao-dai.webp",
      about: "img/photo/fig-live.webp",
      skills: "img/photo/fig-hoa-ly.webp"
    },
    liveScene: "img/photo/live-bg.jpg",
    contactPhoto: {
      src: "img/photo/flatlay.jpg",
      alt: "Túi da xanh rêu, khăn lụa vàng và kính râm đồi mồi bày trên nền hồng da",
      caption: "Set đồ chụp cho phiên live · 11/2026"
    }
  },

  stats: [
    { value: "128.000", label: "người theo dõi kênh live của shop" },
    { value: "Dưới 3%", label: "đơn bị hoàn, nhờ đo size kỹ trước khi chốt" }
  ],

  skills: [
    { group: "Livestream", items: ["Dẫn live 3 giờ", "Thử đồ trực tiếp", "Chốt đơn khung giờ vàng", "Mini game giữ mắt"] },
    { group: "Vận hành", items: ["Nhập hàng & tồn kho", "Đóng gói 600 đơn/ngày", "Quản lý đội 5 người", "Đổi trả trong 7 ngày"] },
    { group: "Marketing", items: ["Video ngắn thử đồ", "Voucher & combo", "Quảng cáo theo phiên", "Chăm sóc khách cũ"] }
  ],

  experience: [
    {
      company: "Bích Closet",
      role: "Chủ shop · Host livestream",
      period: "2022 – nay",
      location: "TP. Hồ Chí Minh",
      summary: "Shop thời trang nữ bán qua livestream và các sàn thương mại điện tử.",
      highlights: [
        "Doanh thu tăng 4,2 lần sau hai năm",
        "Giữ tỉ lệ hoàn đơn dưới 3%",
        "Kho 400 m², đội năm người"
      ]
    },
    {
      company: "Công ty phân phối Mây Hồng",
      role: "Host livestream",
      period: "2020 – 2022",
      location: "TP. Hồ Chí Minh",
      summary: "Dẫn livestream bán hàng cho các nhãn thời trang nội địa.",
      highlights: [
        "Hơn 300 phiên live cho 12 nhãn hàng",
        "Phiên đông nhất 18.000 người xem cùng lúc"
      ]
    },
    {
      company: "Shop Gạo Nếp",
      role: "Nhân viên bán hàng online",
      period: "2018 – 2020",
      location: "Biên Hòa",
      summary: "Tư vấn, chốt đơn và chăm sóc khách qua tin nhắn.",
      highlights: [
        "Trả lời 200 tin nhắn mỗi ngày",
        "Đề xuất combo đầu tiên của shop"
      ]
    }
  ],

  education: [
    { school: "Đại học Kinh tế Phương Nam", degree: "Cử nhân Marketing", period: "2014 – 2018", note: "GPA 3.3 / 4.0" },
    { school: "Học viện Số Sao Mai", degree: "Khóa Livestream bán hàng chuyên nghiệp", period: "2021" },
    { school: "Trung tâm Hưng Thịnh", degree: "Chứng chỉ Quản lý kho & vận hành", period: "2023" }
  ],

  projects: [
    {
      title: "Siêu sale 12.12",
      slug: "sieu-sale-1212",
      category: "Livestream",
      year: "2025",
      role: "Host & lên kịch bản",
      summary: "Phiên live ba giờ với 40 mẫu, chia khung giờ vàng và mini game mỗi 15 phút.",
      result: { value: "3.200", label: "đơn trong một phiên live" },
      steps: [
        "Chọn 40 mẫu bán chạy, xếp theo ba khung giá",
        "Mỗi 15 phút một mini game để giữ người xem",
        "Đội kho đóng gói ngay trong đêm, giao từ sáng hôm sau"
      ],
      timer: "03:00:00",
      cover: "img/photo/proj-1212.jpg",
      featured: true,
      link: "#"
    },
    {
      title: "BST Tết Hoa Đào",
      slug: "bst-tet-hoa-dao",
      category: "Bộ sưu tập",
      year: "2026",
      summary: "Áo dài cách tân in hoa đào, bán hết 1.100 bộ trong chín ngày.",
      result: { value: "1.100", label: "bộ bán hết" },
      cover: "img/photo/proj-tet.jpg",
      link: "#"
    },
    {
      title: "Thử đồ cùng khách",
      slug: "thu-do-cung-khach",
      category: "Video ngắn",
      year: "2025",
      summary: "Chuỗi 30 video khách thật thử đồ thật, đạt 2,4 triệu lượt xem.",
      result: { value: "2,4M", label: "lượt xem" },
      cover: "img/photo/proj-video.jpg",
      link: "#"
    },
    {
      title: "Đóng gói xanh",
      slug: "dong-goi-xanh",
      category: "Vận hành",
      year: "2024",
      summary: "Đổi túi nilon sang túi giấy kraft và thiệp cảm ơn viết tay cho mọi đơn.",
      result: { value: "-40%", label: "túi nilon" },
      cover: "img/photo/proj-pack.jpg",
      link: "#"
    }
  ],

  testimonials: [
    { quote: "Xem live của Bích là biết đồ mặc lên ra sao, mua lần nào cũng vừa.", name: "Chị Thu Hà", role: "Khách quen từ 2019" }
  ],

  contact: {
    email: "bich.closet@example.com",
    phone: "0900 000 000",
    message: "Bạn cần một host livestream hay muốn đưa sản phẩm lên phiên live của shop? Nhắn mình nhé.",
    links: [
      { label: "Website", url: "#", handle: "bichcloset.example.com" },
      { label: "Fanpage", url: "#", handle: "@bich.closet" },
      { label: "Kênh video", url: "#", handle: "@bichlive" }
    ]
  }
};
