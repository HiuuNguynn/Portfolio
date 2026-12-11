/* =========================================================
   NỘI DUNG PORTFOLIO "SỔ TIẾT KIỆM" — chỉ cần sửa file này.
   Toàn bộ là dữ liệu giả lập (nhân vật, ngân hàng, số liệu đều hư cấu).
   Ảnh trong img/photo/ là ảnh demo từ Unsplash (ghi nguồn ở img/photo/CREDITS.md);
   ảnh thật của khách thay vào đúng các đường dẫn này.

   Ảnh (đều tuỳ chọn):
   - profile.photo        chân dung thật, dán vào sổ như ảnh thẻ 3×4 (ảnh dọc, mặt ở giữa).
                          Thiếu: dùng profile.avatar, rồi tới chữ cái đầu của tên. Ảnh lỗi cũng tự chuyển sang chữ cái đầu.
   - profile.photoAlt     mô tả ảnh chân dung cho trình đọc màn hình.
   - projects[].cover     ảnh thật của hồ sơ (vườn, xưởng, cánh đồng của khách), khung 16:10.
   - projects[].coverAlt  mô tả ảnh. projects[].coverCaption: chú thích nhỏ dưới ảnh (nơi chốn, năm).
   - stats                tối đa 2 dòng; label nên là một câu có bối cảnh, không chỉ một nhãn.

   Trường riêng của mẫu này (đều tuỳ chọn, thiếu thì mẫu tự bỏ qua):
   - passbook.bank        tên ngân hàng in trên bìa sổ (mặc định "Sổ tiết kiệm")
   - passbook.bankShort   chữ viết tắt trên huy hiệu bìa (mặc định 2 chữ cái đầu của bank)
   - passbook.serial      số sổ, được "đục lỗ" ở mép trang (chỉ chữ A–Z và số 0–9)
   - passbook.opened      ngày mở sổ (vd. năm bắt đầu đi làm)
   - passbook.asOf        ngày chốt số dư (mặc định: ngày hôm nay)
   - passbook.unit        đơn vị cột "Số dư" trong sao kê (vd. "khách hàng")
   - passbook.chips       3–4 nhãn ngắn dưới phần giới thiệu (chữ thường, không emoji)
   - passbook.rules       2–3 "điều khoản sử dụng sổ": nguyên tắc làm việc, mỗi dòng ngắn
   - passbook.facts       2 thẻ nhỏ [{ label, value }] cạnh lời ngỏ
   - experience[].credit  số khách hàng (hoặc đơn vị ở passbook.unit) có thêm ở vị trí đó,
                          dùng để cộng dồn cột "Số dư" của sao kê
   - testimonials[].sign  chữ ký viết tay (mặc định: tên người nhận xét)
   ========================================================= */
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Chu Đức Thịnh · Chuyên viên tín dụng",
    description: "Portfolio của Chu Đức Thịnh: chuyên viên tín dụng doanh nghiệp nhỏ và vừa, chín năm thẩm định, giải ngân và đồng hành cùng khách hàng."
  },

  passbook: {
    bank: "Ngân hàng Phú Sa",
    bankShort: "PS",
    serial: "PS0001987",
    opened: "09/2016",
    unit: "khách hàng",
    chips: ["Tín dụng SME", "Thẩm định dòng tiền", "Chuỗi nông sản", "Tư vấn tận nơi"],
    rules: [
      "Mọi hồ sơ được phản hồi trong 24 giờ làm việc.",
      "Nói rõ rủi ro trước khi nói đến lãi suất.",
      "Khoản vay tốt là khoản vay khách trả được, thoải mái."
    ],
    facts: [
      { label: "Đang phụ trách", value: "Danh mục SME Quận 7 & Nhà Bè" },
      { label: "Chứng chỉ", value: "Thẩm định tín dụng nâng cao" }
    ]
  },

  profile: {
    name: "Chu Đức Thịnh",
    shortName: "Thịnh",
    role: "Chuyên viên tín dụng doanh nghiệp",
    tagline: "Mình giúp chủ doanh nghiệp nhỏ vay đúng món, đúng lúc và ngủ ngon sau khi ký hợp đồng.",
    bio: [
      "Chín năm ở quầy và ngoài hiện trường, mình đã đọc hàng nghìn báo cáo dòng tiền viết tay lẫn file Excel.",
      "Mình thích những khoản vay nhỏ mà chắc: một xưởng gỗ thêm máy, một hợp tác xã cà phê kịp mùa thu hoạch."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Nhận tư vấn hồ sơ vay từ 01/2027",
    photo: "img/photo/portrait.jpg",
    photoAlt: "Ảnh thẻ của Chu Đức Thịnh: áo vest đen, sơ mi trắng, cà vạt đen, nền tường gạch ấm",
    cv: "#"
  },

  stats: [
    { value: "1.280 tỷ", label: "dư nợ của 180 doanh nghiệp nhỏ mình đang quản lý ở chi nhánh Nam Sài Gòn" },
    { value: "0,38%", label: "nợ xấu năm 2025, ba năm liền giữ dưới 0,4%" }
  ],

  skills: [
    { group: "Thẩm định", items: ["Phân tích dòng tiền", "Định giá tài sản bảo đảm", "Chấm điểm tín dụng"] },
    { group: "Sản phẩm", items: ["Vốn lưu động", "Vay trung hạn", "Bảo lãnh & L/C"] },
    { group: "Công cụ", items: ["Excel mô hình", "Core banking", "Power BI"] }
  ],

  experience: [
    {
      company: "Ngân hàng Phú Sa · CN Nam Sài Gòn",
      role: "Chuyên viên tín dụng SME",
      period: "06/2022 – nay",
      location: "TP. Hồ Chí Minh",
      summary: "Quản lý danh mục 1.280 tỷ dư nợ của 180 doanh nghiệp nhỏ và vừa.",
      highlights: ["Rút thời gian duyệt hồ sơ còn 48 giờ", "Nợ xấu giữ dưới 0,4% ba năm liền"],
      credit: 220
    },
    {
      company: "Ngân hàng Bến Nghé · PGD Phú Mỹ",
      role: "Chuyên viên quan hệ khách hàng",
      period: "03/2019 – 05/2022",
      location: "TP. Hồ Chí Minh",
      summary: "Tư vấn vay mua nhà, vay tiêu dùng và mở rộng nhóm khách hộ kinh doanh.",
      highlights: ["Top 3 doanh số khu vực năm 2021"],
      credit: 140
    },
    {
      company: "Ngân hàng Bến Nghé · PGD Phú Mỹ",
      role: "Giao dịch viên",
      period: "09/2016 – 02/2019",
      summary: "Đứng quầy tiền gửi, học cách lắng nghe khách trước khi nhìn vào con số.",
      credit: 60
    }
  ],

  education: [
    { school: "Học viện Tài chính Phương Nam", degree: "Cử nhân Tài chính – Ngân hàng", period: "2012 – 2016", note: "Tốt nghiệp loại Giỏi" }
  ],

  projects: [
    {
      title: "Vốn mùa vụ cho hợp tác xã cà phê",
      slug: "htx-ca-phe",
      category: "Nông nghiệp",
      year: "2025",
      role: "Thẩm định & giải ngân",
      summary: "Gói vốn lưu động theo mùa thu hoạch cho 64 hộ xã viên ở Lâm Đồng.",
      problem: "Thiếu vốn thu mua đúng mùa",
      idea: "Hạn mức giải ngân theo sản lượng",
      result: { value: "+42%", label: "doanh thu hợp tác xã" },
      tags: ["Vốn lưu động", "Chuỗi giá trị"],
      cover: "img/photo/coffee-farm.jpg",
      coverAlt: "Chùm quả cà phê chín đỏ xen quả xanh trên cành",
      coverCaption: "Vườn của xã viên, mùa thu hoạch 2025",
      link: "#"
    },
    {
      title: "Thẩm định 48 giờ cho hộ trồng lúa",
      slug: "tham-dinh-48h",
      category: "Quy trình nội bộ",
      year: "2024",
      role: "Đề xuất & triển khai",
      summary: "Chuẩn hoá bộ hồ sơ và bảng chấm điểm để hộ trồng lúa ở Cần Giuộc biết kết quả trước khi xuống giống.",
      problem: "Chờ 5–7 ngày, hộ lỡ mất thời vụ",
      idea: "Một checklist, một bảng chấm điểm",
      result: { value: "48 giờ", label: "thời gian phản hồi" },
      tags: ["Quy trình", "Chấm điểm"],
      cover: "img/photo/rice-farmer.jpg",
      coverAlt: "Một nữ nông dân đội nón lá, áo cam, đang cấy mạ trên ruộng",
      coverCaption: "Khách hàng ở Cần Giuộc, vụ Đông Xuân 2024",
      link: "#"
    },
    {
      title: "Tái cơ cấu khoản vay xưởng gỗ",
      slug: "xuong-go",
      category: "Sản xuất xuất khẩu",
      year: "2023",
      role: "Phương án tái cơ cấu",
      summary: "Giãn lịch trả nợ theo mùa đơn hàng, giúp xưởng giữ 85 công nhân.",
      problem: "Đơn hàng xuất khẩu giảm đột ngột",
      idea: "Lịch trả nợ theo mùa đơn hàng",
      result: { value: "100%", label: "gốc đã thu hồi" },
      tags: ["Tái cơ cấu", "Dòng tiền"],
      cover: "img/photo/wood-workshop.jpg",
      coverAlt: "Thợ mộc cưa tay một thanh gỗ, mùn cưa bay trong vệt nắng",
      coverCaption: "Xưởng gỗ Phúc Lộc, Bình Dương · 2023",
      link: "#"
    }
  ],

  activities: [
    { org: "Lớp tài chính cho hộ kinh doanh", role: "Giảng viên tình nguyện", period: "2023 – nay" }
  ],

  awards: [
    { title: "Chuyên viên tín dụng xuất sắc", issuer: "Ngân hàng Phú Sa", year: "2025" },
    { title: "Chứng chỉ Thẩm định tín dụng nâng cao", issuer: "Viện Đào tạo Ngân hàng Phương Nam", year: "2021" }
  ],

  testimonials: [
    { quote: "Anh Thịnh hỏi về xưởng của tôi nhiều hơn hỏi về tài sản thế chấp. Lần đầu tôi thấy ngân hàng hiểu mình.", name: "Lê Văn Phúc", role: "Chủ xưởng gỗ Phúc Lộc", sign: "Lê Văn Phúc" },
    { quote: "Hồ sơ của Thịnh luôn gọn, rõ rủi ro và có sẵn phương án B. Hội đồng tín dụng duyệt rất nhẹ đầu.", name: "Phạm Thu Hằng", role: "Giám đốc khối khách hàng doanh nghiệp", sign: "Thu Hằng" }
  ],

  contact: {
    email: "thinh.chu@example.com",
    phone: "0900 000 000",
    message: "Bạn đang cần vốn để mở rộng hay chỉ muốn ai đó đọc giúp dòng tiền? Gửi mình vài dòng, mình hẹn cà phê.",
    links: [
      { label: "LinkedIn", url: "#", handle: "/in/chuducthinh" },
      { label: "Zalo", url: "#", handle: "0900 000 000" }
    ]
  }
};
