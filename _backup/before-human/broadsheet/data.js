/*
  broadsheet · data.js
  Toàn bộ nội dung trang nằm ở đây (window.PORTFOLIO). Xem templates/SCHEMA.md.

  Trường riêng của mẫu "broadsheet" (đều tuỳ chọn, thiếu thì tự ẩn hoặc dùng giá trị thay thế):
  - profile.tagline:  tít lớn trang nhất. Bọc *cụm từ* để biên tập viên khoanh bút xanh quanh nó.
  - profile.deck:     dòng sapo dưới tít (mặc định dùng profile.role).
  - profile.since:    "YYYY-MM-DD", ngày bắt đầu nghề → in "Năm thứ …" và "Số …" (số ngày cầm bút) trên măng-sét.
  - paper.motto:      câu châm ngôn ở "tai báo" bên trái măng-sét.
  - paper.ticker[]:   các dòng chạy trên băng "Tin nóng". Thiếu thì lấy từ giải thưởng và tên bài.
  - services[]:       { title, text } các mục "rao vặt" (dịch vụ), tối đa 4.
  - projects[].outlet, .readTime, .quote, .caption:
                      nơi đăng, thời lượng đọc, câu trích nổi bật và chú thích ảnh minh hoạ trong trang đọc.
  Ngày tháng trên măng-sét tự lấy theo ngày người xem mở trang.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Nghiêm Thanh Hà · Phóng viên & Biên tập viên",
    description: "Nghiêm Thanh Hà viết phóng sự dài, điều tra, kể chuyện dữ liệu và biên tập long-form. Mười một năm đi và viết về những người ít khi lên báo."
  },

  paper: {
    motto: "Nghe cho hết, kiểm cho kỹ, viết cho gọn.",
    ticker: [
      "“Những người giữ đê” đoạt Giải A, Giải Báo chí Đồng Bằng 2026",
      "Podcast “Chuyến tàu số 1” vượt 300.000 lượt nghe",
      "Nhận đặt bài phóng sự và biên tập long-form từ 01/2027",
      "Workshop “Hỏi câu thứ hai” mở lớp tháng 3 tại Hà Nội"
    ]
  },

  profile: {
    name: "Nghiêm Thanh Hà",
    shortName: "Thanh Hà",
    role: "Phóng viên · Biên tập viên",
    tagline: "Mười một năm đi và viết về *những người ít khi lên báo*.",
    deck: "Phóng viên phóng sự, biên tập viên long-form, sống và làm việc ở Hà Nội.",
    since: "2015-09-01",
    bio: [
      "Tôi vào nghề ở mục Bạn đọc của một tờ báo tỉnh, mỗi sáng mở hàng chục lá thư tay gửi về toà soạn.",
      "Từ đó tôi tin mọi bài báo tốt đều bắt đầu bằng việc ngồi xuống và nghe cho hết.",
      "Giờ tôi viết phóng sự dài, dựng bài dữ liệu và biên tập cho những cây bút trẻ."
    ],
    location: "Hà Nội",
    availability: "Nhận đặt bài từ 01/2027",
    avatar: "img/avatar.svg"
  },

  stats: [
    { value: "11", label: "năm cầm bút" },
    { value: "340+", label: "bài đã đăng" },
    { value: "4", label: "giải báo chí" },
    { value: "2,1 tr", label: "lượt đọc một bài" }
  ],

  skills: [
    { group: "Nghề", items: ["Phỏng vấn sâu", "Kiểm chứng", "Biên tập cấu trúc", "Dữ liệu & biểu đồ", "Podcast", "Ảnh tác nghiệp", "Tiếng Anh"] }
  ],

  services: [
    { title: "Phóng sự dài", text: "Nhận đề tài 3.000–8.000 chữ, kèm ảnh và ghi âm. Thực hiện 3–6 tuần." },
    { title: "Biên tập long-form", text: "Sửa cấu trúc, câu chữ và kiểm chứng. Hai vòng góp ý." },
    { title: "Kể chuyện dữ liệu", text: "Từ bảng số đến bài báo có biểu đồ đọc tốt trên điện thoại." },
    { title: "Đào tạo toà soạn", text: "Workshop phỏng vấn và viết phóng sự cho nhóm 8–15 người." }
  ],

  experience: [
    { company: "Nhật báo Hừng Đông", role: "Trưởng ban Phóng sự", period: "03/2022 – nay", location: "Hà Nội",
      summary: "Dẫn nhóm sáu phóng viên, biên tập các loạt bài dài và chuyên đề dữ liệu." },
    { company: "Tuần san Mái Hiên", role: "Phóng viên điều tra", period: "2019 – 2022", location: "Hà Nội",
      summary: "Theo đuổi các đề tài môi trường và lao động, mỗi đề tài từ hai đến bốn tháng." },
    { company: "Báo Đồng Bằng Mới", role: "Phóng viên thời sự", period: "2016 – 2019", location: "Cần Thơ",
      summary: "Đi khắp mười ba tỉnh miền Tây, viết tin, ghi chép và phóng sự ngắn." },
    { company: "Báo Bình Minh Bắc Bộ", role: "Biên tập viên mục Bạn đọc", period: "2015 – 2016", location: "Nam Định",
      summary: "Đọc, phân loại và trả lời thư bạn đọc; viết những bài đầu tiên." }
  ],

  education: [
    { school: "Học viện Truyền thông Hồ Tây", degree: "Cử nhân Báo chí", period: "2011 – 2015", note: "Khoá luận về phóng sự điều tra" }
  ],

  projects: [
    {
      title: "Những người giữ đê",
      slug: "giu-de",
      category: "Phóng sự",
      year: "2026",
      outlet: "Nhật báo Hừng Đông",
      readTime: "14 phút đọc",
      role: "Phóng viên chính",
      summary: "Mười ngày sống cùng đội tuần đê ở Đồng Tháp giữa mùa nước nổi.",
      problem: "Mỗi mùa lũ, báo chí chỉ nhắc đến đê khi đê vỡ. Gần như không ai kể về những người thức trắng để nó không vỡ.",
      idea: "Tôi ở lại mười ngày với một đội tuần tra bảy người, ghi từng ca trực bằng sổ tay và máy ghi âm, không phỏng vấn trên bờ.",
      quote: "Đê không biết ngủ, nên tụi tui cũng không.",
      steps: ["10 ngày, 7 nhân vật, 42 giờ ghi âm", "Bản đồ tuyến đê vẽ tay cùng đội trưởng", "Bài chính 6.000 chữ và 3 bài vệ tinh"],
      result: { value: "2,1 triệu", label: "lượt đọc tuần đầu" },
      tags: ["Phóng sự", "Miền Tây", "Thiên tai"],
      cover: "img/story-de.svg",
      caption: "Ca trực đêm trên tuyến đê bao, minh hoạ khắc gỗ.",
      link: "#"
    },
    {
      title: "Đường đi của một chai nhựa",
      slug: "chai-nhua",
      category: "Điều tra",
      year: "2025",
      outlet: "Tuần san Mái Hiên",
      readTime: "11 phút đọc",
      role: "Đồng tác giả",
      summary: "Gắn định vị vào hai mươi chai nhựa và đi theo chúng suốt bốn tháng.",
      problem: "Ai cũng nói chai nhựa được tái chế. Chưa ai đi theo một chai để xem nó thật sự về đâu.",
      idea: "Chúng tôi giấu thiết bị định vị trong 20 chai, bỏ vào thùng rác ở 5 quận, rồi lần theo từng tín hiệu.",
      quote: "Mười một trên hai mươi chai dừng lại ở một bãi đất trống ven sông.",
      steps: ["20 thiết bị định vị, 4 tháng theo dõi", "1.900 km hành trình được vẽ lại", "Đối chất với 6 cơ sở thu gom"],
      result: { value: "3", label: "cơ sở bị đình chỉ" },
      tags: ["Điều tra", "Môi trường"],
      cover: "img/story-nhua.svg",
      caption: "Hành trình của chai số 07, vẽ lại từ dữ liệu định vị.",
      link: "#"
    },
    {
      title: "Hà Nội nóng thêm bao nhiêu?",
      slug: "ha-noi-nong",
      category: "Dữ liệu",
      year: "2025",
      outlet: "Nhật báo Hừng Đông",
      readTime: "8 phút đọc",
      role: "Biên tập & dựng dữ liệu",
      summary: "Sáu mươi năm số liệu nhiệt độ, kể bằng một dải màu và ba gia đình.",
      problem: "Con số “nóng lên” quá trừu tượng với người đọc buổi sáng.",
      idea: "Tôi đặt dải nhiệt 60 năm cạnh ký ức của ba thế hệ trong cùng một con ngõ.",
      steps: ["Làm sạch 21.900 ngày số liệu", "Biểu đồ đọc tốt trên điện thoại", "Ba cuộc phỏng vấn cùng một ngõ"],
      result: { value: "+1,4°C", label: "so với thập niên 1960" },
      tags: ["Dữ liệu", "Khí hậu"],
      cover: "img/story-nhiet.svg",
      caption: "Dải nhiệt trung bình năm, 1965–2025.",
      link: "#"
    },
    {
      title: "Chợ đêm cuối cùng",
      slug: "cho-dem",
      category: "Ghi chép",
      year: "2024",
      outlet: "Tạp chí Phố Cũ",
      readTime: "12 phút đọc",
      role: "Tác giả",
      summary: "Ba mùa ghi chép ở một chợ đêm phố cổ trước ngày giải toả.",
      problem: "Chợ sắp đóng cửa, và những người bán ở đó sắp biến mất khỏi bản đồ.",
      idea: "Tôi đến chợ mỗi tối thứ Bảy trong chín tháng, viết theo nhịp ba mùa.",
      quote: "Bà bán chè bảo: chợ đóng thì mình đóng theo.",
      result: { value: "Giải B", label: "Giải Ngòi Bút Trẻ 2024" },
      tags: ["Ghi chép", "Đô thị"],
      cover: "img/story-cho.svg",
      caption: "Dãy hàng chè cuối chợ, tối thứ Bảy.",
      link: "#"
    },
    {
      title: "Chuyến tàu số 1",
      slug: "tau-so-1",
      category: "Podcast",
      year: "2023",
      outlet: "Kênh Ngõ Nhỏ",
      readTime: "8 tập · 35 phút",
      role: "Biên kịch & dẫn chuyện",
      summary: "Tám tập kể chuyện những người làm nghề trên chuyến tàu Bắc – Nam.",
      problem: "Đường sắt được nhắc nhiều về giá vé, ít khi về người.",
      idea: "Một chuyến 34 tiếng, tám nhân vật, mỗi người một tập.",
      result: { value: "300K", label: "lượt nghe" },
      tags: ["Podcast", "Âm thanh"],
      cover: "img/story-tau.svg",
      caption: "Đoàn tàu qua cầu sắt lúc rạng sáng.",
      link: "#"
    }
  ],

  awards: [
    { title: "Giải A · Giải Báo chí Đồng Bằng", issuer: "Những người giữ đê", year: "2026" },
    { title: "Giải Dữ liệu Mekong", issuer: "Hà Nội nóng thêm bao nhiêu?", year: "2025" },
    { title: "Giải B · Giải Ngòi Bút Trẻ", issuer: "Chợ đêm cuối cùng", year: "2024" },
    { title: "Bài điều tra của năm", issuer: "Tuần san Mái Hiên", year: "2021" }
  ],

  testimonials: [
    { quote: "Bài của chị Hà là bài báo duy nhất tôi in ra, dán lên tường nhà văn hoá ấp.", name: "Ông Lê Văn Tư", role: "Đội trưởng tuần đê, Đồng Tháp" },
    { quote: "Hà biên tập như thợ may: cắt đúng chỗ, giữ nguyên dáng người viết.", name: "Lương Khánh Vy", role: "Cây bút cộng tác, Tuần san Mái Hiên" },
    { quote: "Cô ấy luôn hỏi câu thứ hai, câu mà người khác quên hỏi.", name: "Đỗ Minh Quân", role: "Tổng biên tập, Nhật báo Hừng Đông" }
  ],

  contact: {
    email: "thanhha@example.com",
    phone: "0900 000 000",
    message: "Bạn có một câu chuyện cần được kể đến cùng?",
    links: [
      { label: "LinkedIn", url: "#", handle: "/nghiemthanhha" },
      { label: "Bản tin", url: "#", handle: "Thư Chủ Nhật" },
      { label: "Podcast", url: "#", handle: "Ngõ Nhỏ" }
    ]
  }
};
