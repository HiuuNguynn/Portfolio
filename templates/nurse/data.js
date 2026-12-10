/* Nội dung demo, nhân vật, bệnh viện, trường học và người nhà đều hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   ẢNH: các ảnh trong img/photo/ là ảnh demo từ Unsplash (xem img/photo/CREDITS.md).
   Khi làm cho khách, thay bằng ảnh thật của chính họ và nơi họ làm việc, giữ nguyên đường dẫn hoặc sửa lại ở đây.
   Ảnh nào cũng cần alt mô tả thật (người khiếm thị nghe được ảnh có gì).

   Template "nurse" dùng schema chung (docs/SCHEMA.md). Template chỉ hiện:
   tối đa 2 con số (viết thành câu), 6 kỹ năng, 3 kinh nghiệm, 2 hoạt động, 3 dự án, 3 thư cảm ơn, 3 chứng nhận.

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.prefix         Danh xưng nhỏ trước tên: "ĐD.", "CNĐD.", "ThS."                    (thiếu: không hiện)
   profile.photo          Ảnh chân dung chính ở phần đầu trang                                 (thiếu: dùng avatar, rồi chữ cái đầu)
   profile.photoAlt       Mô tả ảnh chân dung                                                  (thiếu: "Chân dung <tên>")
   profile.photoCaption   Chú thích nhỏ in dưới góc ảnh chân dung                              (thiếu: ẩn)
   profile.photoPosition  Điểm lấy nét khi cắt ảnh, kiểu CSS object-position, ví dụ "50% 35%" (thiếu: "50% 30%")
   profile.photos         [{ src, alt, caption }] ảnh phần Giới thiệu: [0] ảnh lớn, [1] ảnh chi tiết nhỏ (thiếu: ẩn)
   profile.shift          Dòng hồ sơ dưới tên ở phần đầu trang:                                (thiếu: dùng role + location)
     .org                 nơi làm việc
     .unit                khoa / đơn vị
     .hours               giờ ca trực, ví dụ "Ca đêm, 19:00 – 07:00"
     .id                  mã nhân viên
   profile.carePlan       Tờ "Kế hoạch chăm sóc" cuối phần Giới thiệu                          (thiếu: ẩn)
     .no                  số phiếu in góc tờ
     .rows                [{ k, v }] 2–3 dòng mục tiêu / sự thật, mỗi dòng có ô đã đánh dấu
     .note                chữ ký viết tay cuối tờ
   vitals                 Dải giấy điện tim sau phần đầu trang:                                (thiếu: ghép 2 số đầu của stats thành câu)
     .label               nhãn nhỏ, ví dụ "Phiếu theo dõi"
     .sentence            một câu có tối đa 2 con số, in chữ lớn
     .underline           một cụm trong câu trên sẽ được gạch chân tay                          (thiếu: không gạch)
     .note                chú thích nhỏ dưới dải giấy                                            (thiếu: ẩn)
   projects[].coverAlt    Mô tả ảnh dự án                                                      (thiếu: "Ảnh minh hoạ dự án <tên>")
   projects[].caption     Chú thích dưới ảnh dự án                                             (thiếu: ẩn)
                          Dự án không có cover sẽ hiện con số kết quả cỡ lớn thay cho ảnh.
   contact.hours          Giờ có thể liên lạc                                                  (thiếu: ẩn dòng)
   contact.photo          { src, alt, caption } ảnh cạnh phần Liên hệ                           (thiếu: phần Liên hệ một cột)
   contact.signoff        Một dòng viết tay cuối phần Liên hệ                                  (thiếu: ẩn)
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "ĐD. Vũ Thị Mai Hương · Điều dưỡng hồi sức",
    description: "ĐD. Vũ Thị Mai Hương, điều dưỡng hồi sức tích cực ở Hà Nội: mười năm trong nghề, trưởng nhóm ca đêm, kèm điều dưỡng mới và mở lớp cho người nhà."
  },

  profile: {
    prefix: "ĐD.",
    name: "Vũ Thị Mai Hương",
    shortName: "Mai Hương",
    role: "Điều dưỡng hồi sức tích cực",
    tagline: "Từ 2019 mình trực đêm ở khoa Hồi sức: chăm người bệnh thở máy, và nói cho người nhà biết điều gì đang diễn ra sau cánh cửa ấy.",
    bio: [
      "Mình vào nghề năm 2015 ở một phòng khám nhỏ tại Nam Định, làm ba năm ở cấp cứu Vân Hà rồi mới về khoa Hồi sức Thuỷ Mộc.",
      "Một đêm trực là bốn đến sáu người bệnh nặng: canh máy thở, hai giờ xoay trở một lần, lau người, ghi phiếu. Và luôn có mười phút ngồi xuống với người nhà ngoài hành lang.",
      "Từ 2021 mình kèm điều dưỡng mới. Mình dạy họ đọc monitor, nhưng cũng dạy họ nói câu “em chưa chắc, để em hỏi bác sĩ”."
    ],
    location: "Hà Nội",
    availability: "Nhận chia sẻ chuyên môn và dạy sơ cứu vào những ngày không trực.",
    photo: "img/photo/portrait.jpg",
    photoAlt: "Mai Hương mặc áo blouse xanh than, đeo ống nghe và dải khăn tốt nghiệp, khoanh tay mỉm cười ngoài trời",
    photoCaption: "Ngày nhận bằng ở Nam Kha, tháng 6/2015. Cái ống nghe ấy mình vẫn dùng.",
    photoPosition: "50% 34%",
    photos: [
      {
        src: "img/photo/ward.jpg",
        alt: "Một điều dưỡng mặc áo choàng xanh, đeo khẩu trang, ngồi ghi phiếu theo dõi cạnh giường bệnh trong phòng hồi sức",
        caption: "Ghi phiếu cạnh giường 7, khoảng ba giờ sáng."
      },
      {
        src: "img/photo/stethoscope.jpg",
        alt: "Cận cảnh đôi tay trong áo blouse xanh khoanh trước ngực, cầm một chiếc ống nghe",
        caption: "Đồ nghề không đổi trong mười năm."
      }
    ],
    cv: "#",
    shift: {
      org: "BV Đa khoa Thuỷ Mộc",
      unit: "Khoa Hồi sức tích cực",
      hours: "Ca đêm, 19:00 – 07:00",
      id: "ĐD-0716"
    },
    carePlan: {
      no: "KH-07",
      rows: [
        { k: "Mục tiêu", v: "Không người bệnh nào thấy mình bị bỏ lại một mình trong đêm." },
        { k: "Đang học", v: "Chứng chỉ chăm sóc giảm nhẹ, dự kiến xong tháng 6/2027." },
        { k: "Điều mình tin", v: "Một lời giải thích rõ ràng cũng là một phần của điều trị." }
      ],
      note: "Mai Hương"
    }
  },

  vitals: {
    label: "Phiếu theo dõi",
    sentence: "Mười năm ở hồi sức, hơn 1.400 đêm trực, và chưa có đêm nào giống đêm nào.",
    underline: "chưa có đêm nào giống đêm nào",
    note: "Nhịp xoang đều, 72 lần/phút. Ở khoa, tụi mình gọi đó là nhịp của bốn giờ sáng."
  },

  stats: [
    { value: "10", label: "năm ở hồi sức" },
    { value: "1.400+", label: "ca trực đêm" },
    { value: "32", label: "điều dưỡng mới đã kèm" }
  ],

  skills: [
    { group: "Hồi sức", items: ["Chăm sóc người bệnh thở máy", "Lọc máu liên tục", "Theo dõi huyết động"] },
    { group: "An toàn", items: ["Phòng loét tỳ đè", "Kiểm soát nhiễm khuẩn"] },
    { group: "Con người", items: ["Tư vấn cho người nhà", "Kèm điều dưỡng mới"] }
  ],

  experience: [
    {
      company: "BV Đa khoa Thuỷ Mộc · Khoa Hồi sức tích cực",
      role: "Điều dưỡng hồi sức, trưởng nhóm ca đêm",
      period: "2019 – nay",
      location: "Hà Nội",
      summary: "Mỗi ca nhận bốn đến sáu người bệnh nặng, phân việc cho nhóm năm điều dưỡng trực đêm.",
      highlights: ["Làm bảng xoay trở hai giờ cho toàn khoa", "Kèm 32 điều dưỡng mới qua ba tháng đầu"]
    },
    {
      company: "Trung tâm Cấp cứu Vân Hà",
      role: "Điều dưỡng cấp cứu",
      period: "2016 – 2019",
      location: "Hà Nội",
      summary: "Tiếp nhận, phân loại người bệnh ở cửa cấp cứu và đứng trong ê-kíp hồi sinh tim phổi.",
      highlights: ["Thành viên nhóm phản ứng nhanh của trung tâm"]
    },
    {
      company: "Phòng khám Đa khoa Lam Kiều",
      role: "Điều dưỡng",
      period: "2015 – 2016",
      location: "Nam Định",
      summary: "Tiêm truyền, thay băng, và chỉ cho người bệnh tiểu đường cách tự đo đường huyết ở nhà."
    }
  ],

  education: [
    { school: "Trường Đại học Y Dược Nam Kha", degree: "Cử nhân Điều dưỡng", period: "2011 – 2015", note: "Tốt nghiệp loại giỏi" }
  ],

  projects: [
    {
      title: "Đồng hồ xoay trở",
      slug: "dong-ho-xoay-tro",
      category: "An toàn người bệnh",
      year: "2024",
      summary: "Một chiếc đồng hồ giấy treo đầu giường. Kim chỉ bên nào thì ca trực nghiêng người bệnh về bên ấy, hai giờ một lần, không cần hỏi lại ai.",
      result: { value: "−41%", label: "ca loét tỳ đè mới, so cùng kỳ năm trước" },
      steps: ["Đếm lại các ca loét trong sáu tháng", "Vẽ và ép plastic đồng hồ", "Tập huấn ba nhóm trực", "Đo lại sau một quý"],
      cover: "img/photo/patient-bed.jpg",
      coverAlt: "Một người bệnh đeo ống thở oxy qua mũi nằm nghỉ trên giường bệnh có thanh chắn và bảng điều khiển",
      caption: "Mỗi lần nghiêng người bệnh cũng là một lần xem lại vùng da tỳ đè."
    },
    {
      title: "Nhãn dịch truyền theo giờ",
      slug: "nhan-dich-truyen",
      category: "An toàn dùng thuốc",
      year: "2023",
      summary: "Túi dịch nào cũng dán một dải màu theo khung giờ thay. Người trực sau đứng ở cửa phòng là biết túi nào sắp hết.",
      result: { value: "96%", label: "túi dịch được thay đúng giờ, trước đó là 78%" },
      steps: ["Theo dõi giờ thay dịch hai tuần", "Chọn bốn màu cho bốn khung giờ", "Dán thử ở sáu giường", "Áp dụng cả khoa"],
      cover: "img/photo/iv-room.jpg",
      coverAlt: "Một điều dưỡng mặc đồ xanh xám treo túi dịch truyền lên giá trên tường đầy những túi dịch đã dán nhãn",
      caption: "Treo dịch đã pha trước giờ giao ca sáng."
    },
    {
      title: "Lớp học sáng thứ Bảy cho người nhà",
      slug: "lop-nguoi-nha",
      category: "Giáo dục sức khoẻ",
      year: "2025",
      summary: "Bốn mươi lăm phút ở phòng giao ban: người nhà tập hút đờm, cho ăn qua sonde, và biết lúc nào phải gọi điều dưỡng ngay.",
      result: { value: "183", label: "người nhà đã học qua lớp trong năm 2025" },
      steps: ["Hỏi người nhà sợ nhất điều gì", "Soạn tờ gấp chữ to", "Dạy thực hành ngay tại giường"]
    }
  ],

  activities: [
    {
      org: "Đội sơ cứu Mặt Trời Nhỏ",
      role: "Hướng dẫn viên tình nguyện",
      period: "2021 – nay",
      highlights: ["Dạy sơ cứu cơ bản ở mười một trường tiểu học quanh Long Biên"]
    },
    {
      org: "Hành trình Áo Trắng Lên Bản",
      role: "Điều dưỡng tình nguyện",
      period: "2022 – 2024",
      highlights: ["Bốn chuyến khám sức khoẻ miễn phí ở Mù Cang Chải và Bắc Hà"]
    }
  ],

  awards: [
    { title: "Điều dưỡng tận tâm của năm", issuer: "BV Đa khoa Thuỷ Mộc", year: "2024" },
    { title: "Chứng chỉ ACLS", issuer: "Hội Hồi sức Nam Kha", year: "2023" },
    { title: "Giảng viên lâm sàng", issuer: "Trường ĐH Y Dược Nam Kha", year: "2022" }
  ],

  testimonials: [
    {
      quote: "Những đêm bố tôi khó thở, cô Hương ngồi lại giải thích từng con số trên máy. Cả nhà ngủ được vì có cô.",
      name: "Chị Ngọc Lan",
      role: "con gái người bệnh giường 7, tháng 3/2024"
    },
    {
      quote: "Cháu cảm ơn cô đã gội đầu cho bà trước hôm bà chuyển khoa. Bà cười suốt buổi chiều hôm ấy.",
      name: "Minh Khôi",
      role: "cháu nội người bệnh, 11 tuổi"
    },
    {
      quote: "Lúc tôi rối nhất, cô viết cho tôi một mẩu giấy: giờ thăm, số máy của khoa, và những việc tôi có thể làm cho vợ.",
      name: "Anh Đức Phong",
      role: "chồng người bệnh"
    }
  ],

  contact: {
    email: "maihuong.dieuduong@example.com",
    phone: "0900 000 000",
    hours: "Sau 8 giờ sáng, những ngày không trực",
    message: "Nếu khoa của bạn cần người kèm điều dưỡng mới, trường bạn cần một buổi nói chuyện về chăm sóc người bệnh nặng, hay bạn đang phân vân có nên theo nghề này, cứ viết cho mình. Mình trả lời trong hai ngày, trừ khi đang trực.",
    signoff: "Hết ca rồi. Mình đi ăn bát phở đã.",
    photo: {
      src: "img/photo/corridor.jpg",
      alt: "Một điều dưỡng mặc đồ xanh, đội mũ, đẩy lồng ấp dọc hành lang bệnh viện sáng đèn",
      caption: "Bảy giờ sáng, hành lang lúc giao ca."
    },
    links: [
      { label: "Zalo", url: "#", handle: "Mai Hương ĐD" },
      { label: "LinkedIn", url: "#", handle: "/in/maihuong-icu" },
      { label: "Facebook", url: "#", handle: "Ca Đêm Của Hương" }
    ]
  }
};
