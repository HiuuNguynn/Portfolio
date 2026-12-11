/* Nội dung demo, nhân vật hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.
   Ảnh trong img/photo/ là ảnh demo từ Unsplash (ghi nguồn ở img/photo/CREDITS.md); ảnh thật của khách sẽ thay vào đúng các đường dẫn này.

   Mẫu "ledger" dùng SCHEMA.md chung, cộng thêm các trường TUỲ CHỌN sau (thiếu thì mẫu tự bỏ qua):

   profile.photo        "img/photo/portrait.jpg"  chân dung thật trên bìa báo cáo (ảnh dọc, mặt ở 1/4 trên).
                        Thiếu: dùng profile.avatar, rồi tới chữ cái đầu của tên. Ảnh lỗi cũng tự chuyển sang chữ cái đầu.
   profile.photoAlt     mô tả ảnh chân dung cho trình đọc màn hình.
   profile.photoCaption chú thích nhỏ ở góc ảnh bìa. Thiếu: ẩn.
   profile.reportYear   "2026"                năm in to trên bìa. Thiếu: lấy năm hiện tại.
   profile.credentials  "ACCA · CFA Level II" in cạnh chức danh trên bìa và trên con dấu ở phần liên hệ.
   profile.chips        ["Ngân sách & dự báo", …]  3–5 mảng chuyên môn, in thành một dòng trên bìa. Thiếu: lấy 4 nhóm kỹ năng đầu.
   profile.facts        [{ label, value }]    2 dòng nhỏ dưới vòng phân bổ năng lực. Thiếu: dùng availability, location.
   profile.signature    "img/signature.svg"   chữ ký. Thiếu: in tên bằng chữ viết tay.
   profile.statsNote    một câu dẫn cạnh bảng số liệu chính. Thiếu: dùng câu mặc định.
   profile.cityPhoto    { src, alt, caption } ảnh thành phố trải ngang đầu phần kinh nghiệm. Thiếu: ẩn.

   stats[].delta        "+7,9%"               biến động cạnh con số. stats[].good: true = xanh ▲, false = đỏ ▼.
                        Bìa in 2 số liệu (ưu tiên good: true); bảng "Số liệu chính" in đủ, tối đa 4 dòng, tự đếm lên.
   ticker               [{ label, value, delta?, good? }]  dải chỉ số chạy chậm dưới bìa. Thiếu: ẩn.

   skills[].weight      30                    tỷ trọng (%) trên vòng "phân bổ năng lực". Thiếu: tính theo số kỹ năng.
   experience[].figure  { value, label }      một con số nổi bật của mỗi chương.
   experience[].photo   "img/photo/…jpg"      ảnh bối cảnh của chương (văn phòng, cuộc họp). experience[].photoAlt: mô tả ảnh.
                        period nên theo dạng "MM/YYYY – MM/YYYY" hoặc "MM/YYYY – nay" để vẽ thanh thời gian.

   projects[].cover     "img/photo/…jpg"      ảnh minh hoạ dự án, bấm để phóng to. projects[].coverAlt: mô tả ảnh.
   projects[].result    { value, label, good? }  con số lớn, tự đếm lên. good:false = đỏ.
   projects[].deltas    [{ value, label, good? }]  1–2 biến động phụ.
   projects[].chart     biểu đồ SVG vẽ từ số liệu (thiếu thì hiện ảnh cover):
     { type: "waterfall", title, unit, goodWhen: "down"|"up", steps: [{ label, value, total? }] }
         bước total không có value thì tự cộng dồn.
     { type: "bar", title, unit, categories: [...], series: [{ name, values }], marker?: { index, label }, target?: { value, label } }
     { type: "line", title, unit, categories: [...], series: [{ name, values, style: "actual"|"forecast"|"baseline" }] }

   Mẫu hiện tối đa 4 số liệu, 3 kinh nghiệm, 3 dự án, 6 kỹ năng. Dữ liệu có thể nhiều hơn.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Lê Quang Huy · Báo cáo thường niên 2026",
    description: "Lê Quang Huy, chuyên viên phân tích tài chính FP&A, ACCA: năm năm kiểm toán Big4, ba năm FP&A ngành hàng tiêu dùng."
  },

  profile: {
    name: "Lê Quang Huy",
    shortName: "Huy",
    role: "Chuyên viên phân tích tài chính (FP&A)",
    credentials: "ACCA · CFA Level II",
    reportYear: "2026",
    tagline: "Chuyên viên FP&A, thành viên ACCA. Mình biến bảng tính thành những quyết định mà Ban điều hành dùng được ngay.",
    chips: ["Ngân sách & dự báo", "IFRS", "Power BI", "SAP FI/CO"],
    bio: [
      "Năm năm ở một hãng kiểm toán Big4 dạy mình đọc báo cáo tài chính từ dòng cuối lên và luôn hỏi “vì sao số này lệch?”.",
      "Ba năm nay mình làm FP&A ở một công ty hàng tiêu dùng, dùng số liệu để quyết định điều sắp xảy ra thay vì chỉ kiểm tra điều đã qua.",
      "Mình muốn ngồi cùng bàn với người làm kinh doanh."
    ],
    facts: [
      { label: "Mục tiêu", value: "FP&A Manager từ 01/2027" },
      { label: "Nơi làm việc", value: "Hà Nội, sẵn sàng đi công tác" }
    ],
    location: "Hà Nội",
    availability: "Nhận vị trí mới từ 01/2027",
    photo: "img/photo/portrait.jpg",
    photoAlt: "Lê Quang Huy đeo kính, mặc sơ mi xanh nhạt, cầm bìa hồ sơ đỏ và bút, đứng trước phông vàng",
    photoCaption: "Chân dung chụp cho báo cáo, 09/2026",
    cityPhoto: { src: "img/photo/hanoi-skyline.jpg", alt: "Các toà nhà văn phòng ở Hà Nội dưới bầu trời sắp mưa", caption: "Hà Nội, một chiều sắp mưa" },
    signature: "img/signature.svg",
    cv: "#"
  },

  stats: [
    { value: "8", label: "năm làm nghề", delta: "5 năm Big4" },
    { value: "42,6 tỷ", label: "chi phí tiết kiệm", delta: "−14,7% chi phí", good: true },
    { value: "2.610 tỷ", label: "ngân sách phụ trách", delta: "+7,9% so với 2025", good: true },
    { value: "4,8%", label: "sai số dự báo", delta: "−9,4 điểm %", good: true }
  ],

  ticker: [
    { label: "Ngân sách", value: "2.610 tỷ", delta: "+7,9%", good: true },
    { label: "MAPE dự báo", value: "4,8%", delta: "−9,4 đ%", good: true },
    { label: "Khoá sổ tháng", value: "5 ngày", delta: "−7 ngày", good: true },
    { label: "ACCA", value: "thành viên", delta: "2022" },
    { label: "CFA", value: "Level II", delta: "2025" },
    { label: "Go-live SAP", value: "07/2024", delta: "+3 tuần", good: false },
    { label: "Báo cáo Power BI", value: "32", delta: "+12", good: true }
  ],

  skills: [
    { group: "Mô hình tài chính", weight: 30, items: ["Ngân sách", "Dự báo", "DCF"] },
    { group: "Dữ liệu & BI", weight: 25, items: ["Excel", "Power BI", "SQL"] },
    { group: "Chuẩn mực", weight: 20, items: ["IFRS", "VAS", "ISA"] },
    { group: "Hệ thống ERP", weight: 15, items: ["SAP S/4HANA", "Hyperion"] },
    { group: "Trình bày", weight: 10, items: ["Báo cáo quản trị", "IELTS 7.5"] }
  ],

  experience: [
    {
      company: "Hàng tiêu dùng Thịnh An",
      role: "Chuyên viên FP&A cấp cao",
      period: "08/2023 – nay",
      location: "Hà Nội",
      summary: "Phụ trách ngân sách, dự báo và phân tích hiệu quả cho 3 nhà máy và 40.000 điểm bán.",
      figure: { value: "2.610 tỷ", label: "ngân sách phụ trách" },
      photo: "img/photo/chapter-meeting.jpg",
      photoAlt: "Bốn người trao đổi quanh bàn họp sáng, có máy tính bảng và cốc cà phê",
      tags: ["Ngân sách", "Power BI", "SAP FI/CO"]
    },
    {
      company: "Kiểm toán Hoàn Vũ",
      role: "Senior, Tư vấn giao dịch",
      period: "01/2022 – 07/2023",
      location: "TP. Hồ Chí Minh",
      summary: "Thẩm định tài chính cho quỹ đầu tư trong các thương vụ M&A ngành tiêu dùng.",
      figure: { value: "7", label: "thương vụ, 238 tr USD" },
      photo: "img/photo/chapter-advisory.jpg",
      photoAlt: "Hai chuyên viên mặc vest trao đổi bên laptop đang mở biểu đồ",
      tags: ["Due diligence", "QoE"]
    },
    {
      company: "Kiểm toán Hoàn Vũ",
      role: "Trợ lý → Kiểm toán viên chính",
      period: "08/2018 – 12/2021",
      location: "Hà Nội",
      summary: "Kiểm toán báo cáo tài chính theo VAS và IFRS cho doanh nghiệp FDI và công ty niêm yết.",
      figure: { value: "26", label: "hồ sơ kiểm toán" },
      photo: "img/photo/chapter-audit.jpg",
      photoAlt: "Máy tính bỏ túi, kính đọc sách và tờ giấy có đồ thị trên bàn làm việc",
      tags: ["VAS", "IFRS", "ISA"]
    }
  ],

  education: [
    { school: "Đại học Kinh tế Quốc dân", degree: "Cử nhân Kế toán", period: "2014 – 2018", note: "GPA 3,52/4,0" }
  ],

  projects: [
    {
      title: "Tối ưu chi phí vận hành",
      slug: "toi-uu-chi-phi",
      category: "Tối ưu chi phí",
      year: "2024",
      summary: "Rà 1.400 dòng chi phí và cắt 34 tỷ đồng mỗi năm mà khách hàng không thấy khác biệt.",
      steps: [
        "Gom chi phí từ 3 hệ thống về một mô hình",
        "Tính chi phí trên mỗi thùng hàng",
        "Đấu thầu lại 3 hợp đồng logistics",
        "Theo dõi tiết kiệm hằng tháng"
      ],
      result: { value: "−34,0 tỷ", label: "chi phí ròng mỗi năm", good: true },
      deltas: [
        { value: "+8,6 tỷ", label: "lạm phát đầu vào", good: false }
      ],
      chart: {
        type: "waterfall",
        title: "Chi phí vận hành 2023 → 2024",
        unit: "tỷ đồng",
        goodWhen: "down",
        steps: [
          { label: "2023", value: 232.0, total: true },
          { label: "Logistics", value: -14.8 },
          { label: "Bao bì", value: -9.6 },
          { label: "Marketing", value: -11.2 },
          { label: "Thuê ngoài", value: -7.0 },
          { label: "Lạm phát", value: 8.6 },
          { label: "2024", total: true }
        ]
      },
      tags: ["Power BI", "Đàm phán"],
      cover: "img/photo/project-cost.jpg",
      coverAlt: "Máy tính bỏ túi đặt trên tờ báo cáo in biểu đồ, phía sau là laptop và sổ tay"
    },
    {
      title: "Đưa SAP S/4HANA vào khối tài chính",
      slug: "sap-s4hana",
      category: "Chuyển đổi hệ thống",
      year: "2024",
      summary: "Một hệ thống cho kế toán, giá thành và báo cáo quản trị, khoá sổ nhanh hơn hẳn.",
      steps: [
        "Chuẩn hoá 180 trung tâm chi phí",
        "Viết 120 kịch bản kiểm thử",
        "Chạy song song 2 tháng",
        "Đào tạo 46 người dùng"
      ],
      result: { value: "−7 ngày", label: "khoá sổ mỗi tháng", good: true },
      deltas: [
        { value: "+3 tuần", label: "go-live trễ hẹn", good: false }
      ],
      chart: {
        type: "bar",
        title: "Số ngày khoá sổ mỗi tháng, 2024",
        unit: "ngày",
        categories: ["T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8", "T9", "T10", "T11", "T12"],
        series: [{ name: "Ngày khoá sổ", values: [12, 12, 13, 12, 11, 12, 10, 8, 7, 6, 5, 5] }],
        marker: { index: 6, label: "Go-live" },
        target: { value: 5, label: "Mục tiêu 5 ngày" }
      },
      tags: ["SAP FI/CO", "UAT"],
      cover: "img/photo/project-erp.jpg",
      coverAlt: "Laptop mở bảng điều khiển số liệu trên mặt bàn kính"
    },
    {
      title: "Mô hình dự báo doanh thu",
      slug: "du-bao-doanh-thu",
      category: "Dự báo",
      year: "2025",
      summary: "Thay dự báo cảm tính bằng mô hình theo số điểm bán và mùa vụ.",
      steps: [
        "Làm sạch 36 tháng dữ liệu bằng SQL",
        "Dựng mô hình theo động lực doanh thu",
        "Chạy song song cả năm để so sánh",
        "Đưa vào họp S&OP hằng tháng"
      ],
      result: { value: "4,8%", label: "sai số, trước là 14,2%", good: true },
      deltas: [
        { value: "−11 ngày", label: "tồn kho thành phẩm", good: true }
      ],
      chart: {
        type: "line",
        title: "Doanh thu thực tế và dự báo, 2025",
        unit: "tỷ đồng",
        categories: ["T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8", "T9", "T10", "T11", "T12"],
        series: [
          { name: "Thực tế", style: "actual", values: [182, 160, 205, 198, 214, 226, 219, 231, 240, 236, 252, 268] },
          { name: "Mô hình mới", style: "forecast", values: [172, 168, 196, 208, 203, 236, 210, 242, 229, 247, 240, 280] },
          { name: "Cách cũ", style: "baseline", values: [210, 140, 240, 170, 245, 195, 250, 200, 275, 205, 290, 230] }
        ]
      },
      tags: ["Excel", "SQL", "Python"],
      cover: "img/photo/project-forecast.jpg",
      coverAlt: "Tay cầm bút chỉ vào tờ báo cáo in biểu đồ cột và biểu đồ tròn"
    },
    {
      title: "Thẩm định thương vụ bánh kẹo",
      slug: "tham-dinh-ma",
      category: "M&A",
      year: "2022",
      summary: "Điều chỉnh EBITDA bên bán, giúp quỹ đầu tư hạ giá mua 58 tỷ đồng.",
      steps: ["Đối chiếu 2.300 bút toán cuối kỳ", "Tách lợi nhuận không lặp lại", "Lập EBITDA điều chỉnh"],
      result: { value: "−58 tỷ", label: "giá mua", good: true },
      chart: {
        type: "bar",
        title: "EBITDA bên bán và sau điều chỉnh",
        unit: "tỷ đồng",
        categories: ["2020", "2021", "2022"],
        series: [
          { name: "Bên bán", values: [61.2, 72.5, 86.4] },
          { name: "Điều chỉnh", values: [55.0, 63.1, 74.8] }
        ]
      },
      cover: "img/photo/project-dd.jpg",
      coverAlt: "Hai tay cầm tờ biểu mẫu tài chính, bên cạnh máy tính bỏ túi và laptop"
    }
  ],

  awards: [
    { title: "Nhân viên xuất sắc năm 2024", issuer: "Hàng tiêu dùng Thịnh An", year: "2025" }
  ],

  testimonials: [
    { quote: "Trước khi trình bày bảng tính nào, Huy luôn trả lời được câu hỏi “vậy chúng ta nên làm gì”.", name: "Nguyễn Thị Bích Hạnh", role: "Giám đốc Tài chính, Thịnh An" }
  ],

  contact: {
    email: "huy.le@example.com",
    phone: "0900 000 000",
    message: "Hồ sơ này phản ánh trung thực và hợp lý năng lực của mình. Nếu bạn cần một người biến số liệu thành quyết định, mình rất vui được trò chuyện.",
    links: [
      { label: "LinkedIn", url: "#", handle: "/in/lequanghuy" },
      { label: "Hồ sơ ACCA", url: "#", handle: "Xem chứng chỉ" }
    ]
  }
};
