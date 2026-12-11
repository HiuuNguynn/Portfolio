/* =========================================================
   lens · data.js
   Toàn bộ nội dung nằm ở đây. index.html chỉ đọc window.PORTFOLIO.
   Nhân vật demo là hư cấu. Ảnh demo lấy từ Unsplash (xem img/photo/CREDITS.md);
   khi giao cho khách, thay bằng ảnh thật của khách (giữ tên file hoặc đổi đường dẫn ở đây).

   Trường RIÊNG của mẫu lens (đều không bắt buộc, thiếu thì mẫu tự ẩn hoặc dùng giá trị thay thế):
   profile.photo       chân dung thật (tốt nhất là ảnh tự chụp cầm máy, tỉ lệ 4:5).
                       Thiếu: dùng profile.avatar, thiếu nữa thì hiện chữ cái đầu tên.
   profile.photo2      ảnh thứ hai của chính bạn cho bản in ở phần Liên hệ. Thiếu: dùng lại profile.photo.
   profile.hero        trình chiếu toàn màn hình ở trang đầu. Một chuỗi "img/…" hoặc một mảng
                       { src, caption, exposure, position }. Nên dùng 3–5 ảnh ngang; position là
                       object-position của CSS (ví dụ "50% 70%") để giữ chủ thể khi ảnh bị cắt.
                       Thiếu: lấy ảnh bìa các series.
   profile.heroCaption chú thích cho ảnh đầu khi profile.hero chỉ là một chuỗi.
   profile.exposure    thông số phơi sáng mặc định trong khung ngắm. Thiếu: "f/2.8 · 1/250 · ISO 200".
   profile.chips       các mảng việc, hiện thành một dòng chữ nhỏ trên tên (chữ thường, không emoji).
                       Thiếu: lấy category của dự án.
   profile.aboutHeading tiêu đề phần Về mình, đặt cụm nhấn trong *dấu sao*. Thiếu: tiêu đề mặc định.
   stats               chỉ hai mục đầu được dùng, mỗi mục là một câu có bối cảnh, không phải một hàng số.
   statsHeading        tiêu đề khung con số, cụm nhấn trong *dấu sao*. Thiếu: "Qua ống kính".
   statsImage          ảnh lớn cạnh các con số. Thiếu: ảnh bìa series thứ hai.
   statsCaption        chú thích cho statsImage. Thiếu: lấy chú thích khung trùng ảnh, hoặc ẩn.
   projects[].featured true để chọn series hiện ra (tối đa 3). Thiếu: lấy 3 series đầu.
   projects[].film     chữ in mép phim, ví dụ "KODAK PORTRA 400". Thiếu: "SAFETY FILM".
   projects[].images   có thể là chuỗi "img/…" hoặc { src, caption, exif:{camera,lens,aperture,shutter,iso,focal,place} }.
   projects[].exif     thông số mặc định cho mọi khung của series.
   projects[].selects  vị trí các khung được khoanh bút sáp (bắt đầu từ 0). Thiếu: [0].
   projects[].note     chữ viết tay cạnh vòng khoanh. Thiếu: "chọn".
   testimonials[].project  slug của series để lời khen hiện thành phụ đề dưới cuộn phim đó.
   ========================================================= */
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Hồ Nhật Minh · Nhiếp ảnh & phim",
    description: "Portfolio của Hồ Nhật Minh, nhiếp ảnh gia và nhà làm phim tự do: chiến dịch thời trang ngoài trời, phim tài liệu làng nghề và phóng sự du ký miền Tây."
  },

  profile: {
    name: "Hồ Nhật Minh",
    shortName: "Minh",
    role: "Nhiếp ảnh gia & nhà làm phim",
    tagline: "Mình chụp chiến dịch thương hiệu, làm phim tài liệu ngắn về làng nghề và đi theo ánh sáng lúc năm giờ chiều.",
    bio: [
      "Sáu năm cầm máy tự do, mình đã nằm trên đồi cát Mũi Né chờ gió, thức canh lò cùng người thợ gốm Bát Tràng và ngồi xuồng ba lá đi hết một con rạch ở Bến Tre. Mình làm việc chậm, quan sát nhiều. Bộ ảnh nào giao đi cũng kèm một cuộn phim ngắn kể lại ngày hôm đó."
    ],
    location: "Đà Lạt & TP. Hồ Chí Minh",
    availability: "Còn nhận lịch chụp từ tháng 3/2027.",
    photo: "img/photo/minh-portrait.jpg",
    photo2: "img/photo/minh-shooting.jpg",
    photos: [
      { src: "img/photo/bat-trang-ban-xoay.jpg", caption: "Bàn xoay, Bát Tràng" },
      { src: "img/photo/mekong-rach-dua.jpg", caption: "Rạch dừa, Bến Tre" }
    ],
    chips: ["Chiến dịch thương hiệu", "Phim tài liệu", "Du ký", "Ảnh cưới"],
    hero: [
      { src: "img/photo/mui-ne-song-cat.jpg", caption: "Đồi cát Mũi Né, 17:36", exposure: "f/8 · 1/640 · ISO 100", position: "30% 50%" },
      { src: "img/photo/bat-trang-binh.jpg", caption: "Xưởng gốm Bát Tràng, nắng 15:10", exposure: "f/2.8 · 1/125 · ISO 400" },
      { src: "img/photo/mekong-ben.jpg", caption: "Bến xuồng Cái Bè, Tiền Giang, 16:20", exposure: "f/4 · 1/320 · ISO 200", position: "50% 72%" },
      { src: "img/photo/ha-long-hoang-hon.jpg", caption: "Vịnh Hạ Long, 17:58", exposure: "f/11 · 1/250 · ISO 100" }
    ],
    exposure: "f/2.8 · 1/250 · ISO 200",
    aboutHeading: "Mình kể chuyện bằng *ánh sáng thật*"
  },

  stats: [
    { value: "140", label: "ngày chụp ngoài trời trong năm 2026, phần lớn bắt đầu trước 5 giờ sáng." },
    { value: "9", label: "lần phim ngắn của mình được tuyển chọn vào liên hoan, gần nhất là LHP Quốc tế Huế." }
  ],
  statsHeading: "Sáu năm đuổi theo *giờ vàng*",
  statsImage: "img/photo/hon-khoi-muoi.jpg",
  statsCaption: "Ruộng muối Hòn Khói, 5:40 sáng",

  skills: [
    { group: "Máy ảnh", items: ["Sony A7 IV", "Fujifilm X-T5"] },
    { group: "Ống kính", items: ["35mm f/1.4", "85mm f/1.8"] },
    { group: "Quay phim", items: ["DJI RS 3", "DaVinci Resolve"] }
  ],

  experience: [
    {
      company: "Minh Hồ Films",
      role: "Nhiếp ảnh gia & đạo diễn tự do",
      period: "2021 – nay",
      location: "Đà Lạt",
      summary: "Studio một người: chiến dịch thương hiệu ngoài trời, phim ngắn cho khách sạn và phóng sự du ký.",
      images: ["img/photo/mu-cang-chai.jpg"]
    },
    {
      company: "Studio Mây Trắng",
      role: "Nhiếp ảnh chính, mảng cưới",
      period: "2019 – 2021",
      location: "TP. Hồ Chí Minh",
      summary: "Dẫn ê-kíp ba người, chụp hơn 70 đám cưới và dựng quy trình trả ảnh trong 10 ngày.",
      images: ["img/photo/hoi-an-pho.jpg"]
    },
    {
      company: "Hãng phim Ánh Sông",
      role: "Quay phim & trợ lý đạo diễn",
      period: "2018 – 2019",
      location: "Hà Nội",
      summary: "Theo đoàn làm phim tài liệu về làng nghề, học cách kể chuyện bằng hình ảnh từ hiện trường.",
      images: ["img/photo/bat-trang-lo.jpg"]
    }
  ],

  projects: [
    {
      title: "Lụa mùa gió",
      slug: "lua-mua-gio",
      category: "Chiến dịch thời trang",
      year: "2026",
      role: "Nhiếp ảnh chính",
      summary: "Bộ ảnh chiến dịch cho một nhãn lụa tơ tằm nhỏ ở Bảo Lộc, chụp trọn trên đồi cát Mũi Né trong hai buổi chiều gió.",
      result: { value: "3,2 triệu", label: "lượt xem chiến dịch sau hai tuần" },
      steps: ["Khảo sát đồi cát trước hai ngày", "Canh giờ vàng theo hướng gió", "Chụp ngoại cảnh từ 16h30 tới 17h45"],
      film: "FUJI PRO 400H",
      exif: { camera: "Fujifilm X-T5", lens: "56mm f/1.2", place: "Mũi Né, Bình Thuận" },
      selects: [0, 2],
      note: "bìa",
      cover: "img/photo/mui-ne-hoang-hon.jpg",
      images: [
        { src: "img/photo/mui-ne-hoang-hon.jpg", caption: "Sống cát cuối ngày, nắng xiên 12 độ", exif: { aperture: "f/8", shutter: "1/640", iso: "100", focal: "56mm" } },
        { src: "img/photo/mui-ne-song-cat.jpg", caption: "Bóng đồi đổ chéo khung hình", exif: { aperture: "f/11", shutter: "1/500", iso: "100", focal: "23mm", lens: "23mm f/1.4" } },
        { src: "img/photo/mui-ne-van-cat.jpg", caption: "Vân cát sau một đêm gió", exif: { aperture: "f/8", shutter: "1/800", iso: "160", focal: "56mm" } },
        { src: "img/photo/mui-ne-dau-chan.jpg", caption: "Dấu chân người mẫu lên đỉnh đồi", exif: { aperture: "f/5.6", shutter: "1/1000", iso: "100", focal: "56mm" } }
      ]
    },
    {
      title: "Người giữ lửa",
      slug: "nguoi-giu-lua",
      category: "Phim tài liệu ngắn",
      year: "2025",
      role: "Đạo diễn & quay phim",
      summary: "Phim ngắn 12 phút về người thợ gốm cuối cùng còn đốt lò củi ở Bát Tràng, quay trong ba tuần sống cùng xưởng.",
      result: { value: "4", label: "liên hoan tuyển chọn trong năm 2025" },
      steps: ["Sống cùng xưởng 3 tuần", "Quay trọn một đêm canh lò", "Thu tiếng lò bằng mic tiếp xúc", "Dựng và chỉnh màu"],
      film: "KODAK VISION3 500T",
      exif: { camera: "Sony FX3", lens: "35mm f/1.4", place: "Bát Tràng, Hà Nội" },
      selects: [1],
      note: "poster",
      cover: "img/photo/bat-trang-xuong.jpg",
      images: [
        { src: "img/photo/bat-trang-xuong.jpg", caption: "Ông Toàn xếp mộc trước giờ đốt lò", exif: { aperture: "f/4", shutter: "1/125", iso: "400", focal: "35mm" } },
        { src: "img/photo/bat-trang-ban-xoay.jpg", caption: "Đôi tay trên bàn xoay, 1/30 giây", exif: { aperture: "f/2", shutter: "1/30", iso: "200", focal: "50mm", lens: "50mm f/1.2" } },
        { src: "img/photo/bat-trang-binh.jpg", caption: "Mẻ bình mộc chờ tráng men", exif: { aperture: "f/2.8", shutter: "1/125", iso: "400", focal: "35mm" } },
        { src: "img/photo/bat-trang-bat.jpg", caption: "Bát phơi trên bậc cửa sau mưa", exif: { aperture: "f/5.6", shutter: "1/250", iso: "200", focal: "35mm" } }
      ]
    },
    {
      title: "Mùa nước nổi",
      slug: "mua-nuoc-noi",
      category: "Phóng sự du ký",
      year: "2024",
      role: "Ảnh & phim ngắn",
      summary: "Phóng sự cho một tạp chí du lịch: mười ngày đi xuồng qua các con rạch ở Bến Tre và Tiền Giang khi nước lên.",
      result: { value: "12 trang", label: "ảnh in trong số tháng 10" },
      steps: ["Thuê xuồng của người dân", "Chụp từ 15h tới khi tắt nắng", "Phim ngắn 4 phút cho bản điện tử"],
      film: "KODAK PORTRA 400",
      exif: { camera: "Sony A7 IV", lens: "35mm f/1.4", place: "Bến Tre" },
      selects: [0],
      note: "in to!",
      cover: "img/photo/mekong-ben.jpg",
      images: [
        { src: "img/photo/mekong-ben.jpg", caption: "Bến xuồng chợ Cái Bè, 16:20", exif: { aperture: "f/4", shutter: "1/320", iso: "200", focal: "35mm", place: "Cái Bè, Tiền Giang" } },
        { src: "img/photo/mekong-xuong.jpg", caption: "Hai mẹ con chèo qua rạch dừa", exif: { aperture: "f/2.8", shutter: "1/500", iso: "200", focal: "85mm", lens: "85mm f/1.8" } },
        { src: "img/photo/mekong-rach-dua.jpg", caption: "Dưới vòm dừa nước, chiều muộn", exif: { aperture: "f/2", shutter: "1/250", iso: "400", focal: "35mm" } }
      ]
    },
    {
      title: "Nhà An Biển",
      slug: "nha-an-bien",
      category: "Thương hiệu khách sạn",
      year: "2025",
      summary: "Bộ ảnh nhận diện cho một nhà nghỉ ven sông ở Hội An: bến thuyền, phòng nghỉ và phố cổ lúc lên đèn.",
      result: { value: "+41%", label: "lượt đặt phòng trực tiếp" },
      steps: ["Chụp theo lịch nắng", "Dựng tĩnh vật tại chỗ", "Bến thuyền lúc chạng vạng"],
      film: "KODAK EKTAR 100",
      exif: { camera: "Sony A7 IV", lens: "24–70mm f/2.8", place: "Hội An, Quảng Nam" },
      cover: "img/photo/hoi-an-thuyen.jpg",
      images: ["img/photo/hoi-an-thuyen.jpg", "img/photo/hoi-an-pho.jpg"]
    },
    {
      title: "Vịnh năm giờ chiều",
      slug: "vinh-5h-chieu",
      category: "Series cá nhân",
      year: "2023",
      summary: "Series cá nhân chụp vịnh Hạ Long đúng một khung giờ, mỗi chiều trong một tháng.",
      result: { value: "28", label: "khung hình triển lãm" },
      steps: ["Ra bến 16h mỗi ngày", "Giữ một ống kính duy nhất", "Tự in và triển lãm"],
      film: "KODAK GOLD 200",
      cover: "img/photo/ha-long-hoang-hon.jpg",
      images: ["img/photo/ha-long-hoang-hon.jpg"]
    }
  ],

  awards: [
    { title: "Tuyển chọn chính thức", issuer: "LHP Ngắn Hà Nội", year: "2025" },
    { title: "Tuyển chọn tài liệu", issuer: "LHP Quốc tế Huế", year: "2026" },
    { title: "Giải Vàng ảnh cưới", issuer: "Hội ảnh cưới châu Á", year: "2021" }
  ],

  testimonials: [
    { project: "lua-mua-gio", quote: "Minh hiểu chất liệu lụa hơn cả đội của tụi mình, và biết chính xác gió sẽ tới lúc nào.", name: "Lê Diệp Anh", role: "Giám đốc sáng tạo" },
    { project: "nguoi-giu-lua", quote: "Một bộ phim im lặng mà ấm, đúng như cái lò của ông.", name: "Phạm Khôi", role: "Giám tuyển LHP" },
    { project: "mua-nuoc-noi", quote: "Bộ ảnh duy nhất trong năm mà cả tòa soạn không phải chọn lại.", name: "Trần Bảo Ngọc", role: "Biên tập ảnh" }
  ],

  contact: {
    email: "minh.ho@example.com",
    phone: "0900 000 000",
    message: "Kể mình nghe về dự án của bạn. Mình sẽ hẹn một buổi cà phê để cùng lên kịch bản ánh sáng.",
    links: [
      { label: "Instagram", url: "#", handle: "@minhho.films" },
      { label: "Vimeo", url: "#", handle: "vimeo.com/minhho" }
    ]
  }
};
