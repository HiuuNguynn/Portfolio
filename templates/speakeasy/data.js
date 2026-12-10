/*
  speakeasy · data.js
  Toàn bộ nội dung nằm ở đây (theo SCHEMA.md). Mọi trường có "?" đều có thể bỏ trống: mục tương ứng sẽ tự ẩn.

  Ảnh: các ảnh trong img/photo/ là ảnh mẫu (xem img/photo/CREDITS.md). Hãy thay bằng ảnh thật của bạn.
  - profile.photo?          Ảnh chính ở nửa trái hero (ảnh bạn đang làm việc sau quầy). Thiếu thì dùng profile.avatar,
                            thiếu nữa thì hiện chữ cái đầu tên.
  - profile.photoAlt?       Mô tả ảnh cho trình đọc màn hình.
  - profile.photoCaption?   Chú thích nhỏ ở góc ảnh (nơi chụp, năm).
  - profile.photoPosition?  Điểm lấy nét khi cắt ảnh, ví dụ "58% 38%".
  - photos?: { detail?, craft?, bar?, awards? }   Mỗi ảnh là { src, alt, caption?, year? } hoặc chỉ một đường dẫn.
      detail  ảnh chi tiết nhỏ in viền giấy ở góc ảnh hero
      craft   ảnh dọc cạnh phần giới thiệu
      bar     ảnh kệ rượu sau quầy; kỹ năng hiện thành nhãn chữ đặt trên kệ (thiếu ảnh thì nền tối)
      awards  ảnh cạnh danh sách giải thưởng
  - projects[].cover?, coverAlt?  Ảnh thật của ly/thực đơn làm bìa sổ menu.
  - stats?                  Chỉ dùng tối đa 2 con số, ghép thành một câu dưới phần giới thiệu.

  Trường riêng của template (tuỳ chọn, đều có giá trị dự phòng):
  - profile.password?   Chữ khắc trên "biển đồng" ở hero, kiểu mật khẩu quán bar ẩn. Bỏ trống thì ẩn biển.
  - cocktails?          Thẻ công thức (mục chữ ký): ly vẽ tay rót đầy từng lớp khi cuộn.
      { name, glass: "coupe" | "rocks" | "highball" | "nick" | "martini"  (mặc định "coupe"),
        method?, year?, strength? ("Nhẹ" / "Vừa" / "Đậm" / "Không cồn"), note?, garnish?, venue?,
        layers: [{ label, ml, color? }]  (từ đáy lên miệng ly; thiếu color thì lấy màu bảng palette) }
      Không có cocktails thì mục Công thức ẩn.
  - skills[].items      Chuỗi, hoặc { name, note }: mỗi mục là một nhãn chữ trên kệ (tối đa 8 nhãn).
  - projects[]          Dùng cho "Thực đơn tôi thiết kế". Thêm:
      venue?  (tên quán),  items?: [{ name, notes?, price? }]  (các món trong thực đơn, tối đa 5).
  - booking?            { title?, types?: ["Tiệc riêng", …], note? }
                        Thiếu types thì dùng 4 loại tiệc mặc định.
  - responsible?        Dòng nhắc thưởng thức có trách nhiệm ở chân trang. Có câu mặc định.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Kiều Đăng Khoa · Bartender & Mixologist",
    description: "Portfolio của Kiều Đăng Khoa, bartender và mixologist tại TP. Hồ Chí Minh: công thức cocktail gốc, thực đơn theo mùa và quầy bar cho tiệc riêng."
  },

  profile: {
    name: "Kiều Đăng Khoa",
    shortName: "Khoa",
    role: "Bartender · Mixologist",
    tagline: "Mỗi ly là một câu chuyện kể bằng hương vị Việt: pha vừa đủ, uống chậm, nhớ lâu.",
    bio: [
      "Tôi bắt đầu từ chân barback ở một quán gỗ nhỏ tại Đà Lạt, rửa ly và học cách lắng nghe khách.",
      "Mười hai năm sau, tôi thiết kế thực đơn cho các quầy bar ở Sài Gòn bằng nguyên liệu Việt như chanh muối, trà sen, sả và mật ong rừng.",
      "Với tôi, một ly ngon là ly khiến bạn muốn ngồi lại trò chuyện, không phải gọi thêm."
    ],
    location: "Quận 1, TP. Hồ Chí Minh",
    availability: "Nhận tiệc riêng & tư vấn thực đơn từ 01/2027",
    photo: "img/photo/hero-bartender.jpg",
    photoAlt: "Khoa mặc áo đen, cúi xuống quầy pha chế dưới tấm rèm đỏ, ánh đèn vàng hắt từ trên",
    photoCaption: "Ca tối thứ Sáu, Gác Xép 1930",
    photoPosition: "58% 38%",
    password: "Chanh muối",
    cv: "#"
  },

  stats: [
    { value: "12", label: "năm sau quầy bar" },
    { value: "48", label: "công thức gốc, phần lớn dùng nguyên liệu chợ Bến Thành" }
  ],

  photos: {
    detail: { src: "img/photo/pour-jigger.jpg", alt: "Tay rót rượu qua jigger vào ly đá, đèn bàn chao vàng phía sau" },
    craft: { src: "img/photo/pour-decanter.jpg", alt: "Rót whisky từ ly khuấy sang bình pha lê dưới ánh đèn ấm", caption: "Khuấy chậm rồi sang bình: nền của ly Đêm Hẻm Đèn Lồng.", year: "2024" },
    bar: { src: "img/photo/back-bar.jpg", alt: "Kệ rượu gỗ ba tầng sau quầy bar, đèn hắt vàng, hàng ghế tối phía trước", caption: "Kệ sau quầy · Gác Xép 1930" },
    awards: { src: "img/photo/three-cocktails.jpg", alt: "Ba ly cocktail trên mặt quầy gỗ: một ly coupe vàng nhạt, một ly rocks cam, một ly đỏ sẫm", caption: "Ba ly mang đi thi Lưới Bạc Mixology Cup 2024." }
  },

  cocktails: [
    {
      name: "Chanh Muối Sour",
      glass: "coupe",
      method: "Shake",
      year: "2024",
      strength: "Vừa",
      note: "Vị mặn nhẹ của chanh muối ủ ba tháng làm dịu gin, bọt mịn như kem.",
      garnish: "Lát chanh sấy",
      venue: "Thực đơn Mùa Mưa",
      layers: [
        { label: "Gin thảo mộc", ml: 45, color: "#8FC4C6" },
        { label: "Siro chanh muối", ml: 20, color: "#F4B942" },
        { label: "Nước cốt chanh", ml: 20, color: "#E3D27A" },
        { label: "Bọt aquafaba", ml: 15, color: "#F3EBDD" }
      ]
    },
    {
      name: "Mưa Sài Gòn",
      glass: "highball",
      method: "Build",
      year: "2024",
      strength: "Nhẹ",
      note: "Ly cao, nhiều đá, trà ô long lạnh và sả: uống cho một chiều mưa bất chợt.",
      garnish: "Cọng sả đập dập",
      venue: "Thực đơn Mùa Mưa",
      layers: [
        { label: "Rum trắng", ml: 40, color: "#A9D3D2" },
        { label: "Siro sả", ml: 15, color: "#D9C85E" },
        { label: "Trà ô long lạnh", ml: 70, color: "#C9862E" },
        { label: "Soda", ml: 55, color: "#D8EEF0" }
      ]
    },
    {
      name: "Đêm Hẻm Đèn Lồng",
      glass: "rocks",
      method: "Stir",
      year: "2021",
      strength: "Đậm",
      note: "Whisky, vermouth đỏ và bitters cacao Bến Tre, khuấy chậm trên một viên đá lớn.",
      garnish: "Vỏ cam đốt",
      venue: "Thực đơn Hẻm Đèn Lồng",
      layers: [
        { label: "Whisky mạch nha", ml: 45, color: "#B8742A" },
        { label: "Vermouth đỏ", ml: 20, color: "#B23A48" },
        { label: "Bitters cacao", ml: 5, color: "#5A1E26" }
      ]
    },
    {
      name: "Sen Hồ Tây",
      glass: "nick",
      method: "Shake",
      year: "2022",
      strength: "Không cồn",
      note: "Một ly không cồn đủ tinh tế để không ai phải hỏi “ly của bạn có rượu không?”.",
      garnish: "Cánh sen sấy",
      venue: "Thực đơn Lầu Mười Bốn",
      layers: [
        { label: "Trà sen", ml: 60, color: "#9ED3C4" },
        { label: "Nước dừa", ml: 30, color: "#D8EEF0" },
        { label: "Siro hạt sen", ml: 15, color: "#E7C98A" },
        { label: "Bọt sữa yến mạch", ml: 15, color: "#F3EBDD" }
      ]
    }
  ],

  skills: [
    {
      group: "Kỹ thuật",
      items: [
        { name: "Cocktail cổ điển", note: "Thuộc lòng 120 công thức kinh điển" },
        { name: "Ủ & lên men", note: "Chanh muối, shrub, kombucha nhà làm" },
        { name: "Siro & bitters", note: "Tự nấu 30+ loại từ nguyên liệu Việt" },
        { name: "Đá trong suốt", note: "Đông đá theo hướng, cắt tay từng viên" }
      ]
    },
    {
      group: "Quầy & đội",
      items: [
        { name: "Thiết kế thực đơn", note: "Từ ý tưởng, giá vốn đến bản in" },
        { name: "Không cồn", note: "Mỗi thực đơn luôn có 2 ly zero-proof" },
        { name: "Đào tạo bartender", note: "Đã kèm 25 bạn trẻ vào nghề" },
        { name: "Quầy bar di động", note: "Tiệc 20–300 khách, tự setup trong 2 giờ" }
      ]
    }
  ],

  projects: [
    {
      title: "Mùa Mưa",
      venue: "Gác Xép 1930",
      category: "Thực đơn theo mùa",
      year: "2024",
      role: "Thiết kế thực đơn & đào tạo quầy",
      summary: "Tám ly lấy cảm hứng từ những cơn mưa chiều Sài Gòn, dùng trà, sả và chanh muối.",
      result: { value: "+32%", label: "doanh thu quầy sau ba tháng" },
      cover: "img/photo/coupe-sour.jpg",
      coverAlt: "Ly coupe Chanh Muối Sour phủ bọt mịn trên bàn đá cẩm thạch, rèm nhung xanh phía sau",
      items: [
        { name: "Chanh Muối Sour", notes: "gin · chanh muối · aquafaba", price: "185k" },
        { name: "Mưa Sài Gòn", notes: "rum · ô long · sả", price: "165k" },
        { name: "Mái Hiên", notes: "brandy · mận · tiêu Phú Quốc", price: "195k" },
        { name: "Cầu Vồng Muộn", notes: "không cồn · ổi · húng quế", price: "120k" }
      ]
    },
    {
      title: "Chuyện Trong Hẻm",
      venue: "Hẻm Đèn Lồng",
      category: "Thực đơn chữ ký",
      year: "2021",
      role: "Bartender trưởng, đồng sáng tạo",
      summary: "Thực đơn đêm kể chuyện con hẻm cũ, mỗi ly gắn với một ngôi nhà trong hẻm.",
      result: { value: "Top 10", label: "quầy bar được độc giả Đêm Phố bình chọn" },
      cover: "img/photo/rocks-whisky.jpg",
      coverAlt: "Ly rocks whisky với đá trên mặt quầy gỗ tối",
      items: [
        { name: "Đêm Hẻm Đèn Lồng", notes: "whisky · vermouth · cacao", price: "210k" },
        { name: "Nhà Số 7", notes: "mezcal · tắc · ớt hiểm", price: "190k" },
        { name: "Tiệm Thuốc Bắc", notes: "gin · cam thảo · táo đỏ", price: "185k" }
      ]
    },
    {
      title: "Trên Mây",
      venue: "Lầu Mười Bốn",
      category: "Thực đơn không cồn",
      year: "2022",
      role: "Cố vấn thực đơn",
      summary: "Sáu ly zero-proof cho rooftop, để người lái xe và người không uống rượu vẫn có ly đẹp nhất.",
      result: { value: "1/3", label: "số ly bán ra mỗi tối là không cồn" },
      cover: "img/photo/zero-proof.jpg",
      coverAlt: "Một ly nhỏ không cồn trên mặt bàn tròn xanh đậm viền đồng, nắng chiếu xiên",
      items: [
        { name: "Sen Hồ Tây", notes: "trà sen · dừa · hạt sen", price: "110k" },
        { name: "Gió Bấc", notes: "gừng · bưởi · soda", price: "95k" },
        { name: "Trăng Non", notes: "vải · hoa nhài · tonic", price: "105k" }
      ]
    }
  ],

  experience: [
    { company: "Gác Xép 1930", role: "Head Bartender", period: "2023 – nay", location: "Quận 1", summary: "Xây chương trình cocktail theo mùa và đội quầy 6 người." },
    { company: "Lầu Mười Bốn Rooftop", role: "Bartender trưởng ca", period: "2019 – 2023", location: "Quận 3", summary: "Phục vụ 300 khách mỗi tối, mở dòng thực đơn không cồn." },
    { company: "Hẻm Đèn Lồng", role: "Bartender", period: "2016 – 2019", location: "Quận 5", summary: "Đồng sáng tạo thực đơn chữ ký đầu tiên của quán." },
    { company: "Quán Gỗ Mộc", role: "Barback", period: "2014 – 2016", location: "Đà Lạt", summary: "Rửa ly, cắt đá, và học nghề từ những người thầy đầu tiên." }
  ],

  awards: [
    { title: "Quán quân", issuer: "Lưới Bạc Mixology Cup", year: "2024" },
    { title: "Ly cocktail của năm", issuer: "Tạp chí Đêm Phố", year: "2023" },
    { title: "Top 3 toàn quốc", issuer: "Cuộc thi Pha chế Ba Miền", year: "2022" },
    { title: "Giải Sáng tạo Không cồn", issuer: "Hội Pha chế Trẻ phía Nam", year: "2021" }
  ],

  testimonials: [
    { quote: "Khoa thiết kế riêng sáu ly cho tiệc cưới của chúng tôi. Đến giờ khách vẫn nhắc ly Sen Hồ Tây.", name: "Chị Mai Phương", role: "Cô dâu, tiệc cưới 120 khách" },
    { quote: "Pha nhanh, nói chuyện duyên, và luôn hỏi khách đã có người đưa về chưa.", name: "Anh Tôn Thất Huy", role: "Khách quen Gác Xép 1930" },
    { quote: "Thực đơn Mùa Mưa giúp quầy tăng doanh thu mà không cần một chương trình giảm giá nào.", name: "Bà Lưu Ngọc Hân", role: "Chủ quán Gác Xép 1930" }
  ],

  booking: {
    title: "Bạn lo khách mời, tôi lo quầy bar.",
    types: ["Tiệc riêng", "Tiệc cưới", "Ra mắt thương hiệu", "Workshop pha chế"],
    note: "Thực đơn riêng 4–6 ly, quầy bar di động, luôn có lựa chọn không cồn cho mọi khách."
  },

  responsible: "Thưởng thức có trách nhiệm · Không phục vụ người dưới 18 tuổi · Đã uống rượu bia, không lái xe.",

  contact: {
    email: "khoa.bartender@example.com",
    phone: "0900 000 000",
    message: "Một buổi tối riêng, một thực đơn chỉ của bạn.",
    links: [
      { label: "Instagram", url: "#", handle: "@khoa.sauquay" },
      { label: "Facebook", url: "#", handle: "Khoa Sau Quầy" },
      { label: "Zalo", url: "#", handle: "0900 000 000" }
    ]
  }
};
