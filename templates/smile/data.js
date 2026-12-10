/* Nội dung demo: nhân vật, phòng khám, bệnh nhân và mọi ca điều trị đều hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.
   Ảnh trong img/photo/ là ảnh demo từ Unsplash (xem img/photo/CREDITS.md). Khi làm thật, thay bằng ảnh của chính khách
   và phòng khám của khách, giữ nguyên đường dẫn hoặc sửa đường dẫn bên dưới.

   Template "smile" dùng schema chung (docs/SCHEMA.md). Template chỉ hiện:
   2 con số (viết thành câu), tối đa 9 kỹ năng theo nhóm, 3 kinh nghiệm, 4 bước hành trình, 3 ca trước/sau.
   Các trường education, activities, awards, testimonials không hiện ở template này.

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.prefix        Danh xưng trước tên: "BS.", "ThS. BS."                         (thiếu: không hiện)
   profile.photo         Ảnh chân dung chính ở đầu trang (ảnh dọc, mặt nằm ở 1/3 trên)  (thiếu: profile.avatar, rồi chữ viết tắt)
   profile.photoAlt      Mô tả ảnh chân dung cho người dùng trình đọc màn hình          (thiếu: "Chân dung" + tên)
   profile.photoFocus    object-position của ảnh chân dung, ví dụ "52% 28%"             (thiếu: "50% 25%")
   profile.photoCaption  Chú thích nhỏ in dọc cạnh ảnh: nơi chụp, năm                    (thiếu: ẩn)
   profile.highlight     Một cụm chữ trong tagline được gạch chân bằng nét vẽ tay       (thiếu: không gạch)
   profile.facts         [{ label, text }] 2–3 dòng thông tin ngắn dưới tên             (thiếu: ẩn)
   profile.photos        Ảnh phụ cho từng phần, mỗi ảnh { src, alt, caption, focus }:
                           about  ảnh lớn ở phần Về mình
                           film   ảnh chi tiết nhỏ ở phần Về mình
                           work   ảnh dọc cạnh phần Kinh nghiệm
                           cases  ảnh nhỏ cạnh tiêu đề phần Trước và sau
                           clinic ảnh phòng khám cạnh phiếu hẹn                         (thiếu ảnh nào: ô đó tự ẩn)
   stats[].note          Câu đi kèm con số, ví dụ "người đã niềng xong với mình…"      (thiếu: dùng label)

   journey               [{ title, short, time, text }] các bước điều trị, nên là 4 bước
                         (khám → lấy dấu → niềng → tháo niềng). Sơ đồ hàm răng bên cạnh
                         tự chuyển trạng thái theo bước đang đọc.                          (thiếu: ẩn cả phần)

   projects[]            .before / .after  ảnh trước / sau cho thanh kéo so sánh         (thiếu: images[0] / images[1];
                                                                                          chỉ có một ảnh thì hiện ảnh tĩnh)
                         .short   nhãn ngắn trên nút chọn ca                              (thiếu: category)
                         .note    chú thích dưới ảnh so sánh                              (thiếu: câu mặc định)

   contact.address       Địa chỉ phòng khám                                               (thiếu: dùng profile.location)
   contact.hours         Giờ làm việc                                                     (thiếu: ẩn dòng)
   contact.slots         ["Thứ 3 · 09:30", …] 2–4 khung giờ gợi ý trên phiếu hẹn         (thiếu: ẩn phần chọn giờ)
   meta.credit           Dòng ghi nguồn ảnh ở chân trang                                  (thiếu: ẩn)
   headings              { about, experience, journey, journeyLead, cases, casesLead, contact }
                         tiêu đề h2 / câu dẫn của từng phần                               (thiếu: câu mặc định của template)
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "BS. Lục Thanh Tú · Nha sĩ chỉnh nha & thẩm mỹ, Quận 3",
    description: "BS. Lục Thanh Tú chỉnh nha cho người lớn tại Nha khoa Mây Trắng, Quận 3: khay trong suốt, niềng mắc cài, dán sứ mỏng. Xem các ca trước/sau và đặt lịch tư vấn.",
    credit: "Ảnh demo: Unsplash"
  },

  profile: {
    prefix: "BS.",
    name: "Lục Thanh Tú",
    shortName: "Tú",
    role: "Nha sĩ chỉnh nha & thẩm mỹ",
    tagline: "Mình chỉnh nha cho người lớn: dân văn phòng ngại đeo mắc cài, cô dâu còn bảy tháng tới ngày cưới, và cả những người từng niềng dở rồi bỏ.",
    highlight: "từng niềng dở rồi bỏ",
    bio: [
      "Mình học Răng Hàm Mặt sáu năm, rồi trực khoa RHM ở Cần Thơ hai năm. Ở đó mình học được một điều: người bệnh sợ nhất là không biết chuyện gì sắp xảy ra.",
      "Nên buổi đầu với mình gần như chỉ để nói chuyện. Mình cầm mô hình răng, mở phim lên màn hình, chỉ chỗ nào chen, chỗ nào lệch, rồi đưa hai ba phương án kèm giá. Bạn về nghĩ thêm, không cần quyết ngay.",
      "Cuối tuần, mình đi cùng nhóm Răng Xinh khám miễn phí cho học sinh tiểu học ở Cần Giờ."
    ],
    location: "Quận 3, TP. Hồ Chí Minh",
    availability: "Đang nhận khách mới cho tháng 1/2027.",
    photo: "img/photo/portrait.jpg",
    photoAlt: "BS. Lục Thanh Tú mặc áo blouse trắng ngoài áo xanh lá, đứng cười dưới tán cau trong sân phòng khám",
    photoFocus: "52% 26%",
    photoCaption: "Sân sau Nha khoa Mây Trắng, Quận 3 · tháng 3/2026",
    facts: [
      { label: "Phòng khám", text: "Nha khoa Mây Trắng, Quận 3" },
      { label: "Chuyên về", text: "Khay trong suốt, niềng mắc cài, dán sứ mỏng" },
      { label: "Khách mới", text: "Chiều thứ 3 và thứ 5" }
    ],
    photos: {
      about: { src: "img/photo/model.jpg", alt: "Đôi tay đeo găng cầm mô hình cắt dọc một chiếc răng hàm bị sâu tới tuỷ", caption: "Mô hình răng sâu, thứ mình dùng nhiều nhất trong buổi tư vấn. Trẻ con thích nhất phần tuỷ màu đỏ.", focus: "50% 55%" },
      film: { src: "img/photo/xray.jpg", alt: "Hai tấm phim CBCT dán trên hộp đèn đọc phim", caption: "Phim CBCT, đọc trước mọi kế hoạch niềng", focus: "6% 50%" },
      work: { src: "img/photo/treatment.jpg", alt: "Nha sĩ đội mũ, đeo khẩu trang và găng xanh, chỉnh đèn trước khi khám cho bệnh nhân", caption: "Ghế số 2. Chỉnh đèn xong mới bắt đầu.", focus: "66% 40%" },
      cases: { src: "img/photo/smile.jpg", alt: "Cận cảnh nụ cười với hàng răng cửa trên đều, màu răng tự nhiên", caption: "Dán sứ mỏng 6 răng cửa, chị Thư, tháng 9/2025.", focus: "50% 55%" },
      clinic: { src: "img/photo/clinic.jpg", alt: "Phòng điều trị với ghế nha khoa màu xám nhạt, màn hình treo tường và tủ trắng", caption: "Phòng 2, tầng 3. Bạn sẽ ngồi ở chiếc ghế này.", focus: "55% 60%" }
    }
  },

  headings: {
    about: "Giải thích trước, rồi mới cầm dụng cụ.",
    experience: "Chín năm, ba phòng khám, một chiếc thước kẹp.",
    journey: "Từ buổi khám đầu tới ngày tháo niềng",
    cases: "Kéo thanh giữa để xem răng đã đi đâu",
    contact: "Đặt một buổi nói chuyện trước đã."
  },

  stats: [
    { value: "1.186", label: "ca chỉnh nha", note: "người đã niềng xong với mình từ năm 2019. Người nhỏ nhất 9 tuổi, lớn nhất 61." },
    { value: "14", label: "tháng", note: "tháng là thời gian trung bình của các ca khay trong suốt mình làm trong năm 2025." }
  ],

  skills: [
    { group: "Chỉnh nha", items: ["Niềng mắc cài", "Khay trong suốt", "Chỉnh nha trẻ em"] },
    { group: "Thẩm mỹ", items: ["Dán sứ mỏng", "Tẩy trắng", "Thiết kế nụ cười số"] },
    { group: "Khác", items: ["Quét 3D trong miệng", "Tư vấn cho người sợ nha"] }
  ],

  experience: [
    {
      company: "Nha khoa Mây Trắng",
      role: "Bác sĩ chỉnh nha chính",
      period: "2022 – nay",
      location: "Quận 3, TP. HCM",
      summary: "Phụ trách toàn bộ ca khay trong suốt. Mình viết lại buổi tư vấn đầu thành ba bước, và số khách bỏ về giữa chừng giảm hẳn.",
      tags: ["Khay trong suốt", "Quét 3D"]
    },
    {
      company: "Phòng khám Răng Hàm Mặt Hoa Sứ",
      role: "Bác sĩ răng hàm mặt",
      period: "2019 – 2022",
      location: "Đà Nẵng",
      summary: "Khám tổng quát và niềng mắc cài. Mình làm thêm một góc chờ cho trẻ em, có ghế hình cá voi mà các bé nhất định đòi ngồi.",
      tags: ["Niềng mắc cài", "Trẻ em"]
    },
    {
      company: "Bệnh viện Đa khoa Ánh Dương",
      role: "Bác sĩ nội trú, khoa RHM",
      period: "2017 – 2019",
      location: "Cần Thơ",
      summary: "Trực khoa, phụ mổ tiểu phẫu và học chỉnh nha từ BS. Trần Hữu Lộc, người dạy mình đo phim bằng thước kẹp trước khi tin vào phần mềm.",
      tags: ["Nội trú", "Tiểu phẫu"]
    },
    {
      company: "Nha khoa Cầu Vồng",
      role: "Thực tập sinh",
      period: "2016 – 2017",
      location: "TP. HCM",
      summary: "Phụ tá ghế khám, chụp phim và hướng dẫn chăm sóc răng tại nhà."
    }
  ],

  education: [
    { school: "Trường Đại học Y khoa Phương Nam (hư cấu)", degree: "Bác sĩ Răng Hàm Mặt", period: "2011 – 2017" },
    { school: "Viện Chỉnh nha Sao Mai (hư cấu)", degree: "Chứng chỉ chỉnh nha lâm sàng", period: "2020" }
  ],

  journey: [
    { title: "Khám và nói chuyện", short: "Khám", time: "Buổi đầu · 45 phút",
      text: "Chụp phim, xem khớp cắn, và nghe bạn muốn sửa điều gì. Mình đưa hai ba phương án kèm giá, bạn mang về nghĩ." },
    { title: "Quét 3D thay lấy dấu", short: "Quét 3D", time: "Khoảng 10 phút",
      text: "Không còn khay cao su ngậm muốn ói. Máy quét chạy dọc hàm, rồi mình mở mô phỏng răng sau điều trị cho bạn xem, chỉ để tham khảo." },
    { title: "Niềng", short: "Niềng", time: "Thường 12 – 20 tháng",
      text: "Gắn mắc cài hoặc đeo khay, tái khám 4 – 6 tuần một lần. Lần nào mình cũng chụp ảnh để bạn thấy răng đã đi được bao xa." },
    { title: "Tháo niềng, đeo duy trì", short: "Duy trì", time: "Ít nhất 12 tháng sau",
      text: "Răng có trí nhớ và luôn muốn về chỗ cũ. Hàm duy trì đeo ban đêm là phần nhiều người bỏ nhất, nên mình nhắc nhiều nhất." }
  ],

  projects: [
    {
      title: "Khay trong suốt cho răng cửa chen chúc",
      slug: "chen-chuc",
      category: "Chỉnh nha",
      short: "Răng chen chúc",
      year: "2025",
      summary: "Chị Hạnh, 28 tuổi, kế toán ở Bình Thạnh. Răng 12 xoay gần 30 độ, răng 22 lùi vào trong, và chị che miệng trong mọi tấm ảnh cưới chụp thử.",
      result: { value: "14 tháng", label: "22 bộ khay, tháo đúng hẹn, kịp ngày cưới" },
      steps: ["Quét 3D, xem mô phỏng", "22 bộ khay, mỗi bộ 10 ngày", "Tái khám 6 tuần một lần", "Hàm duy trì ban đêm"],
      before: "img/case1-before.svg",
      after: "img/case1-after.svg",
      link: "#"
    },
    {
      title: "Đóng khe thưa, trám lại góc răng mẻ",
      slug: "khe-thua",
      category: "Thẩm mỹ",
      short: "Khe thưa, răng mẻ",
      year: "2025",
      summary: "Minh Anh, sinh viên năm ba. Khe 2 mm giữa răng 11 và 21, góc răng 21 mẻ từ hồi té xe năm lớp 9. Bạn muốn sửa mà không mài răng thật.",
      result: { value: "2 buổi", label: "trám composite, không mài men răng" },
      steps: ["Chụp ảnh, đo khe", "Thử mẫu sáp trong miệng", "Đắp composite từng lớp", "Đánh bóng, dặn chăm sóc"],
      before: "img/case2-before.svg",
      after: "img/case2-after.svg",
      link: "#"
    },
    {
      title: "Cạo vôi và làm trắng trước đám cưới con gái",
      slug: "lam-trang",
      category: "Làm trắng",
      short: "Răng ố vàng",
      year: "2026",
      summary: "Chú Bảy, 52 tuổi, chạy xe tải tuyến Sài Gòn – Cần Thơ, ngày ba ly cà phê đen. Chú muốn cười thoải mái trong ảnh cưới của con gái.",
      result: { value: "A3,5 → B1", label: "trên bảng màu Vita, sau ba tuần" },
      steps: ["Cạo vôi, đánh bóng", "Tẩy trắng tại ghế", "Máng tẩy đeo ở nhà", "Hẹn kiểm tra sau 6 tháng"],
      before: "img/case3-before.svg",
      after: "img/case3-after.svg",
      link: "#"
    }
  ],

  contact: {
    email: "bs.thanhtu@example.com",
    phone: "0900 000 000",
    message: "Buổi đầu là 45 phút nói chuyện và chụp phim. Bạn về nghĩ thêm, không cần quyết ngay.",
    address: "Nha khoa Mây Trắng, tầng 3, Quận 3, TP. HCM",
    hours: "Thứ 2 – thứ 7 · 8:00 – 19:00",
    slots: ["Thứ 3 · 14:00", "Thứ 3 · 16:30", "Thứ 5 · 14:00", "Thứ 5 · 17:00"],
    links: [
      { label: "Zalo", url: "#", handle: "0900 000 000" },
      { label: "Facebook", url: "#", handle: "Nha sĩ Thanh Tú" }
    ]
  }
};
