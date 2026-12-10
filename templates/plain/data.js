/*
  plain · data.js
  Toàn bộ nội dung của trang nằm ở đây (window.PORTFOLIO). Xem docs/SCHEMA.md.
  Mẫu "plain" là trang học thuật chỉ có chữ: một cột hẹp, ghi chú bên lề, danh mục công bố.

  Trường riêng của mẫu (đều tuỳ chọn, thiếu thì tự ẩn hoặc dùng giá trị mặc định):
  - profile.honorific:    học hàm/học vị đứng trước tên, ví dụ "TS.", "PGS.TS.". Thiếu thì chỉ hiện tên.
  - profile.affiliation:  đơn vị công tác, hiện dưới câu giới thiệu (cùng dòng với location).
  - profile.tagline:      bọc *chữ* để in nghiêng.
  - profile.bio:          tối đa 3 câu; chèn ^1, ^2… để gắn ghi chú bên lề lấy từ profile.notes.
  - profile.notes[]:      chuỗi ghi chú bên lề, đánh số theo thứ tự. Thiếu ghi chú thì dấu ^n bị bỏ.
  - profile.photo:        chân dung thật (ảnh màu cũng được, trang tự chuyển đen trắng). Thiếu thì dùng
                          profile.avatar, rồi tới chữ cái đầu của tên.
  - profile.photoCaption: dòng chú thích nhỏ dưới chân dung, ví dụ "Hà Nội, 2025".
  - profile.figure:       { src, alt, caption } một ảnh thực địa trong mục Giới thiệu, đánh số "Hình n".
  - profile.citeNames[]:  các cách viết tên mình trong danh sách tác giả (in đậm trong mục Công bố).
  - profile.cvLabel:      chữ của liên kết tải lý lịch (mặc định "Tải lý lịch khoa học đầy đủ").
  - stats[]:              tối đa 2 con số, hiện thành một câu nhỏ dưới tên (không phải hàng ô số).
  - news[]:               { date, text } tin mới, hiện ở lề phải đầu trang (tối đa 4).
  - skills[]:             dùng như "Hướng nghiên cứu" / "Phương pháp": { group, items }.
  - projects[]:           đề tài nghiên cứu. Thêm .funder (nhà tài trợ), .caption (chú thích hình).
                          .cover là hình kiểu "Hình 1": SVG nét mảnh nền trong suốt (biểu đồ, tự đảo màu khi
                          nền tối) hoặc ảnh .jpg thực địa (giữ nguyên màu). .coverAlt: mô tả ảnh cho người dùng
                          trình đọc màn hình; thiếu thì dùng .caption.
  - publications[]:       { type, year, authors, title, venue, details?, doi?, link?, pdf?, abstract?, note?, cite? }
                          type: "article" | "book" | "chapter" | "working" | "policy" | "thesis".
                          link: địa chỉ của liên kết DOI; thiếu thì dùng https://doi.org/<doi>.
                          cite: chuỗi trích dẫn tự viết; thiếu thì trang tự ghép kiểu APA.
  - teaching[]:           { code?, title, level?, term?, note?, syllabus? }
  - talks[]:              { date, title, event?, place?, kind?, slides? }
  - contact.office, contact.hours: văn phòng và giờ tiếp sinh viên.
  - meta.updated:         ngày cập nhật hiện ở chân trang.

  Ảnh trong img/photo/ là ảnh mẫu từ Unsplash (nguồn ở img/photo/CREDITS.md).
  Khi dùng cho khách hàng, thay bằng ảnh thật của chính họ.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "TS. Mạc Thu Hương · Kinh tế phát triển",
    description: "TS. Mạc Thu Hương, giảng viên chính Kinh tế phát triển: nghiên cứu cú sốc của hộ nông thôn, tín dụng vi mô, bảo hiểm y tế và di cư do nước mặn.",
    updated: "12/2026"
  },

  profile: {
    name: "Mạc Thu Hương",
    shortName: "Thu Hương",
    honorific: "TS.",
    role: "Giảng viên chính, Kinh tế phát triển",
    tagline: "Tôi nghiên cứu cách hộ nông thôn chống chọi với cú sốc, và *chính sách nào thật sự giúp được họ.*",
    affiliation: "Khoa Kinh tế Phát triển, Trường Đại học Kinh tế Sông Hồng",
    location: "Hà Nội",
    availability: "Đang nhận hướng dẫn nghiên cứu sinh khoá 2027.",
    photo: "img/photo/huong-portrait.jpg",
    photoCaption: "Tại khoa, 2025",
    figure: {
      src: "img/photo/field-rice.jpg",
      alt: "Ruộng lúa chín ở đồng bằng sông Cửu Long, một người đội nón lá đang gặt tay cạnh máy gặt đập liên hợp, bờ kênh phía trước được rào cọc và che bạt.",
      caption: "Mùa gặt ở một xã trong mẫu khảo sát, Trà Vinh, tháng 3/2023. Bờ kênh được rào cọc và che bạt để giữ nước ngọt cho ruộng trong mùa mặn."
    },
    cv: "#",
    cvLabel: "Tải lý lịch khoa học đầy đủ (PDF, 14 trang)",
    citeNames: ["Mac, T. H.", "Mạc Thu Hương"],
    bio: [
      "Tôi dạy kinh tế lượng ứng dụng và kinh tế học phát triển tại Trường Đại học Kinh tế Sông Hồng từ năm 2014.^1",
      "Tôi dùng số liệu điều tra hộ và thực nghiệm thực địa để đánh giá tín dụng vi mô, bảo hiểm y tế và di cư do nước mặn ở đồng bằng sông Cửu Long.^2",
      "Tôi tin một bảng hồi quy tốt phải kể được câu chuyện mà chính người nông dân cũng nhận ra mình trong đó."
    ],
    notes: [
      "Trước đó tôi là nghiên cứu viên sau tiến sĩ ở Westbrook School of Public Policy (Úc), nơi tôi bảo vệ luận án năm 2013.",
      "Phần lớn dựa trên bộ Panel Hộ Đồng bằng: 4.200 hộ ở 6 tỉnh, khảo sát lặp lại hai năm một lần từ 2016, mở cho nghiên cứu viên trẻ."
    ]
  },

  news: [
    { date: "11/2026", text: "Bài “Salt in the paddy, youth on the road” được nhận đăng." },
    { date: "09/2026", text: "Mở nhận đề cương NCS khoá 2027, hạn cuối 31/03." },
    { date: "06/2026", text: "Phát hành vòng 5 của bộ Panel Hộ Đồng bằng." }
  ],

  stats: [
    { value: "38", label: "công bố khoa học" },
    { value: "1.240", label: "lượt trích dẫn theo Google Scholar, tháng 11/2026" }
  ],

  skills: [
    { group: "Hướng nghiên cứu", items: ["Tín dụng vi mô", "Bảo hiểm y tế nông thôn", "Di cư và biến đổi khí hậu", "Lao động phi chính thức"] },
    { group: "Phương pháp", items: ["Dữ liệu panel", "Thực nghiệm ngẫu nhiên", "Đánh giá tác động", "Stata và R"] }
  ],

  projects: [
    {
      title: "Nước mặn và đường đi của lao động trẻ",
      slug: "nuoc-man",
      category: "Đề tài cấp quỹ",
      year: "2023–2026",
      role: "Chủ nhiệm đề tài",
      funder: "Quỹ Khoa học Phát triển Mê Kông",
      summary: "Theo dõi 1.800 hộ ở Bến Tre, Trà Vinh và Sóc Trăng để đo xem xâm nhập mặn đẩy người trẻ rời quê nhanh đến mức nào.",
      result: { value: "+11 điểm %", label: "tỉ lệ thanh niên rời xã sau mùa hạn mặn 2020" },
      cover: "img/fig-salinity.svg",
      caption: "Tỉ lệ thanh niên 18–30 tuổi rời xã, theo mức nhiễm mặn. Khoảng xám: mùa hạn mặn 2019–2020.",
      link: "#"
    },
    {
      title: "Ghi sổ trước khi vay: tín dụng vi mô cho phụ nữ vùng cao",
      slug: "ghi-so",
      category: "Thực nghiệm ngẫu nhiên",
      year: "2022–2025",
      role: "Đồng chủ nhiệm",
      funder: "Quỹ Đổi mới Sinh kế Hồng Hà",
      summary: "Thực nghiệm tại 64 thôn ở Hà Giang và Lào Cai: khoản vay nhỏ kèm tập huấn ghi sổ có giúp phụ nữ giữ thu nhập qua mùa giáp hạt không.",
      result: { value: "+18%", label: "thu nhập mùa giáp hạt so với nhóm đối chứng" },
      cover: "img/fig-rct.svg",
      caption: "Ước lượng tác động và khoảng tin cậy 95%. Chấm đặc: có ý nghĩa thống kê ở mức 5%."
    },
    {
      title: "Bộ số liệu Panel Hộ Đồng bằng",
      slug: "panel",
      category: "Dữ liệu mở",
      year: "2016 – nay",
      role: "Đồng sáng lập, quản lý dữ liệu",
      summary: "Bộ panel mở gồm 4.200 hộ, 6 tỉnh và 5 vòng khảo sát, kèm sổ tay biến và mã làm sạch số liệu.",
      result: { value: "23", label: "luận văn và luận án đã dùng bộ số liệu" },
      cover: "img/photo/field-interview.jpg",
      coverAlt: "Một phụ nữ đội nón lá, quàng khăn tím, mặc áo bà ba hoa cười tươi trên bến sông, phía sau là ghe thuyền và mặt sông rộng.",
      caption: "Sau buổi phỏng vấn hộ vòng 5 ở Cái Bè, tháng 7/2024. Ảnh đăng với sự đồng ý của người trả lời khảo sát.",
      link: "#"
    }
  ],

  publications: [
    {
      type: "article", year: "2026",
      authors: "Mac, T. H., & Lindqvist, E.",
      title: "Salt in the paddy, youth on the road: Salinity shocks and out-migration in the Mekong Delta",
      venue: "Journal of Asian Rural Economics", details: "41(2), 211–239",
      doi: "10.5555/jare.2026.0412", link: "#", pdf: "#",
      abstract: "Dùng dữ liệu panel 1.800 hộ và bản đồ độ mặn theo xã, bài viết cho thấy mùa hạn mặn 2019–2020 làm tăng 11 điểm phần trăm tỉ lệ thanh niên rời xã, chủ yếu sang khu công nghiệp miền Đông Nam Bộ. Tác động mạnh hơn ở hộ không có đất trồng cây lâu năm."
    },
    {
      type: "working", year: "2025",
      authors: "Mac, T. H., Đỗ, Q. B., & Kawaguchi, R.",
      title: "Bookkeeping before borrowing: A randomized evaluation of microcredit for ethnic-minority women",
      venue: "Mekong Development Lab Working Paper", details: "No. 25-07",
      doi: "10.5555/mdl.wp.2507", link: "#", pdf: "#",
      abstract: "Thực nghiệm ngẫu nhiên tại 64 thôn. Khoản vay kèm tập huấn ghi sổ làm tăng 18% thu nhập mùa giáp hạt và giảm vay nợ phi chính thức; khoản vay đơn thuần gần như không có tác động."
    },
    {
      type: "article", year: "2024",
      authors: "Mạc Thu Hương & Lê Hoài Phong",
      title: "Bảo hiểm y tế hộ gia đình và chi phí y tế thảm hoạ ở nông thôn Việt Nam, 2010–2022",
      venue: "Tạp chí Nghiên cứu Kinh tế Vùng", details: "18(4), 33–58",
      doi: "10.5555/ktv.2024.184.03", link: "#",
      note: "Giải bài báo xuất sắc 2024",
      abstract: "Mở rộng bảo hiểm y tế theo hộ gia đình làm giảm 4,2 điểm phần trăm tỉ lệ hộ chịu chi phí y tế thảm hoạ, nhưng chưa chạm tới nhóm lao động di cư không đăng ký thường trú."
    },
    {
      type: "chapter", year: "2023",
      authors: "Mac, T. H.",
      title: "Informal work and the missing safety net",
      venue: "Handbook of Southeast Asian Labour Markets", details: "ed. N. Sato & P. Varga, pp. 145–170. Riverbend Academic Press",
      doi: "10.5555/rap.hsalm.ch7", link: "#"
    },
    {
      type: "article", year: "2022",
      authors: "Mac, T. H., & Phạm, T. N.",
      title: "Do remittances smooth consumption after floods? Panel evidence from six delta provinces",
      venue: "Development Policy Letters", details: "9(1), 1–24",
      doi: "10.5555/dpl.2022.0901", link: "#", pdf: "#",
      abstract: "Kiều hối giúp hộ giữ chi tiêu lương thực sau lũ, nhưng không bảo vệ được chi tiêu giáo dục của con em trong năm đầu tiên."
    },
    {
      type: "book", year: "2021",
      authors: "Mạc Thu Hương",
      title: "Hộ nông thôn trước cú sốc: Bằng chứng từ dữ liệu panel",
      venue: "NXB Đại học Sông Hồng", details: "312 trang",
      link: "#"
    },
    {
      type: "policy", year: "2020",
      authors: "Mạc Thu Hương, Tạ Minh Đức & Ninh Gia Bảo",
      title: "Thiết kế tín dụng vi mô cho mùa giáp hạt",
      venue: "Báo cáo chính sách, Viện Chính sách Nông thôn Hồng Hà", details: "số 12",
      link: "#", pdf: "#"
    },
    {
      type: "article", year: "2019",
      authors: "Mac, T. H.",
      title: "Credit constraints and child schooling in the Northern uplands",
      venue: "Asian Review of Development Studies", details: "27(3), 301–322",
      doi: "10.5555/ards.2019.2703", link: "#"
    }
  ],

  teaching: [
    { code: "KTPT 301", title: "Kinh tế học phát triển", level: "Cử nhân", term: "Học kỳ I", note: "Khoảng 120 sinh viên mỗi năm", syllabus: "#" },
    { code: "KTL 402", title: "Kinh tế lượng ứng dụng với R", level: "Cử nhân", term: "Học kỳ II", syllabus: "#" },
    { code: "KTPT 611", title: "Đánh giá tác động chính sách", level: "Thạc sĩ", term: "Học kỳ I", syllabus: "#" },
    { code: "KTPT 801", title: "Seminar phương pháp nghiên cứu", level: "Nghiên cứu sinh", term: "Cả năm", note: "Hai tuần một buổi, mở cho học viên ngoài khoa" }
  ],

  talks: [
    { date: "11/2026", title: "Khi nước mặn đi trước người: di cư thanh niên ở đồng bằng", event: "Hội thảo Kinh tế Phát triển Đông Nam Á", place: "Băng Cốc", kind: "Báo cáo mời", slides: "#" },
    { date: "06/2026", title: "Tín dụng vi mô và mùa giáp hạt", event: "Diễn đàn Chính sách Nông thôn", place: "Hà Nội", slides: "#" },
    { date: "03/2026", title: "Bookkeeping before borrowing", event: "Seminar khoa Kinh tế, Westbrook School of Public Policy", place: "Trực tuyến" },
    { date: "10/2025", title: "Panel hộ mở: chia sẻ dữ liệu cho nghiên cứu viên trẻ", event: "Trường hè Kinh tế lượng Ứng dụng", place: "Đà Lạt", kind: "Giảng bài" }
  ],

  experience: [
    { company: "Trường Đại học Kinh tế Sông Hồng", role: "Giảng viên chính", period: "2019 – nay", summary: "Phụ trách nhóm nghiên cứu Sinh kế và Rủi ro; hướng dẫn 4 nghiên cứu sinh." },
    { company: "Trường Đại học Kinh tế Sông Hồng", role: "Giảng viên", period: "2014 – 2019", summary: "Xây dựng học phần Kinh tế lượng ứng dụng với R cho bậc cử nhân." },
    { company: "Westbrook School of Public Policy, Úc", role: "Nghiên cứu viên sau tiến sĩ", period: "2013 – 2014" },
    { company: "Viện Chính sách Nông thôn Hồng Hà", role: "Nghiên cứu viên", period: "2006 – 2009" }
  ],

  education: [
    { school: "Westbrook School of Public Policy, Úc", degree: "Tiến sĩ Kinh tế phát triển", period: "2009 – 2013", note: "Luận án: Cú sốc và tiêu dùng của hộ nông thôn Việt Nam" },
    { school: "Trường Đại học Kinh tế Sông Hồng", degree: "Thạc sĩ Kinh tế học", period: "2004 – 2006" }
  ],

  awards: [
    { title: "Giải bài báo xuất sắc", issuer: "Hội Kinh tế học Phát triển châu Á", year: "2024" },
    { title: "Giảng viên được sinh viên bình chọn", issuer: "Trường Đại học Kinh tế Sông Hồng", year: "2022" },
    { title: "Học bổng nghiên cứu sau tiến sĩ", issuer: "Quỹ Khoa học Phát triển Mê Kông", year: "2013" }
  ],

  testimonials: [
    { quote: "Cô dạy chúng tôi đọc một bảng hồi quy như đọc một lá thư: ai viết, viết cho ai, và điều gì bị bỏ qua.", name: "Ninh Gia Bảo", role: "Nghiên cứu sinh khoá 2021" },
    { quote: "Bộ panel của chị Hương là thứ hiếm có: sạch, mở, và có tài liệu đầy đủ đến từng biến.", name: "PGS.TS. Tạ Minh Đức", role: "Viện Chính sách Nông thôn Hồng Hà" }
  ],

  contact: {
    email: "thuhuong.mac@example.com",
    phone: "0900 000 000",
    message: "Tôi trả lời thư của sinh viên, đồng nghiệp và nhà báo trong vòng ba ngày làm việc.",
    office: "Phòng 704, nhà A2, Trường Đại học Kinh tế Sông Hồng, Hà Nội",
    hours: "Chiều thứ Ba, 14:00–16:30, xin hẹn trước qua thư",
    links: [
      { label: "Google Scholar", url: "#" },
      { label: "ORCID", url: "#", handle: "0000-0000-0000-0000" },
      { label: "Kho dữ liệu Panel Hộ Đồng bằng", url: "#" },
      { label: "Mã nguồn trên GitHub", url: "#" }
    ]
  }
};
