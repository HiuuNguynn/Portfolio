/* Nội dung demo, nhân vật hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   ẢNH: các ảnh trong img/photo/ là ảnh mẫu từ Unsplash (xem img/photo/CREDITS.md).
   Khi giao cho khách, thay bằng ảnh của chính khách, giữ nguyên tên trường. Trang tự
   chuyển mọi ảnh sang đen trắng tương phản cao, nên ảnh màu bất kỳ cũng ăn khớp.
   Mặt bằng, mặt cắt, sơ đồ luồng trong project.images là bản vẽ và giữ nguyên màu.

   Trường riêng của mẫu "swiss" (đều tùy chọn, thiếu thì tự ẩn hoặc dùng giá trị thay thế):
   profile.photo        Ảnh chân dung, đặt trong một ô lưới ở đầu trang.
                        Thiếu thì dùng profile.avatar, rồi tới chữ cái đầu tên.
   profile.photoAlt     Mô tả ảnh chân dung.
   profile.heroPhotos   Tối đa 2 ảnh công trình / mô hình cho đầu trang: [{ src, alt, caption }].
                        Ảnh 1 là ô dọc hẹp cạnh chân dung, ảnh 2 là ô ngang dưới phần giới thiệu.
   project.coverAlt     Mô tả ảnh bìa dự án.
   project.coverCaption Chú thích nhỏ dưới ảnh bìa trong hồ sơ dự án.
   stats                Trang chỉ hiện tối đa 2 con số, mỗi số đi kèm một câu có ngữ cảnh. */
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Đỗ Khánh Linh · Kiến trúc sư & Product Designer",
    description: "Portfolio của Đỗ Khánh Linh: tám năm thiết kế không gian và sản phẩm số, từ nhà ống Hà Nội đến ứng dụng ví điện tử và hệ thống định hướng bảo tàng."
  },

  profile: {
    name: "Đỗ Khánh Linh",
    shortName: "Linh",
    role: "Kiến trúc sư chuyển sang UX / Product Designer",
    tagline: "Tôi thiết kế cách con người đi qua một không gian, dù đó là hành lang bảo tàng hay luồng mở tài khoản trên điện thoại.",
    bio: [
      "Tôi học kiến trúc 5 năm và làm kiến trúc sư thêm 5 năm nữa. Ở công trường, tôi học được rằng một bản vẽ đẹp chưa chắc đã dễ sống: người ở mới là người chấm điểm cuối cùng.",
      "Năm 2021 tôi chuyển sang thiết kế sản phẩm số và mang theo thói quen cũ: đo đạc trước khi vẽ, dựng mô hình thô trước khi làm đẹp, và luôn hỏi người dùng sẽ đi từ đâu đến đâu.",
      "Hiện tôi làm việc độc lập, nhận những dự án nằm giữa không gian thật và giao diện số: hệ thống định hướng, kiosk, ứng dụng cho bảo tàng và toà nhà."
    ],
    location: "Hà Nội",
    photo: "img/photo/portrait.jpg",
    photoAlt: "Chân dung Đỗ Khánh Linh ngồi trên một khối bê tông trong hành lang có hàng cột",
    heroPhotos: [
      { src: "img/photo/concrete-blocks.jpg", alt: "Các khối bê tông trần chồng lên nhau dưới nắng gắt", caption: "Bê tông trần, khảo sát vật liệu 2019" },
      { src: "img/photo/model-house.jpg", alt: "Mô hình nhà hai tầng bằng gỗ và bìa với hệ lam nghiêng", caption: "Mô hình nghiên cứu tỉ lệ 1:50" }
    ],
    availability: "Nhận dự án mới từ tháng 02/2027",
    cv: "#"
  },

  stats: [
    { value: "14", label: "công trình tôi theo từ bản phác đến ngày bàn giao, từ 2016 đến 2021" },
    { value: "1,2tr", label: "người dùng đã đi qua luồng mở tài khoản tôi thiết kế cho Ví Sen" }
  ],

  skills: [
    { group: "Nghiên cứu", items: ["Phỏng vấn người dùng", "Quan sát hiện trường", "Kiểm thử khả dụng", "Bản đồ hành trình"] },
    { group: "Thiết kế sản phẩm", items: ["Kiến trúc thông tin", "Thiết kế tương tác", "Prototype", "Hệ thống thiết kế"] },
    { group: "Không gian", items: ["Thiết kế định hướng", "Mặt bằng & mặt cắt", "Mô hình 3D", "Giám sát thi công"] },
    { group: "Công cụ", items: ["Figma", "Rhino", "SketchUp", "Adobe Illustrator", "Notion"] }
  ],

  experience: [
    {
      company: "Lối Studio",
      role: "Product Designer độc lập",
      period: "10/2024 – nay",
      location: "Hà Nội",
      summary: "Thiết kế các sản phẩm nối không gian thật với trải nghiệm số cho bảo tàng, toà nhà văn phòng và khu du lịch.",
      highlights: [
        "Dẫn dắt hệ thống định hướng cho Bảo tàng Gốm Sông Hồng, giảm 52% lượt hỏi đường tại quầy",
        "Thiết kế kiosk tra cứu dùng chung cho 3 toà văn phòng, 4.000 lượt dùng mỗi tuần"
      ],
      tags: ["Wayfinding", "Kiosk", "Nghiên cứu hiện trường"]
    },
    {
      company: "Ví Sen",
      role: "UX Designer → Senior Product Designer",
      period: "04/2021 – 09/2024",
      location: "Hà Nội",
      summary: "Thành viên thứ hai của đội thiết kế ví điện tử, phụ trách luồng mở tài khoản, chuyển tiền và hệ thống thiết kế Gạch.",
      highlights: [
        "Thiết kế lại luồng eKYC: từ 11 màn hình còn 5, tỉ lệ hoàn tất tăng 41%",
        "Xây hệ thống thiết kế Gạch với 64 thành phần dùng chung cho iOS, Android và web",
        "Hướng dẫn 4 designer mới vào nghề"
      ],
      tags: ["Fintech", "Design system", "Mobile"]
    },
    {
      company: "Mặt Bằng Architects",
      role: "Kiến trúc sư",
      period: "07/2016 – 03/2021",
      location: "Hà Nội",
      summary: "Thiết kế nhà ở và không gian làm việc, theo công trình từ ý tưởng đến bàn giao.",
      highlights: [
        "Chủ trì thiết kế 9 nhà ở và 2 không gian thương mại",
        "Nhà Gạch Thông Gió đạt giải Nhì cuộc thi Nhà ở Khí hậu Nhiệt đới 2019"
      ],
      tags: ["Nhà ở", "Nội thất", "Thi công"]
    }
  ],

  education: [
    { school: "Đại học Kiến trúc Hà Nội", degree: "Kiến trúc sư, chuyên ngành Kiến trúc công trình", period: "2011 – 2016", note: "Tốt nghiệp loại Giỏi, đồ án đạt điểm 9,5" },
    { school: "Chương trình Thiết kế Tương tác trực tuyến", degree: "Chứng chỉ UX Design chuyên sâu (8 học phần)", period: "2020 – 2021" }
  ],

  projects: [
    {
      title: "Định hướng Bảo tàng Gốm",
      slug: "bao-tang-gom",
      category: "Hệ thống định hướng",
      year: "2025",
      role: "Trưởng nhóm thiết kế",
      summary: "Hệ thống biển chỉ dẫn, bản đồ và mã màu tầng cho một bảo tàng gốm 3 tầng, 6.000 m².",
      problem: "Khách đi lạc giữa 14 phòng trưng bày có lối đi vòng. Quầy lễ tân nhận trung bình 310 câu hỏi đường mỗi ngày cuối tuần, phần lớn khách bỏ qua tầng 3.",
      idea: "Mỗi tầng một con số lớn và một màu, đặt trên vòng tròn ngay tại điểm ra thang. Trụ chỉ dẫn chỉ ghi 3 điểm đến gần nhất, kèm một lộ trình 45 phút được đánh số.",
      result: { value: "−52%", label: "lượt hỏi đường tại quầy sau 3 tháng" },
      tags: ["Wayfinding", "Biển báo", "Bản đồ", "Pictogram"],
      steps: [
        "Theo dõi 60 lượt khách từ cổng đến lối ra, ghi lại 23 điểm khách dừng lại để hỏi hoặc quay đầu",
        "Dựng bản đồ nhiệt các điểm lạc đường trên mặt bằng ba tầng",
        "Thử biển giấy tỉ lệ 1:1 tại 8 vị trí trong hai tuần",
        "Hoàn thiện bộ 26 pictogram và quy chuẩn chữ cho 4 cỡ biển",
        "Giám sát lắp đặt và đo lại sau 3 tháng vận hành"
      ],
      cover: "img/photo/colonnade.jpg",
      coverAlt: "Hành lang hàng cột bê tông dẫn thẳng về phía cuối, ánh sáng hắt từ bên phải",
      coverCaption: "Hành lang dẫn vào khu trưng bày, trước khi lắp biển",
      images: ["img/wayfinding-map.svg"],
      link: "#"
    },
    {
      title: "Hệ thống thiết kế Gạch",
      slug: "he-thong-gach",
      category: "Design system",
      year: "2024",
      role: "Người đề xuất và chịu trách nhiệm chính",
      summary: "Bộ token, thành phần và quy tắc dùng chung cho ba nền tảng của ví điện tử Ví Sen.",
      problem: "Ba đội làm ba phiên bản nút bấm khác nhau. Mỗi lần đổi màu thương hiệu mất hai tuần sửa tay, và lập trình viên phải đoán khoảng cách từ ảnh chụp màn hình.",
      idea: "Xây hệ thống như xây nhà: móng là token, tường là thành phần, phòng là mẫu màn hình. Mọi thứ có tên tiếng Việt dễ nhớ và một nguồn duy nhất đồng bộ sang code.",
      result: { value: "−38%", label: "thời gian bàn giao thiết kế cho lập trình" },
      tags: ["Figma", "Design tokens", "Tài liệu", "iOS / Android / Web"],
      steps: [
        "Kiểm kê 312 màn hình, đếm được 41 kiểu nút và 17 sắc xanh khác nhau",
        "Chốt bộ token màu, chữ, khoảng cách và bo góc cùng đội kỹ thuật",
        "Xây 64 thành phần có đủ trạng thái, kèm hướng dẫn dùng đúng và sai",
        "Chạy thử với đội Chuyển tiền trước khi mở rộng ra toàn công ty"
      ],
      cover: "img/photo/tokens-desk.jpg",
      coverAlt: "Bàn làm việc với màn hình hiển thị bảng màu token và máy tính bảng có phác thảo phối màu",
      coverCaption: "Bảng token màu trong buổi chốt với đội kỹ thuật",
      images: ["img/ds-tokens.svg"],
      link: "#"
    },
    {
      title: "Ví Sen: mở tài khoản",
      slug: "vi-sen-ekyc",
      category: "Thiết kế lại ứng dụng fintech",
      year: "2023",
      role: "Senior Product Designer",
      summary: "Rút gọn luồng xác thực danh tính eKYC của một ví điện tử có 1,2 triệu người dùng.",
      problem: "58% người tải ứng dụng bỏ dở trước khi mở xong tài khoản. Luồng cũ có 11 màn hình, ba bước chụp ảnh dễ lỗi và một biểu mẫu địa chỉ dài 9 trường.",
      idea: "Coi luồng đăng ký như một hành lang: ít cửa hơn, biển báo rõ hơn. Gộp bước chụp, tự điền địa chỉ từ căn cước, và luôn cho người dùng biết họ đang ở bước mấy.",
      result: { value: "+41%", label: "tỉ lệ hoàn tất mở tài khoản" },
      tags: ["Mobile", "eKYC", "Kiểm thử khả dụng", "A/B test"],
      steps: [
        "Phân tích phễu và xem lại 120 bản ghi phiên dùng thật",
        "Phỏng vấn 14 người đã bỏ dở, phần lớn trên 45 tuổi",
        "Prototype ba phương án, kiểm thử với 30 người",
        "Ra mắt A/B cho 20% người dùng mới trong 4 tuần, sau đó mở cho tất cả"
      ],
      cover: "img/photo/wireframes.jpg",
      coverAlt: "Bản phác khung giao diện bằng bút chì trên giấy chấm lưới",
      coverCaption: "Phác khung luồng 5 bước trước khi dựng prototype",
      images: ["img/fintech-flow.svg"],
      link: "#"
    },
    {
      title: "Kho Đỏ Co-working",
      slug: "kho-do-coworking",
      category: "Không gian làm việc chung",
      year: "2021",
      role: "Kiến trúc sư chủ trì",
      summary: "Cải tạo một kho hàng cũ 620 m² thành không gian làm việc chung cho 120 thành viên.",
      problem: "Nhà kho sâu, thiếu sáng ở giữa và chỉ có một lối vào. Chủ đầu tư cần lấp đầy nhanh nhưng ngân sách cải tạo chỉ bằng một nửa mức thông thường.",
      idea: "Giữ khung thép và mái cũ, đặt các phòng họp kính sát tường để lấy sáng cho vùng giữa. Một bàn tròn cộng đồng ở trung tâm làm điểm hẹn và điểm định hướng.",
      result: { value: "92%", label: "công suất lấp đầy sau 6 tháng mở cửa" },
      tags: ["Cải tạo", "Nội thất", "Thương mại"],
      steps: [
        "Khảo sát hiện trạng và đo ánh sáng tự nhiên theo giờ trong ngày",
        "Phân vùng ồn và yên tĩnh dựa trên lịch làm việc của 40 thành viên đầu tiên",
        "Thiết kế bàn module lắp được bằng một người",
        "Thi công trong 11 tuần, vừa làm vừa đón thành viên"
      ],
      cover: "img/photo/cowork-hall.jpg",
      coverAlt: "Không gian làm việc chung với dãy bàn dài, ghế và ánh sáng tự nhiên từ cửa kính",
      coverCaption: "Khu bàn dài sau cải tạo, nhìn về phía cửa kính",
      images: ["img/cowork-plan.svg"]
    },
    {
      title: "Nhà Gạch Thông Gió",
      slug: "nha-gach-thong-gio",
      category: "Kiến trúc nhà ở",
      year: "2019",
      role: "Kiến trúc sư thiết kế",
      summary: "Nhà ống 4 × 18 m cho gia đình ba thế hệ, mát mà không cần bật điều hoà cả ngày.",
      problem: "Lô đất hướng tây, kẹp giữa hai nhà cao tầng. Gia đình muốn giảm tiền điện mùa hè và để bà nội ở tầng trệt vẫn thấy được ánh sáng trời.",
      idea: "Một giếng trời xuyên bốn tầng hoạt động như ống khói hút gió nóng ra ngoài. Mặt tiền bằng gạch thông gió lọc nắng chiều mà vẫn để gió lùa vào.",
      result: { value: "−3,5°C", label: "nhiệt độ trong nhà so với ngoài trời giữa trưa" },
      tags: ["Nhà ống", "Kiến trúc khí hậu", "Gạch thông gió"],
      steps: [
        "Mô phỏng hướng nắng và luồng gió trên mô hình số",
        "Thử ba mẫu gạch thông gió tỉ lệ thật trên công trường",
        "Bố trí phòng ngủ của bà nội cạnh giếng trời ở tầng trệt",
        "Đo nhiệt độ trong nhà suốt một mùa hè sau khi gia đình dọn vào"
      ],
      cover: "img/photo/breeze-facade.jpg",
      coverAlt: "Mặt tiền bằng các khối gạch thông gió đúc xiên, đổ bóng sâu",
      coverCaption: "Mặt tiền gạch thông gió lọc nắng chiều hướng tây",
      images: ["img/residential-section.svg"]
    }
  ],

  activities: [
    { org: "Cộng đồng UX Hà Nội", role: "Mentor tình nguyện", period: "2022 – nay", highlights: ["Hướng dẫn 18 bạn chuyển ngành sang thiết kế sản phẩm"] }
  ],

  awards: [
    { title: "Giải Vàng hạng mục Định hướng", issuer: "Giải thưởng Thiết kế Đô thị Mở", year: "2025" },
    { title: "Top 10 Sản phẩm số vì người dùng", issuer: "Diễn đàn Fintech Việt", year: "2023" },
    { title: "Giải Nhì, Nhà Gạch Thông Gió", issuer: "Cuộc thi Nhà ở Khí hậu Nhiệt đới", year: "2019" }
  ],

  testimonials: [
    { quote: "Linh không bắt đầu bằng biển báo. Chị ấy đi theo khách suốt hai tuần, rồi mới cầm bút.", name: "Trịnh Văn Hải", role: "Giám đốc Bảo tàng Gốm Sông Hồng" }
  ],

  contact: {
    email: "khanhlinh.do@example.com",
    phone: "0900 000 000",
    message: "Bạn có một không gian, một sản phẩm, hay cả hai? Hãy viết cho tôi.",
    links: [
      { label: "Behance", url: "#", handle: "@dokhanhlinh" },
      { label: "LinkedIn", url: "#", handle: "/in/dokhanhlinh" },
      { label: "Dribbble", url: "#", handle: "@linh.do" }
    ]
  }
};
