/* Nội dung demo, nhân vật hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Template "scope" dùng schema chung (docs/SCHEMA.md). Hiện tối đa:
   2 số đo (stats, hiện thành hai con trỏ đo trên dải ảnh đầu trang), 8 chân kỹ năng
   (lấy lần lượt từ skills), 6 thiết bị (projects), 4 kinh nghiệm, 3 lời nhận xét.

   ẢNH: các file trong img/photo/ là ảnh demo từ Unsplash (nguồn ở img/photo/CREDITS.md).
   Khách hàng thay bằng ảnh thật của mình: chân dung, thiết bị ngoài hiện trường, bàn làm việc.

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.headline        Câu lớn ở đầu trang                          (thiếu: dùng profile.role)
   profile.headlineAccent  Cụm từ trong headline tô màu hổ phách         (thiếu: không nhấn)
   profile.partNo          Mã "linh kiện" của chủ trang, ví dụ "MVT-01"  (thiếu: lấy chữ cái đầu tên)
   profile.photo           Ảnh chân dung thật, khung dọc 4:5, ở phần Giới thiệu
                           (thiếu: dùng profile.avatar, rồi tới chữ cái đầu tên)
   profile.photoAlt        Mô tả ảnh chân dung                          (thiếu: "Chân dung <tên>")
   profile.photoCaption    Chú thích nhỏ dưới ảnh, ví dụ nơi chụp, năm  (thiếu: ẩn)
   profile.photoFocus      Điểm giữ lại khi cắt ảnh, CSS object-position (thiếu: "50% 30%")
   profile.detail          { src, alt? } ảnh chi tiết nhỏ trong ô kính soi tròn, đặt chồng góc chân dung
                           (thiếu: ẩn)
   profile.banner          { src, alt?, caption?, focus? } ảnh ngang thật (thiết bị ngoài đồng, bo mạch)
                           cắt thành dải panorama dưới máy hiện sóng. Nên rộng ≥ 1600px.
                           (thiếu: dải ảnh ẩn, số đo hiện thành một câu dưới headline)
   profile.aboutTitle      Tiêu đề phần Giới thiệu                       (thiếu: dùng tên)
   profile.facts           [{ k, v }] bảng thông số trong phần giới thiệu
                           (thiếu: dùng location, availability, education[0])
   profile.availability    Hiện thành một dòng chữ ở phần Liên hệ.

   projects[].code         Mã thiết bị, ví dụ "SN-01"                    (thiếu: DEV-01, DEV-02…)
   projects[].cover        Ảnh thật của thiết bị hoặc nơi lắp đặt, tỉ lệ ngang 16:10
   projects[].coverAlt     Mô tả ảnh                                     (thiếu: "Ảnh thiết bị <tên>")
   projects[].coverFocus   Điểm giữ lại khi cắt ảnh, CSS object-position
   projects[].specs        [{ k, v }] bảng thông số kỹ thuật, tối đa 5 dòng (thiếu: dùng tags)

   skills[].pin            Tên chân ngắn cho nhóm kỹ năng, ví dụ "FW"     (thiếu: 3 chữ đầu của group)
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Mạc Văn Toàn · Kỹ sư nhúng / IoT",
    description: "Portfolio của Mạc Văn Toàn, kỹ sư nhúng và IoT: firmware tiết kiệm năng lượng, mạch in và kết nối không dây cho thiết bị chạy ngoài hiện trường."
  },

  profile: {
    name: "Mạc Văn Toàn",
    shortName: "Toàn",
    role: "Embedded / IoT Engineer",
    partNo: "MVT-01",
    headline: "Thiết bị IoT chạy bền nhiều năm bằng một viên pin.",
    headlineAccent: "nhiều năm",
    tagline: "Firmware, mạch in và kết nối không dây, từ bản mẫu đến sản xuất loạt.",
    bio: [
      "Mình là kỹ sư nhúng ở Đà Nẵng, sáu năm làm thiết bị đo đạc cho nông nghiệp, nhà máy và toà nhà.",
      "Mình đi trọn vòng: vẽ sơ đồ nguyên lý, đi dây mạch, viết firmware trên RTOS và đo dòng tiêu thụ đến từng micro-ampe.",
      "Việc mình thích nhất là thấy thiết bị lặng lẽ chạy ngoài đồng sau mùa mưa thứ hai."
    ],
    location: "Đà Nẵng",
    availability: "Nhận dự án tư vấn từ 02/2027",
    photo: "img/photo/toan-chan-dung.jpg",
    photoAlt: "Mạc Văn Toàn, đeo kính, áo polo xanh đậm, ngồi tựa bàn trong phòng lab, tay cầm một mô-đun nhỏ",
    photoCaption: "Phòng lab Mekong Sense, Đà Nẵng · 2026",
    photoFocus: "45% 30%",
    detail: { src: "img/photo/chi-tiet-han.jpg", alt: "Cận cảnh mũi hàn đang nhỏ một giọt thiếc, khói hàn bốc lên" },
    banner: {
      src: "img/photo/ruong-lua-dai.jpg",
      alt: "Cánh đồng lúa rộng có những dải nilon chắn quanh ruộng, một người đội nón lá đi trên bờ, rặng cây phía xa",
      caption: "Ruộng lúa nơi đặt lô trạm đo mặn SN-01 đầu tiên · mùa khô 2026",
      focus: "50% 60%"
    },
    aboutTitle: "Sáu năm làm thiết bị cho ruộng, xưởng và toà nhà.",
    facts: [
      { k: "Khu vực", v: "Đà Nẵng · làm việc từ xa" },
      { k: "Trạng thái", v: "Nhận dự án tư vấn từ 02/2027" },
      { k: "Học vấn", v: "Kỹ sư Điện tử – Viễn thông" },
      { k: "Ngôn ngữ", v: "Tiếng Việt, tiếng Anh kỹ thuật" }
    ]
  },

  stats: [
    { value: "12.000", label: "thiết bị mình thiết kế đang chạy ngoài hiện trường" },
    { value: "0,9 µA", label: "dòng ngủ của khoá LK-02, thấp nhất mình từng đo" }
  ],

  skills: [
    { group: "Firmware", pin: "FW", items: ["C / C++", "Zephyr RTOS"] },
    { group: "Kết nối", pin: "RF", items: ["LoRaWAN", "BLE 5"] },
    { group: "Phần cứng", pin: "HW", items: ["KiCad · PCB 4 lớp", "Thiết kế nguồn pin"] },
    { group: "Hệ thống", pin: "SYS", items: ["MQTT · OTA", "Python test rig"] }
  ],

  projects: [
    {
      title: "Trạm đo độ mặn LoRa",
      code: "SN-01",
      slug: "tram-do-man",
      category: "Nông nghiệp",
      year: "2026",
      role: "Thiết kế mạch & firmware",
      summary: "Trạm đo độ mặn chạy pin mặt trời, gửi số liệu về hợp tác xã mỗi 15 phút qua LoRaWAN.",
      result: { value: "18 tháng", label: "chưa cần thay pin" },
      specs: [
        { k: "MCU", v: "STM32WLE5" },
        { k: "Kết nối", v: "LoRaWAN AS923" },
        { k: "Nguồn", v: "Pin mặt trời + siêu tụ 5F" },
        { k: "Triển khai", v: "120 trạm ven sông" }
      ],
      tags: ["LoRaWAN", "Low power", "Solar"],
      cover: "img/photo/sn01-kenh-dong.jpg",
      coverAlt: "Mương nước bê tông chạy thẳng giữa cánh đồng lúa, núi đá vôi mờ sương phía xa",
      coverFocus: "50% 55%",
      link: "#"
    },
    {
      title: "Khoá cửa thông minh BLE",
      code: "LK-02",
      slug: "khoa-ble",
      category: "Nhà thông minh",
      year: "2025",
      role: "Firmware chính",
      summary: "Khoá cửa mở bằng điện thoại, hai pin CR123A dùng trọn một năm với 20 lần mở mỗi ngày.",
      result: { value: "0,9 µA", label: "dòng ngủ" },
      specs: [
        { k: "MCU", v: "nRF52840" },
        { k: "Kết nối", v: "BLE 5 · mã hoá AES-CCM" },
        { k: "Nguồn", v: "2 × CR123A" },
        { k: "Sản xuất", v: "8.000 bộ" }
      ],
      tags: ["BLE", "Zephyr", "Bảo mật"],
      cover: "img/photo/lk02-gan-chip.jpg",
      coverAlt: "Nhíp đặt một con chip đen lên bo mạch xanh nhỏ trên nền vải tối",
      link: "#"
    },
    {
      title: "Bộ điều khiển tưới 4 vùng",
      code: "IR-03",
      slug: "dieu-khien-tuoi",
      category: "Nông nghiệp",
      year: "2024",
      role: "Thiết kế trọn gói",
      summary: "Bộ điều khiển tưới nhỏ giọt cho nhà màng, tự bỏ lịch tưới khi cảm biến báo đất còn ẩm.",
      result: { value: "−32%", label: "nước tưới mỗi vụ" },
      specs: [
        { k: "MCU", v: "ESP32-C3" },
        { k: "Kết nối", v: "Wi-Fi · MQTT" },
        { k: "Ngõ ra", v: "4 rơ-le 10A" },
        { k: "Cập nhật", v: "OTA hai phân vùng" }
      ],
      tags: ["ESP32", "MQTT", "OTA"],
      cover: "img/photo/ir03-bom-ruong.jpg",
      coverAlt: "Máy bơm nhỏ trên bờ ruộng đang xả nước vào ruộng lúa non",
      link: "#"
    },
    {
      title: "Cảm biến rung máy CNC",
      code: "VB-04",
      slug: "cam-bien-rung",
      category: "Nhà máy",
      year: "2023",
      role: "Firmware & xử lý tín hiệu",
      summary: "Cảm biến gắn nam châm, tính phổ FFT ngay trên chip để báo trước lỗi vòng bi trục chính.",
      result: { value: "9 ngày", label: "cảnh báo sớm" },
      specs: [
        { k: "MCU", v: "STM32G474" },
        { k: "Cảm biến", v: "Gia tốc 3 trục ±8g" },
        { k: "Kết nối", v: "RS-485 · Modbus RTU" },
        { k: "Xử lý", v: "FFT 4096 điểm" }
      ],
      tags: ["DSP", "Modbus", "Bảo trì dự đoán"],
      cover: "img/photo/vb04-di-day.jpg",
      coverAlt: "Tay kỹ sư đi dây trong khung máy công nghiệp đầy bo mạch và cáp",
      link: "#"
    }
  ],

  experience: [
    {
      company: "Mekong Sense",
      role: "Kỹ sư nhúng chính",
      period: "03/2023 – nay",
      location: "Đà Nẵng",
      summary: "Dẫn nhóm 4 người làm trạm quan trắc nông nghiệp, từ bản mẫu đến lô 3.000 bộ."
    },
    {
      company: "Điện tử Hàn Giang",
      role: "Kỹ sư firmware",
      period: "06/2020 – 02/2023",
      location: "Đà Nẵng",
      summary: "Viết firmware BLE cho khoá cửa và thiết bị nhà thông minh, giảm dòng ngủ 6 lần."
    },
    {
      company: "VietLoop Robotics",
      role: "Kỹ sư phần cứng",
      period: "07/2018 – 05/2020",
      location: "Hà Nội",
      summary: "Thiết kế mạch điều khiển động cơ và bo cảm biến cho robot kho hàng."
    }
  ],

  education: [
    { school: "Trường Đại học Kỹ thuật Sông Hàn", degree: "Kỹ sư Điện tử – Viễn thông", period: "2013 – 2018" }
  ],

  testimonials: [
    {
      quote: "Toàn đo đến từng micro-ampe trước khi kết luận. Lô trạm đầu tiên chạy qua mùa lũ mà không phải về thay pin trạm nào.",
      name: "Lâm Thị Hạnh",
      role: "Giám đốc sản phẩm, Mekong Sense"
    },
    {
      quote: "Bàn giao rõ ràng: sơ đồ, BOM, firmware và cả bộ kiểm tra tự động cho xưởng. Nhà máy lắp được ngay tuần đầu.",
      name: "Đỗ Quang Huy",
      role: "Trưởng xưởng, Cơ khí Phú Lộc"
    }
  ],

  contact: {
    email: "toan.mac@example.com",
    phone: "0900 000 000",
    message: "Có một thiết bị cần chạy bền hơn? Gửi mình sơ đồ hoặc chỉ một ý tưởng.",
    links: [
      { label: "GitHub", url: "#", handle: "@toan-mvt" },
      { label: "Hackster", url: "#", handle: "toan.mvt" },
      { label: "LinkedIn", url: "#", handle: "in/mac-van-toan" }
    ]
  }
};
