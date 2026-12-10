/*
  clay · data.js
  Toàn bộ nội dung của trang nằm ở đây (window.PORTFOLIO). Xem docs/SCHEMA.md.

  Ảnh trong img/photo/ chỉ là ảnh mẫu (nguồn ở img/photo/CREDITS.md). Khách hàng thay bằng ảnh của chính mình.

  Trường riêng của mẫu "clay" (đều tuỳ chọn, thiếu thì tự ẩn hoặc dùng mặc định):
  - profile.photo:        ảnh chân dung thật (dọc 4:5). Thiếu thì dùng profile.avatar, thiếu nữa thì hiện chữ cái đầu.
  - profile.photoAlt:     mô tả ảnh chân dung.
  - profile.photoCaption: chú thích nhỏ dưới ảnh chân dung.
  - profile.processPhoto: { src, alt, caption } ảnh lúc làm việc (ngang 3:2), đặt cạnh tên ở hero.
  - profile.deskPhoto:    { src, alt, caption } ảnh bàn làm việc, ở phần Giới thiệu.
  - profile.tagline:      bọc *chữ* để nặn nó thành một dải đất sét màu đào.
  - stats[]:              chỉ 2 mục đầu được dùng, viết thành câu có ngữ cảnh ở phần Giới thiệu.
  - clients[]:            tên khách hàng (chuỗi), hiện thành một dòng ở phần Giới thiệu.
  - services[]:           { title, text, meta? } tối đa 3 dịch vụ; meta là thời gian gợi ý, ví dụ "từ 2 tuần".
  - projects[].client:    tên khách hàng hiện trên thẻ dự án.
  - projects[].tone:      "peach" | "mint" | "violet", màu nền khung bìa. Thiếu thì tự xoay vòng.
  - projects[].format:    định dạng giao, ví dụ "24 tư thế · file GLB".
  - projects[].coverAlt:  mô tả ảnh bìa (mặc định: "Render 3D: " + tên dự án).
  - contact.photo:        { src, alt, caption } ảnh nhỏ ở phần Liên hệ.
  - profile.availability: hiện thành một dòng chữ thường ở phần Liên hệ.
  Ảnh bìa dự án nên là 4:3 (800×600), chủ thể nằm giữa, vì thẻ có thể cắt bớt trên dưới.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Tô Hải Nam · 3D artist & motion designer",
    description: "Tô Hải Nam nặn nhân vật 3D, linh vật và chuyển động mềm như đất sét cho các thương hiệu Việt."
  },

  profile: {
    name: "Tô Hải Nam",
    shortName: "Hải Nam",
    role: "3D artist · Motion designer",
    tagline: "Tôi nặn nhân vật 3D *mềm như đất sét* cho các thương hiệu Việt.",
    bio: [
      "Tám năm trước tôi nặn đất sét thật cho một xưởng gốm, giờ tôi nặn bằng Blender nhưng vẫn cố giữ dấu ngón tay trên từng khối.",
      "Tôi làm trọn từ phác thảo, dựng khối, ánh sáng đến chuyển động, nên thương hiệu chỉ cần trao đổi với một người."
    ],
    location: "Hà Nội",
    availability: "Nhận dự án mới từ 02/2027",
    photo: "img/photo/portrait.jpg",
    photoAlt: "Chân dung đen trắng Tô Hải Nam, nhìn nghiêng sang trái",
    photoCaption: "Hải Nam ở xưởng, Long Biên",
    processPhoto: {
      src: "img/photo/hands.jpg",
      alt: "Đôi tay dính đất đang nhào một khối đất sét trên mặt bàn gỗ",
      caption: "Hình 1. Khối đầu tiên của mọi nhân vật vẫn nặn bằng tay, trước khi dựng lại trong Blender."
    },
    deskPhoto: {
      src: "img/photo/desk.jpg",
      alt: "Nhìn từ sau lưng một người ngồi trước hai màn hình đang mở phần mềm dựng hình 3D",
      caption: "Hình 2. Bàn dựng hình: màn trái là lưới khối, màn phải là bản render chờ khách duyệt."
    },
    cv: "#"
  },

  stats: [
    { value: "8", label: "năm nặn khối, từ bàn xoay gốm ở Bát Tràng đến Blender." },
    { value: "120", label: "nhân vật và linh vật đã giao cho 36 thương hiệu, phần lớn là chuỗi đồ uống và ứng dụng." }
  ],

  clients: ["Trà Mây", "Ví Xu", "Ngân hàng Sen Việt", "Giòn Rụm", "Mầm Games", "Sáo English", "Gốm Lam", "Bếp Nhà Lá"],

  services: [
    { title: "Nhân vật & linh vật 3D", text: "Từ bản phác đến bộ tư thế dùng ngay cho bao bì, sticker và mạng xã hội.", meta: "từ 3 tuần" },
    { title: "Motion & phim ngắn", text: "Clip 6–30 giây cho quảng cáo, Tết và ngày ra mắt sản phẩm.", meta: "từ 2 tuần" },
    { title: "Icon & render sản phẩm", text: "Bộ icon 3D cho ứng dụng, render bao bì trước khi in.", meta: "từ 10 ngày" }
  ],

  skills: [
    { group: "Công cụ", items: ["Blender", "Cinema 4D", "ZBrush", "Redshift", "After Effects", "Substance Painter", "Houdini", "Figma"] }
  ],

  projects: [
    {
      title: "Bé Mây, linh vật trà sữa",
      slug: "be-may",
      category: "Nhân vật",
      client: "Trà Mây",
      year: "2026",
      role: "Thiết kế nhân vật, dựng 3D, 24 biểu cảm",
      tone: "peach",
      format: "24 tư thế · file GLB",
      summary: "Một chiếc cốc biết cười, dùng từ ly giấy đến bộ sticker Zalo.",
      problem: "Chuỗi 40 cửa hàng cần một gương mặt dễ nhớ hơn logo chữ.",
      idea: "Biến chính chiếc cốc thành nhân vật, trân châu là cảm xúc: vui thì nảy, buồn thì chìm.",
      result: { value: "+41%", label: "lượt nhắc thương hiệu sau 3 tháng" },
      tags: ["Blender", "Linh vật", "Sticker"],
      cover: "img/cover-tramay.svg",
      link: "#"
    },
    {
      title: "Bộ icon 3D cho Ví Xu",
      slug: "vi-xu",
      category: "Icon 3D",
      client: "Ví Xu",
      year: "2025",
      role: "Art direction, dựng và render 48 icon",
      tone: "violet",
      format: "48 icon · PNG + Lottie",
      summary: "48 icon đất sét cùng một ánh sáng, cùng một độ mềm.",
      problem: "Ví điện tử muốn bớt lạnh lùng mà vẫn đáng tin.",
      idea: "Mỗi tính năng là một vật quen thuộc nặn tay, đặt trên bệ tím cùng tông.",
      result: { value: "4,8/5", label: "điểm đánh giá app sau bản cập nhật" },
      tags: ["Cinema 4D", "Redshift", "UI"],
      cover: "img/cover-vixu.svg",
      link: "#"
    },
    {
      title: "Lì xì nặn tay, phim Tết",
      slug: "li-xi-nan-tay",
      category: "Motion",
      client: "Ngân hàng Sen Việt",
      year: "2026",
      role: "Kịch bản hình ảnh, dựng 3D, animation",
      tone: "mint",
      format: "Phim 30 giây · 9:16 và 16:9",
      summary: "Phim 30 giây giả stop-motion cho chiến dịch Tết.",
      problem: "Clip Tết của ngân hàng thường bị lướt qua trong 2 giây đầu.",
      idea: "Bao lì xì tự gấp, hoa mai tự nở, nhịp hình như được quay từng khung bằng tay.",
      result: { value: "6,2 tr", label: "lượt xem trong 10 ngày" },
      tags: ["Blender", "After Effects", "Tết"],
      cover: "img/cover-tet.svg",
      link: "#"
    },
    {
      title: "Bao bì Giòn Rụm",
      slug: "gion-rum",
      category: "Render sản phẩm",
      client: "Giòn Rụm",
      year: "2025",
      role: "Dựng bao bì, ánh sáng, render",
      tone: "mint",
      format: "3 vị · 12 góc render",
      summary: "Render 3 vị snack trước khi in, dùng luôn cho sàn thương mại điện tử.",
      problem: "In mẫu thử tốn ba tuần và mỗi lần sửa lại tốn thêm một tuần.",
      idea: "Duyệt bao bì trên bản render đất sét, chỉ in một lần khi mọi thứ đã chốt.",
      result: { value: "−3 tuần", label: "thời gian ra mắt sản phẩm" },
      tags: ["Blender", "Substance Painter"],
      cover: "img/cover-gionrum.svg",
      link: "#"
    },
    {
      title: "Tí Mầm, nhân vật game",
      slug: "ti-mam",
      category: "Nhân vật",
      client: "Mầm Games",
      year: "2024",
      role: "Character artist, rig, 12 hoạt cảnh",
      tone: "violet",
      format: "Model + rig · Unity",
      summary: "Nhân vật chính và 12 hoạt cảnh cho một game nông trại di động.",
      problem: "Nhân vật phải đọc rõ ở kích thước 64 điểm ảnh.",
      idea: "Một khối tròn duy nhất, hai chiếc lá làm tai, mọi cảm xúc dồn vào đôi mắt.",
      result: { value: "1 tr", label: "lượt tải trong tháng đầu" },
      tags: ["ZBrush", "Blender", "Game"],
      cover: "img/cover-timam.svg",
      link: "#"
    },
    {
      title: "Chim Sáo dẫn đường",
      slug: "chim-sao",
      category: "Motion",
      client: "Sáo English",
      year: "2024",
      role: "Motion design, Lottie",
      tone: "peach",
      format: "5 màn onboarding · Lottie",
      summary: "Năm màn onboarding có chú chim sáo dẫn người mới vào bài học đầu.",
      problem: "Gần một nửa người dùng bỏ app trước khi xong bước đăng ký.",
      idea: "Chim Sáo đậu trên điện thoại, mỗi bước lại hót một câu tiếng Anh thật ngắn.",
      result: { value: "+27%", label: "người dùng hoàn tất đăng ký" },
      tags: ["After Effects", "Lottie", "App"],
      cover: "img/cover-sao.svg",
      link: "#"
    }
  ],

  experience: [
    { company: "Studio Nặn (tự do)", role: "3D artist & motion designer", period: "2023 – nay", location: "Hà Nội", summary: "Làm trực tiếp với hơn 20 thương hiệu, từ chuỗi đồ uống đến ngân hàng." },
    { company: "Mầm Games", role: "Character artist", period: "2021 – 2023", location: "Hà Nội", summary: "Dựng và rig nhân vật cho 3 game di động." },
    { company: "Cánh Diều Motion", role: "Motion designer", period: "2019 – 2021", location: "TP. Hồ Chí Minh", summary: "Làm TVC và clip mạng xã hội cho nhóm khách hàng hàng tiêu dùng." },
    { company: "Xưởng gốm Lam", role: "Thợ nặn mẫu", period: "2018 – 2019", location: "Bát Tràng", summary: "Nơi đôi tay tôi học cách nhìn khối trước khi nhìn màn hình." }
  ],

  testimonials: [
    { quote: "Nam hiểu tính cách thương hiệu trước khi mở Blender. Giờ khách còn xin chụp ảnh với Bé Mây ở quầy.", name: "Lê Phương Thảo", role: "Giám đốc marketing, Trà Mây" },
    { quote: "File giao đúng hẹn, layer đặt tên gọn gàng, đội dev làm animation trong app nhàn hẳn.", name: "Đỗ Minh Quân", role: "Product lead, Ví Xu" },
    { quote: "Đó là clip ngân hàng duy nhất mà mẹ tôi tự bấm chia sẻ.", name: "Vũ Thanh Hằng", role: "Trưởng nhóm sáng tạo, Ngân hàng Sen Việt" }
  ],

  contact: {
    email: "nam.clay@example.com",
    phone: "0900 000 000",
    message: "Kể tôi nghe một câu về nhân vật bạn đang nghĩ tới, bản phác đầu tiên tôi nặn miễn phí.",
    photo: {
      src: "img/photo/sketch.jpg",
      alt: "Một chú chó nặn bằng đất sét xám còn dấu ngón tay, đặt trên bàn trắng",
      caption: "Bản phác bằng đất thật, nặn trong một buổi chiều."
    },
    links: [
      { label: "Behance", url: "#", handle: "@namnanclay" },
      { label: "Instagram", url: "#", handle: "@namnanclay" },
      { label: "Vimeo", url: "#", handle: "/namnanclay" },
      { label: "ArtStation", url: "#", handle: "/haiNam" }
    ]
  }
};
