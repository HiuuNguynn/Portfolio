/* Nội dung demo, nhân vật và khách sạn đều hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Template "deco" dùng schema chung (docs/SCHEMA.md). Mỗi phần là một "tầng" của thang máy:
   Sảnh (ảnh + bảng tên) → Giới thiệu → Công trình → Hành trình → Lời khách → Liên hệ.
   Phần nào thiếu dữ liệu thì tầng đó tự ẩn và số tầng được đánh lại.
   Hiện tối đa: 2 số liệu (viết thành câu ở tầng Giới thiệu), 8 kỹ năng, 6 công trình,
   4 kinh nghiệm, 3 lời khách, 3 giải thưởng.

   ẢNH: các ảnh trong img/photo/ là ảnh demo từ Unsplash (ghi nguồn ở img/photo/CREDITS.md).
   Ảnh thật của khách thay vào cùng tên file, hoặc trỏ đường dẫn mới ở đây.

   Trường TUỲ CHỌN riêng của template (thiếu thì dùng dự phòng hoặc ẩn):

   profile.photo           Ảnh chân dung lớn bên trái sảnh (60% màn hình)
                           (thiếu: dùng profile.avatar, rồi tới chữ cái đầu trên bảng đồng)
   profile.photoAlt        Mô tả ảnh chân dung                          (thiếu: "Chân dung <tên>")
   profile.photoCaption    Chú thích nhỏ ở góc ảnh, nên có nơi chụp và năm (thiếu: ẩn)
   profile.photoPosition   object-position của ảnh, vd "38% 30%"        (thiếu: "50% 30%")
   profile.headline        Câu lớn dưới tên ở sảnh                      (thiếu: ẩn)
   profile.headlineAccent  Cụm từ trong headline được gạch chân tay     (thiếu: không nhấn)
   profile.motto           Câu trích lớn ở tầng Giới thiệu              (thiếu: ẩn)
   profile.detailPhoto     { src, alt, caption } ảnh chi tiết nơi làm việc ở tầng Giới thiệu (thiếu: ẩn)
   project.coverAlt        Mô tả ảnh bìa công trình                     (thiếu: dùng tên công trình)
   contact.photo           { src, alt } ảnh trong vòm cửa ở tầng Liên hệ (thiếu: vòm chỉ có chữ)
   contact.hours           Giờ hẹn gặp, hiện dưới nút liên hệ           (thiếu: ẩn)
   meta.photoCredit        Dòng ghi nguồn ảnh ở chân trang               (thiếu: ẩn)
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Kim Phượng Trinh · Tổng quản lý khách sạn",
    description: "Kim Phượng Trinh, mười lăm năm vận hành khách sạn và khu nghỉ dưỡng năm sao: tiền khai trương, tái định vị, trải nghiệm khách và doanh thu.",
    photoCredit: "Ảnh demo: Unsplash"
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
    photo: "img/photo/trinh-ha-noi.jpg",
    photoAlt: "Kim Phượng Trinh mặc áo trắng, mỉm cười đứng trước sảnh một khách sạn cổ trên phố Hà Nội",
    photoCaption: "Khảo sát khách sạn ở Hoàn Kiếm, Hà Nội · 2025",
    photoPosition: "40% 30%",
    detailPhoto: {
      src: "img/photo/quay-le-tan.jpg",
      alt: "Quầy lễ tân đá cẩm thạch đen viền đồng, đèn bàn tròn và vách hoa văn quạt màu vàng",
      caption: "Quầy lễ tân mới của Thanh Liễu Grand, đá đen viền đồng, 2024"
    }
  },

  stats: [
    { value: "6", label: "khách sạn và resort tôi đã đưa vào hoạt động từ ngày đầu" },
    { value: "91%", label: "công suất phòng bình quân năm 2025 ở Thanh Liễu Grand" }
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
      cover: "img/photo/thanh-lieu-sanh.jpg",
      coverAlt: "Sảnh khách sạn cổ với trần ô kẻ, cửa vòm dẫn lên cầu thang và thảm hoa văn quạt đen trắng",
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
      cover: "img/photo/lam-kieu-ho-boi.jpg",
      coverAlt: "Hồ bơi tràn bờ chạy thẳng ra biển, hai bên hàng dừa và ô lá, xa xa là đảo",
      link: "#"
    },
    {
      title: "Năm phút đầu tiên ở sảnh",
      slug: "nam-phut-dau-tien",
      category: "Trải nghiệm khách",
      year: "2024",
      summary: "Bỏ quầy chờ, nhận phòng ngay tại ghế sảnh với trà sen chào khách.",
      result: { value: "4,8/5", label: "điểm hài lòng" },
      cover: "img/photo/sanh-don-khach.jpg",
      coverAlt: "Sảnh khách sạn có đèn chùm pha lê, quầy lễ tân vàng ấm và nhân viên đang đón khách",
      link: "#"
    },
    {
      title: "Mây Pool Lounge",
      slug: "may-pool-lounge",
      category: "Vận hành F&B",
      year: "2023",
      summary: "Hồ bơi vắng khách sau sáu giờ tối thành quầy bar hoàng hôn, có nhạc sống mỗi thứ Sáu.",
      result: { value: "+21%", label: "doanh thu F&B" },
      cover: "img/photo/may-ho-boi.jpg",
      coverAlt: "Hồ bơi resort lúc chạng vạng, hàng ghế nằm trắng và hàng dừa phản chiếu trên mặt nước",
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
      role: "Bếp trưởng, Mây Pool Lounge"
    }
  ],

  contact: {
    email: "trinh.kim@example.com",
    phone: "0900 000 000",
    message: "Đang chuẩn bị khai trương hay cần làm mới một khách sạn? Hãy hẹn tôi một buổi trà chiều ở sảnh.",
    hours: "Thứ Hai – Thứ Sáu · 14:00 – 17:00",
    photo: {
      src: "img/photo/cua-so-bien.jpg",
      alt: "Khung cửa gỗ chạm lưới mở ra ban công nhìn thẳng xuống biển Sơn Trà, Đà Nẵng"
    },
    links: [
      { label: "LinkedIn", url: "#", handle: "/in/kimphuongtrinh" },
      { label: "Zalo", url: "#", handle: "0900 000 000" }
    ]
  }
};
