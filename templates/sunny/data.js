/*
  Template "sunny": B2B Sales / Account Executive.
  All content is fictional demo data. Follows docs/SCHEMA.md.

  Photos in img/photo/ are free Unsplash demo images (see img/photo/CREDITS.md).
  Replace them with the client's own photos: same paths, or point the fields below elsewhere.

  Optional fields specific to this template (each one is hidden or falls back when missing):
  - profile.photo        Main portrait (real photo). Fallback: profile.avatar, then the initial on a sunflower panel.
  - profile.photoAlt     Alt text for the portrait. Fallback: "Chân dung <name>".
  - profile.photoCaption Small caption printed on the hero photo (place, month).
  - profile.photoFocus   CSS object-position for the portrait crop, e.g. "54% 30%". Fallback: "50% 30%".
  - profile.statement    One-sentence heading for the About section. Fallback: "Về <shortName>".
  - profile.workPhoto    { src, alt, caption?, focus? } a work-life photo printed in the About section.
  - stats                Only the first 2 are used: the first as a large numeral, the second inside a sentence.
                         Write each label as the rest of a sentence ("chỉ tiêu năm 2025, …").
  - clients              ["Tên khách hàng", …] plain typeset list under the hero.
  - quota                [{ year, pct }] yearly attainment vs. quota, drawn as a bar chart.
  - projects[].steps     Deal stages, e.g. ["Tiếp cận 02/2025", "Demo", "POC", "Đề xuất", "Chốt 07/2025"].
                         A trailing "MM/YYYY" is printed as the stage date; the last date goes on the stamp.
  - projects[].facts     ["5 tháng", "420 người dùng"] short facts at the foot of the memo.
  - projects[].note      One line on why the deal closed, printed like a margin note.
  - projects[].stage     Text on the rubber stamp. Fallback: "Đã chốt".
  - projects[].coverAlt  Alt text for the cover photo. Fallback: "<title>: ảnh minh hoạ".
  - projects[].coverFocus CSS object-position for the cover crop.
  - meta.credit          Small credit line in the footer (e.g. photo credit).
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Phạm Minh Thư · Account Executive",
    description: "Hồ sơ của Phạm Minh Thư, Account Executive phần mềm ERP tại TP.HCM: các hợp đồng đã ký, doanh số so với chỉ tiêu và nhận xét của khách hàng.",
    credit: "Ảnh minh hoạ: Unsplash"
  },

  profile: {
    name: "Phạm Minh Thư",
    shortName: "Thư",
    role: "Senior Account Executive, phần mềm ERP",
    tagline: "Sáu năm bán ERP cho nhà máy và chuỗi bán lẻ phía Nam. Ký xong, tôi ở lại tới khi kế toán dùng quen.",
    statement: "Trước buổi demo nào, tôi cũng xuống xưởng một lần.",
    bio: [
      "Tôi vào nghề bằng telesales ở Phú An năm 2018, mỗi ngày tám mươi cuộc gọi tới các văn phòng ở Tân Bình.",
      "Giờ tôi phụ trách khách hàng 200 đến 2.000 nhân sự ở Bình Dương, Đồng Nai và TP.HCM cho Cánh Diều Software.",
      "Tôi ngồi với thủ kho, kế toán và quản đốc trước khi viết đề xuất, nên con số ROI trong đó là con số của chính họ."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Từ 03/2027 tôi nhận trao đổi về vị trí Enterprise AE.",
    photo: "img/photo/portrait.jpg",
    photoAlt: "Phạm Minh Thư mặc sơ mi trắng, khoanh tay và cười trước bức tường sơn các mảng màu",
    photoCaption: "Văn phòng Cánh Diều, quận 3, tháng 10/2026",
    photoFocus: "54% 28%",
    workPhoto: {
      src: "img/photo/team.jpg",
      alt: "Hai nhân viên cùng nhìn vào màn hình máy tính, phía trước là bình hoa hướng dương",
      caption: "Tuần go-live ở Dược Liên Hà, 01/2025. Năm ngày ngồi cùng đội kho.",
      focus: "62% 50%"
    },
    cv: "#"
  },

  stats: [
    { value: "132%", label: "chỉ tiêu năm 2025, năm thứ năm liên tiếp tôi vượt mức." },
    { value: "18,6 tỷ", label: "doanh số ký mới trong năm, từ 11 khách hàng doanh nghiệp." }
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
    { group: "Cách làm", items: ["Tư vấn giải pháp", "MEDDICC", "Demo và POC", "Đàm phán hợp đồng"] },
    { group: "Công cụ", items: ["Salesforce", "HubSpot", "Mô hình ROI trên Excel", "Tiếng Anh, IELTS 7.5"] }
  ],

  experience: [
    {
      company: "Cánh Diều Software",
      role: "Senior Account Executive",
      period: "03/2023 – nay",
      location: "TP. Hồ Chí Minh",
      summary: "Phụ trách khách hàng sản xuất và chuỗi bán lẻ cho bộ Diều ERP, từ cuộc gọi đầu tới lần gia hạn.",
      highlights: ["Mở 11 khách hàng doanh nghiệp mới năm 2025", "President's Club 2024 và 2025"],
      tags: ["Enterprise", "ERP"]
    },
    {
      company: "Mây Xanh Cloud",
      role: "Account Executive",
      period: "06/2020 – 02/2023",
      location: "TP. Hồ Chí Minh",
      summary: "Bán CRM đám mây cho doanh nghiệp vừa. Tự demo, tự viết báo giá, tự theo hợp đồng.",
      highlights: ["Doanh số cao nhất khu vực phía Nam năm 2022"],
      tags: ["Mid-market", "SaaS"]
    },
    {
      company: "Phú An Telecom",
      role: "Chuyên viên kinh doanh B2B",
      period: "08/2018 – 05/2020",
      summary: "Gọi điện, hẹn gặp và chốt gói tổng đài cho văn phòng nhỏ. Nơi tôi học cách nghe nhiều hơn nói.",
      tags: ["SME"]
    }
  ],

  education: [
    { school: "ĐH Kinh tế TP.HCM", degree: "Cử nhân Quản trị kinh doanh", period: "2014 – 2018", note: "Loại giỏi" }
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
      summary: "ERP sản xuất cho ba nhà máy ở Bình Dương, thay 14 file Excel phòng kế hoạch vẫn chạy song song.",
      result: { value: "2,4 tỷ", label: "giá trị hợp đồng năm đầu" },
      steps: ["Tiếp cận 02/2025", "Demo", "POC", "Đề xuất", "Chốt 07/2025"],
      facts: ["5 tháng", "420 người dùng"],
      note: "Ba tuần ở xưởng may trước khi demo. Anh Bảo bảo đó là lý do anh ký.",
      cover: "img/photo/handshake.jpg",
      coverAlt: "Hai người bắt tay qua bàn làm việc, trên bàn có bìa kẹp hợp đồng và laptop",
      coverFocus: "50% 62%",
      link: "#"
    },
    {
      title: "Chuỗi dược Liên Hà",
      slug: "lien-ha",
      category: "Bán lẻ",
      year: "2025",
      summary: "Đồng bộ kho và bán hàng cho 86 nhà thuốc, go-live trong một tuần.",
      result: { value: "1,8 tỷ", label: "giá trị hợp đồng" },
      steps: ["Tiếp cận 08/2024", "Demo", "POC", "Đề xuất", "Chốt 01/2025"],
      facts: ["86 nhà thuốc", "2 đối thủ"],
      note: "Chạy thử ở bốn nhà thuốc quận 10 trước, rồi để số liệu tự nói.",
      cover: "img/photo/meeting.jpg",
      coverAlt: "Hai người phụ nữ trao đổi bên bàn làm việc, một người chăm chú lắng nghe",
      coverFocus: "64% 42%",
      link: "#"
    },
    {
      title: "Thép Vạn Lợi",
      slug: "van-loi",
      category: "Mở rộng",
      year: "2024",
      summary: "Nâng khách hàng đang dùng CRM lên trọn bộ ERP và kế toán.",
      result: { value: "+60%", label: "giá trị hợp đồng sau mở rộng" },
      steps: ["Rà soát 03/2024", "Workshop", "Đề xuất", "Chốt 06/2024"],
      facts: ["Upsell", "3 phòng ban"],
      note: "Chú Tâm muốn xem báo cáo trên điện thoại, nên tôi demo ngay trên máy của chú.",
      cover: "img/photo/client.jpg",
      coverAlt: "Một nhân viên trẻ hướng dẫn khách hàng lớn tuổi xem ứng dụng trên điện thoại",
      coverFocus: "48% 40%",
      link: "#"
    },
    {
      title: "Gió Nồm Coffee",
      slug: "gio-nom",
      category: "F&B",
      year: "2024",
      summary: "Phần mềm bán hàng và kho cho 120 cửa hàng, hội đồng quản trị duyệt ngay buổi đầu.",
      result: { value: "38 ngày", label: "từ cuộc gọi đầu tới ngày ký" },
      steps: ["Tiếp cận 09/2024", "Demo", "Đề xuất", "Chốt 10/2024"],
      facts: ["120 cửa hàng", "ROI 3 năm 212%"],
      note: "Bảng ROI làm trên chính số bán của ba cửa hàng ở Thảo Điền.",
      cover: "img/photo/laptop.jpg",
      coverAlt: "Một người dùng laptop và điện thoại trên bàn gỗ trong quán cà phê",
      coverFocus: "58% 55%",
      link: "#"
    },
    {
      title: "Vận tải Sông Hàn",
      slug: "song-han",
      category: "Gia hạn",
      year: "2023",
      summary: "Biến hợp đồng một năm thành gói ba năm có cam kết SLA, giữ nguyên đơn giá.",
      result: { value: "3 năm", label: "gia hạn, giữ nguyên giá" },
      steps: ["Đánh giá 10/2023", "Đàm phán", "Chốt 12/2023"],
      facts: ["Gia hạn", "Đa năm"],
      note: "Gửi báo cáo sử dụng hàng quý suốt năm đầu, nên buổi gia hạn chỉ mất 40 phút.",
      link: "#"
    }
  ],

  testimonials: [
    {
      quote: "Thư ngồi cùng xưởng ba tuần để hiểu cách chúng tôi làm, rồi mới đưa đề xuất. Đến giờ chị vẫn là người đầu tiên tôi gọi khi có chuyện.",
      name: "Lâm Quốc Bảo",
      role: "Giám đốc vận hành, Dệt may Hoà Phong"
    },
    {
      quote: "Đề xuất rõ tới từng con số. Hội đồng quản trị duyệt ngay trong buổi họp đầu.",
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
    message: "Cần một người lo trọn thương vụ, từ cuộc gọi đầu tới ngày gia hạn?",
    links: [
      { label: "LinkedIn", url: "#", handle: "in/minhthu-pham" },
      { label: "Zalo", url: "#", handle: "0900 000 000" }
    ]
  }
};
