/* =========================================================
   counsel · data.js
   Toàn bộ nội dung của trang nằm ở đây. index.html chỉ đọc
   window.PORTFOLIO và dựng giao diện. Nhân vật demo là hư cấu;
   mọi bên trong vụ việc đã được ẩn danh.

   Trang chỉ hiện những gì đẹp nhất: 2 số liệu (viết thành câu ở
   trang bìa), 6 lĩnh vực, 3 vị trí, 3 vụ việc, 3 ấn phẩm, 3 xếp hạng,
   1 lời xác nhận. Dữ liệu có thể dài hơn, phần thừa được bỏ qua.

   ẢNH: các ảnh trong img/photo/ là ảnh mẫu từ Unsplash (xem
   img/photo/CREDITS.md). Khi giao cho khách, thay bằng ảnh của chính
   khách hàng, giữ nguyên tên trường. Mọi ảnh được trang tự chuyển
   sang đen trắng, nên ảnh màu bất kỳ cũng ăn khớp.

   Trường riêng của mẫu "counsel" (đều tùy chọn, thiếu thì tự ẩn
   hoặc dùng giá trị thay thế):

   profile.photo       Ảnh chân dung chính (bìa hồ sơ, ảnh thẻ, liên hệ).
                       Thiếu thì dùng avatar, rồi tới chữ cái đầu tên.
   profile.honorific   "Luật sư": dòng chữ in nhỏ phía trên tên.
   profile.chips       ["…"] hoặc [{ label }]: 3–4 lĩnh vực chính in
                       thành một dòng ở trang bìa. Thiếu thì lấy 4 mục
                       đầu của skills.
   profile.monogram    "PMĐ": chữ giữa con dấu. Thiếu thì lấy chữ cái
                       đầu của họ tên.
   profile.sealText    Chữ chạy quanh vành con dấu.
   profile.fileNo      Số hồ sơ in trên tab bìa hồ sơ ở trang bìa.
   profile.coverStamp  Chữ đóng trên bìa hồ sơ (mặc định "Bảo mật";
                       để "" để ẩn).
   profile.facts       [{ label, value, note? }]: 2 thẻ nhỏ ở phần
                       giới thiệu (tư cách hành nghề, học vấn…).

   skills[].items      Chuỗi, hoặc { name, ref } để in số ở cuối dòng
                       chấm như số trang mục lục. Trang lấy tối đa
                       6 mục đầu tiên trên mọi nhóm.
   skillsRefLabel      Ý nghĩa của số cuối dòng mục lục (mặc định
                       "số vụ việc đã xử lý").

   projects[].caseNo   "HS 2025/014": số hồ sơ trên tab bìa.
   projects[].parties  [{ side, name }]: các bên, đã ẩn danh.
   projects[].outcome  Chữ trên con dấu kết quả ("Hoàn tất", "Thắng kiện").
   projects[].outcomeDate  Ngày trên con dấu.
   projects[].steps    3–4 bước rất ngắn cho hàng "Tôi đã làm".
   projects[].cover    Ảnh bối cảnh (in đen trắng, kẹp vào bìa hồ sơ).
   projects[].coverAlt     Mô tả ảnh cho trình đọc màn hình.
   projects[].coverCaption Chú thích nhỏ dưới ảnh.

   publications[]      [{ kind, authors, title, venue, detail?, year,
                         link? }]: in thành cước chú.
   awards[].rank       Hạng / nhóm xếp hạng.
   contact.address     Địa chỉ văn phòng.
   contact.matterTypes Danh sách loại vụ việc cho ô chọn trong phiếu.
   meta.disclaimer     Dòng miễn trừ ở chân trang.
   ========================================================= */
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Luật sư Phan Minh Đức · Doanh nghiệp & M&A",
    description: "Hồ sơ hành nghề của luật sư Phan Minh Đức: tư vấn mua bán và sáp nhập, đầu tư nước ngoài và giải quyết tranh chấp thương mại tại TP. Hồ Chí Minh.",
    disclaimer: "Thông tin trên trang mang tính giới thiệu, không phải ý kiến tư vấn pháp lý cho một vụ việc cụ thể. Các bên trong vụ việc đã được ẩn danh theo nghĩa vụ bảo mật."
  },

  profile: {
    name: "Phan Minh Đức",
    shortName: "Đức",
    honorific: "Luật sư",
    role: "Luật sư Doanh nghiệp & M&A",
    tagline: "Tôi giúp nhà đầu tư và doanh nghiệp Việt Nam đóng giao dịch đúng hạn, và khép lại tranh chấp ở đúng chỗ.",
    bio: [
      "Tám năm hành nghề, từ một công ty luật trong nước, qua văn phòng TP. Hồ Chí Minh của một hãng luật quốc tế, đến Phan & Cộng sự do tôi thành lập năm 2024.",
      "Tôi làm việc bằng tiếng Việt và tiếng Anh, đọc hiểu tài liệu tiếng Nhật.",
      "Mỗi rủi ro tôi nêu ra đều đi kèm một phương án thay thế."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Nhận vụ việc mới từ tháng 01/2027",
    photo: "img/photo/portrait.jpg",
    cv: "#",
    monogram: "PMĐ",
    sealText: "PHAN & CỘNG SỰ • ĐOÀN LUẬT SƯ TP. HỒ CHÍ MINH •",
    fileNo: "LS-2018/0427",
    chips: ["Mua bán & sáp nhập", "Đầu tư nước ngoài", "Trọng tài thương mại", "Quản trị công ty"],
    facts: [
      { label: "Tư cách hành nghề", value: "Luật sư từ 2018", note: "Đoàn Luật sư TP. Hồ Chí Minh" },
      { label: "Học vấn", value: "LL.M. 2021", note: "Luật Thương mại Quốc tế, Đại học Leiden" }
    ]
  },

  stats: [
    { value: "8", label: "năm hành nghề" },
    { value: "40+", label: "giao dịch đã tư vấn" },
    { value: "1,2 tỷ", label: "USD giá trị giao dịch" },
    { value: "11", label: "vụ trọng tài, tố tụng" }
  ],

  skillsRefLabel: "số vụ việc đã xử lý",
  skills: [
    {
      group: "Lĩnh vực hành nghề",
      items: [
        { name: "Mua bán cổ phần, phần vốn góp", ref: "18" },
        { name: "Thẩm định pháp lý", ref: "22" },
        { name: "Liên doanh, đầu tư nước ngoài", ref: "11" },
        { name: "Quản trị công ty", ref: "14" },
        { name: "Trọng tài thương mại", ref: "7" },
        { name: "Tranh chấp cổ đông", ref: "3" }
      ]
    }
  ],

  experience: [
    {
      company: "Phan & Cộng sự",
      role: "Luật sư sáng lập",
      period: "07/2024 – nay",
      location: "TP. Hồ Chí Minh",
      summary: "Công ty luật nhỏ chuyên giao dịch doanh nghiệp và tranh chấp cổ đông, năm luật sư.",
      highlights: ["Thương vụ bán lẻ 142 triệu USD ngay năm đầu"],
      tags: ["M&A", "Tranh chấp cổ đông"]
    },
    {
      company: "Harbour & Lane LLP",
      role: "Luật sư cấp cao",
      period: "09/2021 – 06/2024",
      location: "Văn phòng TP. Hồ Chí Minh",
      summary: "Nhóm Doanh nghiệp & M&A của một hãng luật quốc tế, giao dịch có bên nước ngoài.",
      highlights: ["Trưởng nhóm thẩm định 12 công ty con cho một quỹ đầu tư"],
      tags: ["Cross-border M&A", "Trọng tài"]
    },
    {
      company: "Công ty Luật TNHH Trường An",
      role: "Luật sư cộng sự",
      period: "01/2018 – 08/2020",
      location: "TP. Hồ Chí Minh",
      summary: "Bắt đầu với hồ sơ doanh nghiệp, sau đó hỗ trợ tranh chấp thương mại.",
      highlights: ["Hơn 200 bộ hồ sơ thành lập và tái cấu trúc"],
      tags: ["Doanh nghiệp", "Tố tụng"]
    }
  ],

  education: [
    { school: "Đại học Leiden, Hà Lan", degree: "Thạc sĩ Luật (LL.M.), Luật Thương mại Quốc tế", period: "2020 – 2021" },
    { school: "Trường Đại học Luật TP. Hồ Chí Minh", degree: "Cử nhân Luật Thương mại", period: "2012 – 2016" }
  ],

  projects: [
    {
      caseNo: "HS 2025/014",
      title: "Mua lại 65% chuỗi siêu thị mini",
      slug: "chuoi-sieu-thi-mini",
      category: "Mua bán & sáp nhập",
      year: "2025",
      role: "Luật sư chính, bên mua",
      parties: [
        { side: "Bên mua", name: "Tập đoàn bán lẻ Nhật Bản" },
        { side: "Bên bán", name: "Cổ đông sáng lập" }
      ],
      summary: "Cấu trúc qua pháp nhân Singapore, giá trả sau theo doanh thu ba năm.",
      result: { value: "142 tr. USD", label: "giá trị giao dịch" },
      outcome: "Hoàn tất",
      outcomeDate: "08/2025",
      steps: ["Thẩm định 214 hợp đồng thuê", "Bốn vòng đàm phán SPA", "Thông báo tập trung kinh tế", "Ký và chuyển giao trong một ngày"],
      cover: "img/photo/signing.jpg",
      coverAlt: "Bàn tay cầm bút ký lên trang chữ ký của một bản hợp đồng nhiều trang",
      coverCaption: "Ngày ký và chuyển giao, 08/2025 (ảnh minh họa)"
    },
    {
      caseNo: "HS 2023/031",
      title: "Trọng tài hợp đồng EPC điện mặt trời",
      slug: "trong-tai-epc",
      category: "Trọng tài thương mại",
      year: "2023",
      role: "Đồng luật sư, nguyên đơn",
      parties: [
        { side: "Nguyên đơn", name: "Nhà đầu tư năng lượng Hàn Quốc" },
        { side: "Bị đơn", name: "Tổng thầu EPC trong nước" }
      ],
      summary: "Hội đồng trọng tài chấp nhận toàn bộ yêu cầu bồi thường do chậm tiến độ.",
      result: { value: "18,6 tr. USD", label: "giá trị tranh chấp" },
      outcome: "Thắng kiện",
      outcomeDate: "11/2023",
      steps: ["Đọc 3.000 trang nhật ký công trường", "Dựng lại tiến độ từng ngày", "Đối chất nhân chứng ba ngày"],
      cover: "img/photo/law-books.jpg",
      coverAlt: "Một dãy sách luật bìa da cũ trên giá gỗ",
      coverCaption: "Thư viện tra cứu cho bản tự bảo vệ, 2023 (ảnh minh họa)"
    },
    {
      caseNo: "HS 2022/022",
      title: "Liên doanh mạng lưới kho lạnh",
      slug: "lien-doanh-kho-lanh",
      category: "Đầu tư & liên doanh",
      year: "2022",
      role: "Đồng tư vấn cấu trúc",
      parties: [
        { side: "Bên góp vốn", name: "Quỹ hạ tầng Singapore" },
        { side: "Đối tác", name: "Doanh nghiệp vận tải Việt Nam" }
      ],
      summary: "Liên doanh 60/40, góp vốn ba đợt gắn với tiến độ ba kho lạnh.",
      result: { value: "54 tr. USD", label: "vốn cam kết" },
      outcome: "Hoàn tất",
      outcomeDate: "04/2023",
      steps: ["Soạn term sheet song ngữ", "Đàm phán quyền chọn mua bán", "Xin giấy chứng nhận đầu tư"],
      cover: "img/photo/meeting-room.jpg",
      coverAlt: "Phòng họp trống với bàn dài và hàng ghế bên cửa kính lớn",
      coverCaption: "Phòng đàm phán quyền chọn mua bán, 2022 (ảnh minh họa)"
    }
  ],

  publications: [
    {
      kind: "Bài viết",
      authors: "Phan Minh Đức",
      title: "Bảo vệ cổ đông thiểu số trong giao dịch M&A",
      venue: "Tạp chí Pháp lý Doanh nghiệp",
      detail: "số 4/2025, tr. 18–26",
      year: "2025",
      link: "#"
    },
    {
      kind: "Chương sách",
      authors: "Phan Minh Đức, Nguyễn Thị Ánh Dương",
      title: "Chương Việt Nam",
      venue: "Cẩm nang M&A khu vực ASEAN",
      detail: "ấn bản thứ ba",
      year: "2024"
    },
    {
      kind: "Diễn thuyết",
      authors: "Diễn giả",
      title: "Thẩm định pháp lý trong M&A bán lẻ",
      venue: "Diễn đàn Đầu tư Việt – Nhật",
      detail: "TP. Hồ Chí Minh, 11/2025",
      year: "2025"
    }
  ],

  awards: [
    { title: "Luật sư triển vọng, Doanh nghiệp & M&A", issuer: "Danh bạ Pháp lý Châu Á – Thái Bình Dương", year: "2026", rank: "Rising star" },
    { title: "Giao dịch bán lẻ tiêu biểu", issuer: "Giải thưởng Giao dịch Đông Nam Á", year: "2025" },
    { title: "Luật sư được khách hàng khuyến nghị", issuer: "Bảng xếp hạng Pháp lý Việt Nam", year: "2024", rank: "Nhóm 3" }
  ],

  testimonials: [
    {
      quote: "Luật sư Đức luôn đưa ra rủi ro kèm phương án thay thế, chưa bao giờ chỉ nói “không được”. Giao dịch đóng đúng hạn dù cấu trúc đổi hai lần.",
      name: "Ông H. M.",
      role: "Giám đốc phát triển kinh doanh, tập đoàn bán lẻ Nhật Bản"
    }
  ],

  contact: {
    email: "lienhe@example.com",
    phone: "0900 000 000",
    address: "Tầng 12, số 00 đường Ví Dụ, Quận 1, TP. Hồ Chí Minh",
    message: "Mô tả ngắn gọn vụ việc, tôi sẽ phản hồi trong một ngày làm việc sau khi kiểm tra xung đột lợi ích.",
    matterTypes: ["Mua bán & sáp nhập", "Đầu tư, liên doanh", "Tranh chấp cổ đông", "Trọng tài, tố tụng", "Tư vấn thường xuyên", "Khác"],
    links: [
      { label: "LinkedIn", url: "#", handle: "in/phanminhduc" }
    ]
  }
};
