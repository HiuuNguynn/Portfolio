/*
  mediakit · data.js
  Toàn bộ nội dung của trang nằm ở đây (window.PORTFOLIO). Xem docs/SCHEMA.md.

  Ảnh trong img/photo/ là ảnh mẫu từ Unsplash (nguồn ghi ở img/photo/CREDITS.md).
  Khi làm cho khách, thay bằng ảnh thật của creator và ảnh sản phẩm của nhãn hàng, giữ nguyên đường dẫn hoặc sửa ở đây.

  Trường riêng của mẫu "mediakit" (đều tuỳ chọn; thiếu thì phần đó tự ẩn hoặc dùng giá trị mặc định):
  - profile.photo:        ảnh chân dung thật. Dùng trong khung điện thoại (nếu reel không có cảnh nào),
                          ở phần Giới thiệu và ở avatar tròn trên màn hình. Thiếu thì dùng profile.avatar,
                          thiếu cả hai thì hiện chữ cái đầu của tên.
  - profile.photoAlt:     mô tả ảnh chân dung cho trình đọc màn hình.
  - profile.photoCaption: chú thích dưới ảnh ở phần Giới thiệu, ví dụ "Mây ở Quận 3, 11/2026".
  - profile.highlight:    một cụm chữ nằm trong bio sẽ được gạch chân bằng nét vẽ tay (chỉ một cụm).
  - profile.handle:       tên kênh, ví dụ "@may.ngocmai". Thiếu thì logo chỉ hiện shortName.
  - profile.niche:        dòng mô tả cạnh tên ở hero, ví dụ "Beauty & Lifestyle Creator". Thiếu thì dùng profile.role.
  - profile.updated:      tháng cập nhật số liệu, hiện ở dòng đầu hero và chân trang.
  - profile.availability: một câu chữ thường ở phần Liên hệ (không phải huy hiệu).
  - reach:                { value, label } con số lớn ở hero (chuỗi tự do: "1.284.000", "1,2M"…).
                          Thiếu value thì tự cộng followers của platforms[]; không có gì thì ẩn số.
  - reel:                 ảnh tĩnh chạy trong khung điện thoại ở hero, như một clip TikTok.
                          { scenes: [{ src, alt?, position?, text? }], note?, caption?, sound?, likes?, comments?, saves?, shares? }
                          position = object-position CSS (ví dụ "50% 30%"); text = dòng chữ trên clip;
                          note = chú thích nhỏ dưới điện thoại.
                          Thiếu scenes thì dùng profile.photo; không có ảnh nào thì màn hình hiện chữ cái đầu.
  - stats[]:              { value, label }. Chỉ 2 mục đầu được dùng, viết thành một câu ở phần Giới thiệu.
  - brands[]:             tên các nhãn hàng đã hợp tác, chạy thành dải chữ dưới hero (≥ 3 mới hiện).
  - platforms[]:          { name, handle?, url?, icon?: "note" | "camera" | "play" | "chat",
                            followers, followersLabel?, avgViews?, engagement?, growth?: [số…], primary? }
                          growth = 4–8 số theo tháng để vẽ đường tăng trưởng nhỏ.
  - audience:             { gender?: [{ label, value }], age?: [{ label, value }],
                            cities?: [{ label, value }], note? }   (value là % dạng số)
  - projects[].brand, .views:   tên nhãn hàng và lượt xem của clip hợp tác.
  - projects[].coverAlt:        mô tả ảnh bìa; projects[].coverPosition: object-position CSS của ảnh bìa.
  - rates:                { packages: [{ name, price, unit?, items?: [], featured?, badge? }], note? }
                          Nút "Chọn gói" mở thư tới contact.email kèm tên gói.
  - contact.response:     câu ngắn về thời gian phản hồi, hiện cạnh email.
  - meta.photoCredit:     dòng ghi nguồn ảnh ở chân trang (xoá khi dùng ảnh của khách).
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Mây · Tạ Ngọc Mai · Media kit",
    description: "Media kit của Mây (Tạ Ngọc Mai), nhà sáng tạo nội dung làm đẹp và đời sống trên TikTok, Instagram và YouTube.",
    photoCredit: "Ảnh mẫu: Unsplash"
  },

  profile: {
    name: "Tạ Ngọc Mai",
    shortName: "Mây",
    handle: "@may.ngocmai",
    role: "TikTok creator làm đẹp & lifestyle",
    niche: "Beauty & Lifestyle Creator",
    tagline: "Mình quay makeup 5 phút cho con gái đi làm, review bằng tiền túi trước khi nhận booking, và nói thẳng cả chỗ chưa hay.",
    bio: [
      "Mình là Mây, 26 tuổi, trang điểm cô dâu ở Gò Vấp ba năm trước khi quay clip đầu tiên bằng điện thoại cũ vào tháng 3/2021.",
      "Kênh dành cho các bạn nữ văn phòng: ít bước, giá dễ chịu, và luôn nói thật cả điểm chưa hay. Mỗi sản phẩm mình dùng ít nhất hai tuần rồi mới lên clip."
    ],
    highlight: "luôn nói thật cả điểm chưa hay",
    location: "TP. Hồ Chí Minh",
    availability: "Quý 1/2027 còn trống 6 slot quay.",
    updated: "12/2026",
    photo: "img/photo/may-chan-dung.jpg",
    photoAlt: "Chân dung Mây: tóc dài, áo thun hồng, nhìn thẳng vào ống kính trước một vách lá xanh",
    photoCaption: "Mây, Quận 3, Sài Gòn · 11/2026",
    cv: "#"
  },

  reach: { value: "1.284.000", label: "người theo dõi Mây trên TikTok, Instagram và YouTube" },

  reel: {
    scenes: [
      { src: "img/photo/may-chan-dung.jpg", position: "50% 40%", text: "Makeup 5 phút đi làm",
        alt: "Khung hình clip TikTok: Mây mặc áo hồng, nhìn thẳng ống kính trước vách lá xanh" },
      { src: "img/photo/cutaway-serum.jpg", position: "46% 50%", text: "Một lớp serum, đợi 30 giây",
        alt: "Cận cảnh hai giọt serum trong suốt chồng lên nhau trên nền màu kem" }
    ],
    note: "Khung hình từ clip “Makeup 5 phút đi làm”, đăng 14/11/2026",
    caption: "Sáng thứ Hai lười nhưng vẫn xinh #makeup5phut #mayreview",
    sound: "Nhạc nền gốc · Mây Ngọc Mai",
    likes: "248K",
    comments: "3.120",
    saves: "41K",
    shares: "9.870"
  },

  brands: ["Sen Hồng", "Mộc Lan Skin", "Gạo Sữa", "Nhà Bông", "Kem Mơ", "Trà Lài Sớm", "Vải Mây", "Lúa Studio"],

  stats: [
    { value: "312K", label: "lượt xem trung bình mỗi clip" },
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
      cover: "img/photo/cover-son-tint.jpg", coverPosition: "50% 40%",
      coverAlt: "Bàn trang điểm nhìn từ trên xuống: bát hoa khô màu hồng, hũ phấn, cọ và thìa đong trên nền cam",
      link: "#"
    },
    {
      title: "30 ngày dùng serum rau má: nhật ký da thật",
      slug: "moc-lan", brand: "Mộc Lan Skin", category: "TikTok · Series 4 tập", year: "2026",
      summary: "Chụp da cùng một góc mỗi tuần, không chỉnh sửa, không filter.",
      views: "3,1 tr", result: { value: "12.800", label: "mã giảm giá đã dùng" },
      cover: "img/photo/cover-serum-rau-ma.jpg", coverPosition: "62% 50%",
      coverAlt: "Ba giọt serum và kem trên đĩa thuỷ tinh, cạnh những chiếc lá xanh bóng",
      link: "#"
    },
    {
      title: "Kem dưỡng gạo sữa: bôi nửa mặt suốt 14 ngày",
      slug: "gao-sua", brand: "Gạo Sữa", category: "Reels + TikTok", year: "2025",
      summary: "Nửa mặt bôi, nửa mặt không, chụp dưới cùng một ô cửa sổ lúc 7 giờ sáng.",
      views: "1,6 tr", result: { value: "×3,2", label: "lượt lưu so với trung bình kênh" },
      cover: "img/photo/cover-kem-duong.jpg", coverPosition: "40% 50%",
      coverAlt: "Hũ kem dưỡng mở nắp và lọ serum nhỏ trên mặt đá cẩm thạch, bên cành bạch đàn",
      link: "#"
    },
    {
      title: "Gel tắm hoa bưởi: một tuần dùng cho cả nhà",
      slug: "nha-bong", brand: "Nhà Bông", category: "YouTube · Vlog", year: "2025",
      summary: "Quay trong phòng tắm 4 m² của nhà trọ, thử cho cả mẹ và em trai.",
      views: "640K", result: { value: "18%", label: "người xem bấm vào link mô tả" },
      cover: "img/photo/cover-gel-tam.jpg", coverPosition: "8% 50%",
      coverAlt: "Gel trong, kem trắng và dầu vàng trên ba đĩa thuỷ tinh tròn, một chiếc lá nhỏ",
      link: "#"
    },
    {
      title: "Hai giờ livestream dầu tẩy trang cho da dầu",
      slug: "kem-mo", brand: "Kem Mơ", category: "TikTok · Livestream", year: "2025",
      summary: "Tẩy trang thật trên mặt ngay trên sóng, chốt đơn từ giỏ hàng.",
      views: "920K", result: { value: "4.300", label: "chai bán trong 2 giờ live" },
      cover: "img/photo/cover-dau-tay-trang.jpg", coverPosition: "50% 50%",
      coverAlt: "Ba giọt dầu màu mật ong trên đĩa thuỷ tinh, nền màu kem",
      link: "#"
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
    { quote: "Buổi live với Mây là buổi bán chạy nhất năm của Kem Mơ, kho phải đóng thêm hàng lúc nửa đêm.", name: "Đặng Bảo Trân", role: "Nhà sáng lập Kem Mơ" }
  ],

  contact: {
    email: "hoptac.may@example.com",
    phone: "0900 000 000",
    message: "Kể Mây nghe về sản phẩm của bạn. Mình đọc hết từng brief và trả lời cả khi chưa nhận được.",
    response: "Phản hồi trong 24 giờ làm việc",
    links: [
      { label: "TikTok", url: "#", handle: "@may.ngocmai" },
      { label: "Instagram", url: "#", handle: "@may.ngocmai" },
      { label: "YouTube", url: "#", handle: "Mây Ngọc Mai" }
    ]
  }
};
