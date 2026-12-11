/* =========================================================
   NỘI DUNG PORTFOLIO "Y2K STICKER": chỉ cần sửa file này.
   Toàn bộ là dữ liệu giả lập (nhân vật, trường, studio, quán đều hư cấu).

   Trường riêng của mẫu này (đều tuỳ chọn, thiếu thì mẫu tự dùng mặc định):
   - y2k.chips      3–5 nhãn ngắn có emoji dưới câu giới thiệu ở hero
                    (mặc định: lấy 4 kỹ năng đầu tiên trong skills)
   - y2k.hello      chữ trên sticker chào ở bảng sticker (mặc định "hi! mình là " + shortName)
   - y2k.marquee    các cụm chữ chạy trên dải sóng dưới hero
                    (mặc định: availability + các kỹ năng)
   - y2k.facts      2 thẻ nhỏ [{ label, value }] cạnh phần giới thiệu (không có thì ẩn)
   - y2k.stickers   sticker kéo thả trên nắp laptop ở hero:
                    [{ src, alt, x, y, w, r }]  x, y, w tính theo % bề rộng nắp, r là góc xoay (độ)
                    (mặc định: bộ 8 sticker chrome có sẵn trong img/stk-*.svg)
   - projects[].emoji   emoji đứng trước tên dự án (không có thì bỏ)
   Ảnh chân dung (profile.avatar) tự thành sticker tròn ở giữa nắp laptop
   và ba khung ảnh dán ở phần liên hệ.
   ========================================================= */
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Quách Bảo Anh · Portfolio thiết kế đồ hoạ",
    description: "Portfolio của Quách Bảo Anh, sinh viên năm 3 thiết kế đồ hoạ: nhận diện thương hiệu, poster chữ chrome và sticker minh hoạ."
  },

  y2k: {
    chips: ["🎀 Branding", "✦ Chữ chrome 3D", "🐱 Sticker", "🖨️ Poster in lụa"],
    hello: "hi! mình là Bảo Anh",
    marquee: ["Tìm thực tập hè 2027", "Branding", "Poster", "Sticker", "Chrome 3D", "Rất thích in lụa"],
    facts: [
      { label: "Mục tiêu 2027", value: "Thực tập branding ở một studio nhỏ" },
      { label: "Đang mê", value: "Chữ chrome & in lụa hai màu" }
    ],
    stickers: [
      { src: "img/stk-star.svg", alt: "Ngôi sao chrome", x: 1, y: 3, w: 25, r: -14 },
      { src: "img/stk-heart.svg", alt: "Trái tim hồng", x: 73, y: 2, w: 24, r: 12 },
      { src: "img/stk-pen.svg", alt: "Công cụ pen", x: 77, y: 34, w: 21, r: 8 },
      { src: "img/stk-butterfly.svg", alt: "Bướm xanh", x: 3, y: 41, w: 23, r: -8 },
      { src: "img/stk-cd.svg", alt: "Đĩa CD", x: 70, y: 64, w: 27, r: 0 },
      { src: "img/stk-smiley.svg", alt: "Mặt cười", x: 6, y: 72, w: 20, r: 10 },
      { src: "img/stk-phone.svg", alt: "Điện thoại nắp gập", x: 58, y: 2, w: 13, r: 16 },
      { src: "img/stk-sparkle.svg", alt: "Ánh sao", x: 28, y: 6, w: 11, r: 0 }
    ]
  },

  profile: {
    name: "Quách Bảo Anh",
    shortName: "Bảo Anh",
    role: "Sinh viên năm 3 · Thiết kế đồ hoạ",
    tagline: "Mình làm nhận diện thương hiệu, poster và sticker lấp lánh: rõ ràng trước, đáng yêu sau.",
    bio: [
      "Mình là Bảo Anh, sinh viên năm 3 ngành Thiết kế đồ hoạ, mê màu chrome, chữ tròn và mọi thứ dán được.",
      "Mình hay bắt đầu từ một bản phác tay xấu xí rồi mài dần thành hệ thống gọn gàng, dùng được thật.",
      "Hè 2027 mình đang tìm chỗ thực tập về branding hoặc motion."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Tìm thực tập branding · hè 2027",
    avatar: "img/avatar.svg",
    cv: "#"
  },

  stats: [
    { value: "14", label: "dự án đã hoàn thành" },
    { value: "120+", label: "sticker tự vẽ" },
    { value: "3", label: "giải thưởng sinh viên" },
    { value: "3.52", label: "GPA trên thang 4" }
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
      emoji: "🧋",
      slug: "may-hong",
      category: "Nhận diện thương hiệu",
      year: "2026",
      role: "Thiết kế chính khi thực tập",
      summary: "Bộ nhận diện cho quán trà sữa mới mở: logo đám mây mặt cười, ly, túi giấy và danh thiếp.",
      result: { value: "+40%", label: "đơn mang đi sau 1 tháng" },
      tags: ["Logo", "Bao bì"],
      steps: ["Moodboard Y2K", "Phác 30 logo", "Mockup bao bì", "In thử, chỉnh màu"],
      cover: "img/proj-mayhong.svg",
      link: "#"
    },
    {
      title: "Sóng 2K",
      emoji: "🎧",
      slug: "song-2k",
      category: "Poster & typography",
      year: "2025",
      role: "Thiết kế poster",
      summary: "Ba poster chữ chrome cho đêm nhạc của khoa, in khổ A2 và chạy bản động trên mạng xã hội.",
      result: { value: "600", label: "vé bán hết trong 3 ngày" },
      tags: ["Poster", "Chữ 3D"],
      steps: ["Chọn từ khoá “sóng”", "Dựng chữ chrome", "Lưới poster A2", "Bản động 6 giây"],
      cover: "img/proj-song2k.svg",
      link: "#"
    },
    {
      title: "Mèo Mập",
      emoji: "🐱",
      slug: "meo-map",
      category: "Minh hoạ sticker",
      year: "2026",
      role: "Minh hoạ tự do",
      summary: "24 sticker mèo béo cho một ứng dụng chat nhỏ, vẽ tay rồi tô màu phẳng, viền trắng.",
      result: { value: "18K", label: "lượt tải tuần đầu" },
      tags: ["Minh hoạ", "Sticker"],
      steps: ["Phác 40 biểu cảm", "Chọn 24 mẫu", "Tô màu, viền trắng", "Xuất bản động"],
      cover: "img/proj-meomap.svg",
      link: "#"
    },
    {
      title: "Chrome Type Lab",
      emoji: "✦",
      slug: "type-lab",
      category: "Thử nghiệm 3D",
      year: "2026",
      summary: "Tự học dựng chữ chrome trong Blender, mỗi tuần một chữ cái.",
      result: { value: "26", label: "chữ cái trong 26 tuần" },
      steps: ["Dựng khối", "Đánh đèn", "Xuất poster"],
      cover: "img/proj-typelab.svg",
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
