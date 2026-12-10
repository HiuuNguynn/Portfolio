/* =========================================================
   deck-doodle · data.js
   Toàn bộ nội dung nằm ở đây. index.html chỉ đọc window.PORTFOLIO.
   Nhân vật demo là hư cấu.

   Trường RIÊNG của mẫu deck-doodle (đều không bắt buộc, thiếu thì mẫu tự ẩn hoặc dùng giá trị thay thế):
   profile.coverWord   chữ khổng lồ ở trang bìa. Thiếu: "PORTFOLIO".
   profile.issued      tháng / năm in ở góc bìa, ví dụ "12 / 2026". Thiếu: tháng hiện tại.
   profile.hello       chữ viết tay cạnh mũi tên chỉ vào hình ở bìa. Thiếu: "<shortName> đây!".
   profile.poses       { about, skills, contact } hình tách nền cho từng slide. Thiếu: dùng profile.avatar.
   profile.photos      ảnh nhỏ xếp kiểu mood board (nên có 4 ảnh). Ảnh màu sẽ tự chuyển sang đen trắng.
   skills[0]           nhóm đầu là "kỹ năng chính", in chữ lớn kèm icon vẽ tay.
   skills[].icons      icon vẽ tay cho từng mục: "plan" | "deal" | "data" | "team" | "star" | "bolt".
                       Thiếu: lần lượt plan, deal, data, team.
   skills[].notes      ghi chú viết tay dưới từng mục, cùng thứ tự với items. Thiếu: ẩn.
   experience          hiện tối đa 3 vai trò, xếp từ cũ đến mới (trong data ghi mới nhất trước).
   experience[].images ảnh nhỏ đầu cột (lấy ảnh đầu). Thiếu: ẩn.
   projects[].featured true để chọn dự án cho slide "Nổi bật". Thiếu: dự án đầu tiên có result.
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
    avatar: "img/fig-cover.svg",
    poses: {
      about: "img/fig-walk.svg",
      skills: "img/fig-present.svg",
      contact: "img/fig-tablet.svg"
    },
    photos: [
      { src: "img/tile-building.svg", caption: "Quận 1, 7 giờ sáng" },
      { src: "img/tile-laptop.svg", caption: "bàn làm việc" },
      { src: "img/tile-office.svg", caption: "văn phòng tầng 9" },
      { src: "img/tile-meeting.svg", caption: "phòng họp số 3" }
    ],
    coverWord: "PORTFOLIO",
    issued: "12 / 2026",
    hello: "Châu đây!",
    cv: "#"
  },

  stats: [
    { value: "5", label: "năm trong công nghệ & bán lẻ" },
    { value: "18", label: "cửa hàng mới khai trương" },
    { value: "40+", label: "đối tác B2B đã ký" }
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
      images: ["img/tile-meeting.svg"]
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
      images: ["img/tile-office.svg"]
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
      images: ["img/tile-store.svg"]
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
      cover: "img/scene-meeting.svg",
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
      cover: "img/tile-store.svg"
    },
    {
      title: "Hợp tác phân phối B2B miền Tây",
      slug: "b2b",
      category: "Phát triển kinh doanh",
      year: "2023",
      summary: "Đàm phán và vận hành mạng lưới 12 đại lý, mở kênh doanh thu mới cho phần mềm bán hàng.",
      result: { value: "14 tỷ", label: "giá trị hợp đồng khung" },
      cover: "img/tile-handshake.svg"
    },
    {
      title: "Chuyển đổi CRM sang Salesforce",
      slug: "crm",
      category: "Dữ liệu khách hàng",
      year: "2026",
      summary: "Di chuyển 85.000 hồ sơ khách hàng sang CRM mới mà không mất lịch sử giao dịch.",
      result: { value: "85K", label: "hồ sơ chuyển đổi" },
      cover: "img/tile-dashboard.svg"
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
