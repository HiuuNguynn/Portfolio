/*
  tally · data.js
  Toàn bộ nội dung của trang nằm ở đây (window.PORTFOLIO). Xem docs/SCHEMA.md.
  Mọi thông tin dưới đây là hư cấu (tên, công ty, số chứng chỉ, mã số).

  Trường riêng của mẫu "tally" (đều tuỳ chọn, thiếu thì tự ẩn hoặc dùng mặc định):
  - profile.headline:  câu lớn ở hero. Bọc *chữ* để khoanh bút đỏ. Thiếu thì dùng tagline.
  - profile.tagline:   câu phụ dưới tiêu đề (≤ 25 từ).
  - services[]:        { title, text, deliverable?, time?, mark? }  tối đa 4.
                       mark là ký hiệu kiểm toán: "tick" (✓ đã đối chiếu), "sum" (Σ đã cộng), "circle" (khoanh chênh lệch).
  - projects[].client: tên đơn vị khách hàng, hiện trên thẻ và trên hoá đơn.
  - awards[].code:     số hiệu chứng chỉ (in kiểu mono).
  - receipt:           { title?, no?, taxCode?, thanks? } phần đầu/cuối cuộn hoá đơn bên phải.
  - Mã giấy làm việc (A100, C100…) ở lề trái là nhãn cố định của mẫu.

  Ảnh thật (đều tuỳ chọn). Ảnh mẫu lấy từ Unsplash, xem img/photo/CREDITS.md;
  khách hàng thay bằng ảnh của mình (JPG ≤ 250 KB, cạnh dài ≤ 1600px):
  - profile.photo:       ảnh chân dung kẹp lên trang hồ sơ (tỉ lệ 3:4 đẹp nhất). Thiếu thì dùng
                         profile.avatar, thiếu nữa thì hiện chữ viết tắt tên.
  - profile.photoAlt:    mô tả ảnh chân dung (mặc định "Chân dung <tên>").
  - profile.photoCaption: dòng chú thích dưới ảnh, vd "Hà Nội, 2026".
  - profile.workPhoto:   ảnh bàn làm việc / chứng từ ở phần Giới thiệu. { src, alt?, caption? }
  - projects[].cover:    ảnh bối cảnh dự án (kho, chứng từ, hồ sơ). projects[].coverAlt: mô tả ảnh.
  - stats[]:             tối đa 4 dòng, chỉ in trên cuộn hoá đơn (không hiện ở hero).
  - profile.availability: một dòng chữ thường ở phần Liên hệ.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Bế Thanh Xuân · Kế toán tổng hợp & Kiểm toán viên",
    description: "Bế Thanh Xuân: 9 năm giữ sổ và soát sổ cho doanh nghiệp sản xuất, bán lẻ. Soát xét BCTC, hợp nhất, kiểm toán nội bộ."
  },

  profile: {
    name: "Bế Thanh Xuân",
    shortName: "Thanh Xuân",
    role: "Kế toán tổng hợp → Kiểm toán viên",
    headline: "Số liệu *khớp* đến từng đồng.",
    tagline: "Chín năm giữ sổ cho doanh nghiệp sản xuất và bán lẻ. Giờ tôi soát sổ, tìm chênh lệch trước khi nó thành rủi ro.",
    bio: [
      "Tôi bắt đầu ở bàn kế toán công nợ, nơi một hoá đơn lệch 1.000 đồng cũng phải tìm cho ra.",
      "Sau sáu năm khoá sổ, lập báo cáo hợp nhất và làm việc với cơ quan thuế, tôi chuyển sang kiểm toán để nhìn sổ sách từ phía bên kia bàn.",
      "Báo cáo của tôi ngắn, có dẫn chứng từ, và giám đốc đọc xong trong năm phút."
    ],
    location: "Hoàn Kiếm, Hà Nội",
    availability: "Nhận hồ sơ soát xét & kiểm toán nội bộ từ tháng 01/2027.",
    photo: "img/photo/portrait.jpg",
    photoAlt: "Bế Thanh Xuân đeo kính, áo len cổ lọ màu xanh nhạt, mỉm cười trong văn phòng",
    photoCaption: "Hà Nội, 2026",
    workPhoto: {
      src: "img/photo/desk-calculator.jpg",
      alt: "Máy tính bỏ túi đặt trên bảng kê viết tay kẻ ô, bên cạnh bút bi và bút chì",
      caption: "Bảng kê đối chiếu viết tay, mùa quyết toán 03/2026"
    }
  },

  stats: [
    { value: "112", label: "bộ BCTC đã khoá sổ" },
    { value: "2,4 tỷ", label: "chênh lệch tìm ra & xử lý" }
  ],

  skills: [
    { group: "Chuyên môn", items: ["VAS & IFRS", "Hợp nhất BCTC", "Thuế GTGT, TNDN", "Kiểm soát nội bộ", "Giá thành & tồn kho"] },
    { group: "Công cụ", items: ["Excel · Power Query", "Phần mềm ERP", "Lấy mẫu kiểm toán"] }
  ],

  services: [
    { mark: "tick", title: "Soát xét báo cáo tài chính", text: "Đọc từng khoản mục, đối chiếu chứng từ gốc, chỉ ra chỗ lệch.", deliverable: "Thư quản lý + bảng điều chỉnh", time: "2–3 tuần" },
    { mark: "sum", title: "Lập & hợp nhất BCTC", text: "Khoá sổ tháng, quý, năm; loại trừ giao dịch nội bộ giữa các công ty con.", deliverable: "Bộ BCTC + file hợp nhất", time: "10 ngày / kỳ" },
    { mark: "circle", title: "Kiểm toán nội bộ chu trình", text: "Mua hàng, bán hàng, kho: vẽ lại quy trình và đặt điểm kiểm soát.", deliverable: "Sơ đồ + ma trận rủi ro", time: "3–4 tuần" }
  ],

  experience: [
    {
      company: "Công ty TNHH Kiểm toán Sao Khuê", role: "Kiểm toán viên (Senior)", period: "03/2024 – nay", location: "Hà Nội",
      summary: "Trưởng nhóm 4 người, soát xét BCTC cho doanh nghiệp sản xuất và bán lẻ."
    },
    {
      company: "Tập đoàn Hưng Lộc", role: "Kế toán tổng hợp", period: "06/2020 – 02/2024", location: "Hà Nội",
      summary: "Khoá sổ và hợp nhất BCTC cho công ty mẹ cùng 5 công ty con."
    },
    {
      company: "Chuỗi bán lẻ Mây Mart", role: "Kế toán công nợ → Kế toán thuế", period: "08/2018 – 05/2020", location: "Hà Nội",
      summary: "Đối soát công nợ 1.200 nhà cung cấp, kê khai thuế hằng tháng."
    },
    {
      company: "Văn phòng Kế toán Hồ Tây", role: "Trợ lý kế toán", period: "07/2017 – 07/2018", location: "Hà Nội",
      summary: "Ghi sổ, nhập chứng từ cho 20 hộ kinh doanh và doanh nghiệp nhỏ."
    }
  ],

  education: [
    { school: "Trường ĐH Kinh tế & Kế toán Hà Thành", degree: "Cử nhân Kế toán – Kiểm toán", period: "2013 – 2017", note: "Tốt nghiệp loại Giỏi" }
  ],

  projects: [
    {
      title: "Hợp nhất BCTC cho 5 công ty con", slug: "hop-nhat", category: "Hợp nhất", year: "2023",
      client: "Tập đoàn Hưng Lộc",
      summary: "Dựng lại file hợp nhất, tự động loại trừ công nợ và doanh thu nội bộ, rút ngắn kỳ khoá sổ.",
      result: { value: "−18 ngày", label: "thời gian khoá sổ năm" },
      cover: "img/photo/files-stack.jpg",
      coverAlt: "Những chồng hồ sơ giấy kẹp tab vàng xếp cao trên bàn văn phòng",
      link: "#"
    },
    {
      title: "Đối soát công nợ 1.200 nhà cung cấp", slug: "cong-no", category: "Đối soát", year: "2019",
      client: "Chuỗi bán lẻ Mây Mart",
      summary: "Gửi thư xác nhận, khớp từng số dư, khoanh và xử lý các khoản lệch tồn đọng.",
      result: { value: "860 tr", label: "chênh lệch thu hồi được" },
      cover: "img/photo/payables-slips.jpg",
      coverAlt: "Máy tính bỏ túi, cuốn hoá đơn bán hàng và các mẩu giấy ghi công nợ trên bàn gỗ",
      link: "#"
    },
    {
      title: "Kiểm kê kho & tính lại giá vốn", slug: "kiem-ke", category: "Tồn kho", year: "2024",
      client: "Dệt may Sông Đáy",
      summary: "Chọn mẫu, kiểm kê 3 kho, đối chiếu thẻ kho với sổ cái.",
      result: { value: "0,3%", label: "sai lệch tồn kho (từ 4,1%)" },
      cover: "img/photo/warehouse.jpg",
      coverAlt: "Dãy kệ kho cao chất đầy thùng các-tông trên pallet",
      link: "#"
    },
    {
      title: "Kiểm toán nội bộ chu trình mua hàng", slug: "mua-hang", category: "Kiểm soát nội bộ", year: "2025",
      client: "Cơ khí Tân Bắc",
      summary: "Vẽ lại quy trình từ đề nghị mua đến thanh toán, đặt điểm kiểm soát.",
      result: { value: "14", label: "điểm kiểm soát bổ sung" },
      cover: "img/photo/tabbed-papers.jpg",
      coverAlt: "Chồng chứng từ mua hàng dán kín giấy nhớ đánh dấu nhiều màu",
      link: "#"
    },
    {
      title: "Chuyển sổ sang hệ thống ERP mới", slug: "erp", category: "Chuyển đổi", year: "2022",
      client: "Thực phẩm Đồng Quê",
      summary: "Ánh xạ 312 tài khoản cũ sang hệ thống mới, chạy song song hai kỳ.",
      result: { value: "100%", label: "số dư đầu kỳ khớp" },
      cover: "img/photo/card-cabinet.jpg",
      coverAlt: "Ngăn tủ hồ sơ kim loại kéo ra, đầy thẻ sổ giấy cũ",
      link: "#"
    }
  ],

  awards: [
    { title: "Chứng chỉ Kiểm toán viên (CPA Việt Nam)", issuer: "Bộ Tài chính", year: "2025", code: "KTV-0000.128" },
    { title: "Hội viên ACCA", issuer: "ACCA", year: "2023", code: "ACCA-00 000 08" },
    { title: "Chứng chỉ Kế toán trưởng", issuer: "Bồi dưỡng nghiệp vụ", year: "2021", code: "KTT-2021-0008" }
  ],

  testimonials: [
    { quote: "Chị Xuân tìm ra khoản công nợ treo ba năm mà hai đợt kiểm toán trước bỏ qua. Báo cáo ngắn, chỉ đúng chỗ cần sửa.", name: "Ông Lại Văn Toàn", role: "Giám đốc tài chính, Cơ khí Tân Bắc" },
    { quote: "Kỳ khoá sổ năm từ 30 ngày còn 12 ngày. Cả phòng kế toán về nhà trước Tết lần đầu tiên.", name: "Bà Ninh Thu Hà", role: "Kế toán trưởng, Tập đoàn Hưng Lộc" }
  ],

  receipt: {
    title: "HOÁ ĐƠN NĂNG LỰC",
    no: "0008",
    taxCode: "MST 0000 000 008",
    thanks: "Cảm ơn quý khách đã đọc đến dòng cuối"
  },

  contact: {
    email: "thanhxuan.audit@example.com",
    phone: "0900 000 000",
    message: "Gửi tôi bộ sổ đang làm bạn lo. Trong 48 giờ bạn sẽ có danh sách việc cần soát.",
    links: [
      { label: "LinkedIn", url: "#", handle: "/in/bethanhxuan" },
      { label: "Zalo", url: "#", handle: "0900 000 000" }
    ]
  }
};
