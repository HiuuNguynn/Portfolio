/* Nội dung demo (nhân vật hư cấu). Thay toàn bộ file này bằng dữ liệu thật của khách.

   Mẫu "pulse" chỉ hiện phần tinh gọn nhất: 3 số trên bảng điểm, 6 kỹ năng, 3 chặng kinh nghiệm, 3 giáo án.
   Dữ liệu nhiều hơn vẫn để được, mẫu tự lấy những mục đầu tiên.

   Ảnh: ảnh demo trong img/photo/ lấy từ Unsplash (nguồn ở img/photo/CREDITS.md).
   Thay bằng ảnh thật của khách ở đúng các đường dẫn đó, hoặc sửa đường dẫn bên dưới.

   Trường riêng của mẫu (đều không bắt buộc, thiếu thì phần tương ứng tự ẩn):
   - profile.photo       : chân dung chính (chiếu trên ô "màn hình" của bảng điểm và ở phần liên hệ).
                           Thiếu thì dùng profile.avatar, thiếu nữa thì hiện chữ cái đầu của tên.
   - profile.photoAlt, profile.photoPosition (vd "50% 22%"), profile.photoCaption (dòng nhỏ dưới tên trên màn hình).
   - profile.action      : { src, alt, caption?, position? } ảnh hành động lớn cắt xiên bên phải đầu trang.
   - profile.honorific   : danh xưng in trong khối cam cạnh vai trò, vd "HLV".
   - profile.goal        : { label, text } cho tấm số đeo "mục tiêu" ở phần giới thiệu.
   - stats[]             : tối đa 3 số, nhãn nên có bối cảnh (năm, nơi chốn) thay vì "320+".
   - stats[].value       : bảng điểm LED hiện được chữ số và dấu ":" "." ",".
                           Có dấu ":" thì chạy như đồng hồ bấm giờ (vd "1:49.62"), còn lại đếm lên.
                           Ký tự khác ở đầu/cuối (vd "+") in thành đơn vị nhỏ cạnh số.
   - certifications[]    : { title, issuer, year?, bib? }. "bib" là chữ in to trên số đeo (vd "CPT").
   - projects[].coverAlt, projects[].coverCaption: mô tả ảnh bìa và chú thích ngắn (nơi chốn, năm).
   - projects[].plan     : { weeks: [tải 1–10 mỗi tuần], easyWeeks?: [số thứ tự tuần giảm tải], finalLabel?: "Ngày thi" }.
   - projects[].intensity: 1–5. projects[].duration, projects[].group: nhãn ngắn.
   - projects[].steps    : 3–4 bước ngắn (≤ 4 chữ) cho hàng "Mình đã làm".
   - projects[].compare  : { before, after, beforeLabel?, afterLabel?, beforeAlt?, afterAlt?, caption?, note? } ảnh trước/sau.
                           Có trường này thì khối hình của thẻ là thanh kéo so sánh thay cho ảnh bìa.
                           Hai ảnh phải là CÙNG một học viên thật, có đồng ý đăng. Chú thích nói đúng điều đo được.
                           (Ảnh demo hiện tại là hai người khác nhau, chỉ để giữ chỗ.)
   - contact.booking     : { goals?: [], slots?: ["06:00"], days?: 10, closed?: [0] (0 = Chủ nhật), length?: "45 phút" }.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "HLV Trịnh Gia Huy · Huấn luyện sức mạnh & thể lực tại Hà Nội",
    description: "Trịnh Gia Huy, cựu VĐV 800m cấp quốc gia, 6 năm huấn luyện cá nhân, chạy bền và VĐV trẻ. Đặt buổi đánh giá miễn phí."
  },

  profile: {
    name: "Trịnh Gia Huy",
    shortName: "Huy",
    honorific: "HLV",
    role: "Huấn luyện viên sức mạnh & thể lực",
    tagline: "Cựu VĐV 800m quốc gia. Mình giúp người bận rộn tập đúng kỹ thuật và thấy tiến bộ bằng con số mỗi tuần.",
    bio: [
      "Mình chạy 800m cho đội tuyển Hà Nội suốt tám năm, và mang sang phòng tập thói quen ghi lại mọi thứ. Mỗi buổi tập có một mục tiêu, mỗi tuần có một con số để so với tuần trước. Bạn không cần nhiều thời gian, chỉ cần đến đủ buổi."
    ],
    goal: { label: "Mục tiêu 2027", text: "Đưa 50 học viên chạy xong 21 km đầu tiên" },
    location: "Hà Nội",
    availability: "Nhận 6 học viên kèm 1-1 mới từ 01/2027",
    photo: "img/photo/portrait.jpg",
    photoAlt: "Chân dung HLV Trịnh Gia Huy mặc áo thun đen, đứng bên máy tập trong phòng gym",
    photoCaption: "Phòng tập Cầu Giấy, 2026",
    action: {
      src: "img/photo/hero-lift.jpg",
      alt: "Cận cảnh học viên hạ người chuẩn bị kéo deadlift, tay nắm thanh đòn trên sàn cao su",
      caption: "Buổi deadlift 6 giờ sáng thứ Bảy, Cầu Giấy",
      position: "60% 50%"
    },
    cv: "#"
  },

  stats: [
    { value: "1:49.62", label: "PB 800m, giải VĐQG 2017" },
    { value: "2.600", label: "buổi kèm 1-1 ở Cầu Giấy, 2020–2023" },
    { value: "54", label: "học viên xong 12 tuần giảm mỡ năm 2025" }
  ],

  skills: [
    { group: "Sức mạnh & thể lực", items: ["Chu kỳ hoá giáo án", "Tốc độ & sức bật", "Plyometrics"] },
    { group: "Dinh dưỡng", items: ["Thực đơn theo macro", "Dinh dưỡng chạy bền"] },
    { group: "Đánh giá", items: ["Đo InBody", "Phân tích dáng chạy"] }
  ],

  certifications: [
    { title: "Certified Personal Trainer", issuer: "NASM", year: "2020", bib: "CPT" },
    { title: "Certified Nutrition Coach", issuer: "NASM", year: "2022", bib: "CNC" },
    { title: "Functional Movement Screen", issuer: "FMS", year: "2021", bib: "FMS" }
  ],

  experience: [
    {
      company: "Pulse Coaching",
      role: "Sáng lập, huấn luyện online",
      period: "06/2023 – nay",
      location: "Online",
      summary: "Giáo án cá nhân hoá mỗi tuần, sửa kỹ thuật qua video trong 24 giờ.",
      highlights: ["140+ học viên ở 9 tỉnh thành và 3 nước"]
    },
    {
      company: "CLB Điền kinh Sông Hồng",
      role: "HLV thể lực",
      period: "01/2022 – nay",
      location: "Hà Nội",
      summary: "Thể lực cho VĐV trẻ 12–17 tuổi và nhóm chạy marathon.",
      highlights: ["9 huy chương giải trẻ Hà Nội 2025"]
    },
    {
      company: "Phòng tập Ironline Cầu Giấy",
      role: "PT, sau là trưởng nhóm PT",
      period: "09/2020 – 05/2023",
      location: "Hà Nội",
      summary: "Kèm 1-1, sau 18 tháng phụ trách nhóm 8 huấn luyện viên.",
      highlights: ["2.600 buổi tập 1-1"]
    }
  ],

  projects: [
    {
      title: "12 tuần giảm mỡ",
      slug: "giam-mo-12-tuan",
      category: "Giảm mỡ",
      year: "2025",
      summary: "Ba buổi tạ, hai buổi đi bộ dốc mỗi tuần, ăn đủ ba bữa và không nhịn tối.",
      result: { value: "−7,4 kg", label: "trung bình mỗi học viên" },
      plan: { weeks: [4, 5, 6, 3, 6, 7, 8, 4, 7, 8, 9, 3], easyWeeks: [4, 8, 12] },
      intensity: 4,
      duration: "12 tuần",
      group: "54 học viên",
      steps: ["Đo InBody", "Học kỹ thuật", "Tăng tải dần", "Giảm tải tuần 4"],
      compare: {
        before: "img/photo/tf-before.jpg",
        after: "img/photo/tf-after.jpg",
        beforeLabel: "Tuần 1",
        afterLabel: "Tuần 12",
        beforeAlt: "Tuần 1: học viên tập bài nền nằm sấp trên thảm, quả tạ đơn đặt bên cạnh",
        afterAlt: "Tuần 12: học viên đặt thanh đòn lên vai, chuẩn bị squat",
        caption: "Chị Mai, 34 tuổi: tuần 1 tập bài nền trên thảm, tuần 12 squat được 40 kg.",
        note: "Ảnh do học viên gửi và đồng ý đăng. Kết quả mỗi người một khác."
      }
    },
    {
      title: "Nhóm marathon đầu tiên",
      slug: "nhom-marathon",
      category: "Chạy bền",
      year: "2024",
      summary: "16 tuần đưa 24 người chưa từng chạy quá 10 km tới vạch đích 42,195 km.",
      result: { value: "23/24", label: "người về đích" },
      plan: { weeks: [3, 4, 5, 3, 5, 6, 7, 4, 7, 8, 9, 5, 10, 7, 4, 10], easyWeeks: [4, 8, 12, 15], finalLabel: "Ngày thi" },
      intensity: 3,
      duration: "16 tuần",
      group: "24 người chạy",
      steps: ["Chạy nền nhịp tim thấp", "Chạy dài cuối tuần", "Tập tạ chân", "Giảm tải trước thi"],
      cover: "img/photo/prog-marathon.jpg",
      coverAlt: "Nhìn từ trên cao một nhóm người chạy marathon trên đường nhựa, áo nhiều màu",
      coverCaption: "Km 30, giải marathon tháng 11/2024"
    },
    {
      title: "VĐV điền kinh trẻ",
      slug: "vdv-tre",
      category: "Điền kinh trẻ",
      year: "2025",
      summary: "Một mùa 20 tuần cho 16 em 12–17 tuổi: tốc độ, sức bật và khởi động đúng.",
      result: { value: "−0,4 s", label: "chạy 30 m, trung bình nhóm" },
      plan: { weeks: [3, 4, 5, 4, 6, 6, 7, 4, 7, 8, 6, 8, 8, 5, 9, 7, 9, 5, 6, 9], easyWeeks: [4, 8, 14, 18], finalLabel: "Giải trẻ" },
      intensity: 3,
      duration: "20 tuần",
      group: "16 VĐV",
      steps: ["Test đầu mùa", "Kỹ thuật chạy", "Sức bật", "Test cuối mùa"],
      cover: "img/photo/prog-youth.jpg",
      coverAlt: "Ba vận động viên trẻ chạy nước rút trên đường chạy trong nhà",
      coverCaption: "Test 30 m cuối mùa, nhà thi đấu trong nhà"
    },
    {
      title: "Doanh nghiệp khoẻ",
      slug: "doanh-nghiep-khoe",
      category: "Doanh nghiệp",
      year: "2024",
      summary: "Giãn cơ 20 phút giờ trưa và thử thách bước chân cho công ty 400 nhân viên.",
      result: { value: "3,3×", label: "nhân viên tập đều" },
      plan: { weeks: [2, 3, 3, 4, 3, 4, 4, 5, 4, 5, 5, 6, 5, 6, 6, 6] },
      intensity: 2,
      duration: "16 tuần",
      group: "400 nhân viên",
      steps: ["Khảo sát đau mỏi", "Lớp giờ trưa", "Thử thách theo đội"]
    }
  ],

  testimonials: [
    { quote: "Lần đầu tiên mình giảm cân mà không phải nhịn bữa tối.", name: "Nguyễn Ngọc Mai", role: "Học viên 12 tuần giảm mỡ" }
  ],

  contact: {
    email: "huy.coach@example.com",
    phone: "0900 000 000",
    message: "Buổi đầu là buổi đánh giá miễn phí 45 phút. Chọn ngày giờ, mình sẽ xác nhận trong ngày.",
    links: [
      { label: "Instagram", url: "#", handle: "@huy.pulse" },
      { label: "Strava", url: "#", handle: "Trịnh Gia Huy" }
    ],
    booking: {
      goals: ["Giảm mỡ", "Tăng cơ", "Chạy giải", "VĐV trẻ"],
      slots: ["05:45", "07:00", "12:00", "17:30", "19:00"],
      days: 10,
      closed: [0],
      length: "45 phút"
    }
  }
};
