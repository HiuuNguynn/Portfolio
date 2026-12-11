/* Nội dung demo, nhân vật hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Mẫu "deck-pop" là một bộ slide 9 trang: Bìa → Giới thiệu → Học vấn → Kỹ năng → Kinh nghiệm
   → Dự án → Dự án tâm đắc → Liên hệ → Cảm ơn. Thiếu mục nào thì slide đó tự ẩn.

   Template chỉ hiển thị tối đa: 2 số liệu (viết thành một câu chú thích), 3 học vấn, 3 nhóm kỹ năng × 4 mục, 3 kinh nghiệm × 3 ý,
   4 dự án, 3 ý cho dự án tâm đắc. Dữ liệu có thể nhiều hơn, template tự lấy các mục đầu tiên.
   Giới thiệu chỉ lấy tối đa 3 câu đầu của bio.

   Trường riêng của template "deck-pop" (đều không bắt buộc, thiếu thì có giá trị mặc định):
   - deck.coverWord   : chữ khổng lồ ở trang bìa. Mặc định: "PORTFOLIO".
   - deck.date        : chữ nhỏ ở góc bìa, vd "12 / 2026". Mặc định: tháng / năm hiện tại.
   - deck.badge       : nhãn vàng dán cạnh hình người ở bìa. Mặc định: ẩn.
   - deck.poses       : ảnh người THẬT đã tách nền (PNG/WebP nền trong suốt, cắt ngang hông hoặc đùi)
                        cho từng slide: { cover, about, skills, experience, best, thanks }.
                        Nên là nhiều dáng của CÙNG một người, cùng trang phục. Tách nền: scripts/cutout.py.
                        Thiếu khoá nào thì dùng profile.photo, rồi profile.avatar; không có cả hai thì slide đó không có người.
                        Đặt khoá thành "" để cố ý bỏ người ở slide đó.
   - deck.photos      : ảnh khung dán (ảnh thường, không cần tách nền) thay cho người ở slide đó:
                        { skills: { src, alt, caption } }. Có ảnh khung thì slide đó không dùng ảnh người.
   - profile.photo    : ảnh tách nền chính, dùng cho mọi slide thiếu ảnh riêng.
   - projects[].coverAlt : mô tả ảnh bìa dự án (alt). Mặc định: tên dự án.
   Ảnh demo nằm trong img/photo/ (nguồn: img/photo/CREDITS.md); ảnh thật của khách thay vào đó.
   - projects[].best  : true để chọn dự án tâm đắc. Mặc định: dự án đầu tiên có result.
   - contact.website  : { label, url } hiện ở slide Liên hệ. Mặc định: link đầu tiên có chữ "web" trong label.
   - contact.social   : { label, url } mạng xã hội chính. Mặc định: link đầu tiên còn lại.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Đinh Ngọc Hân · Creative Marketer",
    description: "Portfolio của Đinh Ngọc Hân: 6 năm làm marketing cho các thương hiệu FMCG và bán lẻ, từ ra mắt snack mới, chiến dịch Tết đến app thành viên và gian hàng pop-up."
  },

  deck: {
    coverWord: "PORTFOLIO",
    date: "12 / 2026",
    poses: {
      cover: "img/photo/fig-fist.png",
      about: "img/photo/fig-hair.png",
      experience: "img/photo/fig-hair.png",
      best: "",
      thanks: "img/photo/fig-fist.png"
    },
    photos: {
      skills: {
        src: "img/photo/studio-phone.jpg",
        alt: "Điện thoại nằm trên bàn trắng, màn hình mở thư mục ứng dụng mạng xã hội",
        caption: "Mẫu quảng cáo nào cũng được xem trên máy thật trước khi chạy."
      }
    }
  },

  profile: {
    name: "Đinh Ngọc Hân",
    shortName: "Ngọc Hân",
    role: "Creative Marketer",
    tagline: "Mình biến một món hàng trên kệ thành câu chuyện người ta muốn bỏ vào giỏ, rồi đo xem câu chuyện đó bán được bao nhiêu.",
    bio: [
      "Mình là Hân, 6 năm làm marketing cho các nhãn hàng FMCG và chuỗi bán lẻ, từ snack, đồ uống đến siêu thị tiện lợi.",
      "Mình thích những chiến dịch vừa có ý tưởng để người ta nhớ, vừa có số liệu để sếp yên tâm.",
      "Ngoài giờ làm, mình đi chợ để xem kệ hàng và sưu tầm túi vải của các thương hiệu."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Nhận dự án freelance từ 01/2027",
    photo: "img/photo/fig-fist.png"
  },

  stats: [
    { value: "40 chiến dịch", label: "đã chạy từ 2018" },
    { value: "12 nhãn hàng", label: "snack, đồ uống và bán lẻ đã đồng hành" }
  ],

  education: [
    {
      school: "Đại học Ngoại thương",
      degree: "Cử nhân Kinh doanh quốc tế, chuyên ngành Marketing",
      period: "2014 – 2018",
      note: "Tốt nghiệp loại Giỏi · Trưởng ban truyền thông CLB Marketing"
    },
    {
      school: "Chứng chỉ Digital Marketing",
      degree: "Khoá chuyên sâu Performance & Data, học trực tuyến",
      period: "2021",
      note: "Đồ án cuối khoá: tối ưu ngân sách quảng cáo đa kênh"
    }
  ],

  skills: [
    { group: "Chiến lược", items: ["Brand & GTM strategy", "Consumer insight", "Kế hoạch truyền thông", "Trade marketing"] },
    { group: "Quảng cáo số", items: ["Facebook Ads", "Google Ads", "TikTok Ads", "Tối ưu CPA, ROAS"] },
    { group: "Dữ liệu & sáng tạo", items: ["Phân tích dữ liệu", "GA4, Looker Studio", "Canva", "Figma"] }
  ],

  experience: [
    {
      company: "Chuỗi cửa hàng tiện lợi Xanh Mart",
      role: "Marketing Manager",
      period: "03/2023 – nay",
      location: "TP. Hồ Chí Minh",
      summary: "Phụ trách marketing cho chuỗi 180 cửa hàng, đội 6 người.",
      highlights: [
        "Ra mắt app thành viên, 420.000 người dùng sau 9 tháng",
        "Lên lịch khuyến mãi cả năm, doanh thu cùng cửa hàng tăng 18%",
        "Quản lý ngân sách 9 tỷ/năm cho quảng cáo số và tại điểm bán"
      ]
    },
    {
      company: "Công ty Thực phẩm Mây Vàng",
      role: "Senior Brand Executive",
      period: "06/2020 – 02/2023",
      location: "TP. Hồ Chí Minh",
      summary: "Quản lý nhãn snack Bắp Mây và hai dòng bánh quy.",
      highlights: [
        "Dẫn dắt ra mắt snack Bắp Mây từ concept đến kệ hàng",
        "Hai năm liền làm chiến dịch Tết, doanh số mùa Tết tăng 64%",
        "Phối hợp sales mở 3.000 điểm bán mới ở miền Tây"
      ]
    },
    {
      company: "Tập đoàn Đồ uống Sông Lam",
      role: "Brand Executive",
      period: "07/2018 – 05/2020",
      location: "Hà Nội",
      summary: "Thực hiện kế hoạch thương hiệu cho dòng trà đóng chai.",
      highlights: [
        "Điều phối 12 đợt sampling tại trường đại học và văn phòng",
        "Theo dõi số liệu bán hàng tuần, đề xuất điều chỉnh kênh"
      ]
    }
  ],

  projects: [
    {
      title: "Ra mắt snack Bắp Mây",
      slug: "bap-may",
      category: "Ra mắt sản phẩm",
      year: "2022",
      role: "Brand lead",
      best: true,
      summary: "Đưa một dòng snack bắp vị phô mai từ bản nháp concept lên 25.000 kệ hàng trong một mùa hè.",
      problem: "Thị trường snack đã chật, người trẻ ít khi thử nhãn mới nếu không có lý do.",
      idea: "Bán cảm giác \"giòn tan\" bằng âm thanh: video ASMR, kệ hàng phát tiếng giòn và gói dùng thử 10g.",
      result: { value: "+186%", label: "doanh số 8 tuần đầu so với KPI" },
      steps: [
        "Phỏng vấn 60 bạn trẻ, chốt vị phô mai và gói 45g giá 10.000đ",
        "Chuỗi video ASMR cùng 30 KOC, 18 triệu lượt xem",
        "Phát 200.000 gói dùng thử ở cửa hàng tiện lợi và cổng trường"
      ],
      tags: ["Go-to-market", "KOC", "Sampling"],
      cover: "img/photo/proj-koc.jpg",
      coverAlt: "Hai tay cầm điện thoại lướt lưới video của các KOC, phía sau là màn hình laptop",
      link: "#"
    },
    {
      title: "Tết Sum Vầy",
      slug: "tet-sum-vay",
      category: "Chiến dịch mùa Tết",
      year: "2023",
      summary: "Hộp quà Tết in lời chúc riêng cho từng gia đình, bán qua siêu thị và sàn thương mại điện tử.",
      result: { value: "+64%", label: "doanh số mùa Tết" },
      cover: "img/photo/proj-tet.jpg",
      coverAlt: "Điện thoại và ly cà phê sữa trên mặt bàn gỗ cũ, nhìn từ trên xuống",
      link: "#"
    },
    {
      title: "App thành viên Xanh Mart",
      slug: "xanh-mart-app",
      category: "Loyalty app",
      year: "2024",
      summary: "Tích điểm bằng mã QR, đổi quà ngay tại quầy, nhắc mua lại theo thói quen từng người.",
      result: { value: "420K", label: "thành viên sau 9 tháng" },
      cover: "img/photo/proj-app.jpg",
      coverAlt: "Bàn tay cầm điện thoại, màn hình nền xanh vàng rực",
      link: "#"
    },
    {
      title: "Xe kem dùng thử Mây Vàng",
      slug: "xe-kem-may-vang",
      category: "Sampling ngoài trời",
      year: "2022",
      summary: "Xe kem vị bắp chạy qua công viên và bờ hồ ở 6 thành phố trong 2 tháng hè, mời người qua đường ăn thử rồi quét mã nhận phiếu mua.",
      result: { value: "52K", label: "lượt dùng thử" },
      cover: "img/photo/proj-kem.jpg",
      coverAlt: "Cô gái áo xanh lá cười, cầm cây kem ốc quế ở bờ hồ",
      link: "#"
    }
  ],

  contact: {
    email: "ngochan.marketing@example.com",
    phone: "0900 000 000",
    message: "Bạn cần một chiến dịch ra mắt, một mùa Tết hay một kệ hàng biết nói? Gửi mình vài dòng nhé.",
    website: { label: "ngochan.example.com", url: "#" },
    social: { label: "LinkedIn · Đinh Ngọc Hân", url: "#" },
    links: [
      { label: "Website", url: "#", handle: "ngochan.example.com" },
      { label: "LinkedIn", url: "#", handle: "Đinh Ngọc Hân" },
      { label: "Facebook", url: "#", handle: "@ngochan.mkt" }
    ]
  }
};
