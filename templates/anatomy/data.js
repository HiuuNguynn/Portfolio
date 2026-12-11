/* Nội dung demo: nhân vật, trường, bệnh viện và hội nghị đều hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.
   Ảnh trong img/photo/ là ảnh minh hoạ từ Unsplash (xem img/photo/CREDITS.md); ảnh thật của khách thay vào đúng các đường dẫn này.

   Template "anatomy" dùng schema chung (docs/SCHEMA.md). Mỗi phần là một trang vở:
   Bìa → Ghi chú (giới thiệu + 2 con số) → Luân khoa (kinh nghiệm) → Tình nguyện (hoạt động)
   → Nghiên cứu (dự án) → Trang cuối (liên hệ). Thiếu dữ liệu phần nào thì trang đó tự ẩn.
   Template chỉ hiện: 2 con số, 3 thẻ hỏi–đáp, 4 vòng tay luân khoa, 3 hoạt động, 3 dự án,
   2 giải thưởng, 1 lời nhận xét (dữ liệu có thể nhiều hơn, template lấy các mục đầu).

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.photo       Ảnh chân dung thật, dán băng keo như ảnh thẻ ở trang bìa     (thiếu: profile.avatar, rồi chữ cái đầu tên)
   profile.photoNote   Chữ nhỏ cạnh tên dưới ảnh thẻ, ví dụ "Y6 · 2026"              (thiếu: ẩn)
   profile.studyPhoto  { src, alt, caption, place } ảnh học tập / bệnh viện dán dưới nút ở trang bìa
                                                                                      (thiếu: ẩn)
   profile.prefix      Danh xưng trước tên, ví dụ "SV.", "BS."                    (thiếu: không hiện)
   profile.eyebrow     Dòng tiêu đề chạy nhỏ trên tên ở trang bìa                   (thiếu: role · location)
   profile.avatarAlt   Ảnh thứ hai ở trang cuối                                       (thiếu: dùng profile.photo)
   profile.avatarAltText  Mô tả ảnh thứ hai cho người dùng trình đọc màn hình       (thiếu: "Ảnh <tên>")
   profile.signoff     Lời viết tay dưới ảnh ở trang cuối                             (thiếu: ẩn)
   profile.availability  Một dòng chữ thường ở trang cuối: "Đang tìm: ..."          (thiếu: ẩn)
   profile.figure      Hình tim tự vẽ ở trang bìa: { title, labels: [3 chữ], note }
                       labels lần lượt chỉ: tĩnh mạch chủ trên, động mạch chủ, thất trái
                                                                                      (thiếu: chữ mặc định)
   stats               Tối đa 2 con số; label nên là cả một câu có ngữ cảnh          (thiếu: ẩn)
   flashcards          [{ q, a }] 2–3 thẻ hỏi–đáp lật được ở trang Ghi chú            (thiếu: dựng từ profile.facts
                                                                                       { label, text }, nếu không có thì ẩn)
   experience[]        .band   chữ ngắn in trên vòng tay, ví dụ "NỘI"                 (thiếu: tag đầu tiên hoặc "KHOA")
                       .color  "red" | "blue" | "ink" | "rose"                        (thiếu: xoay vòng theo thứ tự)
   activities[]        .alt    mô tả ảnh hoạt động                                    (thiếu: "Ảnh hoạt động <tên>")
   projects[]          .venue  nơi trình bày, in dưới tiêu đề poster                  (thiếu: dùng category · year)
                       .coverAlt  mô tả ảnh trên poster                               (thiếu: "Ảnh minh hoạ: <tên>")
   schedule            Thẻ "Lịch trực" ở trang cuối:
                       { title?, note?, days: [{ day: "T2", kind: "truc"|"hoc"|"ranh", text }] }
                                                                                      (thiếu: ẩn thẻ)
   contact.hours       Giờ dễ liên lạc                                                (thiếu: ẩn dòng)
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Đặng Minh Thư · Sinh viên Y6 đa khoa",
    description: "Đặng Minh Thư, sinh viên Y6 đa khoa: bốn khoa lâm sàng, một poster nghiên cứu về tăng huyết áp và sổ tay giải phẫu vẽ tay."
  },

  profile: {
    name: "Đặng Minh Thư",
    shortName: "Minh Thư",
    eyebrow: "Sổ tay lâm sàng · Hà Nội · 2026",
    role: "Sinh viên Y6 đa khoa",
    tagline: "Sinh viên Y6 đa khoa. Mình ghi chép kỹ, hỏi bệnh chậm rãi và đang ôn thi bác sĩ nội trú Nội khoa.",
    bio: [
      "Mình là Thư, sinh viên năm sáu, đang đi lâm sàng ở bệnh viện thực hành của trường.",
      "Vở giải phẫu của mình trang nào cũng có hình vẽ tay, vì vẽ lại là cách mình nhớ lâu nhất.",
      "Mình muốn làm bác sĩ Nội tim mạch và giải thích cho người bệnh kiên nhẫn như thầy cô từng giải thích cho mình."
    ],
    location: "Hà Nội",
    availability: "Tìm vị trí thực tập & trợ giảng giải phẫu",
    photo: "img/photo/minh-thu.jpg",
    photoNote: "Y6 · 2026",
    studyPhoto: {
      src: "img/photo/phong-thuc-hanh.jpg",
      alt: "Phòng thực hành giải phẫu: mô hình thân người bổ dọc đặt trên bàn trắng, các mảnh mô hình cơ quan bày phía trước",
      caption: "Chiều thứ Năm ở phòng giải phẫu. Quả tim bên cạnh mình vẽ lại từ mô hình này.",
      place: "Phòng thực hành giải phẫu · 11/2026"
    },
    avatarAlt: "img/photo/minh-thu-hanh-lang.jpg",
    avatarAltText: "Minh Thư mặc áo trắng, ôm tập hồ sơ xanh, đứng ở hành lang khu giảng đường",
    cv: "#",
    figure: {
      title: "Hình 1 · Tim, mặt trước",
      labels: ["Tĩnh mạch chủ trên", "Động mạch chủ", "Thất trái"],
      note: "ôn lần 3 ✓"
    },
    signoff: "Hẹn gặp ở buổi giao ban nhé"
  },

  stats: [
    { value: "3,62", label: "điểm trung bình hệ 4 sau năm năm học, trong nhóm 10% đầu khoá 2021" },
    { value: "24", label: "bệnh án đầy đủ mình tự làm trong bốn tháng ở khoa Nội tim mạch" }
  ],

  flashcards: [
    { q: "Vì sao chọn Nội tim mạch?", a: "Vì mình thích những ca phải nghe kỹ, nghĩ kỹ rồi mới quyết định." },
    { q: "Mục tiêu năm 2027?", a: "Đỗ bác sĩ nội trú chuyên ngành Nội khoa." },
    { q: "Mẹo học giải phẫu?", a: "Vẽ lại bằng hai cây bút: đỏ cho động mạch, xanh cho tĩnh mạch." }
  ],

  skills: [
    { group: "Lâm sàng", items: ["Khám tim phổi", "Đọc điện tim", "Làm bệnh án", "Sơ cứu BLS"] },
    { group: "Học thuật", items: ["Đọc bài báo", "Thống kê SPSS", "Vẽ minh hoạ y khoa"] }
  ],

  experience: [
    {
      company: "Bệnh viện thực hành Liên Hà",
      role: "Khoa Nội tim mạch",
      period: "09 – 12/2026",
      band: "NỘI",
      color: "red",
      summary: "Đi buồng cùng bác sĩ mỗi sáng, làm bệnh án và đọc điện tim cùng ê-kíp.",
      highlights: ["Làm 24 bệnh án đầy đủ", "Đọc 150+ điện tim có giám sát", "Trực đêm hai buổi mỗi tuần"],
      tags: ["Nội khoa", "Điện tim"]
    },
    {
      company: "Bệnh viện thực hành Liên Hà",
      role: "Khoa Ngoại tổng quát",
      period: "05 – 08/2026",
      band: "NGOẠI",
      color: "blue",
      summary: "Phụ mổ, thay băng và theo dõi người bệnh sau phẫu thuật.",
      highlights: ["Phụ 30+ ca mổ", "Thay băng, cắt chỉ hằng ngày", "Theo dõi hậu phẫu ca đêm"],
      tags: ["Ngoại khoa", "Hậu phẫu"]
    },
    {
      company: "Bệnh viện thực hành Liên Hà",
      role: "Khoa Sản",
      period: "01 – 04/2026",
      band: "SẢN",
      color: "rose",
      summary: "Khám thai, theo dõi chuyển dạ và tư vấn cho các mẹ sau sinh.",
      highlights: ["Đỡ 12 ca sinh thường có giám sát", "Khám thai định kỳ", "Hướng dẫn mẹ cho con bú"],
      tags: ["Sản khoa"]
    },
    {
      company: "Bệnh viện thực hành Liên Hà",
      role: "Khoa Nhi",
      period: "09 – 12/2025",
      band: "NHI",
      color: "ink",
      summary: "Khám cho các bé, tính liều theo cân nặng và dỗ bé uống thuốc.",
      highlights: ["Khám 200+ lượt trẻ", "Tính liều theo cân nặng", "Góc kể chuyện cho bé nằm viện"],
      tags: ["Nhi khoa"]
    }
  ],

  education: [
    { school: "Học viện Y khoa Liên Hà", degree: "Bác sĩ Y khoa (đa khoa)", period: "2021 – 2027", note: "GPA 3,62/4 · top 10% khoá" }
  ],

  activities: [
    {
      org: "CLB Sinh viên Tình nguyện Y khoa",
      role: "Trưởng nhóm khám sàng lọc",
      period: "2023 – nay",
      highlights: ["8 chuyến khám miễn phí vùng cao"],
      images: ["img/photo/kham-sang-loc.jpg"],
      alt: "Nhân viên y tế mặc áo blouse trắng viền xanh, đeo ống nghe, đứng trong phòng bệnh sáng sủa"
    },
    {
      org: "Đội Sơ cứu Cộng đồng",
      role: "Hướng dẫn viên BLS",
      period: "2024 – nay",
      highlights: ["Dạy ép tim cho 15 lớp học sinh"],
      images: ["img/photo/mo-hinh-tim.jpg"],
      alt: "Mô hình tim người bằng nhựa đặt trên bàn trắng, dùng khi giảng về ép tim"
    },
    {
      org: "Ngày hội Hiến máu Sinh viên",
      role: "Điều phối tình nguyện viên",
      period: "2022 – 2025",
      highlights: ["4 mùa, 600+ đơn vị máu"],
      images: ["img/photo/ong-nghe.jpg"],
      alt: "Ống nghe y tế màu đen đặt trên nền xanh nhạt"
    }
  ],

  projects: [
    {
      title: "Tuân thủ điều trị tăng huyết áp ở người cao tuổi",
      slug: "tang-huyet-ap",
      category: "Poster nghiên cứu",
      year: "2026",
      role: "Tác giả chính",
      venue: "Hội nghị Sinh viên NCKH Liên Hà 2026",
      summary: "Khảo sát 210 bệnh nhân ngoại trú để hiểu vì sao người cao tuổi hay bỏ thuốc huyết áp.",
      result: { value: "62%", label: "tuân thủ tốt" },
      tags: ["Tim mạch", "Lão khoa"],
      steps: ["Thiết kế bảng hỏi", "Phỏng vấn 210 người", "Phân tích SPSS", "Trình bày poster"],
      cover: "img/photo/huyet-ap-ke.jpg",
      coverAlt: "Ống nghe và máy đo huyết áp đồng hồ đặt trên tấm vải trắng"
    },
    {
      title: "Sổ tay vẽ tay giải phẫu tim",
      slug: "so-tay-giai-phau",
      category: "Học liệu",
      year: "2025",
      role: "Vẽ & biên soạn",
      venue: "Chia sẻ miễn phí cho các khoá dưới",
      summary: "Bốn mươi trang hình vẽ tay về tim, có ghi chú hai màu cho dễ ôn.",
      result: { value: "2.300", label: "lượt tải về" },
      tags: ["Giải phẫu", "Minh hoạ"],
      steps: ["Vẽ 40 hình", "Nhờ thầy duyệt", "Scan & dàn trang", "Chia sẻ miễn phí"],
      cover: "img/photo/atlas-giai-phau.jpg",
      coverAlt: "Sách giải phẫu tim mở đôi, có ảnh van tim, một chiếc ống nghe đặt trên trang"
    },
    {
      title: "Báo cáo ca viêm nội tâm mạc nhiễm khuẩn",
      slug: "bao-cao-ca",
      category: "Báo cáo ca",
      year: "2026",
      role: "Người trình bày",
      venue: "Giao ban Khoa Nội tim mạch",
      summary: "Trình bày diễn tiến một ca bệnh từ lúc nhập viện tới khi hết sốt sau bốn tuần.",
      result: { value: "A+", label: "điểm báo cáo" },
      tags: ["Nội khoa", "Ca lâm sàng"],
      steps: ["Theo dõi ca bệnh", "Đọc 12 bài báo", "Làm slide", "Trình bày giao ban"],
      cover: "img/photo/sach-va-ong-nghe.jpg",
      coverAlt: "Chồng sách y khoa dày, bút chì và ống nghe trên mặt bàn"
    }
  ],

  awards: [
    { title: "Giải Nhì poster sinh viên", issuer: "Hội nghị NCKH Liên Hà", year: "2026" },
    { title: "Học bổng khuyến khích học tập", issuer: "Học viện Y khoa Liên Hà", year: "2022 – 2026" }
  ],

  testimonials: [
    {
      quote: "Thư làm bệnh án kỹ, hỏi bệnh nhẹ nhàng và luôn quay lại hỏi khi chưa chắc. Đó là điều tôi quý nhất ở một sinh viên.",
      name: "BS. Trịnh Văn Khải",
      role: "Bác sĩ hướng dẫn, Khoa Nội tim mạch"
    }
  ],

  schedule: {
    title: "Lịch trực tuần này",
    note: "Ngày trực mình trả lời chậm một chút nhé.",
    days: [
      { day: "T2", kind: "hoc", text: "Lâm sàng" },
      { day: "T3", kind: "truc", text: "Trực đêm" },
      { day: "T4", kind: "hoc", text: "Lâm sàng" },
      { day: "T5", kind: "hoc", text: "Giảng đường" },
      { day: "T6", kind: "truc", text: "Trực đêm" },
      { day: "T7", kind: "ranh", text: "Tình nguyện" },
      { day: "CN", kind: "ranh", text: "Ôn bài" }
    ]
  },

  contact: {
    email: "minhthu.dang@example.com",
    phone: "0900 000 000",
    hours: "19:00 – 21:00 các ngày không trực",
    message: "Cần một bạn thực tập chăm chỉ, hay muốn mời mình chia sẻ cách học giải phẫu? Cứ nhắn nhé, mình trả lời trong ngày.",
    links: [
      { label: "LinkedIn", url: "#", handle: "in/dangminhthu" },
      { label: "Facebook", url: "#", handle: "@minhthu.y6" },
      { label: "Sổ tay PDF", url: "#", handle: "40 trang vẽ tay" }
    ]
  }
};
