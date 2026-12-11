/* Nội dung demo, nhân vật hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Mẫu "deck-pop" là một bộ slide 9 trang: Bìa → Giới thiệu → Học vấn → Kỹ năng → Kinh nghiệm
   → Dự án → Dự án tâm đắc → Liên hệ → Cảm ơn. Thiếu mục nào thì slide đó tự ẩn.

   Template chỉ hiển thị tối đa: 3 số liệu, 3 học vấn, 3 nhóm kỹ năng × 4 mục, 3 kinh nghiệm × 3 ý,
   4 dự án, 3 ý cho dự án tâm đắc. Dữ liệu có thể nhiều hơn, template tự lấy các mục đầu tiên.
   Giới thiệu chỉ lấy tối đa 3 câu đầu của bio.

   Trường riêng của template "deck-pop" (đều không bắt buộc, thiếu thì có giá trị mặc định):
   - deck.coverWord   : chữ khổng lồ ở trang bìa. Mặc định: "PORTFOLIO".
   - deck.date        : chữ nhỏ ở góc bìa, vd "12 / 2026". Mặc định: tháng / năm hiện tại.
   - deck.badge       : nhãn vàng dán cạnh hình người ở bìa. Mặc định: ẩn.
   - deck.poses       : ảnh người tách nền (PNG/WebP/SVG nền trong suốt) cho từng slide:
                        { cover, about, skills, experience, best, thanks }.
                        Thiếu ảnh nào thì dùng profile.avatar; không có avatar thì slide đó không có người.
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
    badge: "6 năm FMCG & bán lẻ",
    poses: {
      cover: "img/pose-cover.svg",
      about: "img/pose-hello.svg",
      skills: "img/pose-balance.svg",
      experience: "img/pose-walk.svg",
      best: "img/pose-point.svg",
      thanks: "img/pose-hello.svg"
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
    avatar: "img/pose-hello.svg"
  },

  stats: [
    { value: "6+", label: "năm làm FMCG & bán lẻ" },
    { value: "40+", label: "chiến dịch đã chạy" },
    { value: "12", label: "thương hiệu đồng hành" }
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
      cover: "img/snack-launch.svg",
      link: "#"
    },
    {
      title: "Tết Sum Vầy",
      slug: "tet-sum-vay",
      category: "Chiến dịch mùa Tết",
      year: "2023",
      summary: "Hộp quà Tết in lời chúc riêng cho từng gia đình, bán qua siêu thị và sàn thương mại điện tử.",
      result: { value: "+64%", label: "doanh số mùa Tết" },
      cover: "img/tet-campaign.svg",
      link: "#"
    },
    {
      title: "App thành viên Xanh Mart",
      slug: "xanh-mart-app",
      category: "Loyalty app",
      year: "2024",
      summary: "Tích điểm bằng mã QR, đổi quà ngay tại quầy, nhắc mua lại theo thói quen từng người.",
      result: { value: "420K", label: "thành viên sau 9 tháng" },
      cover: "img/loyalty-app.svg",
      link: "#"
    },
    {
      title: "Pop-up Bắp Mây",
      slug: "popup-bap-may",
      category: "Retail pop-up",
      year: "2022",
      summary: "Gian hàng dùng thử 9m² ở trung tâm thương mại, xoay vòng qua 6 thành phố trong 2 tháng.",
      result: { value: "52K", label: "lượt dùng thử" },
      cover: "img/popup-store.svg",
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
