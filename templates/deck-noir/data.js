/* =========================================================
   deck-noir · data.js
   Toàn bộ nội dung nằm ở đây. index.html chỉ đọc window.PORTFOLIO.
   Nhân vật demo là hư cấu. Ảnh demo là ảnh thật từ Unsplash (xem img/photo/CREDITS.md);
   ảnh của khách thay vào cùng chỗ. Mẫu hiển thị MỌI ảnh ở dạng đen trắng bằng CSS,
   nên ảnh màu của khách cũng tự ăn theo tông của mẫu.

   Trường RIÊNG của mẫu deck-noir (đều không bắt buộc, thiếu thì mẫu tự ẩn hoặc dùng giá trị thay thế):
   profile.photo       ảnh người tách nền chính (PNG nền trong suốt). Dự phòng: profile.avatar.
                       Thiếu cả hai thì slide bìa chỉ còn chữ khổng lồ, không có hình người.
   profile.coverWord   chữ khổng lồ ở slide bìa. Thiếu: "PORTFOLIO".
   profile.poses       ảnh tách nền (PNG trong suốt, cùng một người, cùng bộ đồ) cho từng slide:
                       { cover, intro, about, education, experience, contact }.
                       Thiếu ảnh nào thì dùng profile.photo, rồi profile.avatar.
   profile.poseAlt     mô tả ảnh (alt) cho từng ảnh tách nền, cùng khoá với poses.
   profile.stills      ảnh khung đen trắng thay cho hình người ở slide Học vấn và Kinh nghiệm:
                       { education: { src, alt, caption }, experience: { src, alt, caption } }.
                       Có still thì slide đó hiện ảnh khung; không có thì dùng ảnh tách nền như trên.
   profile.intro       câu mở đầu ở slide Giới thiệu (≤ 12 chữ). Thiếu: dùng tagline.
   profile.since       năm bắt đầu làm nghề, in ở góc slide bìa. Thiếu: ẩn.
   stats               tối đa 2 con số, mỗi số kèm ngữ cảnh trong label (in trên bảng clapper).
   skills[].note       một dòng mô tả ngắn dưới tên nhóm kỹ năng. Thiếu: ẩn.
   skills[].image / imageAlt / caption
                       ảnh trong khung ngắm REC ở slide Kỹ năng (lấy của nhóm đầu tiên có ảnh).
                       Thiếu: ảnh cover của dự án thứ hai.
   projects[].coverAlt mô tả ảnh cover. Thiếu: tên dự án.
   projects[].featured true để chọn dự án hiện ở slide Dự án tiêu biểu. Thiếu: dự án đầu tiên.
   projects[].word     chữ khổng lồ của slide Dự án tiêu biểu (≤ 9 ký tự). Thiếu: "DỰ ÁN 01".
   projects[].highlights  tối đa 3 gạch đầu dòng cho dự án tiêu biểu. Thiếu: dùng steps.
   contact.website     { label, url } cho ô Website ở slide Liên hệ. Thiếu: ẩn ô này.
   ========================================================= */
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Lâm Tuấn Kiệt · Stylist & Videographer",
    description: "Portfolio của Lâm Tuấn Kiệt, stylist streetwear và videographer tại Sài Gòn: lookbook thương hiệu, MV âm nhạc và chiến dịch cho một hãng ván trượt."
  },

  profile: {
    name: "Lâm Tuấn Kiệt",
    shortName: "Kiệt",
    role: "Stylist streetwear & videographer",
    coverWord: "PORTFOLIO",
    since: "2022",
    intro: "Mình phối đồ, rồi tự quay luôn bộ đồ đó.",
    tagline: "Bốn năm phối đồ đường phố và cầm máy cho lookbook, MV và một hãng ván trượt ở Sài Gòn.",
    bio: [
      "Mình lớn lên ở Quận 4, học thiết kế thời trang và mê dựng phim từ hồi quay bạn bè trượt ván ở công viên Lê Văn Tám.",
      "Mình làm theo kiểu một người hai việc: tự chọn đồ, tự canh ánh sáng và tự quay, nên bộ đồ trong khung hình luôn đúng như lúc phối.",
      "Mình thích ảnh đen trắng, phông đen và những chuyển động thật chậm."
    ],
    location: "Quận 4, TP. Hồ Chí Minh",
    availability: "Nhận dự án lookbook và MV từ tháng 02/2027",
    photo: "img/photo/fig-lean.png",
    poses: {
      cover: "img/photo/fig-lean.png",
      intro: "img/photo/fig-stool.png",
      about: "img/photo/fig-shoes.png",
      contact: "img/photo/fig-lean.png"
    },
    poseAlt: {
      cover: "Lâm Tuấn Kiệt mặc bộ suit xám, một tay đút túi, tay kia tì lên chiếc ghế gỗ cao",
      intro: "Lâm Tuấn Kiệt ngồi vắt chân trên ghế gỗ cao, ngước nhìn lên",
      about: "Lâm Tuấn Kiệt ngồi xếp bằng trên sàn, chỉnh đôi giày da đặt trên bục gỗ",
      contact: "Lâm Tuấn Kiệt trong bộ suit xám, tì tay lên chiếc ghế gỗ cao"
    },
    stills: {
      education: { src: "img/photo/study-pattern.jpg", alt: "Thước dây cuộn trên tấm rập giấy vẽ bút chì", caption: "Rập đồ án Phố Đêm, 2022" },
      experience: { src: "img/photo/set-camera.jpg", alt: "Máy quay điện ảnh gắn ống kính cine trên chân máy trong phim trường", caption: "Bộ máy quay MV, Quận 4, 2024" }
    }
  },

  stats: [
    { value: "38", label: "bộ lookbook đã phối và quay từ 2022" },
    { value: "2,4tr", label: "lượt xem MV Đèn Đường sau 3 tháng" }
  ],

  education: [
    { school: "Đại học Văn Lang", degree: "Cử nhân Thiết kế thời trang", period: "2018 – 2022", note: "Đồ án tốt nghiệp: bộ sưu tập Phố Đêm, 8 look unisex" },
    { school: "Saigon Film Lab", degree: "Khoá quay và dựng MV", period: "2021", note: "Chứng chỉ chỉnh màu DaVinci Resolve" },
    { school: "Workshop Styling biên tập", degree: "Lớp 6 tuần với stylist tạp chí", period: "2020" }
  ],

  skills: [
    { group: "Styling", note: "Phối từ concept tới từng đôi tất", items: ["Lookbook theo mùa", "Phối layer oversize", "Tìm đồ vintage", "Styling biên tập"] },
    { group: "Quay & chụp", note: "Một người, một máy, phông đen", image: "img/photo/set-crew.jpg", imageAlt: "Bóng đen của đoàn quay quanh máy quay trên chân máy, nền trời lúc rạng sáng", caption: "Ca quay rạng sáng, Cần Giờ, 2025", items: ["Sony FX3", "Gimbal Ronin", "Ảnh phim 35mm", "Ánh sáng cứng"] },
    { group: "Hậu kỳ", note: "Dựng nhịp theo beat", items: ["DaVinci Resolve", "Premiere Pro", "Lightroom", "Chỉnh màu đen trắng"] }
  ],

  experience: [
    {
      company: "Dốc Studio", role: "Stylist chính", period: "03/2024 – nay", location: "TP. HCM",
      summary: "Thương hiệu streetwear nội địa, mỗi năm bốn bộ sưu tập.",
      highlights: ["Lên concept và phối 9 bộ lookbook theo mùa", "Rút thời gian thay look còn 4 phút nhờ giá treo đánh số"]
    },
    {
      company: "Kẹt Xe Records", role: "Videographer MV", period: "06/2023 – 02/2024", location: "TP. HCM",
      summary: "Hãng thu âm độc lập cho rap và indie.",
      highlights: ["Quay và dựng 9 MV, 3 MV vượt một triệu lượt xem", "Tự phụ trách styling cho nghệ sĩ trong 6 MV"]
    },
    {
      company: "Ván Gỗ Skate Co.", role: "Quay phim & nội dung", period: "2022 – 2023", location: "TP. HCM",
      summary: "Hãng ván trượt và quần áo trượt ván.",
      highlights: ["Quay series Lăn Bánh 12 tập ở các công viên Sài Gòn", "Chụp catalog ván và áo cho hai mùa"]
    }
  ],

  projects: [
    {
      title: "Giá Treo SS27", slug: "gia-treo-ss27", category: "Lookbook", year: "2026", role: "Stylist & quay phim",
      featured: true, word: "LOOKBOOK",
      summary: "Cả bộ sưu tập treo trên một giá inox, quay bằng một cú máy trượt dọc từ look 01 tới look 16.",
      result: { value: "+62%", label: "doanh số tuần mở bán so với mùa trước" },
      highlights: [
        "16 look, một ngày chụp, một phông đen và một giá treo đánh số",
        "Video giá treo 30 giây đạt 1,2 triệu lượt xem trên TikTok",
        "Ảnh từng look được cắt thẳng từ video, không chụp lại"
      ],
      tags: ["Lookbook", "Đen trắng", "Một cú máy"],
      cover: "img/photo/proj-rack.jpg", coverAlt: "Giá treo inox với một hàng áo khoác đen và sơ mi trắng",
      images: ["img/photo/proj-rack.jpg", "img/photo/proj-mono.jpg"], link: "#"
    },
    {
      title: "Đèn Đường", slug: "den-duong", category: "MV âm nhạc", year: "2025", role: "Đạo diễn hình ảnh",
      summary: "MV rap quay trong một đêm dưới đèn đường Quận 4, toàn bộ bằng ánh sáng có sẵn.",
      result: { value: "2,4tr", label: "lượt xem sau 3 tháng" },
      cover: "img/photo/proj-den-duong.jpg", coverAlt: "Đại lộ Sài Gòn về đêm dưới hàng đèn đường, xa xa là các toà tháp", link: "#"
    },
    {
      title: "Lăn Bánh", slug: "lan-banh", category: "Chiến dịch ván trượt", year: "2023", role: "Quay phim",
      summary: "Series 12 tập theo chân các bạn trượt ván ở công viên Sài Gòn, quay bằng ống mắt cá.",
      cover: "img/photo/proj-lan-banh.jpg", coverAlt: "Một bạn trẻ đeo ba lô trượt ván qua con hẻm tường gạch", link: "#"
    },
    {
      title: "Mono Capsule", slug: "mono-capsule", category: "Lookbook", year: "2025", role: "Stylist",
      summary: "Bộ capsule 10 món chỉ đen, trắng và xám cho một cửa hàng đồ cũ.",
      cover: "img/photo/proj-mono.jpg", coverAlt: "Người mẫu mặc blazer kẻ và quần âu đen, ảnh đen trắng", link: "#"
    }
  ],

  contact: {
    email: "kiet.lam@example.com",
    phone: "0900 000 000",
    message: "Bạn có một bộ sưu tập hay một bài hát cần hình ảnh? Gửi mình vài dòng nhé.",
    website: { label: "lamtuankiet.example.com", url: "#" },
    links: [
      { label: "Instagram", url: "#", handle: "@kiet.noir" },
      { label: "TikTok", url: "#", handle: "@kiet.noir" },
      { label: "Vimeo", url: "#", handle: "vimeo.com/kietnoir" }
    ]
  }
};
