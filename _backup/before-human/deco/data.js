/* Nội dung demo, nhân vật và khách sạn đều hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Template "deco" dùng schema chung (templates/SCHEMA.md). Mỗi phần là một "tầng" của thang máy:
   Sảnh (hero + số liệu) → Giới thiệu → Công trình → Hành trình → Lời khách → Liên hệ.
   Phần nào thiếu dữ liệu thì tầng đó tự ẩn và số tầng được đánh lại.
   Hiện tối đa: 4 số liệu, 8 chip kỹ năng, 6 công trình, 4 kinh nghiệm, 3 lời khách, 3 giải thưởng.

   Trường TUỲ CHỌN riêng của template (thiếu thì dùng dự phòng hoặc ẩn):

   profile.headline        Câu lớn ở sảnh                               (thiếu: dùng profile.name)
   profile.headlineAccent  Cụm từ trong headline tô màu hồng phấn       (thiếu: không nhấn)
   profile.motto           Câu châm ngôn lớn ở tầng Giới thiệu          (thiếu: ẩn)
   profile.badges          [{ value, label }] tối đa 2 huy hiệu nổi cạnh chân dung
                           (thiếu: lấy 2 số liệu đầu trong stats)
   contact.hours           Giờ hẹn gặp, hiện dưới nút liên hệ           (thiếu: ẩn)
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Kim Phượng Trinh · Tổng quản lý khách sạn",
    description: "Kim Phượng Trinh, mười lăm năm vận hành khách sạn và khu nghỉ dưỡng năm sao: tiền khai trương, tái định vị, trải nghiệm khách và doanh thu."
  },

  profile: {
    name: "Kim Phượng Trinh",
    shortName: "Trinh",
    role: "Tổng quản lý khách sạn",
    headline: "Mỗi vị khách rời đi đều muốn quay lại.",
    headlineAccent: "quay lại",
    tagline: "Mười lăm năm vận hành khách sạn và khu nghỉ dưỡng năm sao, từ ngày cắt băng khai trương đến mùa cao điểm.",
    motto: "Sang trọng là khi khách không phải nhờ đến lần thứ hai.",
    bio: [
      "Tôi bắt đầu từ quầy lễ tân một khách sạn cũ ở Quận 1, nơi tôi học được rằng sự sang trọng nằm ở những điều nhỏ được làm đúng mỗi ngày.",
      "Hôm nay tôi dẫn dắt hơn 300 nhân sự, giữ cân bằng giữa trải nghiệm khách, con số doanh thu và một nơi làm việc mà đồng nghiệp muốn ở lại."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Nhận dự án tiền khai trương từ quý 2/2027",
    avatar: "img/avatar.svg",
    badges: [
      { value: "15 năm", label: "vận hành 5 sao" },
      { value: "4,8★", label: "điểm hài lòng" }
    ]
  },

  stats: [
    { value: "6", label: "khách sạn & resort đã khai trương" },
    { value: "91%", label: "công suất phòng bình quân" },
    { value: "+34%", label: "RevPAR sau tái định vị" },
    { value: "300+", label: "nhân sự đang dẫn dắt" }
  ],

  skills: [
    { group: "Vận hành", items: ["Tiền khai trương", "Tiêu chuẩn dịch vụ 5 sao", "Vận hành F&B", "Quản trị doanh thu"] },
    { group: "Con người & tài chính", items: ["Đào tạo đội ngũ", "Ngân sách & P&L", "Tái định vị thương hiệu", "Tiếng Anh · Tiếng Pháp"] }
  ],

  projects: [
    {
      title: "Tái định vị Thanh Liễu Grand",
      slug: "thanh-lieu-grand",
      category: "Tái định vị khách sạn",
      year: "2025",
      role: "Tổng quản lý",
      summary: "Đưa khách sạn xây năm 1930 giữa trung tâm Sài Gòn trở lại hạng năm sao sau 14 tháng vừa cải tạo vừa đón khách.",
      result: { value: "+34%", label: "RevPAR sau 12 tháng" },
      tags: ["Cải tạo", "Doanh thu", "Di sản"],
      cover: "img/thanh-lieu.svg",
      link: "#"
    },
    {
      title: "Khai trương Lam Kiều Côn Đảo",
      slug: "lam-kieu-con-dao",
      category: "Tiền khai trương",
      year: "2021",
      role: "GM tiền khai trương",
      summary: "Tuyển và đào tạo 180 nhân sự, mở cửa đúng hạn với 62 biệt thự hướng biển.",
      result: { value: "91%", label: "công suất năm đầu" },
      cover: "img/lam-kieu.svg",
      link: "#"
    },
    {
      title: "Năm phút đầu tiên ở sảnh",
      slug: "nam-phut-dau-tien",
      category: "Trải nghiệm khách",
      year: "2024",
      summary: "Bỏ quầy chờ, nhận phòng ngay tại ghế sảnh với trà sen chào khách.",
      result: { value: "4,8/5", label: "điểm hài lòng" },
      cover: "img/sanh-don.svg",
      link: "#"
    },
    {
      title: "Mây Rooftop",
      slug: "may-rooftop",
      category: "Vận hành F&B",
      year: "2023",
      summary: "Biến sân thượng bỏ trống thành điểm hẹn hoàng hôn của thành phố.",
      result: { value: "+21%", label: "doanh thu F&B" },
      cover: "img/may-rooftop.svg",
      link: "#"
    }
  ],

  experience: [
    {
      company: "Thanh Liễu Grand Sài Gòn",
      role: "Tổng quản lý",
      period: "2022 – nay",
      location: "TP. Hồ Chí Minh",
      summary: "Dẫn dắt khách sạn 210 phòng qua đợt cải tạo lớn nhất kể từ ngày mở cửa."
    },
    {
      company: "Lam Kiều Resort Côn Đảo",
      role: "Tổng quản lý tiền khai trương",
      period: "2019 – 2022",
      location: "Bà Rịa – Vũng Tàu",
      summary: "Xây đội ngũ, quy trình và bộ tiêu chuẩn dịch vụ từ con số không."
    },
    {
      company: "Vọng Nguyệt Boutique Đà Lạt",
      role: "Giám đốc khối Phòng",
      period: "2015 – 2019",
      location: "Lâm Đồng",
      summary: "Phụ trách lễ tân, buồng phòng và chương trình khách thân thiết."
    },
    {
      company: "Khách sạn Cẩm Tú Sài Gòn",
      role: "Lễ tân → Trưởng bộ phận Tiền sảnh",
      period: "2011 – 2015",
      location: "TP. Hồ Chí Minh",
      summary: "Bốn năm ở quầy, nơi tôi học tên khách trước khi học số phòng."
    }
  ],

  awards: [
    { title: "Tổng quản lý của năm", issuer: "Hiệp hội Lưu trú Phương Nam", year: "2025" },
    { title: "Khu nghỉ dưỡng mới xuất sắc", issuer: "Tạp chí Hành Trình Xanh", year: "2022" }
  ],

  testimonials: [
    {
      quote: "Chị Trinh nhớ tên con gái tôi từ lần trước. Đó là lý do cả nhà quay lại Côn Đảo mỗi mùa hè.",
      name: "Lý Hoài Nam",
      role: "Khách lưu trú thân thiết"
    },
    {
      quote: "Một tổng quản lý đọc được bảng P&L và cũng sẵn sàng cầm khay khi sảnh đông.",
      name: "Đặng Quốc Bảo",
      role: "Chủ đầu tư, Tập đoàn Thanh Liễu"
    },
    {
      quote: "Chị dạy chúng tôi rằng dịch vụ tốt bắt đầu từ cách đối xử với nhau trong bếp.",
      name: "Võ Thị Mai",
      role: "Bếp trưởng, Mây Rooftop"
    }
  ],

  contact: {
    email: "trinh.kim@example.com",
    phone: "0900 000 000",
    message: "Đang chuẩn bị khai trương hay cần làm mới một khách sạn? Hãy hẹn tôi một buổi trà chiều ở sảnh.",
    hours: "Thứ Hai – Thứ Sáu · 14:00 – 17:00",
    links: [
      { label: "LinkedIn", url: "#", handle: "/in/kimphuongtrinh" },
      { label: "Zalo", url: "#", handle: "0900 000 000" }
    ]
  }
};
