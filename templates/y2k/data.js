/* =========================================================
   NỘI DUNG PORTFOLIO "Y2K STICKER": chỉ cần sửa file này.
   Toàn bộ là dữ liệu giả lập (nhân vật, trường, studio, quán đều hư cấu).

   Ảnh trong img/photo/ là ảnh demo từ Unsplash (xem img/photo/CREDITS.md).
   Khi dùng thật, thay bằng ảnh của chính khách hàng. Các trường ảnh (đều tuỳ chọn):
   - profile.photo      chân dung thật, thành khung đầu của dải ảnh photo booth dán trên nắp laptop.
                        Nên dọc 4:5, mặt ở nửa trên. Thiếu thì dùng profile.avatar, thiếu nữa thì hiện chữ cái đầu.
   - profile.photoAlt   mô tả chân dung cho trình đọc màn hình (thiếu: "Chân dung " + tên)
   - projects[].cover   ảnh dự án, khung ngang 4:3.  projects[].coverAlt: mô tả ảnh.

   Trường riêng của mẫu này (đều tuỳ chọn, thiếu thì mẫu tự dùng mặc định):
   - y2k.booth      thêm 1–2 khung cho dải photo booth: [{ src, alt }], ảnh ngang 4:3.
                    Thiếu thì lặp lại profile.photo với ba kiểu cắt khác nhau.
   - y2k.snap       một tấm ảnh in lấy liền dán trên nắp laptop: { src, alt, caption }, ảnh vuông.
   - y2k.desk       tối đa 3 ảnh bàn làm việc cho dải ảnh ở thiệp liên hệ: [{ src, alt }], ngang 4:3.
                    Thiếu thì dùng ảnh bìa dự án.
   - y2k.hello      chữ trên sticker chữ ở nắp laptop (mặc định: shortName)
   - y2k.marquee    các cụm chữ chạy trên dải sóng dưới hero (mặc định: availability + các kỹ năng)
   - y2k.facts      2 thẻ nhỏ [{ label, value }] trong tấm sticker sheet (không có thì ẩn)
   - y2k.stickers   sticker kéo thả (thiết kế của chính bạn) trên nắp laptop:
                    [{ src, alt, x, y, w, r }]  x, w tính theo % bề rộng nắp, y theo % chiều cao, r là góc xoay (độ)
                    (mặc định: bộ 7 sticker chrome có sẵn trong img/stk-*.svg)
   stats: chỉ 2 con số đầu được dùng, viết thành một câu ở phần giới thiệu, nên ghi nhãn có bối cảnh.
   ========================================================= */
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Quách Bảo Anh · Portfolio thiết kế đồ hoạ",
    description: "Portfolio của Quách Bảo Anh, sinh viên năm 3 thiết kế đồ hoạ: nhận diện thương hiệu, poster chữ chrome và sticker minh hoạ."
  },

  y2k: {
    hello: "rõ trước, xinh sau",
    marquee: ["Tìm thực tập hè 2027", "Branding", "Poster", "Sticker", "Chrome 3D", "Rất thích in lụa"],
    facts: [
      { label: "Mục tiêu 2027", value: "Thực tập branding ở một studio nhỏ" },
      { label: "Đang mê", value: "Chữ chrome & in lụa hai màu" }
    ],
    booth: [
      { src: "img/photo/ba-booth-2.jpg", alt: "Bảo Anh đeo tai nghe, cầm bút dạ tô màu bản phác" },
      { src: "img/photo/ba-booth-3.jpg", alt: "Bảo Anh phác tay bên cạnh laptop đang mở file thiết kế" }
    ],
    snap: { src: "img/photo/desk-snap.jpg", alt: "Góc bàn nhìn từ trên xuống: bát bi thuỷ tinh xanh, chậu xương rồng nhỏ, giấy note bảy màu", caption: "góc bàn, 11/2026" },
    desk: [
      { src: "img/photo/desk-sketch.jpg", alt: "Tay phác bằng bút chì trên giấy vẽ" },
      { src: "img/photo/desk-pens.jpg", alt: "Hai xô hồng đựng đầy bút dạ và kéo" },
      { src: "img/photo/desk-notes.jpg", alt: "Giấy note, kính râm vàng và bút gel trên bàn trắng" }
    ],
    stickers: [
      { src: "img/stk-star.svg", alt: "Ngôi sao chrome", x: 2, y: 4, w: 22, r: -14 },
      { src: "img/stk-heart.svg", alt: "Trái tim hồng", x: 77, y: 3, w: 21, r: 12 },
      { src: "img/stk-phone.svg", alt: "Điện thoại nắp gập", x: 61, y: 4, w: 12, r: 16 },
      { src: "img/stk-pen.svg", alt: "Công cụ pen", x: 80, y: 37, w: 18, r: 8 },
      { src: "img/stk-butterfly.svg", alt: "Bướm xanh", x: 3, y: 40, w: 21, r: -8 },
      { src: "img/stk-cd.svg", alt: "Đĩa CD", x: 73, y: 67, w: 24, r: 0 },
      { src: "img/stk-smiley.svg", alt: "Mặt cười", x: 6, y: 73, w: 18, r: 10 }
    ]
  },

  profile: {
    name: "Quách Bảo Anh",
    shortName: "Bảo Anh",
    role: "Sinh viên năm 3 · Thiết kế đồ hoạ",
    tagline: "Mình làm nhận diện thương hiệu, poster và sticker lấp lánh: rõ ràng trước, đáng yêu sau.",
    bio: [
      "Năm 3 Thiết kế đồ hoạ ở Phương Nam. Mình mê màu chrome, chữ tròn và mọi thứ dán được lên nắp laptop.",
      "Mình hay bắt đầu từ một bản phác tay xấu xí rồi mài dần thành hệ thống gọn gàng, dùng được thật.",
      "Hè 2027 mình đang tìm chỗ thực tập về branding hoặc motion."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Tìm thực tập branding · hè 2027",
    photo: "img/photo/ba-portrait.jpg",
    photoAlt: "Quách Bảo Anh đeo tai nghe, kính cận, áo hồng, đang tô bản phác bằng bút dạ",
    cv: "#"
  },

  stats: [
    { value: "14", label: "dự án hoàn thành trong ba năm học" },
    { value: "120", label: "sticker tự vẽ từ năm 2024" }
  ],

  skills: [
    { group: "Thiết kế", items: ["Nhận diện thương hiệu", "Poster & typography", "Minh hoạ sticker"] },
    { group: "Công cụ", items: ["Illustrator", "Figma", "Blender", "After Effects"] }
  ],

  experience: [
    {
      company: "Studio Bong Bóng",
      role: "Thực tập sinh thiết kế",
      period: "06 – 08/2026",
      location: "Quận 3, TP.HCM",
      summary: "Làm cùng team branding cho hai quán F&B nhỏ, từ moodboard, logo phác đến bao bì in thử.",
      highlights: ["Phác 30 phương án logo", "Tự canh màu file in"],
      tags: ["Branding", "Bao bì"]
    },
    {
      company: "Tự do",
      role: "Họa sĩ minh hoạ sticker",
      period: "2025 – nay",
      summary: "Vẽ bộ sticker, thiệp và banner cho các shop handmade và quán cà phê quen.",
      tags: ["Minh hoạ"]
    },
    {
      company: "Xưởng In Lụa Nhỏ",
      role: "Cộng tác viên thiết kế áo",
      period: "09 – 12/2024",
      location: "Bình Thạnh, TP.HCM",
      summary: "Thiết kế 12 mẫu áo in lụa hai màu và học cách tách lớp màu cho khuôn in.",
      tags: ["In lụa"]
    }
  ],

  activities: [
    {
      org: "CLB Thiết kế Sắc Màu",
      role: "Trưởng ban truyền thông",
      period: "09/2024 – nay",
      highlights: ["Dẫn 8 bạn làm ấn phẩm cho 5 sự kiện mỗi năm"]
    }
  ],

  education: [
    {
      school: "Đại học Mỹ thuật & Thiết kế Phương Nam",
      degree: "Cử nhân Thiết kế đồ hoạ (năm 3)",
      period: "2024 – 2028",
      note: "GPA 3.52/4.0"
    }
  ],

  awards: [
    { title: "Giải Nhì poster “Phố Xanh”", issuer: "Cuộc thi thiết kế sinh viên thành phố", year: "2025" },
    { title: "Top 10 Type Jam 48 giờ", issuer: "Cộng đồng chữ Đa Kao", year: "2026" },
    { title: "Học bổng khuyến khích học tập", issuer: "Khoa Thiết kế", year: "2025" }
  ],

  projects: [
    {
      title: "Trà sữa Mây Hồng",
      slug: "may-hong",
      category: "Nhận diện thương hiệu",
      year: "2026",
      role: "Thiết kế chính khi thực tập",
      summary: "Bộ nhận diện cho quán trà sữa mới mở: logo đám mây mặt cười, ly, túi giấy và danh thiếp.",
      result: { value: "+40%", label: "đơn mang đi sau 1 tháng" },
      tags: ["Logo", "Bao bì"],
      steps: ["Moodboard Y2K", "Phác 30 logo", "Mockup bao bì", "In thử, chỉnh màu"],
      cover: "img/photo/p-may-hong.jpg",
      coverAlt: "Mẫu bao bì, khay màu và bản phác trên bàn studio",
      link: "#"
    },
    {
      title: "Sóng 2K",
      slug: "song-2k",
      category: "Poster & typography",
      year: "2025",
      role: "Thiết kế poster",
      summary: "Ba poster chữ chrome cho đêm nhạc của khoa, in khổ A2 và chạy bản động trên mạng xã hội.",
      result: { value: "600", label: "vé bán hết trong 3 ngày" },
      tags: ["Poster", "Chữ 3D"],
      steps: ["Chọn từ khoá “sóng”", "Dựng chữ chrome", "Lưới poster A2", "Bản động 6 giây"],
      cover: "img/photo/p-song-2k.jpg",
      coverAlt: "Bàn làm việc nhiều màu, màn hình đang mở dải chuyển màu cam xanh",
      link: "#"
    },
    {
      title: "Mèo Mập",
      slug: "meo-map",
      category: "Minh hoạ sticker",
      year: "2026",
      role: "Minh hoạ tự do",
      summary: "24 sticker mèo béo cho một ứng dụng chat nhỏ, vẽ tay rồi tô màu phẳng, viền trắng.",
      result: { value: "18K", label: "lượt tải tuần đầu" },
      tags: ["Minh hoạ", "Sticker"],
      steps: ["Phác 40 biểu cảm", "Chọn 24 mẫu", "Tô màu, viền trắng", "Xuất bản động"],
      cover: "img/photo/p-meo-map.jpg",
      coverAlt: "Sticker mặt cười “Hello!” dán trên laptop đặt trên bàn gỗ",
      link: "#"
    },
    {
      title: "Chrome Type Lab",
      slug: "type-lab",
      category: "Thử nghiệm 3D",
      year: "2026",
      summary: "Tự học dựng chữ chrome trong Blender, mỗi tuần một chữ cái.",
      result: { value: "26", label: "chữ cái trong 26 tuần" },
      steps: ["Dựng khối", "Đánh đèn", "Xuất poster"],
      cover: "img/photo/p-type-lab.jpg",
      coverAlt: "Hai màn hình nền hồng tím trên bàn làm việc",
      link: "#"
    }
  ],

  testimonials: [
    {
      quote: "Bảo Anh hỏi rất kỹ trước khi vẽ nên bản đầu đã gần đúng ý. Cái ly giờ là thứ khách chụp nhiều nhất.",
      name: "Chị Lưu Hồng Nhung",
      role: "Chủ quán Trà sữa Mây Hồng"
    },
    {
      quote: "Hiếm thấy sinh viên chịu mài chi tiết: canh chữ, kiểm màu in, còn ghi chú file gọn cho người sau.",
      name: "Anh Tạ Minh Triết",
      role: "Art director, Studio Bong Bóng"
    },
    {
      quote: "Poster của em làm nhanh mà vẫn có ý tưởng riêng, cả lớp hay gọi đùa là “người giữ màu”.",
      name: "Thầy Mai Đức Phong",
      role: "Giảng viên Typography"
    }
  ],

  contact: {
    email: "baoanh.design@example.com",
    phone: "0900 000 000",
    message: "Có brief vui hay chỗ thực tập đang mở? Nhắn mình nha, mình trả lời trong 24 giờ.",
    links: [
      { label: "Behance", url: "#", handle: "@baoanh.y2k" },
      { label: "Instagram", url: "#", handle: "@baoanh.sticker" },
      { label: "TikTok", url: "#", handle: "@baoanh.ve" }
    ]
  }
};
