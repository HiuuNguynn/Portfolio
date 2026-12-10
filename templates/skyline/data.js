/* Nội dung demo, nhân vật và dự án đều hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Ảnh trong img/photo/ là ảnh demo từ Unsplash (xem img/photo/CREDITS.md).
   Khi làm cho khách, thay bằng ảnh thật của chính họ, giữ nguyên đường dẫn hoặc sửa ở đây.

   Template "skyline" dùng schema chung (docs/SCHEMA.md). Hiện tối đa:
   2 số liệu (viết thành câu), 6 căn đang chào + 5 căn đã chốt, 4 bước quy trình,
   4 kinh nghiệm, 3 lời khách.

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.photo           Ảnh chân dung thật, hiện như một tấm ảnh in ở đầu trang
                           (thiếu: dùng profile.avatar, thiếu nữa thì hiện chữ cái đầu tên)
   profile.photoAlt        Mô tả ảnh chân dung                         (thiếu: "Chân dung " + tên)
   profile.photoCaption    Chú thích dưới ảnh chân dung                (thiếu: dùng license)
   profile.cover           Ảnh bìa thành phố về đêm, tràn toàn màn hình (thiếu: nền xanh đêm trơn)
   profile.coverAlt        Mô tả ảnh bìa
   profile.coverCaption    Chú thích ảnh bìa (địa điểm, giờ chụp)      (thiếu: ẩn)
   profile.license         Số chứng chỉ hành nghề                      (thiếu: ẩn)
   profile.areas           ["Thủ Thiêm", …] khu vực am hiểu            (thiếu: lấy từ skills)
   profile.aboutPhoto      Ảnh phụ trong phần "Về tôi" (in tông xanh đêm) (thiếu: ẩn, chữ chiếm cả hàng)
   profile.aboutPhotoAlt / profile.aboutPhotoCaption

   stats      Chỉ 2 số đầu được dùng, in lớn kèm nhãn như một câu có ngữ cảnh.

   listings   Căn đang chào bán / đã chốt. Mỗi căn:
              { title, type, status?, sold?, price, priceNote?, area, beds?, baths?,
                floor?, location, pin?: { x, y } (toạ độ % trên bản đồ mini),
                cover?, coverAlt?, caption? (chú thích ảnh), note? (một câu nhận xét của môi giới),
                link? }
              Căn sold: true không hiện ảnh, gom vào bảng "Đã chốt gần đây".
              Căn đang chào không có ảnh vẫn hiện thẻ chữ.
              (thiếu listings: dùng projects — title, category→type, result.value→price,
               summary→note, cover, link; không có toạ độ thì ẩn bản đồ)

   process    [{ title, text }] Quy trình làm việc                         (thiếu: ẩn)

   contact.photo           Ảnh nền đầu phần liên hệ                    (thiếu: nền trơn)
   contact.zalo            Số hoặc link Zalo                           (thiếu: ẩn)
   contact.office          Địa chỉ văn phòng                           (thiếu: ẩn)
   contact.homeTypes       Lựa chọn "Loại nhà" trong phiếu đặt lịch     (thiếu: lấy từ type của listings)
   contact.slots           Khung giờ xem nhà để chọn                    (thiếu: ẩn dòng chọn giờ)
   profile.availability    Một dòng chữ thường trong phần liên hệ       (thiếu: ẩn)
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Âu Quang Vinh · Tư vấn bất động sản cao cấp",
    description: "Âu Quang Vinh tư vấn căn hộ hạng sang, penthouse và biệt thự ven sông tại TP. Hồ Chí Minh từ năm 2016. Đặt lịch xem nhà trực tiếp."
  },

  profile: {
    name: "Âu Quang Vinh",
    shortName: "Vinh",
    role: "Tư vấn bất động sản cao cấp",
    tagline: "Tôi dẫn khách xem căn hộ và biệt thự ở Thủ Thiêm, Thảo Điền, Quận 1. Căn nào cũng xem lại một lần lúc trời tối.",
    bio: [
      "Năm 2016 tôi bắt đầu bằng việc cho chuyên gia nước ngoài thuê căn hộ ở Thảo Điền. Từ đó tôi quen với việc trả lời những câu hỏi khó: nước có ngập không, đêm có ồn không, sổ đã ra chưa.",
      "Bây giờ tôi làm độc lập và chỉ nhận khoảng mười hai khách mỗi quý. Nếu một căn có vấn đề về pháp lý, tôi nói trước khi bạn đặt cọc, kể cả khi điều đó làm tôi mất giao dịch."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Lịch xem quý I/2027 còn trống các tối thứ Ba, thứ Năm và sáng Chủ nhật.",
    photo: "img/photo/portrait.jpg",
    photoAlt: "Âu Quang Vinh mặc vest xanh than, áo sơ mi xanh nhạt, khoanh tay, đứng trước phông xám",
    photoCaption: "Văn phòng Quận 1, tháng 10/2026",
    cover: "img/photo/city-night.jpg",
    coverAlt: "Đường chân trời Quận 1 về đêm nhìn từ bờ sông Sài Gòn, ánh đèn các toà tháp phản chiếu trên mặt nước",
    coverCaption: "Bờ Thủ Thiêm nhìn sang Quận 1, 21:40",
    aboutPhoto: "img/photo/window.jpg",
    aboutPhotoAlt: "Âu Quang Vinh đứng nghiêng bên cửa ban công, nhìn ra ngoài, bóng người tối trên nền trời sáng",
    aboutPhotoCaption: "Ban công một căn ở Quận 3, trước buổi xem nhà",
    license: "Chứng chỉ môi giới BĐS số 0000/2016",
    areas: ["Thủ Thiêm", "Thảo Điền", "Quận 1", "Phú Mỹ Hưng"]
  },

  stats: [
    { value: "186", label: "giao dịch tôi đã chốt từ 2016, phần lớn là căn trên 20 tỷ" },
    { value: "1,6 tỷ", label: "là mức giảm giá lớn nhất tôi thương lượng được cho một người mua, năm 2025" }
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
      cover: "img/photo/listing-1.jpg",
      coverAlt: "Phòng khách penthouse buổi tối: sofa bọc vải lông cừu, đảo bếp đá cẩm thạch, vách kính nhìn xuống thành phố",
      caption: "Phòng khách lúc 20:30, đèn hắt trần để mức ấm",
      note: "Vách kính chạy dài mười hai mét quay về sông. Đứng trong bếp vẫn thấy cầu Thủ Thiêm 2.",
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
      cover: "img/photo/listing-2.jpg",
      coverAlt: "Phòng khách biệt thự với tường đá cẩm thạch trắng, ốp gỗ óc chó, cửa kính kịch trần nhìn ra hàng cây",
      caption: "Phòng khách tầng trệt, mở ra vườn sau",
      note: "Hàng sao đen sau vườn đã hơn hai mươi năm tuổi, chủ cũ giữ lại khi xây.",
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
      location: "Phú Mỹ Hưng, Quận 7",
      pin: { x: 48, y: 82 },
      cover: "img/photo/listing-4.jpg",
      coverAlt: "Phòng khách căn duplex: sofa góc màu kem, đôn da nâu, vách ốp gỗ sáng và cửa sổ cao nhìn ra trời",
      caption: "Tầng 28, cửa sổ hướng đông nam",
      note: "Hợp gia đình có con nhỏ: trường quốc tế cách bảy phút đi bộ.",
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
      location: "Phường Bến Nghé, Quận 1",
      pin: { x: 40, y: 40 },
      cover: "img/photo/listing-3.jpg",
      coverAlt: "Phòng khách liền bếp sáng sủa: sofa kem, bàn trà gỗ sẫm, tranh trừu tượng lớn và hai đèn thả mạ vàng",
      caption: "Tầng 2, phòng khách liền bếp",
      note: "Tầng trệt đang cho thuê làm phòng tranh, hợp đồng còn mười bốn tháng.",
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
      floor: "Tầng 52",
      location: "Bình Thạnh",
      pin: { x: 50, y: 18 }
    },
    {
      title: "Biệt thự vườn Lan Đình",
      type: "Biệt thự",
      status: "Đã chốt",
      sold: true,
      price: "58 tỷ",
      priceNote: "gia đình Việt kiều Úc, mua qua video",
      area: "410 m²",
      location: "Phú Mỹ Hưng, Quận 7",
      pin: { x: 30, y: 74 }
    },
    {
      title: "Căn góc Mây Ngàn",
      type: "Căn hộ",
      status: "Đã chốt",
      sold: true,
      price: "14,2 tỷ",
      priceNote: "giảm 900 triệu so với giá chào",
      area: "132 m²",
      location: "Thảo Điền, TP. Thủ Đức"
    }
  ],

  process: [
    { title: "Một ly cà phê", text: "Ba mươi phút để bạn kể về gia đình, ngân sách và thói quen sống. Tôi ghi lại, chưa gửi căn nào." },
    { title: "Lọc còn năm căn", text: "Trong khoảng 200 căn đang chào ở khu bạn muốn, tôi gửi năm căn đã kiểm tra sổ và quy hoạch." },
    { title: "Xem hai lần", text: "Một buổi sáng để nhìn nắng, một buổi tối để nghe tiếng xe và xem đèn hành lang." },
    { title: "Chốt và bàn giao", text: "Tôi thương lượng giá, đọc hợp đồng cùng luật sư và đi với bạn đến ngày nhận chìa khoá." }
  ],

  skills: [
    { group: "Chuyên môn", items: ["Định giá căn hạng sang", "Pháp lý sổ hồng", "Khách Việt kiều", "Tiếng Anh, tiếng Hoa"] }
  ],

  experience: [
    { company: "Văn phòng tư vấn Âu Vinh", role: "Nhà sáng lập, tư vấn độc lập", period: "2022 – nay", summary: "Nhận tối đa 12 khách mỗi quý, chủ yếu căn hộ hạng sang và biệt thự ven sông." },
    { company: "Ánh Đăng Realty", role: "Trưởng nhóm tư vấn cao cấp", period: "2019 – 2022", summary: "Dẫn nhóm tám người, ba năm liền đứng đầu doanh số phân khúc trên 20 tỷ." },
    { company: "Sông Lam Land", role: "Chuyên viên tư vấn", period: "2016 – 2019", summary: "Cho chuyên gia nước ngoài thuê căn hộ dài hạn ở Thảo Điền và An Phú." }
  ],

  awards: [
    { title: "Top 10 môi giới phân khúc hạng sang", issuer: "Hội môi giới phía Nam (giả lập)", year: "2025" }
  ],

  testimonials: [
    { quote: "Anh Vinh hẹn tụi tôi xem lại căn lúc chín giờ tối, chỉ để đứng ngoài ban công nghe tiếng xe dưới đường. Nhờ buổi đó mà chúng tôi bỏ căn đẹp hơn và chọn căn yên hơn.", name: "Chị Hồ Mai Phương", role: "Mua penthouse ở Thủ Thiêm, 2025" },
    { quote: "Ở Melbourne tôi chỉ xem nhà qua video. Anh gửi đủ giấy tờ, quay từng góc, và nói thẳng căn nào không nên mua.", name: "Anh Lý Tuấn Kiệt", role: "Việt kiều Úc, mua biệt thự ở Quận 7" },
    { quote: "Giảm được 1,6 tỷ mà hai bên vẫn bắt tay vui vẻ. Tôi đã giới thiệu anh cho ba người bạn.", name: "Ông Phan Đức Thịnh", role: "Bán nhà phố Quận 1" }
  ],

  contact: {
    email: "vinh.au@example.com",
    phone: "0900 000 000",
    zalo: "0900 000 000",
    office: "Tầng 12, toà nhà hư cấu, 00 Lê Lợi, Quận 1",
    photo: "img/photo/river-night.jpg",
    photoAlt: "Sông Sài Gòn về đêm, các toà nhà Quận 1 phản chiếu trên mặt nước",
    message: "Chọn một khung giờ, tôi sẽ gọi lại trong hai tiếng để xác nhận căn và chỗ đỗ xe.",
    homeTypes: ["Căn hộ / penthouse", "Biệt thự", "Nhà phố", "Chưa chắc, cần tư vấn"],
    slots: ["Sáng cuối tuần", "Chiều trong tuần", "Tối 19:00 – 21:00"],
    links: [
      { label: "Zalo", url: "#", handle: "0900 000 000" },
      { label: "Facebook", url: "#", handle: "/auquangvinh" },
      { label: "LinkedIn", url: "#", handle: "/in/auquangvinh" }
    ]
  }
};
