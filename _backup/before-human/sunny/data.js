/*
  Template "sunny": B2B Sales / Account Executive.
  All content is fictional demo data. Follows templates/SCHEMA.md.

  Optional fields specific to this template (each one is hidden when missing):
  - profile.headline   Short hero headline. Wrap 1–3 words in *stars* to underline them in sunflower.
                       Fallback: profile.tagline becomes the headline.
  - profile.badges     [{ text, note? }] up to 3 floating badges around the portrait.
                       The first badge gets a small rising chart, any text starting with "★" gets stars.
  - clients            ["Tên khách hàng", …] names shown in the moving logo strip (auto-drawn marks).
  - quota              [{ year, pct }] yearly attainment vs. quota, drawn as a bar chart in About.
  - projects[].steps   Deal stages, e.g. ["Tiếp cận 02/2025", "Demo", "POC", "Đề xuất", "Chốt 07/2025"].
  - projects[].facts   ["5 tháng", "420 người dùng"] small chips on the deal card.
  - projects[].stage   Text on the card stamp. Fallback: "Đã chốt".
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Phạm Minh Thư · Account Executive",
    description: "Portfolio của Phạm Minh Thư, Account Executive phần mềm doanh nghiệp: thương vụ đã chốt, kết quả doanh số và nhận xét của khách hàng."
  },

  profile: {
    name: "Phạm Minh Thư",
    shortName: "Thư",
    role: "B2B Sales · Account Executive",
    headline: "Bán phần mềm như một *người đồng hành*.",
    tagline: "6 năm chốt hợp đồng ERP cho doanh nghiệp sản xuất và bán lẻ, rồi ở lại đến khi khách dùng thành thạo.",
    bio: [
      "Mình bắt đầu từ telesales, giờ phụ trách nhóm khách hàng doanh nghiệp 200–2.000 nhân sự ở phía Nam.",
      "Trước khi demo, mình xuống xưởng, ngồi với kế toán, nghe thủ kho than phiền.",
      "Nhờ vậy đề xuất nào cũng có con số ROI mà ban giám đốc tin được."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Nhận cơ hội Enterprise AE từ 03/2027",
    avatar: "img/avatar.svg",
    cv: "#",
    badges: [
      { text: "Vượt chỉ tiêu 132%", note: "Năm 2025" },
      { text: "★ 4.9 khách hàng", note: "38 đánh giá" },
      { text: "President's Club", note: "2024 · 2025" }
    ]
  },

  stats: [
    { value: "132%", label: "chỉ tiêu năm 2025" },
    { value: "18,6 tỷ", label: "doanh số ký mới 2025" },
    { value: "47 ngày", label: "chu kỳ chốt trung bình" },
    { value: "94%", label: "khách hàng gia hạn" }
  ],

  clients: [
    "Dệt may Hoà Phong", "Dược Liên Hà", "Thép Vạn Lợi", "Gió Nồm Coffee",
    "Vận tải Sông Hàn", "Nhựa Đông Giang", "Gạch Thạch Sơn", "Mộc An Foods"
  ],

  quota: [
    { year: "2021", pct: 96 },
    { year: "2022", pct: 108 },
    { year: "2023", pct: 117 },
    { year: "2024", pct: 121 },
    { year: "2025", pct: 132 }
  ],

  skills: [
    { group: "Bán hàng", items: ["Tư vấn giải pháp", "MEDDICC", "Demo & POC", "Đàm phán hợp đồng"] },
    { group: "Công cụ", items: ["Salesforce", "HubSpot", "Lập mô hình ROI", "Tiếng Anh IELTS 7.5"] }
  ],

  experience: [
    {
      company: "Cánh Diều Software",
      role: "Senior Account Executive",
      period: "03/2023 – nay",
      location: "TP. Hồ Chí Minh",
      summary: "Phụ trách khách hàng sản xuất và chuỗi bán lẻ cho bộ Diều ERP.",
      highlights: ["Mở 11 khách hàng doanh nghiệp mới", "President's Club 2024 và 2025"],
      tags: ["Enterprise", "ERP"]
    },
    {
      company: "Mây Xanh Cloud",
      role: "Account Executive",
      period: "06/2020 – 02/2023",
      location: "TP. Hồ Chí Minh",
      summary: "Bán CRM đám mây cho doanh nghiệp vừa, từ demo đến ký hợp đồng.",
      highlights: ["Top 1 doanh số khu vực phía Nam 2022"],
      tags: ["Mid-market", "SaaS"]
    },
    {
      company: "Phú An Telecom",
      role: "Chuyên viên kinh doanh B2B",
      period: "08/2018 – 05/2020",
      summary: "Gọi điện, hẹn gặp và chốt gói tổng đài cho doanh nghiệp nhỏ.",
      tags: ["SME"]
    }
  ],

  education: [
    { school: "ĐH Kinh tế TP.HCM", degree: "Cử nhân Quản trị kinh doanh", period: "2014 – 2018", note: "Giỏi" }
  ],

  awards: [
    { title: "President's Club", issuer: "Cánh Diều Software", year: "2025" },
    { title: "AE của năm", issuer: "Cánh Diều Software", year: "2024" }
  ],

  projects: [
    {
      title: "Dệt may Hoà Phong",
      slug: "hoa-phong",
      category: "Sản xuất",
      year: "2025",
      summary: "ERP sản xuất cho 3 nhà máy, thay 14 file Excel chạy song song.",
      result: { value: "2,4 tỷ", label: "giá trị hợp đồng năm đầu" },
      steps: ["Tiếp cận 02/2025", "Demo", "POC", "Đề xuất", "Chốt 07/2025"],
      facts: ["5 tháng", "420 người dùng"],
      cover: "img/deal-hoaphong.svg",
      link: "#"
    },
    {
      title: "Chuỗi dược Liên Hà",
      slug: "lien-ha",
      category: "Bán lẻ",
      year: "2025",
      summary: "Đồng bộ kho và bán hàng cho 86 nhà thuốc trong một tuần go-live.",
      result: { value: "1,8 tỷ", label: "giá trị hợp đồng" },
      steps: ["Tiếp cận 08/2024", "Demo", "POC", "Đề xuất", "Chốt 01/2025"],
      facts: ["86 cửa hàng", "Thắng 2 đối thủ"],
      cover: "img/deal-lienha.svg",
      link: "#"
    },
    {
      title: "Thép Vạn Lợi",
      slug: "van-loi",
      category: "Mở rộng",
      year: "2024",
      summary: "Nâng khách hàng CRM sẵn có lên trọn bộ ERP và tài chính.",
      result: { value: "+60%", label: "giá trị hợp đồng sau upsell" },
      steps: ["Rà soát 03/2024", "Workshop", "Đề xuất", "Chốt 06/2024"],
      facts: ["Upsell", "3 phòng ban"],
      cover: "img/deal-vanloi.svg",
      link: "#"
    },
    {
      title: "Gió Nồm Coffee",
      slug: "gio-nom",
      category: "F&B",
      year: "2024",
      summary: "Đề xuất ROI 3 năm được hội đồng quản trị duyệt ngay buổi đầu.",
      result: { value: "38 ngày", label: "từ cuộc gọi đầu tới ký" },
      steps: ["Tiếp cận 09/2024", "Demo", "Đề xuất", "Chốt 10/2024"],
      facts: ["120 cửa hàng", "ROI 212%"],
      cover: "img/deal-gionom.svg",
      link: "#"
    },
    {
      title: "Vận tải Sông Hàn",
      slug: "song-han",
      category: "Logistics",
      year: "2023",
      summary: "Biến hợp đồng 1 năm thành gói gia hạn 3 năm có cam kết SLA.",
      result: { value: "3 năm", label: "gia hạn, giữ nguyên giá" },
      steps: ["Gia hạn 10/2023", "Đánh giá", "Đàm phán", "Chốt 12/2023"],
      facts: ["Gia hạn", "Đa năm"],
      cover: "img/deal-songhan.svg",
      link: "#"
    }
  ],

  testimonials: [
    {
      quote: "Thư ngồi cùng xưởng ba tuần để hiểu cách chúng tôi làm, rồi mới đưa đề xuất. Đến giờ chị vẫn là người đầu tiên tôi gọi.",
      name: "Lâm Quốc Bảo",
      role: "Giám đốc vận hành, Dệt may Hoà Phong"
    },
    {
      quote: "Đề xuất rõ đến từng con số, hội đồng quản trị duyệt ngay trong buổi họp đầu tiên.",
      name: "Nguyễn Thị Ánh Dương",
      role: "Giám đốc tài chính, Dược Liên Hà"
    },
    {
      quote: "Mua phần mềm ở công ty tôi thường mất nửa năm. Với Thư là 38 ngày, không bỏ sót bước nào.",
      name: "Trịnh Gia Huy",
      role: "CEO, Gió Nồm Coffee"
    }
  ],

  contact: {
    email: "minhthu.pham@example.com",
    phone: "0900 000 000",
    message: "Cần một người lo trọn thương vụ từ cuộc gọi đầu đến ngày gia hạn?",
    links: [
      { label: "LinkedIn", url: "#", handle: "in/minhthu-pham" },
      { label: "Zalo", url: "#", handle: "0900 000 000" }
    ]
  }
};
