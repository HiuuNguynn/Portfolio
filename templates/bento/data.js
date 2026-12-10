/*
  bento · data.js
  Toàn bộ nội dung của trang nằm ở đây (window.PORTFOLIO). Xem docs/SCHEMA.md.

  Ảnh: các ảnh trong img/photo/ là ảnh mẫu từ Unsplash (xem img/photo/CREDITS.md).
  Khi làm cho khách, thay bằng ảnh thật của chính họ, giữ nguyên đường dẫn hoặc sửa ở đây.
  Mọi trường ảnh nhận một chuỗi đường dẫn hoặc { src, alt, caption?, position? }
  (position là object-position của CSS, vd "50% 20%", để giữ mặt người trong khung cắt).

  Trường riêng của template này (đều tuỳ chọn, thiếu thì ô tương ứng tự ẩn):
  - meta.photoCredit     : một dòng ghi nguồn ảnh ở chân trang.
  - profile.photo        : ảnh chân dung thật (ô ảnh lớn cạnh tên). Thiếu thì dùng
                           profile.avatar, thiếu nữa thì hiện chữ cái đầu trên nền tím.
  - profile.photoCaption : chú thích nhỏ dưới ảnh chân dung, vd "Cầu Giấy, 2026".
  - profile.kicker       : dòng chữ nhỏ in hoa phía trên tên (cạnh profile.location).
  - profile.underline    : một cụm từ nằm trong tagline sẽ được gạch chân bằng nét tay.
  - profile.scene        : { src, alt, label, text, caption } ô ảnh thành phố / khuôn viên.
  - profile.availability : một dòng chữ thường trong ô Liên hệ (không hiện ở hero).
  - profile.facts[]      : { label, value } hiện khi mở ô "Về mình".
  - education[].gpa      : { value: "3.72", scale: "4.0" }. Thiếu thì đọc từ note dạng "GPA 3.72/4.0".
  - education[].courses[]: môn học tiêu biểu, hiện khi mở ô "Học tập".
  - education[].photo    : ảnh khuôn viên, hiện khi mở ô "Học tập".
  - experience[].metric  : { value, label } một con số, viết liền trong câu trên ô thực tập.
  - experience[].photo   : ảnh nền ô thực tập (cảng, kho, văn phòng). Thiếu thì ô là chữ.
  - projects[].cover     : ảnh dự án; projects[].coverAlt là mô tả ảnh.
  - activities[].photo   : ảnh nền ô "Hoạt động" (chỉ dùng của hoạt động đầu tiên).
  - languages[]          : { name, level, score (1–5), note? } cho ô "Ngoại ngữ".
  - timetable            : lịch tuần cho ô "Lịch tuần".
      days[]   : nhãn các cột, vd ["T2","T3",…]
      parts[]  : { key, label, time } các buổi trong ngày
      blocks[] : { day, part, type: "class" | "club", label } buổi bận; buổi không khai báo = rảnh
      note?    : một câu ghi chú
  Thứ tự ô trên điện thoại cố định trong index.html (phần CSS "mobile order").
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Nguyễn Gia Hưng · Sinh viên Kinh tế đối ngoại",
    description: "Hồ sơ của Nguyễn Gia Hưng, sinh viên năm cuối Kinh tế đối ngoại đang tìm kỳ thực tập xuất nhập khẩu, logistics hoặc phân tích thương mại.",
    photoCredit: "Ảnh mẫu: Unsplash"
  },

  profile: {
    name: "Nguyễn Gia Hưng",
    shortName: "Gia Hưng",
    role: "Sinh viên năm cuối Kinh tế đối ngoại",
    tagline: "Mình đọc được bộ chứng từ, làm được bảng số liệu thương mại và đang tìm một kỳ thực tập để làm việc thật.",
    underline: "làm việc thật",
    kicker: "Kinh tế đối ngoại, khoá 2023",
    bio: [
      "Mình học Kinh tế đối ngoại vì thích xem một lô hàng đi từ xưởng ở Việt Nam đến kệ hàng ở nước khác. Mùa hè vừa rồi mình đã làm chứng từ thật cho hàng đi Hàn Quốc và EU.",
      "Mình muốn thực tập ở bộ phận xuất nhập khẩu, logistics hoặc phân tích thị trường, nơi được giao việc cụ thể và có người chỉ ra chỗ mình làm chưa đúng."
    ],
    location: "Cầu Giấy, Hà Nội",
    availability: "Có thể bắt đầu thực tập từ 01/2027, 3,5 ngày mỗi tuần.",
    photo: {
      src: "img/photo/portrait.jpg",
      alt: "Gia Hưng ngồi trên ghế đá dưới tán cây, tay chống cằm, mặc áo dài tay xanh đen",
      caption: "Cầu Giấy, 2026",
      position: "58% 16%"
    },
    scene: {
      src: "img/photo/giang-duong.jpg",
      alt: "Dãy giảng đường kiểu Pháp sơn vàng với hàng cửa vòm, nắng trưa xuyên qua tán cây",
      label: "Khuôn viên",
      text: "Dãy B, nơi mình học hết các môn chuyên ngành từ năm hai.",
      caption: "Giờ nghỉ trưa, tháng 10/2026",
      position: "30% 50%"
    },
    cv: "#",
    facts: [
      { label: "Quê", value: "Vinh, Nghệ An" },
      { label: "Đi làm được", value: "3,5 ngày/tuần, cả ngày thứ Năm" },
      { label: "Ngoài giờ học", value: "Chạy bộ 5 km, pha cà phê phin" }
    ]
  },

  education: [
    {
      school: "Trường Đại học Kinh tế Hồng Lam",
      degree: "Cử nhân Kinh tế đối ngoại",
      period: "2023 – 2027",
      note: "GPA 3.72/4.0",
      gpa: { value: "3.72", scale: "4.0" },
      photo: { src: "img/photo/ha-noi.jpg", alt: "Tháp Rùa giữa hồ Hoàn Kiếm, phía sau là toà nhà bưu điện Hà Nội", caption: "Hồ Hoàn Kiếm, cách trường 25 phút xe buýt" },
      courses: ["Nghiệp vụ ngoại thương", "Thanh toán quốc tế", "Logistics quốc tế", "Vận tải & bảo hiểm", "Luật thương mại quốc tế", "Đàm phán quốc tế"]
    }
  ],

  awards: [
    { title: "Học bổng Khuyến khích học tập, 5 học kỳ", issuer: "ĐH Kinh tế Hồng Lam", year: "2024 – 2026" },
    { title: "Top 3 Ý tưởng Xuất khẩu Trẻ", issuer: "Quỹ Doanh nhân trẻ Sông Hồng", year: "2026" },
    { title: "Giải Nhì Olympic Kinh tế đối ngoại", issuer: "Khoa Kinh tế quốc tế", year: "2025" }
  ],

  languages: [
    { name: "Tiếng Anh", level: "IELTS 7.5", score: 4, note: "Thi 03/2026, Speaking 7.5" },
    { name: "Tiếng Trung", level: "HSK 4", score: 3, note: "Đọc được hợp đồng mẫu" },
    { name: "Tiếng Hàn", level: "TOPIK 2", score: 2, note: "Đang học thêm buổi tối" }
  ],

  experience: [
    {
      company: "Hải Lam Logistics",
      role: "Thực tập sinh chứng từ xuất nhập khẩu",
      period: "06/2026 – 09/2026",
      location: "Hà Nội",
      summary: "Hỗ trợ nhóm chứng từ hàng xuất đi Hàn Quốc và EU, chủ yếu là nông sản và đồ gỗ.",
      highlights: [
        "Chuẩn bị hơn 120 bộ chứng từ: invoice, packing list, C/O form AK và EUR.1",
        "Tự làm file Excel theo dõi lô hàng, cả nhóm dùng đến nay, giảm 30% thời gian đối soát",
        "Theo chân anh chị khai báo hải quan trên VNACCS cho 15 tờ khai"
      ],
      tags: ["Invoice", "Packing list", "C/O form AK"],
      metric: { value: "120", label: "bộ chứng từ trong một mùa hè" },
      photo: { src: "img/photo/cang-song.jpg", alt: "Kho bãi và xà lan chở hàng neo ở bờ sông, trời trong", caption: "Bãi hàng ven sông, nơi nhóm hay ra kiểm hàng", position: "50% 60%" }
    },
    {
      company: "Nhóm nghiên cứu Thương mại số, Khoa KTQT",
      role: "Cộng tác viên dữ liệu",
      period: "09/2025 – 05/2026",
      summary: "Làm sạch số liệu hải quan công khai và vẽ biểu đồ cho bài báo của giảng viên hướng dẫn.",
      highlights: ["Chuẩn hoá 6 năm số liệu xuất khẩu theo mã HS 4 số"]
    }
  ],

  testimonials: [
    {
      quote: "Hưng kỹ với từng con số, hỏi đúng chỗ và tự làm được file theo dõi mà cả nhóm đang dùng.",
      name: "Chị Đặng Thu Hà",
      role: "Trưởng nhóm chứng từ, Hải Lam Logistics"
    }
  ],

  projects: [
    {
      title: "Đưa robusta Đắk Lắk sang Seoul",
      slug: "robusta-seoul",
      category: "Nghiên cứu thị trường",
      year: "2026",
      role: "Trưởng nhóm 4 người",
      summary: "Kế hoạch xuất khẩu cà phê rang xay của một hợp tác xã Đắk Lắk vào các quán cà phê đặc sản ở Seoul.",
      problem: "Hợp tác xã có cà phê tốt nhưng chưa biết thuế, kênh phân phối và chứng nhận cần có ở Hàn Quốc.",
      idea: "Dùng ưu đãi thuế VKFTA và đi qua nhà nhập khẩu chuyên hàng đặc sản thay vì vào siêu thị.",
      steps: [
        "Phỏng vấn 12 chủ quán cà phê ở Seoul qua Zoom",
        "Tính giá CIF Busan cho 3 phương án vận tải",
        "Dựng dòng tiền 3 năm và điểm hoà vốn"
      ],
      result: { value: "Top 3", label: "Ý tưởng Xuất khẩu Trẻ 2026" },
      tags: ["VKFTA", "Giá CIF", "Phỏng vấn"],
      cover: "img/photo/quan-ca-phe.jpg",
      coverAlt: "Quán cà phê nắng chiều, vài người ngồi làm việc bên cửa kính",
      link: "#"
    },
    {
      title: "Dashboard xuất khẩu nông sản",
      slug: "nong-san-dashboard",
      category: "Phân tích dữ liệu",
      year: "2025",
      summary: "Bảng Power BI theo dõi kim ngạch 8 nhóm nông sản theo thị trường, lấy từ số liệu hải quan công khai.",
      result: { value: "8", label: "nhóm hàng theo dõi" },
      tags: ["Power BI", "Excel"],
      cover: "img/photo/ban-lam-viec.jpg",
      link: "#"
    },
    {
      title: "EVFTA và một xưởng may vừa",
      slug: "evfta-det-may",
      category: "Tiểu luận chuyên ngành",
      year: "2025",
      summary: "Đọc lộ trình giảm thuế và quy tắc xuất xứ “từ vải trở đi” qua trường hợp một xưởng may 300 công nhân.",
      result: { value: "9,5", label: "điểm tiểu luận" },
      tags: ["EVFTA", "Quy tắc xuất xứ"],
      cover: "img/photo/tau-cau.jpg",
      link: "#"
    }
  ],

  skills: [
    { group: "Nghiệp vụ", items: ["Incoterms 2020", "Bộ chứng từ XNK", "C/O & xuất xứ", "Thanh toán L/C", "Khai báo VNACCS"] },
    { group: "Dữ liệu & công cụ", items: ["Excel nâng cao", "Power BI", "Google Sheets"] },
    { group: "Làm việc", items: ["Thuyết trình", "Đàm phán", "Làm việc nhóm"] }
  ],

  activities: [
    {
      org: "CLB Thương mại Quốc tế iTrade",
      role: "Phó ban Đối ngoại",
      period: "2024 – nay",
      photo: { src: "img/photo/clb-itrade.jpg", alt: "Nhóm bạn trong CLB chụp ảnh chung, hai người mặc áo tốt nghiệp cầm hoa", caption: "Tiễn khoá trên tốt nghiệp, 2025", position: "50% 15%" },
      highlights: ["Mời 6 doanh nghiệp logistics về chia sẻ", "Tổ chức cuộc thi Incoterms cho 200 sinh viên"]
    },
    {
      org: "Đội Tình nguyện Mùa hè xanh",
      role: "Đội phó hậu cần",
      period: "Hè 2024, 2025",
      highlights: ["Lo hậu cần cho 40 tình nguyện viên trong 3 tuần ở Hà Giang"]
    },
    {
      org: "CLB Tranh biện Tiếng Anh",
      role: "Thành viên",
      period: "2023 – 2025",
      highlights: ["Bán kết giải tranh biện liên trường 2024"]
    }
  ],

  timetable: {
    days: ["T2", "T3", "T4", "T5", "T6", "T7"],
    parts: [
      { key: "sang", label: "Sáng", time: "7:30 – 11:30" },
      { key: "chieu", label: "Chiều", time: "13:30 – 17:30" }
    ],
    blocks: [
      { day: "T2", part: "sang", type: "class", label: "Thanh toán quốc tế" },
      { day: "T3", part: "chieu", type: "class", label: "Đàm phán quốc tế" },
      { day: "T4", part: "sang", type: "class", label: "Logistics quốc tế" },
      { day: "T4", part: "chieu", type: "club", label: "Họp CLB iTrade" },
      { day: "T6", part: "sang", type: "class", label: "Seminar khoá luận" }
    ],
    note: "Lịch học kỳ 2 năm học 2026 – 2027. Buổi họp CLB có thể dời nếu công ty cần."
  },

  contact: {
    email: "gia.hung@example.com",
    phone: "0900 000 000",
    message: "Anh chị cần một bạn thực tập kỹ chứng từ và chịu học? Mình có thể phỏng vấn ngay trong tuần.",
    links: [
      { label: "LinkedIn", url: "#", handle: "in/giahung" },
      { label: "Facebook", url: "#", handle: "giahung.ktdn" },
      { label: "Zalo", url: "#", handle: "0900 000 000" }
    ]
  }
};
