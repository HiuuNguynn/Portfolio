/* =========================================================
   deck-blob · data.js
   Toàn bộ nội dung nằm ở đây. index.html chỉ đọc window.PORTFOLIO.
   Nhân vật demo là hư cấu.

   Trường RIÊNG của mẫu deck-blob (đều không bắt buộc, thiếu thì mẫu tự ẩn hoặc dùng giá trị thay thế):
   profile.coverWord   chữ khổng lồ ở trang bìa. Thiếu: "PORTFOLIO".
   profile.coverDate   dòng tháng/năm ở góc bìa, ví dụ "12 / 2026". Thiếu: tháng/năm hiện tại.
   profile.greeting    dòng chữ viết tay chạy qua các slide, ví dụ "Xin chào · Hello · Bonjour".
                       Thiếu: ghép từ languages[].hello; không có cả hai thì ẩn.
   profile.photo       ảnh chính của người: PNG đã tách nền (nền trong suốt), dùng cho mọi trang thiếu hình riêng.
                       Tách nền: scripts/cutout.py. Thiếu: dùng profile.avatar; không có cả hai thì ẩn hình người.
   profile.figures     ảnh tách nền cho từng trang: { cover, about, languages, best, contact }.
                       Nên là nhiều dáng của CÙNG một người, cùng trang phục. Thiếu trang nào thì dùng profile.photo.
                       Ảnh demo trong img/photo/ (nguồn: img/photo/CREDITS.md); ảnh thật của khách thay vào đây.
   stats               tối đa 2 con số, hiện như chú thích dưới đoạn giới thiệu.
   projects[].coverAlt mô tả ảnh bìa dự án (alt). Thiếu: dùng tên dự án.
   languages           slide NGÔN NGỮ (tối đa 3 mục, quan trọng với phiên dịch viên):
                       [{ code: "EN", name: "Tiếng Anh", level: "C2 · IELTS 8.5", score: 95, hello: "Hello" }]
                       score 0–100 vẽ thanh mức độ (thiếu thì ẩn thanh), hello hiện trong bong bóng thoại.
                       Thiếu cả mảng: bỏ slide này.
   projects[].featured true để chọn dự án hiện ở trang "Dự án tiêu biểu". Thiếu: dự án đầu tiên.
   contact.links       phần tử có label "Website" hiện ở dòng Website; phần tử còn lại đầu tiên là mạng xã hội.
   ========================================================= */
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Hồ Thanh Nhã · Phiên dịch & Biên dịch Anh – Pháp – Việt",
    description: "Portfolio của Hồ Thanh Nhã, phiên dịch hội nghị và biên dịch viên Anh – Pháp – Việt: cabin, nối tiếp, hồ sơ du học, phụ đề và thuật ngữ."
  },

  profile: {
    name: "Hồ Thanh Nhã",
    shortName: "Nhã",
    role: "Phiên dịch & Biên dịch Anh – Pháp – Việt",
    tagline: "Mình đứng giữa hai bên bàn, để người nói tiếng Pháp và người nói tiếng Việt hiểu nhau như đang dùng chung một thứ tiếng.",
    bio: [
      "Bảy năm phiên dịch hội nghị, đàm phán và biên dịch hồ sơ cho trường học, doanh nghiệp và tổ chức phi lợi nhuận.",
      "Mình chuẩn bị thuật ngữ trước mỗi buổi như chuẩn bị một bài thi.",
      "Giữ đúng ý, đúng giọng người nói và đúng hạn bàn giao."
    ],
    location: "Hà Nội",
    availability: "Nhận lịch cabin & dự án dịch từ 01/2027",
    photo: "img/photo/fig-book.png",
    cv: "#",
    coverWord: "PORTFOLIO",
    coverDate: "12 / 2026",
    greeting: "Xin chào · Hello · Bonjour",
    figures: {
      cover: "img/photo/fig-book.png",
      about: "img/photo/fig-glance.png",
      languages: "img/photo/fig-smile.png",
      best: "img/photo/fig-reading.png",
      contact: "img/photo/fig-book-hat.png"
    }
  },

  stats: [
    { value: "320", label: "buổi cabin và nối tiếp từ 2019 đến nay" },
    { value: "1,2 triệu", label: "chữ đã biên dịch, phần lớn là hồ sơ giáo dục" }
  ],

  languages: [
    { code: "VI", name: "Tiếng Việt", level: "Bản ngữ", score: 100, hello: "Xin chào" },
    { code: "EN", name: "Tiếng Anh", level: "C2 · IELTS 8.5", score: 94, hello: "Hello" },
    { code: "FR", name: "Tiếng Pháp", level: "C1 · DALF C1", score: 86, hello: "Bonjour" }
  ],

  education: [
    { school: "Học viện Dịch thuật Lumière (Lyon)", degree: "Thạc sĩ Phiên dịch hội nghị", period: "2018 – 2019", note: "Học bổng toàn phần, tốt nghiệp hạng Très bien" },
    { school: "Đại học Ngoại ngữ Hà Thành", degree: "Cử nhân Ngôn ngữ Pháp", period: "2013 – 2017", note: "GPA 3.7/4.0 · Thủ khoa đầu ra" },
    { school: "Trung tâm Hội nghị Sông Hồng", degree: "Chứng chỉ phiên dịch cabin", period: "2021", note: "120 giờ thực hành cabin" }
  ],

  skills: [
    { group: "Phiên dịch", items: ["Cabin (đồng thời)", "Nối tiếp", "Thì thầm", "Hộ tống đoàn"] },
    { group: "Biên dịch", items: ["Hợp đồng & pháp lý", "Giáo dục & du học", "Marketing", "Phụ đề"] },
    { group: "Công cụ", items: ["Trados Studio", "memoQ", "Termbase", "Zoom RSI"] }
  ],

  experience: [
    {
      company: "Làm tự do",
      role: "Phiên dịch hội nghị & biên dịch",
      period: "01/2022 – nay",
      location: "Hà Nội · từ xa",
      summary: "Phiên dịch cabin, nối tiếp và biên dịch cho trường học, doanh nghiệp, tổ chức quốc tế.",
      highlights: [
        "Cabin cho 92 hội nghị song phương Pháp – Việt, Anh – Việt",
        "Dịch khoảng 400.000 chữ hồ sơ du học và hợp đồng mỗi năm",
        "Xây termbase 6.000 thuật ngữ giáo dục và năng lượng"
      ]
    },
    {
      company: "Công ty Dịch thuật Cầu Chữ",
      role: "Biên dịch viên chính",
      period: "03/2019 – 12/2021",
      location: "Hà Nội",
      summary: "Phụ trách mảng tiếng Pháp, rà soát bản dịch của nhóm sáu người.",
      highlights: [
        "Rà soát hơn 2.000 trang tài liệu pháp lý, đào tạo",
        "Lập quy trình QA hai vòng, giảm 60% lỗi khách báo lại",
        "Phiên dịch nối tiếp cho 40 buổi đàm phán đối tác"
      ]
    },
    {
      company: "Trung tâm Văn hoá Pháp ngữ Sen Vàng",
      role: "Trợ lý phiên dịch",
      period: "09/2017 – 08/2018",
      location: "Huế",
      summary: "Hỗ trợ sự kiện văn hoá, triển lãm và lớp học tiếng Pháp.",
      highlights: [
        "Dịch thầm cho khách mời tại 25 buổi triển lãm, hoà nhạc",
        "Biên dịch tờ gấp, catalogue song ngữ cho 12 sự kiện"
      ]
    }
  ],

  projects: [
    {
      title: "Diễn đàn Giáo dục Pháp – Việt 2026",
      slug: "dien-dan-giao-duc",
      category: "Phiên dịch cabin",
      year: "2026",
      role: "Trưởng cabin FR ⇄ VI",
      summary: "Ba ngày cabin liên tục cho 450 đại biểu, 38 phiên thảo luận.",
      result: { value: "450", label: "đại biểu nghe qua tai nghe" },
      steps: [
        "Đọc trước 600 trang tài liệu, lập bảng 900 thuật ngữ",
        "Chia ca 20 phút với hai đồng nghiệp, không ngắt phiên nào",
        "Bàn giao biên bản tóm tắt song ngữ sau 48 giờ"
      ],
      cover: "img/photo/proj-cabin.jpg",
      coverAlt: "Các phiên dịch viên đeo tai nghe ngồi trong phòng điều phối hội nghị",
      featured: true,
      link: "#"
    },
    {
      title: "120 bộ hồ sơ du học Pháp",
      slug: "ho-so-du-hoc",
      category: "Biên dịch công chứng",
      year: "2025",
      summary: "Bảng điểm, học bạ, thư giới thiệu cho một trung tâm tư vấn du học.",
      result: { value: "120", label: "bộ hồ sơ" },
      cover: "img/photo/proj-dossier.jpg",
      coverAlt: "Một người cầm cuốn sách che mặt giữa những chồng sách cao"
    },
    {
      title: "Phụ đề phim tài liệu “Gió Sông Hàn”",
      slug: "phu-de-gio-song-han",
      category: "Phụ đề EN · FR",
      year: "2025",
      summary: "Tám tập phim tài liệu, phụ đề tiếng Anh và tiếng Pháp.",
      result: { value: "8", label: "tập phim" },
      cover: "img/photo/proj-film.jpg",
      coverAlt: "Cô gái cầm máy quay chống rung giữa một con phố đông xe máy"
    },
    {
      title: "Sổ tay thuật ngữ Năng lượng xanh",
      slug: "thuat-ngu-nang-luong",
      category: "Termbase ba ngữ",
      year: "2024",
      summary: "Bộ thuật ngữ Anh – Pháp – Việt cho một dự án hợp tác năng lượng.",
      result: { value: "6.000", label: "thuật ngữ" },
      cover: "img/photo/proj-termbase.jpg",
      coverAlt: "Người đeo tai nghe gõ máy tính bên cửa sổ nhìn ra thành phố"
    }
  ],

  testimonials: [
    { quote: "Nhã dịch nhanh mà vẫn giữ được sự hài hước của diễn giả. Khán phòng cười đúng lúc, cả hai thứ tiếng.", name: "Lê Minh Châu", role: "Ban tổ chức Diễn đàn Giáo dục" }
  ],

  contact: {
    email: "thanhnha@example.com",
    phone: "0900 000 000",
    message: "Có hội nghị, buổi đàm phán hay tài liệu cần dịch? Gửi lịch và chủ đề, mình phản hồi trong 24 giờ.",
    links: [
      { label: "Website", url: "#", handle: "thanhnha.example.com" },
      { label: "LinkedIn", url: "#", handle: "in/hothanhnha" }
    ]
  }
};
