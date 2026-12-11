/* =========================================================
   deck-doodle · data.js
   Toàn bộ nội dung nằm ở đây. index.html chỉ đọc window.PORTFOLIO.
   Nhân vật demo là hư cấu.

   Trường RIÊNG của mẫu deck-doodle (đều không bắt buộc, thiếu thì mẫu tự ẩn hoặc dùng giá trị thay thế):
   profile.coverWord   chữ khổng lồ ở trang bìa. Thiếu: "PORTFOLIO".
   profile.issued      tháng / năm in ở góc bìa, ví dụ "12 / 2026". Thiếu: tháng hiện tại.
   profile.hello       chữ viết tay cạnh mũi tên chỉ vào hình ở bìa. Thiếu: "<shortName> đây!".
   profile.photo       ảnh người thật ĐÃ TÁCH NỀN (PNG trong suốt) đứng chen vào chữ ở bìa.
                       Thiếu: dùng profile.avatar; thiếu cả hai thì mẫu ẩn hình người, chữ bìa vẫn đủ.
   profile.poses       { about, skills, contact } ảnh tách nền cho từng slide (cùng một người, cùng buổi chụp).
                       Thiếu: dùng ảnh bìa.
   profile.photos      ảnh nhỏ xếp kiểu mood board (nên có 4 ảnh, có alt). Ảnh màu tự chuyển đen trắng ấm.
   Ảnh demo lấy từ Unsplash, nguồn ghi ở img/photo/CREDITS.md. Ảnh của khách thay vào cùng chỗ:
   tách nền bằng scripts/cutout.py rồi lưu PNG ≤ 450 KB.
   skills[0]           nhóm đầu là "kỹ năng chính", in chữ lớn kèm icon vẽ tay.
   skills[].icons      icon vẽ tay cho từng mục: "plan" | "deal" | "data" | "team" | "star" | "bolt".
                       Thiếu: lần lượt plan, deal, data, team.
   skills[].notes      ghi chú viết tay dưới từng mục, cùng thứ tự với items. Thiếu: ẩn.
   experience          hiện tối đa 3 vai trò, xếp từ cũ đến mới (trong data ghi mới nhất trước).
   experience[].images ảnh nhỏ đầu cột (lấy ảnh đầu). Thiếu: ẩn.
   projects[].featured true để chọn dự án cho slide "Nổi bật". Thiếu: dự án đầu tiên có result.
   projects[].coverAlt mô tả ảnh bìa dự án. Thiếu: dùng tên dự án.
   contact.links       link có label "Website" vào ô website, link khác đầu tiên vào ô mạng xã hội.
   ========================================================= */
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Hà Minh Châu · Project Manager & Business Development",
    description: "Portfolio của Hà Minh Châu, Project Manager và Business Development với 5 năm trong công nghệ và bán lẻ: triển khai ERP, mở chuỗi cửa hàng, hợp tác B2B, chuyển đổi CRM."
  },

  profile: {
    name: "Hà Minh Châu",
    shortName: "Châu",
    role: "Project Manager · Business Development",
    tagline: "Mình biến những kế hoạch rối rắm thành lịch trình rõ ràng, và biến cuộc gặp đầu tiên thành hợp đồng dài hạn.",
    bio: [
      "Năm năm đi từ quầy bán lẻ đến phòng họp dự án, mình quen làm việc ở chỗ giao nhau giữa con số, con người và tiến độ.",
      "Điều mình thích nhất là lúc cả đội nhiều phòng ban cùng nhìn vào một bảng kế hoạch và biết chính xác việc của mình."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Sẵn sàng cho vai trò PM / BD từ 02/2027",
    photo: "img/photo/fig-cover.png",
    poses: {
      about: "img/photo/fig-about.png",
      skills: "img/photo/fig-skills.png",
      contact: "img/photo/fig-contact.png"
    },
    photos: [
      { src: "img/photo/toa-nha.jpg", caption: "Bình Thạnh, 7 giờ sáng", alt: "Toà tháp kính cao nhất Sài Gòn nhìn từ chân toà nhà" },
      { src: "img/photo/bang-ke-hoach.jpg", caption: "bảng kế hoạch tuần", alt: "Tay ghim một tờ giấy lên bảng kế hoạch dự án" },
      { src: "img/photo/van-phong.jpg", caption: "văn phòng tầng 9", alt: "Hai người đứng bên cửa kính văn phòng nhìn ra thành phố" },
      { src: "img/photo/phong-hop.jpg", caption: "phòng họp số 3", alt: "Hai đồng nghiệp cúi xem tài liệu trong buổi họp" }
    ],
    coverWord: "PORTFOLIO",
    issued: "12 / 2026",
    hello: "Châu đây!",
    cv: "#"
  },

  // tối đa 2 con số, ghi kèm bối cảnh
  stats: [
    { value: "18", label: "cửa hàng mới khai trương đúng hẹn trong năm 2024" },
    { value: "42", label: "đối tác B2B đã ký ở miền Tây từ 2022" }
  ],

  skills: [
    {
      group: "Kỹ năng chính",
      items: ["Lập kế hoạch", "Đàm phán", "Dữ liệu & báo cáo", "Lãnh đạo nhóm"],
      icons: ["plan", "deal", "data", "team"],
      notes: ["WBS, lộ trình, quản trị rủi ro", "hợp đồng khung, đối tác", "Power BI, KPI hằng tuần", "đội 12–20 người"]
    },
    { group: "Công cụ hay dùng", items: ["Jira", "MS Project", "Power BI", "Salesforce"] }
  ],

  experience: [
    {
      company: "Lumen Retail Tech",
      role: "Project Manager",
      period: "03/2024 – nay",
      location: "TP. HCM",
      summary: "Điều phối các dự án chuyển đổi số cho chuỗi bán lẻ 60 cửa hàng.",
      highlights: [
        "Điều phối 4 dự án liên phòng ban, đội 12–20 người",
        "Triển khai ERP cho 60 cửa hàng, giảm 40% thời gian xử lý đơn",
        "Dựng báo cáo tuần trên Power BI cho ban giám đốc"
      ],
      images: ["img/photo/phong-hop.jpg"]
    },
    {
      company: "Sóng Việt Software",
      role: "Account Manager",
      period: "06/2022 – 02/2024",
      location: "TP. HCM",
      summary: "Chăm sóc và mở rộng nhóm khách hàng doanh nghiệp dùng phần mềm bán hàng.",
      highlights: [
        "Quản lý 25 khách hàng doanh nghiệp, tỷ lệ gia hạn 92%",
        "Đàm phán 3 hợp đồng khung trị giá 14 tỷ đồng",
        "Mở kênh đại lý phân phối cho khu vực miền Tây"
      ],
      images: ["img/photo/proj-b2b.jpg"]
    },
    {
      company: "Chuỗi siêu thị Mai Hương",
      role: "Sales Representative",
      period: "07/2021 – 05/2022",
      location: "Thủ Đức",
      summary: "Bán hàng và chăm sóc khách sỉ khu vực phía Đông thành phố.",
      highlights: [
        "Vượt chỉ tiêu doanh số 6 trên 10 tháng",
        "Chăm sóc 120 khách sỉ khu vực Thủ Đức",
        "Đề xuất quy trình đặt hàng qua Zalo OA"
      ],
      images: ["img/photo/sieu-thi.jpg"]
    }
  ],

  education: [
    { school: "Đại học Kinh tế TP. Hồ Chí Minh", degree: "Cử nhân Quản trị Kinh doanh", period: "2016 – 2020", note: "Tốt nghiệp loại Giỏi, GPA 3.5/4" },
    { school: "Trường Đại học Quốc tế, ĐHQG-HCM", degree: "Thạc sĩ Quản trị Kinh doanh (MBA), hệ bán thời gian", period: "2023 – 2025" },
    { school: "Project Management Institute", degree: "Chứng chỉ PMP®", period: "2025", note: "Project Management Professional" }
  ],

  projects: [
    {
      title: "Triển khai ERP cho 60 cửa hàng",
      slug: "erp",
      category: "Chuyển đổi số",
      year: "2025",
      role: "Project Manager",
      summary: "Thay ba hệ thống rời rạc bằng một ERP chung cho kho, bán hàng và kế toán của cả chuỗi.",
      problem: "Mỗi cửa hàng nhập đơn ở một nơi, kế toán chốt sổ bằng tay, kho không biết tồn thật.",
      idea: "Thí điểm nhỏ, sửa nhanh, rồi nhân rộng theo từng cụm cửa hàng.",
      result: { value: "−40%", label: "thời gian xử lý một đơn hàng" },
      steps: [
        "Khảo sát 14 quy trình, chốt phạm vi trong 3 tuần với 5 phòng ban",
        "Thí điểm ở 6 cửa hàng, gỡ 48 điểm vướng trước khi nhân rộng",
        "Đào tạo 320 nhân viên theo lịch cuốn chiếu, go-live không dừng bán"
      ],
      tags: ["SAP Business One", "Agile", "Quản trị thay đổi"],
      cover: "img/photo/proj-erp.jpg",
      coverAlt: "Hai đồng nghiệp trao đổi bên laptop trong văn phòng mở",
      featured: true,
      link: "#"
    },
    {
      title: "Chương trình mở 18 cửa hàng mới",
      slug: "new-stores",
      category: "Vận hành bán lẻ",
      year: "2024",
      summary: "Bộ playbook 90 ngày đưa mỗi cửa hàng từ ký mặt bằng đến khai trương đúng hẹn.",
      result: { value: "18/18", label: "cửa hàng khai trương đúng hạn" },
      cover: "img/photo/proj-cua-hang.jpg",
      coverAlt: "Bên trong một cửa hàng mới với kệ hộp trắng và biển số khu"
    },
    {
      title: "Hợp tác phân phối B2B miền Tây",
      slug: "b2b",
      category: "Phát triển kinh doanh",
      year: "2023",
      summary: "Đàm phán và vận hành mạng lưới 12 đại lý, mở kênh doanh thu mới cho phần mềm bán hàng.",
      result: { value: "14 tỷ", label: "giá trị hợp đồng khung" },
      cover: "img/photo/proj-b2b.jpg",
      coverAlt: "Hai người bắt tay trước toà nhà kính, chụp từ dưới lên"
    },
    {
      title: "Chuyển đổi CRM sang Salesforce",
      slug: "crm",
      category: "Dữ liệu khách hàng",
      year: "2026",
      summary: "Di chuyển 85.000 hồ sơ khách hàng sang CRM mới mà không mất lịch sử giao dịch.",
      result: { value: "85K", label: "hồ sơ chuyển đổi" },
      cover: "img/photo/proj-crm.jpg",
      coverAlt: "Hai đồng nghiệp cùng xem màn hình laptop ở bàn làm việc"
    }
  ],

  contact: {
    email: "chau.ha@example.com",
    phone: "0900 000 000",
    message: "Có một dự án cần người giữ nhịp? Mình rất muốn nghe.",
    links: [
      { label: "Website", url: "#", handle: "hachau.example.com" },
      { label: "LinkedIn", url: "#", handle: "in/ha-minh-chau" }
    ]
  }
};
