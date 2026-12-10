/* Nội dung demo, nhân vật và tiệm đều hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Template "barber" dùng schema chung (docs/SCHEMA.md). Template hiện tối đa:
   2 số liệu (viết thành một câu ở phần "Về tôi"), 6 ca trước/sau, 8 chip kỹ năng,
   4 kinh nghiệm, 3 lời khách.

   ẢNH: các ảnh trong img/photo/ là ảnh mẫu từ Unsplash (nguồn ở img/photo/CREDITS.md).
   Khi giao cho khách, thay bằng ảnh thật của chính tiệm và người thợ, giữ nguyên tên trường.

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.shop            Tên tiệm, ở dòng đầu trang, logo và phiếu hẹn   (thiếu: dùng profile.name)
   profile.since           Năm mở nghề, ghi "Từ 2015" ở dòng đầu trang       (thiếu: ẩn)
   profile.photo           Ảnh chân dung thật, in nhỏ cạnh tên             (thiếu: profile.avatar,
                           rồi tới chữ cái đầu của tên)
   profile.photoAlt        Mô tả ảnh chân dung                             (thiếu: "Chân dung <tên>")
   profile.photoCaption    Chú thích dưới ảnh chân dung                    (thiếu: ẩn)
   profile.cover           Ảnh ngang nội thất tiệm, chạy thành dải toàn
                           chiều ngang dưới tên. Nên dùng ảnh ngang ≥1600px. (thiếu: dải sọc cột barber)
   profile.coverAlt        Mô tả ảnh nội thất                              (thiếu: "Bên trong tiệm <tên tiệm>")
   profile.coverCaption    Chú thích dưới dải ảnh                          (thiếu: ẩn)
   profile.headline        Câu lớn dưới dải ảnh                            (thiếu: ẩn)
   profile.headlineAccent  Cụm từ trong headline được gạch chân đỏ          (thiếu: không nhấn)
   profile.shopPhoto       Ảnh dọc ở phần "Về tôi" (ghế, góc tiệm…)         (thiếu: ẩn khung ảnh)
   profile.shopPhotoAlt    Mô tả ảnh đó                                    (thiếu: dùng chú thích)
   profile.shopPhotoCaption Chú thích dưới ảnh đó                          (thiếu: ẩn)
   profile.detailPhoto     Ảnh chi tiết nhỏ đặt chồng lên góc ảnh trên     (thiếu: ẩn)
   profile.detailAlt / detailCaption  Mô tả và chú thích ảnh chi tiết
   profile.badge           { value, label } điểm đánh giá, ghi bằng chữ
                           ở đầu phần "Khách nói"                          (thiếu: ẩn)

   services   Bảng giá theo nhóm:
              [{ group, items: [{ name, price, time?, note?, popular? }] }]
              price là chuỗi "150K" hoặc "150.000đ"; time là "45 phút".
              Khách bấm + để thêm dịch vụ vào phiếu hẹn.            (thiếu: ẩn bảng giá)
   servicesNote            Dòng ghi chú cuối bảng giá                     (thiếu: ẩn)

   projects[].before       Ảnh TRƯỚC khi cắt; cover là ảnh SAU.
                           Có cả hai thì hiện thanh kéo trước/sau,
                           thiếu before thì chỉ hiện ảnh sau.
   projects[].time         Thời gian làm, ví dụ "50 phút"                  (thiếu: ẩn)

   contact.zalo            Số Zalo, dùng cho nút "Nhắn Zalo"              (thiếu: ẩn nút Zalo)
   contact.address         Địa chỉ tiệm                                     (thiếu: ẩn)
   contact.hours           [{ days, time }] Giờ mở cửa                      (thiếu: ẩn)
   contact.slots           ["09:00", …] Khung giờ nhận khách mỗi ngày        (thiếu: ẩn chọn giờ,
                           phiếu hẹn chỉ còn dịch vụ + tên + SĐT)
   contact.days            Số ngày hiện để chọn, mặc định 7
   contact.closed          Thứ nghỉ, số 0 = Chủ nhật … 6 = Thứ bảy, ví dụ [1]  (thiếu: mở cả tuần)
   contact.busy            Tỉ lệ giờ đã kín để demo, 0 → 0.8, mặc định 0.35.
                           Đặt 0 nếu không muốn hiện giờ kín.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Sầm Quang Duy · Barber tại Quận 3",
    description: "Sầm Quang Duy, barber chín năm tay nghề. Fade, side part, cạo mặt khăn nóng. Xem bảng giá và đặt lịch ngay trên trang."
  },

  profile: {
    name: "Sầm Quang Duy",
    shortName: "Duy",
    role: "Barber · Chủ tiệm Duy Barber",
    shop: "Duy Barber",
    since: "2015",
    headline: "Ngồi ghế một lần, gọn gàng cả tháng.",
    headlineAccent: "gọn gàng",
    tagline: "Fade, side part và cạo mặt khăn nóng kiểu Sài Gòn xưa. Mỗi lượt 45 phút, không chen giờ, không ai ngồi chờ sau lưng bạn.",
    bio: [
      "Tôi vào nghề bằng việc quét tóc và mài dao trong một tiệm hớt tóc cũ ở Chợ Lớn.",
      "Giờ tiệm có ba ghế, chỉ nhận khách đặt lịch, để ai ngồi xuống cũng được làm kỹ từ đường viền tới chân tóc gáy."
    ],
    location: "Quận 3, TP. HCM",
    availability: "Nhận khách theo lịch hẹn",
    photo: "img/photo/duy.jpg",
    photoAlt: "Sầm Quang Duy, áo sơ mi caro đỏ, khoác áo da lên vai trong tiệm",
    photoCaption: "Duy, 7 giờ 50 sáng",
    cover: "img/photo/shop.jpg",
    coverAlt: "Ba ghế cắt tóc bọc da đen dưới ba chiếc đèn thả, tường gạch trần và sàn gạch bông",
    coverCaption: "Ba ghế, ba tấm gương, sàn gạch bông. Tiệm lúc 21 giờ, sau ca cuối.",
    shopPhoto: "img/photo/chair.jpg",
    shopPhotoAlt: "Ghế cắt tóc bọc da đỏ đặt giữa căn phòng ốp gỗ, trên tường treo tranh cũ",
    shopPhotoCaption: "Ghế số 1, mua lại từ tiệm Chú Bảy năm 2021",
    detailPhoto: "img/photo/tiem-toc-nam.jpg",
    detailAlt: "Biển vẽ tay chữ Tiệm Tóc Nam cạnh cột đèn sọc xanh đỏ trước cửa kính",
    detailCaption: "Biển vẽ tay trước cửa",
    badge: { value: "4,9/5", label: "860 lượt đánh giá" }
  },

  stats: [
    { value: "9", label: "năm cầm kéo" },
    { value: "68%", label: "khách năm 2025 quay lại trong vòng một tháng" }
  ],

  services: [
    {
      group: "Cắt tóc",
      items: [
        { name: "Cắt & tạo kiểu", price: "150K", time: "45 phút", note: "Tư vấn dáng mặt, cắt, gội, vuốt sáp.", popular: true },
        { name: "Fade / Skin fade", price: "180K", time: "50 phút", note: "Chuyển mượt từ 0 mm, viền cạo dao." },
        { name: "Cắt cho bé dưới 12 tuổi", price: "100K", time: "30 phút" }
      ]
    },
    {
      group: "Râu & cạo",
      items: [
        { name: "Cạo mặt khăn nóng", price: "120K", time: "30 phút", note: "Khăn nóng, bọt cọ, dao thẳng, khăn lạnh." },
        { name: "Tỉa & tạo dáng râu", price: "100K", time: "25 phút" },
        { name: "Gội & massage đầu", price: "60K", time: "15 phút" }
      ]
    },
    {
      group: "Gói",
      items: [
        { name: "Gói Quý ông", price: "290K", time: "90 phút", note: "Cắt, cạo khăn nóng, tỉa râu, gội.", popular: true }
      ]
    }
  ],

  servicesNote: "Giá đã gồm gội và vuốt sáp. Nhận tiền mặt và chuyển khoản.",

  skills: [
    { group: "Kỹ thuật", items: ["Skin fade", "Side part", "Textured crop", "Pompadour", "Cắt kéo trên lược", "Cạo khăn nóng", "Tạo dáng râu", "Tư vấn dáng mặt"] }
  ],

  projects: [
    {
      title: "Mid fade, rẽ ngôi",
      slug: "mid-fade-side-part",
      category: "Cắt & tạo kiểu",
      year: "2026",
      time: "50 phút",
      summary: "Tóc để dài bốn tháng, che tai. Giữ phần đỉnh, fade từ 1 mm, kẻ đường ngôi bằng dao rồi chải lệch sang trái.",
      tags: ["Tông đơ", "Dao kẻ ngôi", "Sáp mờ"],
      before: "img/photo/case-1-before.jpg",
      cover: "img/photo/case-1-after.jpg"
    },
    {
      title: "Fade cao, tỉa râu",
      slug: "high-fade-beard",
      category: "Gói Quý ông",
      year: "2025",
      time: "80 phút",
      summary: "Đẩy fade cao lên đỉnh, để phần mái dài vuốt lật. Râu mọc tự do ba tháng, tỉa gọn theo xương hàm bằng kéo.",
      tags: ["Skin fade", "Kéo tỉa râu", "Dầu dưỡng râu"],
      before: "img/photo/case-2-before.jpg",
      cover: "img/photo/case-2-after.jpg"
    }
  ],

  experience: [
    { company: "Duy Barber, Quận 3", role: "Chủ tiệm & barber chính", period: "2021 – nay", summary: "Tiệm ba ghế, chỉ nhận khách đặt lịch." },
    { company: "Hội Quán Kéo Bạc, Quận 1", role: "Barber chính", period: "2018 – 2021", summary: "Phụ trách fade và đào tạo hai thợ mới." },
    { company: "Tiệm hớt tóc Chú Bảy, Chợ Lớn", role: "Thợ học việc", period: "2015 – 2018", summary: "Ba năm quét tóc, mài dao, học cạo khăn nóng." }
  ],

  education: [
    { school: "Học viện Tóc nam Kéo Bạc", degree: "Khoá Barber nâng cao", period: "2017" }
  ],

  awards: [
    { title: "Top 5 Fade Battle Sài Gòn mở rộng", issuer: "Sài Gòn Barber Meetup", year: "2024" }
  ],

  testimonials: [
    { quote: "Ngồi xuống chỉ cần nói “như lần trước”, Duy nhớ đúng từng milimet.", name: "Anh Lâm Khôi", role: "Khách quen bốn năm" },
    { quote: "Lần đầu cạo mặt khăn nóng mà ngủ quên luôn trên ghế.", name: "Anh Tạ Minh Phúc", role: "Kỹ sư phần mềm" },
    { quote: "Hai bố con giờ có lịch cắt cố định mỗi tháng, thằng bé còn đòi đi.", name: "Chú Hồ Văn Lộc", role: "Khách từ 2019" }
  ],

  contact: {
    email: "duy.barber@example.com",
    phone: "0900 000 000",
    zalo: "0900000000",
    message: "Chọn ngày, chọn giờ. Tôi giữ ghế cho bạn.",
    address: "Số 0, hẻm Tiệm Kéo, Quận 3, TP. HCM",
    hours: [
      { days: "Thứ 2 – Thứ 6", time: "9:00 – 20:30" },
      { days: "Thứ 7 – Chủ nhật", time: "8:00 – 21:00" }
    ],
    slots: ["09:00", "09:45", "10:30", "11:15", "13:30", "14:15", "15:00", "15:45", "16:30", "17:15", "18:00", "18:45", "19:30"],
    days: 7,
    busy: 0.35,
    links: [
      { label: "Facebook", url: "#" },
      { label: "Instagram", url: "#", handle: "@duybarber" },
      { label: "TikTok", url: "#" },
      { label: "Zalo", url: "#" }
    ]
  }
};
