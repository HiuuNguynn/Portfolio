/* Nội dung demo (nhân vật hư cấu). Thay toàn bộ file này bằng dữ liệu thật của khách.
   Trường riêng của template "journey" (đều không bắt buộc):
   - experience[].code   : mã sân bay 3 chữ cho thành phố của chặng (vd "DAD"). Thiếu thì tự suy từ location.
   - education[].location / education[].code : điểm xuất phát trên bản đồ.
   - profile.nationality : hiện trên trang hộ chiếu.
   - profile.photo / photoAlt : chân dung thật, kẹp trên thẻ lên máy bay ở đầu trang và in trên trang hộ chiếu.
       Thiếu thì dùng profile.avatar, thiếu nữa thì hiện chữ viết tắt tên.
   - profile.cover / coverAlt / coverCaption / coverPos : ảnh du lịch phủ toàn khung phía sau bảng khởi hành
       (ảnh ngang, nên ≥1600px). coverPos là object-position, vd "50% 40%". Thiếu ảnh thì nền navy.
   - projects[].coverAlt / coverPos : mô tả và điểm lấy nét của ảnh mặt trước bưu thiếp (ảnh ngang 3:2).
   - stats : chỉ hiện tối đa 2 con số, ghi kèm ngữ cảnh, trên thẻ hành khách.
   Ảnh mẫu trong img/photo/ lấy từ Unsplash (xem img/photo/CREDITS.md); ảnh thật của khách thay vào cùng đường dẫn. */
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Võ Thanh Tâm · Business Development du lịch & khách sạn",
    description: "Portfolio của Võ Thanh Tâm: 4 năm phát triển kinh doanh B2B cho khách sạn, lữ hành và DMC tại Đà Nẵng, Hà Nội, TP.HCM và Singapore."
  },

  profile: {
    name: "Võ Thanh Tâm",
    shortName: "Tâm",
    role: "Business Development Executive",
    tagline: "Tôi mở thị trường mới cho khách sạn và lữ hành: tìm đúng đối tác, chốt hợp đồng, rồi giữ họ quay lại vào mùa sau.",
    bio: [
      "Tôi bắt đầu ở quầy sales của một resort ven biển Đà Nẵng, nơi mỗi hợp đồng MICE phải được giành từ những đoàn khách vốn đã quen đi Phú Quốc hay Bali. Từ đó tôi học cách đọc nhu cầu của người mua trước khi mở bảng giá.",
      "Bốn năm qua tôi làm B2B ở bốn thành phố, từ đại lý lữ hành nội địa đến DMC khu vực. Việc tôi giỏi nhất là biến một danh sách lạnh thành mạng lưới đối tác có doanh thu đều đặn, và đo được từng con số."
    ],
    location: "Singapore",
    nationality: "Việt Nam",
    availability: "Vị trí BD Manager tại TP.HCM hoặc Singapore, từ 03/2027",
    photo: "img/photo/portrait.jpg",
    photoAlt: "Chân dung Võ Thanh Tâm đeo kính râm, áo nỉ trắng, đứng ngoài bãi biển lúc chiều",
    cover: "img/photo/hero-son-tra.jpg",
    coverAlt: "Dãy biệt thự resort trên sườn bán đảo Sơn Trà nhìn ra biển Đà Nẵng lúc bình minh",
    coverCaption: "Bán đảo Sơn Trà, Đà Nẵng. Nơi tôi ký hợp đồng MICE đầu tiên, 2021.",
    coverPos: "50% 46%",
    cv: "#"
  },

  stats: [
    { value: "140", label: "hợp đồng doanh nghiệp ký từ 2021 đến nay" },
    { value: "$2,6M", label: "doanh thu mang về cho bốn công ty" }
  ],

  skills: [
    { group: "Bán hàng B2B", items: ["Key account", "Đàm phán hợp đồng", "MICE & sự kiện", "Đấu thầu doanh nghiệp"] },
    { group: "Doanh thu", items: ["Phân tích RevPAR, ADR", "Định giá theo mùa", "Excel nâng cao", "Power BI"] },
    { group: "Công cụ", items: ["Salesforce", "HubSpot CRM", "Opera PMS", "OTA extranet"] },
    { group: "Ngoại ngữ", items: ["Tiếng Anh, IELTS 7.5", "Tiếng Trung, HSK 4", "Tiếng Việt, bản ngữ"] },
    { group: "Thị trường", items: ["Việt Nam", "Singapore", "Malaysia", "Ấn Độ"] }
  ],

  experience: [
    {
      company: "Sơn Trà Bay Resort & Spa",
      role: "Sales Executive",
      period: "06/2021 – 05/2022",
      location: "Đà Nẵng",
      code: "DAD",
      summary: "Phụ trách mảng khách đoàn và MICE cho resort 5 sao 220 phòng, làm việc trực tiếp với các công ty tổ chức sự kiện tại Hà Nội và TP.HCM.",
      highlights: [
        "Ký 38 hợp đồng MICE trong mùa thấp điểm, lấp đầy 61% số phòng trống tháng 9–11",
        "Xây bộ tài liệu bán hàng song ngữ dùng cho cả đội 6 người",
        "Rút thời gian gửi báo giá từ 3 ngày xuống trong 24 giờ"
      ],
      tags: ["MICE", "Resort", "Khách đoàn"]
    },
    {
      company: "Lữ Hành Phương Nam",
      role: "B2B Account Executive",
      period: "06/2022 – 08/2023",
      location: "Hà Nội",
      code: "HAN",
      summary: "Quản lý 45 khách hàng doanh nghiệp dùng dịch vụ du lịch công tác và incentive, từ ngân hàng đến các hãng sản xuất FDI.",
      highlights: [
        "Tăng doanh thu nhóm khách doanh nghiệp 34% so với cùng kỳ",
        "Giữ chân 92% khách hàng cũ qua mùa gia hạn hợp đồng",
        "Thắng 3 gói thầu incentive trên 1 tỷ đồng mỗi gói"
      ],
      tags: ["Corporate travel", "Incentive", "Đấu thầu"]
    },
    {
      company: "Riverside Hotels Group",
      role: "Business Development Executive",
      period: "09/2023 – 02/2025",
      location: "TP. Hồ Chí Minh",
      code: "SGN",
      summary: "Phát triển kênh B2B cho chuỗi 3 khách sạn ven sông: đại lý, OTA và hợp đồng giá doanh nghiệp, phối hợp với bộ phận revenue để định giá theo mùa.",
      highlights: [
        "Tăng RevPAR toàn chuỗi 27% nhờ chiến dịch mùa mưa",
        "Mở 68 đại lý đối tác mới qua chương trình Cùng Bay",
        "Đưa tỉ trọng doanh thu kênh B2B từ 22% lên 35%"
      ],
      tags: ["Hotel sales", "Revenue", "Đại lý"]
    },
    {
      company: "Lumen Asia DMC",
      role: "Senior BD Executive, thị trường Việt Nam",
      period: "03/2025 – nay",
      location: "Singapore",
      code: "SIN",
      summary: "Đưa khách MICE và incentive từ Singapore, Malaysia sang Việt Nam; xây mạng lưới nhà cung cấp tại Đà Nẵng, Hội An và Phú Quốc.",
      highlights: [
        "Mang về 1,2 triệu USD doanh thu ngay năm đầu mở thị trường",
        "Ký 12 khách hàng doanh nghiệp khu vực, 5 khách quay lại lần hai",
        "Kết nối 40 nhà cung cấp Việt Nam vào hệ thống đặt dịch vụ"
      ],
      tags: ["DMC", "Outbound", "Khu vực ASEAN"]
    }
  ],

  education: [
    { school: "Đại học Kinh tế Huế", degree: "Cử nhân Quản trị Du lịch và Lữ hành", period: "2017 – 2021", location: "Huế", code: "HUI", note: "GPA 3.5/4.0" }
  ],

  projects: [
    {
      title: "Mở thị trường MICE Singapore đi Việt Nam",
      slug: "mice-singapore",
      category: "Mở thị trường mới",
      year: "2025",
      role: "Trưởng dự án",
      summary: "Lần đầu Lumen Asia bán gói MICE Việt Nam cho doanh nghiệp Singapore, và tôi được giao đi từ con số không.",
      problem: "Khách Singapore biết Việt Nam qua du lịch tự túc, chưa tin vào chất lượng tổ chức sự kiện 300 khách.",
      idea: "Tổ chức 4 chuyến famtrip cho trưởng phòng nhân sự, mỗi chuyến kèm một sự kiện thật để họ tự kiểm chứng.",
      result: { value: "$1,2M", label: "doanh thu năm đầu" },
      tags: ["Famtrip", "MICE", "Singapore"],
      cover: "img/photo/pc-famtrip.jpg",
      coverAlt: "Đoàn khách famtrip chèo kayak và tắm biển trước một khu resort lợp mái lá"
    },
    {
      title: "Chương trình đối tác B2B Cùng Bay",
      slug: "cung-bay",
      category: "Đối tác B2B",
      year: "2024",
      role: "Thiết kế và vận hành",
      summary: "Chương trình hoa hồng bậc thang giúp đại lý nhỏ ở tỉnh bán phòng Riverside dễ như bán vé xe.",
      problem: "Đại lý tỉnh bán ít vì phải gọi điện chờ báo giá, còn khách sạn không có ai theo dõi họ.",
      idea: "Một cổng đặt phòng có giá công khai, hoa hồng tăng theo số đêm phòng và nhóm Zalo hỗ trợ trong 15 phút.",
      result: { value: "68", label: "đại lý ký mới trong 9 tháng" },
      tags: ["Đại lý", "Hoa hồng", "Zalo OA"],
      cover: "img/photo/pc-runway.jpg",
      coverAlt: "Máy bay nối đuôi nhau chờ cất cánh trên đường băng Tân Sơn Nhất chiều nhiều mây"
    },
    {
      title: "Chiến dịch doanh thu Mùa mưa Sài Gòn",
      slug: "mua-mua",
      category: "Doanh thu khách sạn",
      year: "2024",
      role: "Đồng chủ trì với Revenue",
      summary: "Biến tháng 7–10, mùa thấp điểm của khách sạn ven sông, thành mùa của staycation và họp nội bộ doanh nghiệp.",
      problem: "Công suất phòng mùa mưa chỉ 48%, giá phòng phải giảm sâu mới có khách.",
      idea: "Gói họp nửa ngày kèm phòng nghỉ cho doanh nghiệp, bán qua 20 key account sẵn có thay vì giảm giá đại trà.",
      result: { value: "+27%", label: "RevPAR so với cùng kỳ" },
      tags: ["RevPAR", "Staycation", "Corporate"],
      cover: "img/photo/pc-lobby.jpg",
      coverAlt: "Sảnh khách sạn tông gỗ ấm với sofa thấp, quầy bar và cây xanh bên cửa sổ"
    }
  ],

  awards: [
    { title: "Nhân viên kinh doanh xuất sắc năm", issuer: "Lữ Hành Phương Nam", year: "2023" },
    { title: "Chiến dịch doanh thu hay nhất Q3", issuer: "Riverside Hotels Group", year: "2024" },
    { title: "Chứng chỉ Hospitality Revenue Management", issuer: "Viện Đào tạo Du lịch Mekong", year: "2024" }
  ],

  testimonials: [
    {
      quote: "Tâm là người hiếm hoi vừa chốt được hợp đồng vừa chịu ngồi xem số liệu đến cùng. Chiến dịch mùa mưa là ý của Tâm từ một bảng Excel.",
      name: "Nguyễn Hoàng Yến",
      role: "Revenue Manager, Riverside Hotels Group"
    },
    {
      quote: "Chúng tôi gửi Tâm sang Singapore với một danh sách 200 công ty lạnh tanh. Một năm sau, đó là thị trường tăng nhanh nhất của Lumen.",
      name: "Daniel Lim",
      role: "Regional Director, Lumen Asia DMC"
    },
    {
      quote: "Làm việc với Tâm, đại lý chúng tôi luôn có câu trả lời trong ngày. Nhờ vậy mà dám nhận cả những đoàn 80 khách.",
      name: "Trần Bảo Ngọc",
      role: "Chủ đại lý Ngọc Travel, Cần Thơ"
    }
  ],

  contact: {
    email: "vothanhtam@example.com",
    phone: "0900 000 000",
    message: "Bạn đang mở một thị trường mới, hay cần ai đó lấp đầy mùa thấp điểm? Gửi tôi vài dòng, tôi sẽ trả lời trong 24 giờ.",
    links: [
      { label: "LinkedIn", url: "#", handle: "in/vothanhtam" },
      { label: "Zalo", url: "#", handle: "0900 000 000" },
      { label: "WhatsApp", url: "#", handle: "+65 0000 0000" }
    ]
  }
};
