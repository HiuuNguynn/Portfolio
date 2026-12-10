/* Nội dung demo, nhân vật, studio, trường và mọi tên đơn vị đều hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.
   Ảnh trong img/photo/ là ảnh demo từ Unsplash (xem img/photo/CREDITS.md). Ảnh thật của khách sẽ thay các ảnh này.

   Template "boho" dùng schema chung (docs/SCHEMA.md). Template chỉ hiện:
   2 số liệu (viết thành câu), 4 lớp học, 3 kinh nghiệm, 3 dự án, 7 ngày thực đơn (dữ liệu có thể nhiều hơn).

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.photo         Ảnh chân dung chính, cắt khung vòm bên trái đầu trang   (thiếu: profile.avatar, rồi chữ cái đầu)
   profile.photoAlt      Mô tả ảnh chân dung cho trình đọc màn hình             (thiếu: "Chân dung <tên>")
   profile.photoCaption  Chú thích nhỏ dưới ảnh, ví dụ nơi chụp và năm           (thiếu: ẩn)
   profile.photoPosition Điểm lấy nét khi cắt ảnh, CSS object-position           (thiếu: "50% 30%")
   profile.facts         [{ label, text }] 2 ghi chú nhỏ dưới phần giới thiệu    (thiếu: ẩn)
   profile.mantra        Tấm thiệp dán băng keo ở phần Giới thiệu: { title, lines[], sign }   (thiếu: ẩn)

   stats                 Chỉ 2 số đầu được dùng, ghép thành một câu ở phần Giới thiệu

   classes               [{ day, time, title, length?, level?, place?, seats?, photo?, photoAlt? }]
                         "time" dạng "06:00": ảnh được phủ một lớp màu theo giờ học
                         (sáng hồng, trưa tự nhiên, chiều đất nung, tối trầm).
                         Lớp không có ảnh hiện một ô màu trời theo giờ kèm tên địa điểm.
                                                                                      (thiếu: ẩn phần Lịch lớp)
   mealPlan              { note?, photo?, photoAlt?, days: [{ day, name, kcal?, note?, parts: [{ name, kind, share }] }] }
                         photo: ảnh bát ăn nhìn từ trên xuống, nên cắt vuông. Bát xoay nhẹ khi đổi ngày,
                         vòng ngoài là biểu đồ tỉ lệ thành phần.
                         kind: "grain" | "green" | "protein" | "veg" | "fruit" | "seed"
                         share: phần trăm trong bát (tự chuẩn hoá nếu tổng khác 100)   (thiếu: ẩn phần Thực đơn)

   projects[]            .cover ảnh bìa (img/photo/*.jpg), .coverAlt mô tả ảnh,
                         .coverPosition điểm lấy nét (CSS object-position),
                         .coverCaption chú thích nhỏ dưới ảnh                       (thiếu ảnh: ẩn khung ảnh)

   contact.address       Địa chỉ nhà tập                                              (thiếu: dùng profile.location)
   contact.hours         Giờ lớp                                                      (thiếu: ẩn dòng)
   contact.signoff       Lời chào viết tay cuối thẻ liên hệ                           (thiếu: ẩn)
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Ninh Diệu Linh · Yoga & Dinh dưỡng",
    description: "Ninh Diệu Linh, huấn luyện viên yoga và chuyên viên dinh dưỡng tám năm kinh nghiệm: lớp nhỏ buổi sớm, thực đơn theo mùa và những retreat chậm rãi."
  },

  profile: {
    name: "Ninh Diệu Linh",
    shortName: "Diệu Linh",
    role: "Huấn luyện viên yoga & chuyên viên dinh dưỡng",
    tagline: "Mình dạy yoga nhẹ nhàng và lên thực đơn vừa sức, để cơ thể bạn được thở chậm lại mỗi ngày.",
    bio: [
      "Mình đến với yoga sau một năm làm việc quá sức, và ở lại vì cảm giác được hít thở trọn vẹn.",
      "Giờ mình dạy lớp nhỏ buổi sớm, rồi về bếp thử những bát ăn đơn giản theo rau củ từng mùa.",
      "Không ép dẻo, không ăn kiêng khắt khe: chỉ là đều đặn và tử tế với chính mình."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Nhận học viên 1:1 và lớp doanh nghiệp từ 01/2027",
    photo: "img/photo/hero-linh.jpg",
    photoAlt: "Diệu Linh ngồi kiết già, hai tay đặt trên gối, mắt nhắm, mặc áo thun trắng và quần tập màu oải hương",
    photoCaption: "Năm phút thở trước lớp Hatha 6 giờ sáng, Hiên Nắng, Quận 3 · 2026",
    photoPosition: "50% 34%",
    cv: "#",
    facts: [
      { label: "Mục tiêu 2027", text: "Mở lớp yoga ghế miễn phí cho các cô chú ở khu phố." },
      { label: "Sự thật nhỏ", text: "Mình pha trà gừng trước mỗi lớp, ai đến sớm được một chén." }
    ],
    mantra: {
      title: "Lời nhắc trên thảm",
      lines: ["Hít vào thật chậm", "Ăn đủ, không ăn vội", "Nghỉ cũng là tập"],
      sign: "Linh"
    }
  },

  stats: [
    { value: "8+", label: "năm đứng lớp" },
    { value: "1.200", label: "học viên đã tập" },
    { value: "320", label: "thực đơn tuần" },
    { value: "18", label: "retreat cuối tuần" }
  ],

  skills: [
    { group: "Yoga", items: ["Hatha", "Yin yoga", "Thở & thiền", "Yoga ghế"] },
    { group: "Dinh dưỡng", items: ["Thực đơn theo mùa", "Bữa ăn thực vật", "Tư vấn 1:1"] }
  ],

  classes: [
    { day: "Thứ 2 · 4 · 6", time: "06:00", title: "Hatha đón nắng", length: "60 phút", level: "Cơ bản", place: "Hiên Nắng, Q.3", seats: "còn 4 chỗ",
      photo: "img/photo/class-sang.jpg", photoAlt: "Phòng tập Hiên Nắng buổi sớm, thảm trải sẵn dưới hàng cửa kính lớn" },
    { day: "Thứ 3 · 5", time: "12:15", title: "Yoga ghế giờ trưa", length: "30 phút", level: "Mọi người", place: "Online", seats: "còn 9 chỗ" },
    { day: "Thứ 3 · 5", time: "18:30", title: "Flow sau giờ làm", length: "75 phút", level: "Trung cấp", place: "Hiên Nắng, Q.3", seats: "còn 2 chỗ",
      photo: "img/photo/class-toi.jpg", photoAlt: "Học viên giữ thế lunge thấp, hai tay vươn ra sau trước bức tường gạch tối" },
    { day: "Chủ nhật", time: "20:00", title: "Yin & thở chậm", length: "60 phút", level: "Mọi người", place: "Hiên Nắng, Q.3", seats: "còn 6 chỗ",
      photo: "img/photo/class-yin.jpg", photoAlt: "Người dẫn lớp gõ chuông xoay trong lúc học viên nằm nghỉ trên thảm, đắp chăn mỏng" }
  ],

  experience: [
    {
      company: "Nhà tập Hiên Nắng",
      role: "Huấn luyện viên chính",
      period: "03/2022 – nay",
      location: "TP. Hồ Chí Minh",
      summary: "Dựng giáo án cho 4 lớp mỗi tuần và kèm 3 huấn luyện viên trẻ.",
      highlights: ["Giữ tỉ lệ học viên quay lại 82% sau 3 tháng", "Mở lớp yoga ghế cho dân văn phòng"],
      tags: ["Hatha", "Yin", "Đào tạo HLV"]
    },
    {
      company: "Phòng tư vấn dinh dưỡng Cỏ Xanh",
      role: "Chuyên viên dinh dưỡng",
      period: "06/2019 – 02/2022",
      location: "TP. Hồ Chí Minh",
      summary: "Tư vấn 1:1 và lên thực đơn tuần cho người bận rộn, gia đình có con nhỏ.",
      highlights: ["Soạn bộ 48 thực đơn theo mùa", "Hơn 600 buổi tư vấn 1:1"],
      tags: ["Thực đơn", "Tư vấn", "Ăn thực vật"]
    },
    {
      company: "Câu lạc bộ Gió Sớm",
      role: "Huấn luyện viên yoga bán thời gian",
      period: "09/2017 – 05/2019",
      location: "Đà Lạt",
      summary: "Dạy lớp sáng ngoài trời cho người mới bắt đầu, từ 18 đến 65 tuổi.",
      highlights: ["Lớp đông nhất 30 người dưới rừng thông"],
      tags: ["Hatha", "Người mới"]
    }
  ],

  education: [
    { school: "Trường ĐH Khoa học Sức khoẻ Phương Nam", degree: "Cử nhân Dinh dưỡng", period: "2013 – 2017", note: "Chứng chỉ HLV yoga 500 giờ, 2018" }
  ],

  projects: [
    {
      title: "21 ngày yoga ghế",
      slug: "yoga-ghe-21-ngay",
      category: "Chương trình online",
      year: "2025",
      role: "Thiết kế & dẫn lớp",
      summary: "Mỗi ngày 15 phút ngồi ngay tại bàn làm việc, giúp dân văn phòng đỡ mỏi vai gáy.",
      result: { value: "87%", label: "học viên tập đủ 21 ngày" },
      steps: ["Khảo sát tư thế ngồi", "Quay 21 bài ngắn", "Nhắc tập mỗi sáng", "Hỏi lại sau 3 tuần"],
      cover: "img/photo/proj-ghe.jpg",
      coverAlt: "Học viên giãn vai và hông cạnh cửa sổ, tập theo video 15 phút tại nhà",
      coverPosition: "48% 40%",
      coverCaption: "Bài số 9, quay ở nhà một học viên, Bình Thạnh",
      link: "#"
    },
    {
      title: "Thực đơn bốn mùa",
      slug: "thuc-don-bon-mua",
      category: "Dinh dưỡng",
      year: "2024",
      role: "Biên soạn",
      summary: "48 thực đơn tuần theo rau củ từng mùa, mỗi bữa nấu xong trong 30 phút.",
      result: { value: "48", label: "thực đơn tuần" },
      steps: ["Lập lịch rau củ mùa", "Nấu thử từng món", "Tính khẩu phần", "Làm sổ tay in"],
      cover: "img/photo/proj-bonmua.jpg",
      coverAlt: "Bữa sáng nhiều bát nhỏ trên bàn gỗ: yến mạch, trứng, rau và trái cây",
      coverCaption: "Nấu thử thực đơn mùa xuân, bếp Cỏ Xanh",
      link: "#"
    },
    {
      title: "Retreat Đồi Thông",
      slug: "retreat-doi-thong",
      category: "Retreat",
      year: "2026",
      role: "Tổ chức & dẫn tập",
      summary: "Ba ngày tập, ăn và thở chậm trên đồi cho 24 người, không điện thoại sau 21 giờ.",
      result: { value: "4,9/5", label: "điểm hài lòng" },
      steps: ["Chọn đất & lịch tập", "Lên thực đơn 3 ngày", "Dẫn 9 buổi tập", "Gửi sổ tay mang về"],
      cover: "img/photo/proj-retreat.jpg",
      coverAlt: "Một học viên đứng thế cây trên mỏm đá, nhìn xuống rừng thông phủ sương",
      coverPosition: "50% 45%",
      coverCaption: "Sáng thứ Bảy trên đồi thông, Đà Lạt",
      link: "#"
    }
  ],

  mealPlan: {
    note: "Gợi ý cho một người lớn vận động nhẹ. Hãy điều chỉnh theo cơ thể bạn.",
    photo: "img/photo/bowl.jpg",
    photoAlt: "Bát rau nhìn từ trên xuống: bơ, đậu gà, khoai lang, cà chua bi, xà lách và bắp cải tím",
    days: [
      { day: "T2", name: "Bát gạo lứt đậu hũ", kcal: "520 kcal", note: "Sau lớp sáng", parts: [
        { name: "Gạo lứt", kind: "grain", share: 30 }, { name: "Cải bó xôi", kind: "green", share: 24 },
        { name: "Đậu hũ áp chảo", kind: "protein", share: 24 }, { name: "Cà rốt nướng", kind: "veg", share: 14 }, { name: "Mè rang", kind: "seed", share: 8 } ] },
      { day: "T3", name: "Bún gạo rau thơm", kcal: "480 kcal", note: "Bữa trưa mát", parts: [
        { name: "Bún gạo", kind: "grain", share: 32 }, { name: "Rau thơm, xà lách", kind: "green", share: 30 },
        { name: "Trứng luộc", kind: "protein", share: 18 }, { name: "Dưa leo", kind: "veg", share: 12 }, { name: "Đậu phộng", kind: "seed", share: 8 } ] },
      { day: "T4", name: "Bát yến mạch chuối", kcal: "430 kcal", note: "Bữa sáng nhanh", parts: [
        { name: "Yến mạch", kind: "grain", share: 38 }, { name: "Chuối, xoài", kind: "fruit", share: 30 },
        { name: "Sữa chua", kind: "protein", share: 20 }, { name: "Hạt bí", kind: "seed", share: 12 } ] },
      { day: "T5", name: "Cơm cá hấp gừng", kcal: "560 kcal", note: "Sau lớp tối", parts: [
        { name: "Cơm gạo lứt", kind: "grain", share: 30 }, { name: "Cá hấp gừng", kind: "protein", share: 28 },
        { name: "Bông cải", kind: "green", share: 24 }, { name: "Bí đỏ", kind: "veg", share: 18 } ] },
      { day: "T6", name: "Salad đậu gà", kcal: "490 kcal", note: "Nhẹ bụng cuối tuần", parts: [
        { name: "Đậu gà", kind: "protein", share: 28 }, { name: "Rau mầm", kind: "green", share: 30 },
        { name: "Diêm mạch", kind: "grain", share: 20 }, { name: "Cà chua bi", kind: "veg", share: 14 }, { name: "Hạt điều", kind: "seed", share: 8 } ] },
      { day: "T7", name: "Bánh mì nguyên cám", kcal: "510 kcal", note: "Đi chợ sáng", parts: [
        { name: "Bánh mì nguyên cám", kind: "grain", share: 30 }, { name: "Bơ, cà chua", kind: "veg", share: 26 },
        { name: "Trứng ốp la", kind: "protein", share: 22 }, { name: "Cam", kind: "fruit", share: 22 } ] },
      { day: "CN", name: "Lẩu nấm rau rừng", kcal: "540 kcal", note: "Ăn cùng nhà", parts: [
        { name: "Nấm các loại", kind: "veg", share: 26 }, { name: "Rau rừng", kind: "green", share: 30 },
        { name: "Đậu hũ non", kind: "protein", share: 22 }, { name: "Mì gạo", kind: "grain", share: 22 } ] }
    ]
  },

  awards: [
    { title: "HLV được yêu thích", issuer: "Cộng đồng Sống Khoẻ Mỗi Ngày", year: "2025" }
  ],

  testimonials: [
    { quote: "Lần đầu mình tập mà không thấy bị so sánh với ai.", name: "Chị Hà", role: "Học viên lớp sáng" }
  ],

  contact: {
    email: "dieulinh.yoga@example.com",
    phone: "0900 000 000",
    message: "Bạn muốn thử một buổi, cần thực đơn riêng hay mời mình dẫn lớp cho công ty? Cứ nhắn nhé.",
    address: "Nhà tập Hiên Nắng, Quận 3, TP. HCM",
    hours: "Sáng 6:00 · Trưa 12:15 · Tối 18:30",
    signoff: "Hẹn bạn trên thảm nhé",
    links: [
      { label: "Instagram", url: "#", handle: "@dieulinh.thocham" },
      { label: "YouTube", url: "#", handle: "Linh · Yoga 15 phút" }
    ]
  }
};
