/*
  mediakit · data.js
  Toàn bộ nội dung của trang nằm ở đây (window.PORTFOLIO). Xem templates/SCHEMA.md.

  Trường riêng của mẫu "mediakit" (đều tuỳ chọn; thiếu thì phần đó tự ẩn hoặc dùng giá trị mặc định):
  - profile.handle:     tên kênh, ví dụ "@may.ngocmai". Thiếu thì logo chỉ hiện shortName.
  - profile.niche:      dòng nhỏ trên hero, ví dụ "Beauty & Lifestyle". Thiếu thì dùng profile.role.
  - profile.updated:    ngày cập nhật số liệu, hiện ở đầu trang và chân trang.
  - reach:              { value, label } con số lớn ở hero (chuỗi tự do: "1.284.000", "1,2M"…).
                        Thiếu value thì tự cộng followers của platforms[]; không có gì thì ẩn số.
  - reel:               clip giả chạy trong khung điện thoại ở hero.
                        { scenes: [{ src, sticker? }], caption?, sound?, likes?, comments?, saves?, shares? }
                        Thiếu scenes thì màn hình dùng profile.avatar; thiếu cả hai thì khung điện thoại ẩn.
  - brands[]:           tên các nhãn hàng đã hợp tác, chạy thành dải chữ dưới hero (≥ 3 mới hiện).
  - platforms[]:        { name, handle?, url?, icon?: "note" | "camera" | "play" | "chat",
                          followers, followersLabel?, avgViews?, engagement?, growth?: [số…], primary? }
                        growth = 4–8 số theo tháng để vẽ đường tăng trưởng nhỏ.
  - audience:           { gender?: [{ label, value }], age?: [{ label, value }],
                          cities?: [{ label, value }], note? }   (value là % dạng số)
  - projects[].brand, .views:  tên nhãn hàng và lượt xem hiện trên bìa clip hợp tác.
  - rates:              { packages: [{ name, price, unit?, items?: [], featured?, badge? }], note? }
                        Nút "Chọn gói" mở thư tới contact.email kèm tên gói.
  - contact.response:   câu ngắn về thời gian phản hồi, hiện cạnh email.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Mây · Tạ Ngọc Mai · Media kit",
    description: "Media kit của Mây (Tạ Ngọc Mai), nhà sáng tạo nội dung làm đẹp và đời sống trên TikTok, Instagram và YouTube."
  },

  profile: {
    name: "Tạ Ngọc Mai",
    shortName: "Mây",
    handle: "@may.ngocmai",
    role: "TikTok creator làm đẹp & lifestyle",
    niche: "Beauty & Lifestyle Creator",
    tagline: "Clip trang điểm 5 phút, review thật lòng và một chút đời thường dễ thương.",
    bio: [
      "Mình là Mây, 26 tuổi, từng trang điểm cô dâu ba năm trước khi quay clip đầu tiên vào năm 2021.",
      "Kênh dành cho các bạn nữ văn phòng: ít bước, giá dễ chịu, và luôn nói thật cả điểm chưa hay."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Nhận booking quý 1/2027",
    updated: "12/2026",
    avatar: "img/avatar.svg",
    cv: "#"
  },

  reach: { value: "1.284.000", label: "người theo dõi trên TikTok, Instagram và YouTube" },

  reel: {
    scenes: [
      { src: "img/clip-1.svg", sticker: "Makeup 5 phút đi học" },
      { src: "img/clip-2.svg", sticker: "Chỉ cần 3 món thôi nè" },
      { src: "img/clip-3.svg", sticker: "Xinh chưa nào?" }
    ],
    caption: "Sáng thứ Hai lười nhưng vẫn xinh #makeup5phut #mayreview",
    sound: "Nhạc nền gốc · Mây Ngọc Mai",
    likes: "248K",
    comments: "3.120",
    saves: "41K",
    shares: "9.870"
  },

  brands: ["Sen Hồng", "Mộc Lan Skin", "Gạo Sữa", "Nhà Bông", "Trà Lài Sớm", "Vải Mây", "Kem Mơ", "Lúa Studio"],

  stats: [
    { value: "8,6%", label: "tỉ lệ tương tác trung bình" },
    { value: "312K", label: "lượt xem trung bình mỗi clip" },
    { value: "46", label: "nhãn hàng đã hợp tác" },
    { value: "92%", label: "nhãn hàng quay lại đặt tiếp" }
  ],

  skills: [
    { group: "Chủ đề nội dung", items: ["Makeup 5 phút", "Skincare da dầu", "Review đồ bình dân", "Vlog cuối tuần", "Góc phòng nhỏ", "Livestream bán hàng"] }
  ],

  platforms: [
    { name: "TikTok", handle: "@may.ngocmai", url: "#", icon: "note", primary: true,
      followers: "986K", avgViews: "312K", engagement: "8,6%", growth: [420, 488, 560, 655, 760, 870, 986] },
    { name: "Instagram", handle: "@may.ngocmai", url: "#", icon: "camera",
      followers: "214K", avgViews: "48K", engagement: "5,1%", growth: [150, 162, 171, 183, 196, 205, 214] },
    { name: "YouTube", handle: "Mây Ngọc Mai", url: "#", icon: "play", followersLabel: "người đăng ký",
      followers: "84K", avgViews: "26K", engagement: "6,3%", growth: [38, 44, 52, 59, 68, 77, 84] }
  ],

  audience: {
    gender: [
      { label: "Nữ", value: 78 },
      { label: "Nam", value: 19 },
      { label: "Khác", value: 3 }
    ],
    age: [
      { label: "13–17", value: 9 },
      { label: "18–24", value: 46 },
      { label: "25–34", value: 33 },
      { label: "35–44", value: 9 },
      { label: "45+", value: 3 }
    ],
    cities: [
      { label: "TP. Hồ Chí Minh", value: 38 },
      { label: "Hà Nội", value: 27 },
      { label: "Đà Nẵng", value: 7 },
      { label: "Cần Thơ", value: 5 }
    ],
    note: "Nguồn: thống kê TikTok, 28 ngày gần nhất (11/2026)"
  },

  projects: [
    {
      title: "Thử 6 màu son tint dưới 3 kiểu ánh sáng",
      slug: "sen-hong", brand: "Sen Hồng", category: "TikTok · Review", year: "2026",
      summary: "Một clip so màu thật trên da ngăm, sáng và trung bình, kèm mã giảm giá riêng.",
      views: "2,4 tr", result: { value: "+41%", label: "doanh số tuần ra mắt" },
      cover: "img/cover-senhong.svg", link: "#"
    },
    {
      title: "30 ngày dùng serum rau má: nhật ký da thật",
      slug: "moc-lan", brand: "Mộc Lan Skin", category: "TikTok · Series 4 tập", year: "2026",
      summary: "Chụp da cùng một góc mỗi tuần, không chỉnh sửa, không filter.",
      views: "3,1 tr", result: { value: "12.800", label: "mã giảm giá đã dùng" },
      cover: "img/cover-moclan.svg", link: "#"
    },
    {
      title: "Kem chống nắng đi biển: thử nước và mồ hôi",
      slug: "gao-sua", brand: "Gạo Sữa", category: "Reels + TikTok", year: "2025",
      summary: "Bôi một bên mặt, bơi hai tiếng, rồi soi đèn UV ngay trên bãi biển.",
      views: "1,6 tr", result: { value: "×3,2", label: "lượt lưu so với trung bình kênh" },
      cover: "img/cover-gaosua.svg", link: "#"
    },
    {
      title: "Góc phòng 2 triệu đồng với nến thơm",
      slug: "nha-bong", brand: "Nhà Bông", category: "YouTube · Vlog", year: "2025",
      summary: "Biến góc phòng trọ 12 m² thành chỗ quay clip mỗi tối.",
      views: "640K", result: { value: "18%", label: "người xem bấm vào link mô tả" },
      cover: "img/cover-nhabong.svg", link: "#"
    },
    {
      title: "Một buổi sáng làm barista ở quầy trà",
      slug: "tra-lai", brand: "Trà Lài Sớm", category: "TikTok · Livestream", year: "2025",
      summary: "Hai giờ live pha trà sữa hoa lài, chốt đơn ngay trên giỏ hàng.",
      views: "920K", result: { value: "4.300", label: "ly bán trong 2 giờ live" },
      cover: "img/cover-tralai.svg", link: "#"
    }
  ],

  rates: {
    packages: [
      {
        name: "Clip đơn", price: "18 triệu", unit: "/ clip",
        items: ["1 video TikTok 30–60 giây", "Kịch bản do Mây viết, nhãn hàng duyệt 1 lần", "Ghim bình luận kèm link", "Dùng lại clip 30 ngày"]
      },
      {
        name: "Combo ra mắt", price: "45 triệu", unit: "/ chiến dịch", featured: true, badge: "Được chọn nhiều nhất",
        items: ["2 video TikTok và 1 Reels", "3 story có gắn link", "1 buổi livestream 30 phút", "Báo cáo số liệu sau 7 ngày"]
      },
      {
        name: "Đại sứ 3 tháng", price: "từ 120 triệu", unit: "/ 3 tháng",
        items: ["2 video mỗi tháng trên 3 nền tảng", "Độc quyền ngành hàng", "Có mặt tại sự kiện ra mắt", "Báo cáo hằng tháng"]
      }
    ],
    note: "Giá chưa gồm VAT. Quyền chạy quảng cáo từ clip: +30% mỗi tháng."
  },

  awards: [
    { title: "Gương mặt làm đẹp triển vọng", issuer: "Giải Nhà Sáng Tạo Trẻ", year: "2025" },
    { title: "Top 20 creator được lưu clip nhiều nhất", issuer: "Bảng xếp hạng Mùa Hè Xinh", year: "2024" }
  ],

  testimonials: [
    { quote: "Clip của Mây không giống quảng cáo, nên khách hỏi mua ngay trong phần bình luận.", name: "Lê Thu Hà", role: "Trưởng nhóm thương hiệu, Sen Hồng" },
    { quote: "Đúng hạn, báo cáo rõ ràng, và lần nào cũng có thêm một ý tưởng hay hơn brief.", name: "Võ Minh Khang", role: "Marketing Manager, Mộc Lan Skin" },
    { quote: "Buổi live với Mây là buổi bán chạy nhất năm của quán.", name: "Đặng Bảo Trân", role: "Chủ chuỗi Trà Lài Sớm" }
  ],

  contact: {
    email: "hoptac.may@example.com",
    phone: "0900 000 000",
    message: "Kể Mây nghe về sản phẩm của bạn, mình đọc hết từng brief.",
    response: "Phản hồi trong 24 giờ làm việc",
    links: [
      { label: "TikTok", url: "#", handle: "@may.ngocmai" },
      { label: "Instagram", url: "#", handle: "@may.ngocmai" },
      { label: "YouTube", url: "#", handle: "Mây Ngọc Mai" }
    ]
  }
};
