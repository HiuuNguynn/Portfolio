/* =========================================================
   NỘI DUNG PORTFOLIO — template "specimen" (bảng mẫu vật côn trùng).
   Chỉ cần sửa file này. Toàn bộ là dữ liệu giả lập (nhân vật hư cấu).

   ẢNH: các ảnh trong img/photo/ là ảnh mẫu từ Unsplash (xem
   img/photo/CREDITS.md). Khi giao cho khách, thay bằng ảnh của chính
   khách (giữ tên file hoặc sửa đường dẫn bên dưới). Trang tự phủ một
   tông ấm hơi nâu đỏ (sepia nhẹ) lên mọi ảnh nên ảnh nào cũng hợp tủ.

   profile.photo?    Ảnh chân dung chính, nằm trong thẻ "người phụ trách"
                     ghim cạnh tủ kính ở hero. Nên là ảnh dọc 4:5.
                     → thiếu: dùng profile.avatar, rồi tới chữ cái đầu tên.
   profile.photoAlt? Mô tả ảnh chân dung cho trình đọc màn hình.
   projects[].cover  Ảnh dự án (ảnh thật, tỉ lệ 8:5 là đẹp nhất).
   projects[].coverAlt? Mô tả ảnh dự án. Thiếu → "Ảnh dự án <tên>".

   Ngoài schema chung (docs/SCHEMA.md), template này đọc thêm
   các trường TUỲ CHỌN sau. Thiếu trường nào thì có giá trị thay thế:

   specimen?: {
     cabinet?: "Tủ số 1 · Lỗi tiêu biểu",   // bảng đồng dưới tủ kính ở hero
     motto?:   "…",                          // dòng chữ viết tay cạnh tên
     note?:    "…",                          // ghi chú bút chì ở phần giới thiệu
     photos?:  [{ src, alt, caption? }]      // 1–2 ảnh thực địa ở phần giới thiệu
                                             // (ảnh lớn trước, ảnh chi tiết sau)
   }
     → thiếu: dùng nhãn mặc định.

   bugs?: [{                                 // các "mẫu vật" = bug đã bắt
     id:       "BUG-0417",                   // mã mẫu
     latin:    "Duplicatus paymentii",       // tên khoa học vui (in nghiêng)
     name:     "Bọ trừ tiền hai lần",        // tên thường gọi
     severity: "critical" | "high" | "medium" | "low",   // màu đầu ghim
     found?:   "…",                          // nơi bắt được (màn hình, thiết bị)
     fix?:     "…",                          // cách xử lý
     img?:     "img/bug-stag.svg",           // hình minh hoạ; thiếu → bọ cánh cứng vẽ sẵn
     year?:    "2025"
   }]
     → thiếu cả mảng: mỗi project thành một mẫu vật
       (id = MẪU-01…, name = title, latin = category,
        found = summary, fix = result, severity = "medium").

   testCases?: [{                            // sổ thực địa (checklist)
     id:      "TC-114",
     title:   "…",                           // việc kiểm tra
     expect?: "…",                           // kết quả mong đợi (chữ viết tay)
     status:  "pass" | "fail" | "skip"
   }]
     → thiếu: mỗi project thành một dòng "pass"
       (title = title, expect = result.value + result.label).
   ========================================================= */
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Đường Minh Thư · QA Engineer",
    description: "Portfolio của Đường Minh Thư, kỹ sư kiểm thử phần mềm: bảng mẫu vật những con bug đã bắt, sổ ca kiểm thử và hành trình làm QA."
  },

  profile: {
    name: "Đường Minh Thư",
    shortName: "Thư",
    role: "QA Engineer · Kiểm thử tự động",
    tagline: "Mình săn bug như nhà tự nhiên học săn côn trùng: kiên nhẫn, tò mò, và ghi chép thật kỹ trước khi người dùng kịp gặp chúng.",
    bio: [
      "Năm năm nay mình làm kiểm thử cho ví điện tử, app giao đồ ăn và vài sản phẩm nhỏ đáng yêu.",
      "Mình viết test tự động bằng Playwright và Appium, nhưng vẫn tin vào một buổi exploratory testing với ly cà phê và cuốn sổ."
    ],
    location: "Đà Nẵng",
    availability: "Nhận dự án kiểm thử từ 02/2027",
    photo: "img/photo/curator.jpg",
    photoAlt: "Đường Minh Thư đeo kính, mặc áo kẻ ô xám, một tay cầm laptop, mỉm cười",
    cv: "#"
  },

  specimen: {
    cabinet: "Tủ số 1 · Mẫu vật tiêu biểu",
    motto: "bắt bug, không bắt nạt dev :)",
    note: "mỗi con bug đều có nơi ở riêng, chỉ cần biết tìm",
    photos: [
      { src: "img/photo/field-lens.jpg", alt: "Bàn tay cầm kính lúp hướng thẳng về phía người xem", caption: "Buổi exploratory testing, Đà Nẵng 2025" },
      { src: "img/photo/field-bench.jpg", alt: "Bàn làm mẫu vật với bướm, bọ cánh cứng và kẹp gắp trong tủ kính", caption: "Bàn làm mẫu, nơi mình học cách ghi nhãn" }
    ]
  },

  // Tối đa 2 con số, mỗi con số kèm ngữ cảnh.
  stats: [
    { value: "1.240", label: "bug đã ghi nhận trong năm năm, ở ba công ty" },
    { value: "−84%", label: "lỗi lọt production ở ví Hạt Thóc sau một năm có bộ test tự động" }
  ],

  bugs: [
    {
      id: "BUG-0417", latin: "Duplicatus paymentii", name: "Bọ trừ tiền hai lần",
      severity: "critical", year: "2025", img: "img/bug-stag.svg",
      found: "Thanh toán QR khi mạng chập chờn · Android 12",
      fix: "Thêm khoá idempotency cho mỗi giao dịch"
    },
    {
      id: "BUG-0366", latin: "Formica racecondita", name: "Kiến tranh chấp",
      severity: "high", year: "2024", img: "img/bug-ant.svg",
      found: "Hai người cùng đặt bàn trống cuối cùng",
      fix: "Khoá lạc quan ở tầng dữ liệu"
    },
    {
      id: "BUG-0592", latin: "Timezonea vespertina", name: "Ngài lệch múi giờ",
      severity: "medium", year: "2024", img: "img/bug-moth.svg",
      found: "Lịch giao hàng sau 23:00 · iOS 17",
      fix: "Lưu giờ UTC, hiển thị theo máy"
    },
    {
      id: "BUG-0233", latin: "Nullus avatarus", name: "Mọt ảnh đại diện",
      severity: "high", year: "2023", img: "img/bug-weevil.svg",
      found: "Hồ sơ người dùng mới, chưa có ảnh",
      fix: "Ảnh mặc định + kiểm tra null"
    },
    {
      id: "BUG-0108", latin: "Scrollus infinitus", name: "Chuồn chuồn cuộn mãi",
      severity: "medium", year: "2023", img: "img/bug-dragonfly.svg",
      found: "Danh sách món ăn khi vuốt thật nhanh",
      fix: "Sửa điều kiện tải trang kế tiếp"
    },
    {
      id: "BUG-0751", latin: "Coccinella diacritica", name: "Bọ rùa mất dấu",
      severity: "low", year: "2022", img: "img/bug-ladybird.svg",
      found: "Email xác nhận hiện “Nguyá»…n”",
      fix: "Ép UTF-8 cho mẫu email"
    }
  ],

  testCases: [
    { id: "TC-101", title: "Đăng nhập bằng OTP đã hết hạn", expect: "báo lỗi rõ, không khoá tài khoản", status: "pass" },
    { id: "TC-114", title: "Mất mạng giữa lúc thanh toán", expect: "không trừ tiền hai lần", status: "pass" },
    { id: "TC-127", title: "Nhập tên “Nguyễn Thị Ánh Dương”", expect: "hiển thị đủ dấu ở mọi màn", status: "pass" },
    { id: "TC-138", title: "1.000 đơn đặt cùng một lúc", expect: "phản hồi dưới 2 giây", status: "fail" },
    { id: "TC-145", title: "Đổi ngôn ngữ khi đang có giỏ hàng", expect: "giỏ hàng còn nguyên", status: "pass" },
    { id: "TC-152", title: "Trình đọc màn hình đọc nút Thanh toán", expect: "đọc đúng nhãn và giá", status: "skip" }
  ],

  skills: [
    { group: "Kiểm thử thủ công", items: ["Exploratory testing", "Thiết kế ca test", "Regression", "Trợ năng (a11y)"] },
    { group: "Tự động hoá", items: ["Playwright", "Appium", "Postman", "k6"] },
    { group: "Quy trình", items: ["Jira", "TestRail", "GitHub Actions", "SQL"] }
  ],

  projects: [
    {
      title: "Lưới an toàn cho ví Hạt Thóc",
      slug: "hat-thoc-pay", category: "Fintech · Tự động hoá", year: "2025", role: "QA lead",
      summary: "Dựng bộ test tự động cho luồng nạp, rút và thanh toán QR, chạy sau mỗi lần merge.",
      result: { value: "−84%", label: "lỗi lọt production" },
      tags: ["Playwright", "Appium", "CI"],
      cover: "img/photo/proj-pay.jpg", coverAlt: "Laptop mở trình soạn mã nền tối trong căn phòng thiếu sáng", link: "#"
    },
    {
      title: "Mùa Tết không sập của Bếp Nhà",
      slug: "bep-nha-tet", category: "Giao đồ ăn · Kiểm thử tải", year: "2024", role: "Performance tester",
      summary: "Giả lập đợt đặt món đêm giao thừa để tìm điểm nghẽn trước khi khách thật tìm ra.",
      result: { value: "12k", label: "đơn mỗi phút vẫn ổn" },
      tags: ["k6", "Grafana"],
      cover: "img/photo/proj-load.jpg", coverAlt: "Laptop hiện mã nguồn đặt cạnh chậu xương rồng nhỏ bên cửa kính", link: "#"
    },
    {
      title: "Bộ kiểm tra trợ năng Sách Gió",
      slug: "sach-gio-a11y", category: "Mã nguồn mở · Trợ năng", year: "2023", role: "Người khởi xướng",
      summary: "Checklist và script nhỏ giúp app sách nói dùng tốt với trình đọc màn hình.",
      result: { value: "31", label: "lỗi trợ năng được sửa" },
      tags: ["a11y", "TalkBack", "VoiceOver"],
      cover: "img/photo/proj-a11y.jpg", coverAlt: "Kính lúp soi lên bàn phím laptop", link: "#"
    }
  ],

  experience: [
    {
      company: "Hạt Thóc Pay", role: "Senior QA Engineer", period: "03/2024 – nay", location: "Đà Nẵng",
      summary: "Giữ chất lượng cho ví điện tử hơn hai triệu người dùng.",
      highlights: ["Dẫn nhóm 4 tester", "Rút thời gian regression từ 2 ngày còn 40 phút"]
    },
    {
      company: "Bếp Nhà", role: "QA Engineer", period: "06/2022 – 02/2024", location: "TP. Hồ Chí Minh",
      summary: "Kiểm thử app đặt món, app tài xế và trang quản lý nhà hàng.",
      highlights: ["Viết 900 ca test API", "Lập lịch kiểm thử tải trước mỗi đợt khuyến mãi"]
    },
    {
      company: "Studio Mây Xanh", role: "Tester", period: "07/2021 – 05/2022", location: "Đà Nẵng",
      summary: "Kiểm thử web và app cho khách hàng gia công trong và ngoài nước.",
      highlights: ["Con bug đầu tiên được đóng khung"]
    }
  ],

  education: [
    { school: "Trường Đại học Kỹ thuật Sông Hàn", degree: "Kỹ sư Công nghệ thông tin", period: "2016 – 2021", note: "Đồ án: kiểm thử tự động cho app thư viện" }
  ],

  awards: [
    { title: "Thợ săn bug của năm", issuer: "Hạt Thóc Pay", year: "2025" },
    { title: "Top 3 Bug Bash miền Trung", issuer: "Cộng đồng Kiểm thử Đà Nẵng", year: "2023" },
    { title: "Chứng chỉ Kiểm thử nền tảng", issuer: "Hội Kiểm thử Phần mềm Việt", year: "2022" }
  ],

  testimonials: [
    { quote: "Thư tìm ra bug trước cả khi mình viết xong code. Hơi đáng sợ, nhưng rất đáng tin.", name: "Lã Quốc Bảo", role: "Backend lead, Hạt Thóc Pay" },
    { quote: "Báo cáo bug của Thư rõ đến mức dev đọc xong là sửa được ngay, không cần hỏi lại.", name: "Phí Ngọc Hân", role: "Product manager, Bếp Nhà" }
  ],

  contact: {
    email: "thu.duong@example.com",
    phone: "0900 000 000",
    message: "Sản phẩm của bạn có con bug nào đang lẩn trốn? Gửi mình xem thử nhé.",
    links: [
      { label: "GitHub", url: "#", handle: "@thu-bat-bug" },
      { label: "LinkedIn", url: "#", handle: "duong-minh-thu" },
      { label: "Blog", url: "#", handle: "Sổ tay săn bug" }
    ]
  }
};
