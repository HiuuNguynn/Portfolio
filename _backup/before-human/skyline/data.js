/* Nội dung demo, nhân vật hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Template "skyline" dùng schema chung (templates/SCHEMA.md). Template hiện tối đa:
   4 số liệu, 6 căn, 4 bước quy trình, 8 chip kỹ năng, 4 kinh nghiệm, 3 lời khách.

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.headline        Câu lớn ở đầu trang                         (thiếu: dùng profile.role)
   profile.headlineAccent  Cụm từ trong headline in nghiêng màu đèn     (thiếu: không nhấn)
   profile.license         Dòng chứng chỉ dưới ảnh chân dung           (thiếu: ẩn)
   profile.badge           { value, label } huy hiệu nổi cạnh ảnh      (thiếu: dùng stats[0])
   profile.areas           ["Thủ Thiêm", …] khu vực am hiểu, hiện thành chip
                           (thiếu: lấy từ skills)

   listings   Căn đang chào bán / đã chốt. Mỗi căn:
              { title, type, status?, sold?, price, priceNote?, area, beds?, baths?,
                floor?, location, pin?: { x, y } (toạ độ % trên bản đồ mini),
                cover?, link?, note? }
              (thiếu listings: dùng projects — title, category→type, result.value→price,
               summary→note, cover, link; không có toạ độ thì ẩn bản đồ)

   process    [{ title, text }] Quy trình làm việc, hiện trên nền thành phố   (thiếu: ẩn)

   contact.zalo            Số hoặc link Zalo                           (thiếu: ẩn)
   contact.office          Địa chỉ văn phòng                           (thiếu: ẩn)
   contact.homeTypes       Lựa chọn "Loại nhà" trong phiếu đặt lịch     (thiếu: lấy từ type của listings)
   contact.slots           Khung giờ xem nhà để chọn                    (thiếu: ẩn dòng chọn giờ)
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Âu Quang Vinh · Tư vấn bất động sản cao cấp",
    description: "Âu Quang Vinh, mười năm tư vấn căn hộ hạng sang, penthouse và biệt thự ven sông tại TP. Hồ Chí Minh. Đặt lịch xem nhà trực tiếp."
  },

  profile: {
    name: "Âu Quang Vinh",
    shortName: "Vinh",
    role: "Tư vấn bất động sản cao cấp",
    headline: "Ngôi nhà tiếp theo của bạn đang sáng đèn.",
    headlineAccent: "sáng đèn",
    tagline: "Căn hộ hạng sang, penthouse, biệt thự ven sông. Tôi chỉ dẫn bạn xem những căn tôi dám ở.",
    bio: [
      "Mười năm dẫn khách đi xem nhà, tôi học được rằng người mua cần một người nói thật hơn một người nói hay.",
      "Tôi làm việc với số ít khách mỗi quý, đọc kỹ pháp lý từng căn và luôn hẹn một buổi xem lúc trời tối để bạn nghe tiếng ồn, nhìn ánh đèn thật."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Nhận lịch xem nhà cả tối và cuối tuần",
    avatar: "img/avatar.svg",
    license: "Chứng chỉ môi giới BĐS số 0000/2016",
    badge: { value: "4,9★", label: "từ 120 đánh giá" },
    areas: ["Thủ Thiêm", "Thảo Điền", "Quận 1", "Phú Mỹ Hưng"]
  },

  stats: [
    { value: "186", label: "giao dịch đã chốt" },
    { value: "2.400", label: "tỷ đồng giá trị" },
    { value: "10", label: "năm trong nghề" },
    { value: "4,9", label: "điểm hài lòng / 5" }
  ],

  listings: [
    {
      title: "Penthouse Vọng Nguyệt",
      type: "Căn hộ",
      status: "Đang chào bán",
      price: "38,5 tỷ",
      priceNote: "≈ 162 tr/m²",
      area: "238 m²",
      beds: 4, baths: 4, floor: "Tầng 41",
      location: "Thủ Thiêm, TP. Thủ Đức",
      pin: { x: 66, y: 46 },
      cover: "img/listing-penthouse.svg",
      link: "#"
    },
    {
      title: "Biệt thự Bến Sen",
      type: "Biệt thự",
      status: "Đang chào bán",
      price: "72 tỷ",
      priceNote: "sổ hồng lâu dài",
      area: "520 m²",
      beds: 5, baths: 6,
      location: "Thảo Điền, TP. Thủ Đức",
      pin: { x: 74, y: 22 },
      cover: "img/listing-villa.svg",
      link: "#"
    },
    {
      title: "Duplex An Nhiên Sky",
      type: "Căn hộ",
      status: "Đang chào bán",
      price: "21,8 tỷ",
      priceNote: "≈ 128 tr/m²",
      area: "170 m²",
      beds: 3, baths: 3, floor: "Tầng 28–29",
      location: "Quận 7",
      pin: { x: 48, y: 82 },
      cover: "img/listing-duplex.svg",
      link: "#"
    },
    {
      title: "Nhà phố Hàng Đèn",
      type: "Nhà phố",
      status: "Đang chào bán",
      price: "46 tỷ",
      priceNote: "mặt tiền 6 m",
      area: "96 m² × 5 tầng",
      beds: 4, baths: 5,
      location: "Quận 1",
      pin: { x: 40, y: 40 },
      cover: "img/listing-townhouse.svg",
      link: "#"
    },
    {
      title: "Sky villa Thiên Đăng",
      type: "Căn hộ",
      status: "Đã chốt",
      sold: true,
      price: "29 tỷ",
      priceNote: "chốt sau 3 tuần",
      area: "205 m²",
      beds: 3, baths: 3, floor: "Tầng 52",
      location: "Bình Thạnh",
      pin: { x: 50, y: 18 },
      cover: "img/listing-tower.svg",
      link: "#"
    },
    {
      title: "Biệt thự vườn Lan Đình",
      type: "Biệt thự",
      status: "Đã chốt",
      sold: true,
      price: "58 tỷ",
      priceNote: "chốt cho gia đình Việt kiều",
      area: "410 m²",
      beds: 5, baths: 5,
      location: "Phú Mỹ Hưng, Quận 7",
      pin: { x: 30, y: 74 },
      cover: "img/listing-terrace.svg",
      link: "#"
    }
  ],

  process: [
    { title: "Một ly cà phê", text: "Ba mươi phút nghe bạn kể về gia đình, ngân sách và thói quen sống." },
    { title: "Lọc còn năm căn", text: "Từ hơn 200 căn đang chào, tôi gửi năm căn kèm pháp lý đã kiểm tra." },
    { title: "Xem cả ngày lẫn đêm", text: "Mỗi căn xem hai lần: một buổi sáng, một buổi lúc thành phố lên đèn." },
    { title: "Chốt và bàn giao", text: "Thương lượng giá, soát hợp đồng, đi cùng bạn đến ngày nhận chìa khoá." }
  ],

  skills: [
    { group: "Chuyên môn", items: ["Định giá căn hạng sang", "Pháp lý sổ hồng", "Đàm phán giá", "Khách Việt kiều", "Tiếng Anh, tiếng Hoa"] }
  ],

  experience: [
    { company: "Văn phòng tư vấn Âu Vinh", role: "Nhà sáng lập, tư vấn độc lập", period: "2022 – nay", summary: "Nhận tối đa 12 khách mỗi quý, chuyên căn hộ hạng sang và biệt thự ven sông." },
    { company: "Ánh Đăng Realty", role: "Trưởng nhóm tư vấn cao cấp", period: "2019 – 2022", summary: "Dẫn nhóm tám người, ba năm liền dẫn đầu doanh số phân khúc trên 20 tỷ." },
    { company: "Sông Lam Land", role: "Chuyên viên tư vấn", period: "2016 – 2019", summary: "Chuyên căn hộ cho thuê dài hạn cho chuyên gia nước ngoài ở Thảo Điền." }
  ],

  awards: [
    { title: "Top 10 môi giới phân khúc hạng sang", issuer: "Hội môi giới phía Nam (giả lập)", year: "2025" }
  ],

  testimonials: [
    { quote: "Anh Vinh dẫn tụi tôi xem căn lúc chín giờ tối chỉ để nghe tiếng xe dưới đường. Nhờ vậy mà chọn được căn yên tĩnh nhất.", name: "Chị Hồ Mai Phương", role: "Mua penthouse ở Thủ Thiêm" },
    { quote: "Ở nước ngoài, tôi chỉ xem nhà qua video. Anh gửi đủ pháp lý, quay từng góc, và nói thẳng căn nào không nên mua.", name: "Anh Lý Tuấn Kiệt", role: "Việt kiều Úc, mua biệt thự" },
    { quote: "Thương lượng giảm được 1,6 tỷ mà hai bên vẫn vui vẻ. Tôi đã giới thiệu anh cho ba người bạn.", name: "Ông Phan Đức Thịnh", role: "Bán nhà phố Quận 1" }
  ],

  contact: {
    email: "vinh.au@example.com",
    phone: "0900 000 000",
    zalo: "0900 000 000",
    office: "Tầng 12, toà nhà hư cấu, Quận 1",
    message: "Chọn một khung giờ, tôi sẽ gọi lại trong hai tiếng để xác nhận căn và lối vào.",
    homeTypes: ["Căn hộ / penthouse", "Biệt thự", "Nhà phố", "Chưa chắc, cần tư vấn"],
    slots: ["Sáng cuối tuần", "Chiều trong tuần", "Tối 19:00 – 21:00"],
    links: [
      { label: "Zalo", url: "#", handle: "0900 000 000" },
      { label: "Facebook", url: "#", handle: "/auquangvinh" },
      { label: "LinkedIn", url: "#", handle: "/in/auquangvinh" }
    ]
  }
};
