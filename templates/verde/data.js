/*
  verde · data.js
  Toàn bộ nội dung của trang nằm ở đây (window.PORTFOLIO). Xem docs/SCHEMA.md.
  Mọi nhân vật, công ty, nhà máy, trường học trong bản mẫu đều là hư cấu.
  Ảnh trong img/photo/ là ảnh mẫu từ Unsplash (xem img/photo/CREDITS.md). Thay bằng ảnh thật của bạn:
  ảnh công trường, nhà máy, chân dung đội mũ bảo hộ đều hợp.

  Trường riêng của mẫu "verde" (đều tuỳ chọn, thiếu thì tự ẩn hoặc dùng giá trị mặc định):
  - profile.photo:        ảnh chân dung (dọc 4:5 là đẹp nhất). Thiếu thì dùng profile.avatar, rồi tới chữ viết tắt tên.
  - profile.photoAlt:     mô tả ảnh chân dung cho trình đọc màn hình.
  - profile.photoCaption: chú thích nhỏ dưới ảnh chân dung.
  - profile.tagline:      câu giới thiệu ở hero. Bọc *chữ* để gạch chân tay (chỉ một cụm).
  - hero:                 dải ảnh toàn cảnh chạy ngang trang.
      image:    đường dẫn ảnh ngang (trang trại gió, điện mặt trời...). Thiếu thì bỏ dải ảnh.
      alt:      mô tả ảnh.
      caption:  chú thích nơi chụp, hiện dưới dải ảnh.
      position: object-position của ảnh, vd "50% 38%", để giữ trụ gió trong khung.
  - energy:               bộ đếm "trực tiếp" dưới dải ảnh. Thiếu cả energy lẫn projects[].capacity thì ẩn bộ đếm.
      capacityMWp:    tổng công suất đã thiết kế (MWp). Mặc định = tổng projects[].capacity.
      yieldPerKWp:    sản lượng năm trên 1 kWp (kWh). Mặc định 1350.
      co2PerMWh:      tấn CO₂ giảm trên 1 MWh. Mặc định 0.68.
      plants:         số nhà máy. Mặc định = số dự án.
      note:           dòng chú thích nhỏ dưới bộ đếm.
  - site:                 { name, lat } toạ độ để vẽ biểu đồ đường đi mặt trời (lat theo độ, Bắc là số dương).
                          Thiếu site thì ẩn cả mục biểu đồ.
  - services[]:           { title, text, icon? } tối đa 4. icon: "sun" | "roof" | "wind" | "float" | "battery" | "gauge".
  - projects[].cover:     ảnh công trình (ngang). projects[].coverAlt: mô tả ảnh.
  - projects[].kind:      loại nhà máy hiện trên chú thích ảnh (mặc định dùng category).
  - projects[].capacity:  số công suất (vd 50) để vẽ thanh so sánh; projects[].unit: đơn vị (mặc định "MWp").
  - projects[].output:    sản lượng năm, vd "82 GWh/năm".
  - projects[].location:  nơi đặt nhà máy.
  - contact.image:        ảnh nền mục liên hệ (sẽ được phủ tối). contact.imageAlt: mô tả.
  - stats:                mẫu này không hiện hàng số liệu; con số chính nằm trong bộ đếm và từng nhà máy.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Hầu Quốc Thái · Kỹ sư năng lượng tái tạo",
    description: "Kỹ sư Hầu Quốc Thái thiết kế nhà máy điện mặt trời, điện gió và hệ áp mái cho doanh nghiệp: tính đúng sản lượng trước khi đặt tấm pin đầu tiên."
  },

  profile: {
    name: "Hầu Quốc Thái",
    shortName: "Quốc Thái",
    role: "Kỹ sư năng lượng tái tạo",
    tagline: "Tôi thiết kế những cánh đồng *nắng và gió*, để mỗi mái nhà, mỗi triền đồi đều phát ra điện sạch.",
    bio: [
      "Chín năm qua tôi sống giữa công trường điện mặt trời và trụ gió, từ Ninh Thuận nắng gắt đến bãi bồi miền Tây.",
      "Tôi tin một nhà máy tốt bắt đầu từ việc đo nắng, đo gió thật kỹ, rồi mới đặt tấm pin đầu tiên."
    ],
    location: "Ninh Thuận · TP. Hồ Chí Minh",
    availability: "Nhận khảo sát áp mái và tư vấn dự án từ tháng 1/2027.",
    photo: "img/photo/engineer.jpg",
    photoAlt: "Kỹ sư đội mũ bảo hộ xanh, mặc áo phản quang, cầm bộ đàm điều phối buổi diễn tập an toàn",
    photoCaption: "Điều phối diễn tập an toàn trước ngày đóng điện, 2024",
    cv: "#"
  },

  hero: {
    image: "img/photo/hero-wind-hills.jpg",
    alt: "Ba trụ điện gió trắng trên đồi thông xanh, phía sau là dãy núi và mây trắng",
    caption: "Trụ gió trên cao nguyên, buổi sáng tháng 9",
    position: "50% 40%"
  },

  energy: {
    capacityMWp: 486,
    yieldPerKWp: 1380,
    co2PerMWh: 0.68,
    plants: 14,
    note: "Ước tính theo sản lượng bình quân của các nhà máy tôi đã thiết kế."
  },

  site: { name: "Phan Rang, Ninh Thuận", lat: 11.56 },

  stats: [
    { value: "486", label: "MWp đã thiết kế và giám sát" },
    { value: "14", label: "nhà máy đang vận hành" },
    { value: "9", label: "năm trên công trường" },
    { value: "82,6%", label: "hệ số hiệu suất PR trung bình" }
  ],

  services: [
    { title: "Khảo sát & thiết kế áp mái", text: "Từ hoá đơn tiền điện đến bản vẽ đấu nối cho nhà xưởng.", icon: "roof" },
    { title: "Trang trại điện mặt trời", text: "Bố trí dãy pin, đường nội bộ, trạm biến áp và mô phỏng sản lượng.", icon: "sun" },
    { title: "Đo gió & bố trí trụ", text: "Phân tích dữ liệu cột đo, chọn vị trí trụ để giảm hiệu ứng che gió.", icon: "wind" },
    { title: "Vận hành & tối ưu PR", text: "Đọc dữ liệu SCADA, tìm chuỗi pin yếu và kéo hiệu suất trở lại.", icon: "gauge" }
  ],

  skills: [
    { group: "Chuyên môn", items: ["Mô phỏng sản lượng PV", "Thiết kế sơ đồ một sợi", "Đấu nối 22–110 kV", "Phân tích dữ liệu gió", "SCADA & giám sát", "Kiểm tra nhiệt bằng drone", "Lưu trữ pin BESS", "An toàn điện"] }
  ],

  experience: [
    {
      company: "Công ty CP Năng lượng Sao Mai Xanh",
      role: "Trưởng nhóm thiết kế",
      period: "2023 – nay",
      location: "TP. Hồ Chí Minh",
      summary: "Dẫn nhóm 7 kỹ sư thiết kế áp mái và hệ lai ghép lưu trữ cho khu công nghiệp."
    },
    {
      company: "Gió Duyên Hải EPC",
      role: "Kỹ sư thiết kế điện gió",
      period: "2020 – 2023",
      location: "Sóc Trăng",
      summary: "Bố trí 3 trang trại gió ven biển, tổng 142 MW, và giám sát lắp dựng trụ."
    },
    {
      company: "Nắng Phương Nam Solar",
      role: "Kỹ sư hiện trường",
      period: "2017 – 2020",
      location: "Ninh Thuận",
      summary: "Thi công và nghiệm thu 6 nhà máy điện mặt trời mặt đất, từ cọc móng đến ngày phát điện."
    }
  ],

  education: [
    { school: "Trường ĐH Kỹ thuật Phương Nam (giả định)", degree: "Kỹ sư Hệ thống điện", period: "2012 – 2017", note: "Tốt nghiệp loại Giỏi" },
    { school: "Học viện Năng lượng Sạch Á Châu (giả định)", degree: "Chứng chỉ thiết kế hệ PV nối lưới", period: "2019" }
  ],

  awards: [
    { title: "Kỹ sư trẻ tiêu biểu ngành điện", issuer: "Hội Kỹ sư Năng lượng Phương Nam", year: "2024" },
    { title: "Giải Nhì, thiết kế áp mái xanh", issuer: "Cuộc thi Nhà xưởng Xanh", year: "2022" }
  ],

  projects: [
    {
      title: "Nhà máy Đồi Cát Trắng",
      slug: "doi-cat-trang",
      category: "Điện mặt trời",
      kind: "Trang trại mặt trời",
      year: "2022",
      location: "Thuận Nam, Ninh Thuận",
      capacity: 50,
      unit: "MWp",
      output: "82 GWh/năm",
      role: "Kỹ sư thiết kế chính",
      summary: "Trang trại 92.000 tấm pin trên đồi cát, nối lưới 110 kV, phát điện sau 11 tháng.",
      problem: "Đồi cát dốc không đều và gió cát mạnh làm tấm pin bám bụi, sản lượng mô phỏng ban đầu hụt 6%.",
      idea: "Chia khu theo đường đồng mức, nâng giá đỡ thêm 40 cm và bố trí đường rửa pin chạy dọc hướng gió.",
      steps: ["Khảo sát địa hình bằng drone", "Mô phỏng che bóng theo từng mùa", "Thiết kế 14 trạm inverter", "Giám sát đấu nối 110 kV"],
      result: { value: "+4,8%", label: "sản lượng thực tế so với cam kết năm đầu" },
      tags: ["Mặt đất", "110 kV", "Đồi cát"],
      cover: "img/photo/farm-sand.jpg",
      coverAlt: "Những dãy tấm pin mặt trời xếp chéo trên nền đất khô dưới nắng gắt",
      link: "#"
    },
    {
      title: "Điện gió Bãi Bồi Tây",
      slug: "bai-boi-tay",
      category: "Điện gió",
      kind: "Điện gió ven biển",
      year: "2023",
      location: "Vĩnh Châu, Sóc Trăng",
      capacity: 48,
      unit: "MW",
      output: "142 GWh/năm",
      role: "Kỹ sư bố trí trụ",
      summary: "Mười hai trụ gió 4 MW đứng trên bãi bồi, cách bờ 1,5 km.",
      problem: "Hàng trụ đầu tiên che gió hàng sau, mô phỏng cho thấy tổn thất dòng xoáy lên tới 11%.",
      idea: "Xoay lưới trụ 17° theo hướng gió mùa và giãn khoảng cách hàng lên 7 lần đường kính cánh.",
      steps: ["Đọc 2 năm dữ liệu cột đo gió", "Mô phỏng tổn thất dòng xoáy", "Chọn móng cọc cho đất bồi", "Giám sát lắp dựng"],
      result: { value: "−6,2%", label: "tổn thất dòng xoáy so với phương án đầu" },
      tags: ["Gần bờ", "Trụ 4 MW", "Đất bồi"],
      cover: "img/photo/wind-tidal.jpg",
      coverAlt: "Hàng trụ điện gió đứng trên bãi bồi ngập nước, một người đi bộ trên bãi lúc chiều",
      link: "#"
    },
    {
      title: "Áp mái Xưởng may Tân Phú Lâm",
      slug: "ap-mai-tan-phu-lam",
      category: "Áp mái",
      kind: "Áp mái nhà xưởng",
      year: "2024",
      location: "Thuận An, Bình Dương",
      capacity: 3.2,
      unit: "MWp",
      output: "4,1 GWh/năm",
      role: "Trưởng nhóm thiết kế",
      summary: "Hệ áp mái 5.800 tấm pin trên mái tôn nhà xưởng may, tự dùng gần như toàn bộ.",
      problem: "Mái tôn cũ 15 năm, xà gồ yếu và xưởng không được phép dừng máy quá một ngày.",
      idea: "Gia cố xà gồ theo từng ô, lắp pin theo luống ban đêm và chỉ cắt điện đấu nối vào một ngày Chủ nhật.",
      result: { value: "−38%", label: "tiền điện mỗi tháng của nhà máy" },
      tags: ["Áp mái", "Tự dùng", "Mái tôn"],
      cover: "img/photo/rooftop-panels.jpg",
      coverAlt: "Cận cảnh mặt tấm pin mặt trời xanh thẫm dưới bầu trời có mây mỏng",
      link: "#"
    },
    {
      title: "Điện mặt trời nổi Hồ Sông Lạnh",
      slug: "ho-song-lanh",
      category: "Điện mặt trời",
      kind: "Mặt trời nổi",
      year: "2025",
      location: "Ninh Hoà, Khánh Hoà",
      capacity: 12,
      unit: "MWp",
      output: "17,5 GWh/năm",
      role: "Kỹ sư thiết kế",
      summary: "Bốn mảng phao nổi trên hồ thuỷ lợi, giảm bốc hơi nước cho mùa khô.",
      problem: "Mực nước hồ dao động 6 m giữa mùa mưa và mùa khô, neo cố định dễ đứt.",
      idea: "Dùng dây neo đàn hồi có đối trọng và chia mảng phao thành bốn khối độc lập theo hướng gió.",
      result: { value: "−210.000 m³", label: "nước bốc hơi mỗi năm" },
      tags: ["Phao nổi", "Hồ thuỷ lợi"],
      cover: "img/photo/panels-lake.jpg",
      coverAlt: "Mảng pin mặt trời rộng chạy tới chân núi mờ xa",
      link: "#"
    },
    {
      title: "Trạm lai ghép Bình Minh",
      slug: "tram-binh-minh",
      category: "Lưu trữ",
      kind: "Mặt trời + lưu trữ",
      year: "2026",
      location: "Đức Linh, Bình Thuận",
      capacity: 20,
      unit: "MWp",
      output: "29 GWh/năm",
      role: "Trưởng nhóm thiết kế",
      summary: "Nhà máy 20 MWp kèm 10 MWh pin lưu trữ, dời điện buổi trưa sang giờ cao điểm tối.",
      problem: "Lưới khu vực thường cắt giảm công suất buổi trưa, nhà máy mất gần 9% sản lượng.",
      idea: "Thêm hệ pin lưu trữ 10 MWh và viết lịch sạc xả theo biểu giá, điều khiển qua SCADA.",
      result: { value: "8,7%", label: "sản lượng được cứu khỏi cắt giảm" },
      tags: ["BESS 10 MWh", "SCADA", "Giờ cao điểm"],
      cover: "img/photo/tracker-rows.jpg",
      coverAlt: "Dãy tấm pin trên giá xoay theo nắng, bầu trời xanh nhiều mây ti",
      link: "#"
    }
  ],

  testimonials: [
    { quote: "Anh Thái tính sản lượng sát tới mức hoá đơn tháng đầu chỉ lệch 2% so với bảng dự báo.", name: "Bà Lâm Ngọc Hà", role: "Giám đốc, Xưởng may Tân Phú Lâm" },
    { quote: "Đứng ở bãi bồi lúc 5 giờ sáng cùng đội lắp dựng, không ngại bùn, không ngại gió.", name: "Ông Trịnh Văn Lộc", role: "Chỉ huy trưởng công trường" },
    { quote: "Hồ sơ đấu nối gọn, rõ, lần đầu nộp đã được duyệt.", name: "Ông Phan Gia Bảo", role: "Chủ đầu tư, Trạm Bình Minh" }
  ],

  contact: {
    email: "thai.hau@example.com",
    phone: "0900 000 000",
    message: "Gửi tôi hoá đơn tiền điện ba tháng gần nhất, tôi tính giúp mái nhà bạn phát được bao nhiêu.",
    image: "img/photo/sunrise-turbine.jpg",
    imageAlt: "Trụ gió in bóng trên đồi lúc bình minh, sương phủ thung lũng phía dưới",
    links: [
      { label: "LinkedIn", url: "#", handle: "/hauquocthai" },
      { label: "Zalo", url: "#", handle: "0900 000 000" },
      { label: "Hồ sơ năng lực", url: "#", handle: "PDF · 4 MB" }
    ]
  }
};
