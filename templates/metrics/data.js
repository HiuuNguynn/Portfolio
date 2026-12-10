/*
  metrics · data.js
  Toàn bộ nội dung của trang nằm ở đây (window.PORTFOLIO). Xem docs/SCHEMA.md.

  Ảnh: mọi ảnh trong img/photo/ là ảnh minh hoạ từ Unsplash (xem img/photo/CREDITS.md).
  Khách hàng thay bằng ảnh của chính mình: giữ tên file, hoặc đổi đường dẫn bên dưới.

  Trường riêng của mẫu "metrics" (đều tuỳ chọn, thiếu thì tự ẩn hoặc dùng mặc định):
  - profile.photo:     ảnh chân dung thật ở đầu thẻ hồ sơ. Thiếu thì dùng profile.avatar, rồi tới chữ viết tắt.
  - profile.photoAlt / .photoCaption: mô tả ảnh cho trình đọc màn hình, và chú thích nhỏ (nơi chụp, năm).
  - field:             ô ảnh "hiện trường" trong dashboard đầu trang: { photo, alt, title?, caption? }.
  - stats:             tối đa 3 thẻ KPI, nên là số liệu thật của dashboard, kèm thời kỳ trong nhãn.
  - stats[].delta:     chip thay đổi cạnh con số, ví dụ "▲ 12%". Bắt đầu bằng "−" hoặc "▼" thì chip màu hổ phách.
  - stats[].spark:     dãy 6–12 số để vẽ sparkline nhỏ trong thẻ KPI.
  - dashboard:         biểu đồ lớn ở đầu trang.
                       { title, note?, series: [{ label, unit, points: [{ x, v }], annotate?: [{ at, text }] }] }
                       Nhiều series thì có nút chuyển. "at" là vị trí điểm (bắt đầu từ 0).
                       Số thập phân viết bằng dấu chấm trong data (3.1), trang tự hiện dấu phẩy (3,1).
                       better: "down" khi giảm là tốt (chip thay đổi khi đó vẫn màu xanh).
  - week:              vòng donut "Một tuần làm việc": [{ label, value }], value là phần trăm.
  - tools:             thanh mức độ thành thạo: [{ name, level (0–100), years? }], tối đa 8.
                       Không có tools thì trang hiện skills[] dạng chip.
  - projects[].cover:  ảnh bối cảnh thật (kệ hàng, cửa hàng, kho). .coverAlt mô tả ảnh đó.
  - projects[].chart:  hình biểu đồ (SVG/PNG) đặt chồng lên góc ảnh bìa, như ảnh chụp dashboard của dự án.
  - projects[].tools:  công cụ dùng để lọc dự án, ví dụ ["SQL", "Power BI"]. Thiếu thì lọc theo tags.
  - projects[].result.down: true khi con số kết quả là mức giảm tốt (hiện mũi tên xuống).
  - experience[].start / .end: "MM/YYYY" cho biểu đồ Gantt. Thiếu thì tự đọc từ period ("nay" = hiện tại).
  - education[].start / .end: như trên; học vấn hiện thành hàng sọc trên Gantt.

  Mẹo: mở index.html?theme=dark để xem giao diện tối. Lựa chọn của người xem được lưu trong localStorage.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Hoàng Đức Anh · Data Analyst bán lẻ",
    description: "Hoàng Đức Anh phân tích dữ liệu bán lẻ: dự báo nhu cầu, tồn kho, khuyến mãi và dashboard cho chuỗi 120 cửa hàng."
  },

  profile: {
    name: "Hoàng Đức Anh",
    shortName: "Đức Anh",
    role: "Data Analyst · Bán lẻ",
    tagline: "Tôi biến dữ liệu của 120 cửa hàng thành quyết định nhập hàng, giá và khuyến mãi mỗi sáng thứ Hai.",
    bio: [
      "Sáu năm phân tích cho chuỗi bán lẻ, tôi quen đi từ câu hỏi của quản lý cửa hàng xuống bảng SQL rồi quay lại bằng một câu trả lời rõ ràng.",
      "Tôi thích báo cáo ngắn: một con số, một biểu đồ, một việc cần làm."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Nhận dự án freelance từ 02/2027",
    photo: "img/photo/duc-anh.jpg",
    photoAlt: "Hoàng Đức Anh, áo sơ mi kẻ sọc, đeo kính gọng tròn, đứng cạnh cửa kính văn phòng",
    photoCaption: "Văn phòng Xanh Mart, Quận 7 · 2026",
    cv: "#"
  },

  field: {
    photo: "img/photo/quay-ca.jpg",
    alt: "Quầy cá tươi trong siêu thị: nhân viên làm cá sau quầy kính, bảng giá viết phấn cá bớp, cá mú, đầu cá chẽm",
    title: "Hiện trường",
    caption: "Quầy cá tươi, Xanh Mart Quận 7. 6:40 sáng thứ Hai, lúc đơn đặt hàng được chốt."
  },

  stats: [
    { value: "42 tỷ ₫", label: "Doanh thu tăng thêm từ đề xuất, 2024–2026", delta: "▲ 38% so với 2025", spark: [4, 6, 5, 9, 12, 14, 19, 24, 31, 42] },
    { value: "−18%", label: "Hàng tồn quá hạn, 120 cửa hàng", delta: "▼ 18% trong 12 tháng", spark: [30, 29, 31, 27, 26, 24, 22, 21, 19, 18] },
    { value: "35", label: "Dashboard được mở mỗi ngày", delta: "▲ 9 trong quý này", spark: [6, 9, 12, 15, 18, 22, 26, 31, 35] }
  ],

  dashboard: {
    title: "Tác động theo quý",
    note: "Số liệu minh hoạ từ các dự án tại Xanh Mart, 2024–2026",
    series: [
      {
        label: "Doanh thu tăng thêm",
        unit: "tỷ ₫",
        points: [
          { x: "Q1·24", v: 1.2 }, { x: "Q2·24", v: 1.8 }, { x: "Q3·24", v: 1.6 }, { x: "Q4·24", v: 2.9 },
          { x: "Q1·25", v: 3.1 }, { x: "Q2·25", v: 3.8 }, { x: "Q3·25", v: 3.5 }, { x: "Q4·25", v: 5.2 },
          { x: "Q1·26", v: 4.9 }, { x: "Q2·26", v: 5.6 }, { x: "Q3·26", v: 5.4 }, { x: "Q4·26", v: 6.3 }
        ],
        annotate: [{ at: 3, text: "Mô hình dự báo lên sóng" }, { at: 7, text: "Khuyến mãi theo giỏ hàng" }]
      },
      {
        label: "Tỉ lệ hết hàng",
        unit: "%",
        better: "down",
        points: [
          { x: "Q1·24", v: 9.8 }, { x: "Q2·24", v: 9.1 }, { x: "Q3·24", v: 8.6 }, { x: "Q4·24", v: 7.2 },
          { x: "Q1·25", v: 6.4 }, { x: "Q2·25", v: 5.9 }, { x: "Q3·25", v: 5.1 }, { x: "Q4·25", v: 4.6 },
          { x: "Q1·26", v: 4.1 }, { x: "Q2·26", v: 3.7 }, { x: "Q3·26", v: 3.4 }, { x: "Q4·26", v: 3.1 }
        ],
        annotate: [{ at: 3, text: "Cảnh báo tồn kho tự động" }]
      },
      {
        label: "Giờ báo cáo tiết kiệm",
        unit: "giờ/tuần",
        points: [
          { x: "Q1·24", v: 4 }, { x: "Q2·24", v: 7 }, { x: "Q3·24", v: 11 }, { x: "Q4·24", v: 14 },
          { x: "Q1·25", v: 18 }, { x: "Q2·25", v: 22 }, { x: "Q3·25", v: 25 }, { x: "Q4·25", v: 27 },
          { x: "Q1·26", v: 31 }, { x: "Q2·26", v: 34 }, { x: "Q3·26", v: 36 }, { x: "Q4·26", v: 40 }
        ],
        annotate: [{ at: 4, text: "Chuyển báo cáo Excel sang Power BI" }]
      }
    ]
  },

  week: [
    { label: "Truy vấn & làm sạch dữ liệu", value: 35 },
    { label: "Mô hình & phân tích", value: 25 },
    { label: "Dashboard & báo cáo", value: 22 },
    { label: "Ngồi với cửa hàng", value: 18 }
  ],

  tools: [
    { name: "SQL", level: 95, years: "6 năm" },
    { name: "Power BI", level: 92, years: "5 năm" },
    { name: "Python · pandas", level: 88, years: "5 năm" },
    { name: "Excel nâng cao", level: 90, years: "7 năm" },
    { name: "Thống kê & A/B test", level: 80, years: "4 năm" },
    { name: "dbt", level: 70, years: "2 năm" },
    { name: "Airflow", level: 58, years: "1 năm" }
  ],

  skills: [
    { group: "Công cụ", items: ["SQL", "Power BI", "Python", "Excel", "dbt", "Airflow"] }
  ],

  experience: [
    {
      company: "Chuỗi siêu thị Xanh Mart",
      role: "Senior Data Analyst",
      period: "03/2023 – nay",
      location: "TP. Hồ Chí Minh",
      summary: "Phụ trách dự báo nhu cầu và khuyến mãi cho 120 cửa hàng.",
      highlights: ["−18% hàng tồn quá hạn", "35 dashboard vận hành"]
    },
    {
      company: "Thời trang Lụa Việt",
      role: "Data Analyst",
      period: "06/2021 – 02/2023",
      location: "TP. Hồ Chí Minh",
      summary: "Xây kho dữ liệu bán hàng online và offline đầu tiên của công ty.",
      highlights: ["+24% khách quay lại"]
    },
    {
      company: "Cửa hàng tiện lợi Góc Phố 24h",
      role: "BI Intern → Junior Analyst",
      period: "07/2020 – 05/2021",
      summary: "Tự động hoá báo cáo doanh số ngày cho 40 cửa hàng."
    }
  ],

  education: [
    { school: "Đại học Thống kê Phương Nam", degree: "Cử nhân Hệ thống thông tin quản lý", period: "09/2016 – 06/2020", note: "GPA 3,6/4,0" }
  ],

  projects: [
    {
      title: "Dự báo nhu cầu cho 120 cửa hàng",
      slug: "du-bao-nhu-cau",
      category: "Dự báo",
      year: "2025",
      role: "Phân tích chính",
      summary: "Mô hình dự báo theo tuần cho 4.000 mã hàng tươi, chạy tự động mỗi sáng thứ Hai.",
      problem: "Cửa hàng đặt hàng theo cảm tính, rau và sữa vừa hết sớm vừa bỏ đi nhiều.",
      idea: "Kết hợp lịch sử bán, thời tiết và lịch khuyến mãi trong một mô hình đơn giản mà quản lý cửa hàng hiểu được.",
      steps: ["Làm sạch 3 năm dữ liệu bán", "Thử 4 mô hình, chọn bản dễ giải thích", "Đưa đề xuất đặt hàng vào Power BI"],
      result: { value: "−31%", label: "hàng tươi bị huỷ", down: true },
      tools: ["Python", "SQL"],
      cover: "img/photo/rau-cu.jpg",
      coverAlt: "Kệ rau củ tươi xếp theo ô: xà lách, ớt chuông, dưa leo, bắp cải, súp lơ",
      chart: "img/chart-forecast.svg",
      link: "#"
    },
    {
      title: "Dashboard doanh thu toàn chuỗi",
      slug: "dashboard-doanh-thu",
      category: "Báo cáo",
      year: "2024",
      role: "Thiết kế & xây dựng",
      summary: "Một trang duy nhất cho ban giám đốc: doanh thu, biên lợi nhuận và cửa hàng cần chú ý.",
      problem: "Mỗi sáng có 14 file Excel gửi qua email, số liệu không khớp nhau.",
      idea: "Gom về một mô hình dữ liệu chung, mỗi vai trò thấy đúng phần mình cần.",
      steps: ["Phỏng vấn 9 người dùng", "Chuẩn hoá 6 nguồn dữ liệu", "Ra mắt và đo mức sử dụng"],
      result: { value: "40 giờ", label: "tiết kiệm mỗi tuần" },
      tools: ["Power BI", "SQL"],
      cover: "img/photo/loi-di.jpg",
      coverAlt: "Lối đi dài giữa hai dãy kệ hàng khô trong siêu thị, đèn trần chạy thẳng về cuối",
      chart: "img/chart-dashboard.svg",
      link: "#"
    },
    {
      title: "Phân tích giỏ hàng",
      slug: "phan-tich-gio-hang",
      category: "Khuyến mãi",
      year: "2025",
      summary: "Tìm cặp sản phẩm hay mua cùng nhau để thiết kế combo và sắp xếp kệ.",
      problem: "Combo khuyến mãi được chọn theo kinh nghiệm, hiệu quả không đều.",
      idea: "Đo độ nâng (lift) giữa các nhóm hàng từ 18 triệu hoá đơn.",
      steps: ["Viết truy vấn ghép hoá đơn", "Tính support, confidence, lift", "Thử combo ở 12 cửa hàng"],
      result: { value: "+12%", label: "giá trị giỏ hàng" },
      tools: ["SQL", "Python"],
      cover: "img/photo/xe-day.jpg",
      coverAlt: "Xe đẩy siêu thị màu xanh ở tiền cảnh, phía sau là khu thu ngân đông người",
      chart: "img/chart-basket.svg",
      link: "#"
    },
    {
      title: "Cohort khách hàng thân thiết",
      slug: "cohort-khach-hang",
      category: "Khách hàng",
      year: "2022",
      summary: "Theo dõi tỉ lệ quay lại theo tháng đăng ký thẻ thành viên.",
      problem: "Không ai biết chương trình tích điểm có giữ chân khách hay không.",
      idea: "Bảng cohort đơn giản, cập nhật hằng tháng, đọc được trong 30 giây.",
      result: { value: "+24%", label: "khách quay lại sau 3 tháng" },
      tools: ["SQL"],
      cover: "img/photo/tu-mat.jpg",
      coverAlt: "Một khách hàng đeo ba lô đứng chọn sữa chua trước tủ mát của cửa hàng tiện lợi",
      chart: "img/chart-cohort.svg",
      link: "#"
    },
    {
      title: "Bản đồ hết hàng theo cửa hàng",
      slug: "ban-do-het-hang",
      category: "Tồn kho",
      year: "2026",
      summary: "Cảnh báo sớm mã hàng sắp hết, xếp theo cửa hàng và theo doanh thu bị mất.",
      problem: "Hết hàng chỉ được phát hiện khi khách phàn nàn.",
      idea: "So tồn kho với dự báo bán hằng giờ, đánh dấu cửa hàng có nguy cơ.",
      result: { value: "3,1%", label: "tỉ lệ hết hàng, từ 9,8%", down: true },
      tools: ["Power BI", "SQL"],
      cover: "img/photo/quay-nuoc.jpg",
      coverAlt: "Dãy tủ mát nước trái cây đóng chai, hàng phía trước đã vơi",
      chart: "img/chart-stockout.svg",
      link: "#"
    },
    {
      title: "A/B test giá khuyến mãi",
      slug: "ab-test-gia",
      category: "Thử nghiệm",
      year: "2026",
      summary: "Thử ba mức giảm giá ở 60 cửa hàng để tìm điểm cân bằng giữa doanh số và lợi nhuận.",
      problem: "Giảm sâu bán được nhiều nhưng lợi nhuận đi xuống.",
      idea: "Chia cặp cửa hàng tương đồng, đo cả doanh số lẫn biên lợi nhuận.",
      result: { value: "+2,4 điểm", label: "biên lợi nhuận" },
      tools: ["Python"],
      cover: "img/photo/ke-trai-cay.jpg",
      coverAlt: "Kệ trái cây cam, táo, chanh kèm thẻ giá nhỏ trên từng ngăn",
      chart: "img/chart-abtest.svg",
      link: "#"
    }
  ],

  awards: [
    { title: "Giải nhất Hackathon Dữ liệu Bán lẻ", issuer: "Hiệp hội Bán lẻ Phương Nam", year: "2025" },
    { title: "Chứng chỉ Phân tích dữ liệu nâng cao", issuer: "Học viện Số Sài Gòn", year: "2023" },
    { title: "Nhân viên xuất sắc năm", issuer: "Xanh Mart", year: "2024" }
  ],

  testimonials: [
    {
      quote: "Đức Anh nói chuyện với cửa hàng trưởng bằng ngôn ngữ của họ. Lần đầu tiên báo cáo được đọc thật.",
      name: "Trần Thu Hà",
      role: "Giám đốc vận hành, Xanh Mart"
    },
    {
      quote: "Bảng đề xuất đặt hàng mỗi sáng giúp tôi bớt nửa tiếng và gần như không còn vứt rau.",
      name: "Lê Văn Phúc",
      role: "Cửa hàng trưởng, Xanh Mart Quận 7"
    },
    {
      quote: "Cậu ấy luôn hỏi “con số này để làm gì?” trước khi vẽ bất kỳ biểu đồ nào.",
      name: "Phạm Ngọc Lan",
      role: "Trưởng phòng marketing, Lụa Việt"
    }
  ],

  contact: {
    email: "ducanh.data@example.com",
    phone: "0900 000 000",
    message: "Có một câu hỏi về dữ liệu bán hàng? Gửi cho tôi, tôi trả lời bằng một biểu đồ.",
    links: [
      { label: "LinkedIn", url: "#", handle: "in/hoangducanh" },
      { label: "GitHub", url: "#", handle: "@ducanh-data" },
      { label: "Kaggle", url: "#", handle: "@ducanh" }
    ]
  }
};
