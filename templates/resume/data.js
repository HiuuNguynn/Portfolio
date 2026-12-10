/*
  resume · data.js
  Toàn bộ nội dung của trang nằm ở đây (window.PORTFOLIO). Xem docs/SCHEMA.md.
  Trang hiển thị như một bản CV khổ A4 hai trang; nút "Tải PDF" gọi lệnh in của trình duyệt.

  Định dạng chung: bọc *cụm chữ* để đánh dấu bằng "bút dạ quang" (dùng trong tagline, bio,
  experience[].summary / highlights, projects[].summary). Khi in, chữ đánh dấu thành chữ đậm.

  Ảnh: ảnh trong img/photo/ là ảnh mẫu từ Unsplash (nguồn ghi ở img/photo/CREDITS.md).
  Khách hàng thay bằng ảnh thật của mình, giữ nguyên đường dẫn hoặc sửa đường dẫn bên dưới.

  Trường riêng của mẫu "resume" (đều tuỳ chọn, thiếu thì tự ẩn hoặc dùng mặc định):
  - profile.photo:     ảnh thẻ 3×4 ở góc đầu trang 1 (nên dùng ảnh dọc, mặt nhìn thẳng).
                       Thiếu thì dùng profile.avatar, thiếu nữa thì in chữ cái đầu tên.
  - profile.photoAlt:  mô tả ảnh chân dung cho trình đọc màn hình (mặc định "Ảnh chân dung <tên>").
  - stats[]:           tối đa 2 con số, mỗi số đọc thành một câu: "<value> <label>". Số thứ 3 trở đi bị bỏ.
  - projects[].cover:  ảnh bối cảnh của hồ sơ (ngang 3:2), ví dụ "img/photo/ky-hop-dong.jpg".
  - projects[].coverAlt: mô tả ảnh bìa (mặc định dùng tên hồ sơ).
  - projects[].location: nơi thực hiện, in thành chú thích dưới ảnh cùng năm ("Hà Nội, 2024").
  - profile.docTitle:  dòng nhỏ đầu trang 1 (mặc định "Sơ yếu lý lịch · Curriculum Vitae").
  - profile.docCode:   mã hồ sơ in ở góc phải đầu trang và chân trang (mặc định ẩn).
  - profile.updated:   "Cập nhật 12/2026" ở đầu trang (mặc định ẩn).
  - profile.signature: ảnh chữ ký (SVG nền trong) cho khối cam đoan cuối trang 2. Thiếu thì chỉ in họ tên.
  - profile.declaration: câu cam đoan trên chữ ký (mặc định "Tôi xin cam đoan những thông tin trên là đúng sự thật.").
  - profile.signedAt:  nơi và ngày ký, ví dụ "Hà Nội, ngày 01 tháng 12 năm 2026" (mặc định ẩn).
  - languages[]:       { name, level } ngoại ngữ ở cột trái trang 1, tối đa 4.
  Lưu ý bố cục: trang 1 = đầu CV, tóm tắt, kinh nghiệm (≤ 3 vai trò, ≤ 3 ý mỗi vai trò cho vừa trang);
  trang 2 = hồ sơ tiêu biểu (≤ 4), học vấn, chứng chỉ, hoạt động, người tham chiếu (≤ 2), chữ ký.
  Nội dung dài hơn vẫn hiện đủ trên màn hình, nhưng bản in có thể sang trang thứ ba.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Lã Đức Minh · Chuyên viên pháp chế doanh nghiệp",
    description: "CV của Lã Đức Minh, chuyên viên pháp chế doanh nghiệp: hợp đồng thương mại, thẩm định thương vụ, tuân thủ và bảo vệ dữ liệu cá nhân."
  },

  profile: {
    name: "Lã Đức Minh",
    shortName: "Đức Minh",
    role: "Chuyên viên pháp chế doanh nghiệp",
    tagline: "Tôi giúp doanh nghiệp ký nhanh hơn mà vẫn *an toàn hơn*: hợp đồng rõ ràng, rủi ro được gọi tên trước khi đặt bút.",
    bio: [
      "Bảy năm làm pháp chế nội bộ cho logistics, thực phẩm và một văn phòng luật, tôi quen ngồi giữa phòng kinh doanh và bộ phận tuân thủ.",
      "Tôi viết hợp đồng để người không học luật vẫn đọc hiểu, và *giải quyết tranh chấp bằng thương lượng* trước khi nghĩ tới toà."
    ],
    location: "Cầu Giấy, Hà Nội",
    availability: "Sẵn sàng nhận vị trí mới từ 01/2027",
    photo: "img/photo/chan-dung.jpg",
    photoAlt: "Ảnh thẻ của Lã Đức Minh: tóc đen ngang vai, áo khoác tối màu, nhìn thẳng vào ống kính",
    docTitle: "Sơ yếu lý lịch · Curriculum Vitae",
    docCode: "CV-2026-LDM",
    updated: "Cập nhật 12/2026",
    signature: "img/signature.svg",
    declaration: "Tôi xin cam đoan những thông tin trên là đúng sự thật và sẵn sàng cung cấp giấy tờ chứng minh.",
    signedAt: "Hà Nội, ngày 01 tháng 12 năm 2026"
  },

  stats: [
    { value: "7 năm", label: "pháp chế nội bộ cho logistics, thực phẩm và một văn phòng luật." },
    { value: "42", label: "mẫu hợp đồng song ngữ đang dùng ở 9 công ty của Sông Mây." }
  ],

  skills: [
    { group: "Chuyên môn", items: ["Hợp đồng thương mại", "M&A và đầu tư", "Quản trị doanh nghiệp", "Lao động", "Bảo vệ dữ liệu cá nhân"] },
    { group: "Kỹ năng", items: ["Soạn thảo song ngữ Việt – Anh", "Thương lượng", "Đào tạo nội bộ"] }
  ],

  languages: [
    { name: "Tiếng Việt", level: "Bản ngữ" },
    { name: "Tiếng Anh", level: "Thành thạo" },
    { name: "Tiếng Trung", level: "Giao tiếp" }
  ],

  experience: [
    {
      company: "Tập đoàn Logistics Sông Mây",
      role: "Trưởng nhóm pháp chế",
      period: "03/2023 – nay",
      location: "Hà Nội",
      summary: "Dẫn nhóm 4 người lo hợp đồng, đầu tư và tuân thủ cho 9 công ty thành viên.",
      highlights: [
        "Xây bộ *42 mẫu hợp đồng song ngữ*, thời gian duyệt từ 6 còn 3 ngày.",
        "Thẩm định thương vụ mua hai kho lạnh, xử lý 18 rủi ro trước khi ký.",
        "Ban hành quy chế bảo vệ dữ liệu cá nhân cho toàn tập đoàn."
      ]
    },
    {
      company: "Công ty CP Thực phẩm Lam Kiều",
      role: "Chuyên viên pháp chế",
      period: "07/2020 – 02/2023",
      location: "Bắc Ninh",
      summary: "Pháp chế duy nhất của nhà máy 600 công nhân: hợp đồng, lao động, nhãn hàng.",
      highlights: [
        "Thương lượng tranh chấp nhà thầu, *thu hồi 2,1 tỷ đồng* không qua toà.",
        "Soạn lại nội quy lao động, được công đoàn thông qua ngay lần đầu."
      ]
    },
    {
      company: "Công ty Luật Bến Ngự & Cộng sự",
      role: "Trợ lý luật sư",
      period: "08/2018 – 06/2020",
      location: "Hà Nội",
      summary: "Nghiên cứu hồ sơ, soạn ý kiến pháp lý cho doanh nghiệp vừa và nhỏ.",
      highlights: [
        "Soạn hơn 120 ý kiến pháp lý về đầu tư, đất đai và sở hữu trí tuệ."
      ]
    }
  ],

  education: [
    { school: "Đại học Hồng Hà", degree: "Thạc sĩ Luật Kinh tế", period: "2021 – 2023", note: "Luận văn về điều khoản bất khả kháng" },
    { school: "Đại học Hồng Hà", degree: "Cử nhân Luật Kinh tế", period: "2014 – 2018", note: "Tốt nghiệp loại Giỏi, GPA 3,5/4" }
  ],

  projects: [
    {
      title: "Chuẩn hoá bộ hợp đồng song ngữ",
      slug: "hop-dong-song-ngu",
      category: "Hợp đồng",
      year: "2024",
      summary: "Gom 300 hợp đồng cũ thành 42 mẫu có điều khoản tuỳ chọn, kèm *bảng giải thích cho kinh doanh*.",
      result: { value: "−50%", label: "thời gian duyệt" },
      location: "Hà Nội",
      cover: "img/photo/ky-hop-dong.jpg",
      coverAlt: "Bàn tay cầm bút máy ký vào trang cuối một bản hợp đồng trên bàn gỗ"
    },
    {
      title: "Thẩm định thương vụ mua kho lạnh",
      slug: "tham-dinh-kho-lanh",
      category: "M&A",
      year: "2024",
      summary: "Rà soát đất đai, giấy phép và 140 hợp đồng của công ty mục tiêu, đề xuất *cấu trúc mua qua công ty dự án*.",
      result: { value: "18", label: "rủi ro được xử lý" },
      location: "Hưng Yên",
      cover: "img/photo/ho-so-tham-dinh.jpg",
      coverAlt: "Chồng hồ sơ giấy dày, nhiều tờ kẹp lẫn giấy vàng, chụp cận cạnh giấy"
    },
    {
      title: "Chương trình bảo vệ dữ liệu cá nhân",
      slug: "du-lieu-ca-nhan",
      category: "Tuân thủ",
      year: "2023",
      summary: "Lập sơ đồ luồng dữ liệu, mẫu đồng ý và quy trình xử lý sự cố cho 9 công ty thành viên.",
      result: { value: "100%", label: "phòng ban đã học" },
      location: "Hà Nội",
      cover: "img/photo/ra-soat-bieu-mau.jpg",
      coverAlt: "Hai người cùng rà từng dòng một bộ biểu mẫu trên bàn họp, bên cạnh điện thoại và máy tính bảng"
    },
    {
      title: "Thương lượng tranh chấp nhà thầu",
      slug: "tranh-chap-nha-thau",
      category: "Tranh chấp",
      year: "2022",
      summary: "Dựng lại dòng thời gian hồ sơ, đề xuất phương án chia rủi ro và *chốt biên bản hoà giải sau 3 phiên*.",
      result: { value: "2,1 tỷ", label: "đồng thu hồi" },
      location: "Bắc Ninh",
      cover: "img/photo/thuong-luong.jpg",
      coverAlt: "Hai bên bắt tay qua bàn, phía trước là bìa hồ sơ mở với biên bản và cây bút"
    }
  ],

  activities: [
    { org: "Câu lạc bộ Pháp chế trẻ Hà Nội", role: "Diễn giả định kỳ", period: "2022 – nay", highlights: ["Chuỗi buổi \"Hợp đồng dễ đọc\", hơn 400 người tham dự."] },
    { org: "Chuyên mục \"Đọc kỹ trước khi ký\"", role: "Tác giả", period: "2021 – nay", highlights: ["24 bài giải thích điều khoản cho chủ doanh nghiệp nhỏ."] }
  ],

  awards: [
    { title: "Chứng chỉ Pháp chế doanh nghiệp nâng cao", issuer: "Hội Pháp chế Doanh nghiệp Việt", year: "2022" },
    { title: "Chứng chỉ Tiếng Anh pháp lý quốc tế, bậc C1", issuer: "Trung tâm Ngôn ngữ Pháp lý Thăng Long", year: "2021" },
    { title: "Giải Nhì Phiên toà giả định sinh viên", issuer: "Đại học Hồng Hà", year: "2017" }
  ],

  testimonials: [
    { quote: "Minh biến bộ hợp đồng rối rắm thành thứ nhân viên kinh doanh tự đọc được.", name: "Bà Trịnh Thu Hà", role: "Giám đốc kinh doanh, Sông Mây" },
    { quote: "Cẩn thận, kín miệng và luôn đưa ra phương án chứ không chỉ liệt kê rủi ro.", name: "Ông Đinh Quang Vũ", role: "Luật sư điều hành, Bến Ngự" }
  ],

  contact: {
    email: "ducminh.phapche@example.com",
    phone: "0900 000 000",
    message: "Cần một người giữ cho hợp đồng của bạn chặt chẽ mà vẫn dễ đọc? Hãy gửi tôi một email.",
    links: [
      { label: "LinkedIn", url: "#", handle: "in/laducminh" },
      { label: "Bài viết", url: "#", handle: "Đọc kỹ trước khi ký" }
    ]
  }
};
