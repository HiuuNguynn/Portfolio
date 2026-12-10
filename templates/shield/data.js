/*
  shield · data.js: every piece of content lives here.

  Standard fields follow docs/SCHEMA.md. Optional template-specific fields
  (each one has a fallback, so they can be deleted safely):

  profile.photo         string   main portrait (img/photo/*.jpg). Fallback: profile.avatar, then initials.
  profile.photoAlt      string   descriptive alt text for the portrait
  profile.photoPos      string   CSS object-position focal point, e.g. "50% 28%" (default "50% 30%")
  profile.photoCaption  string   small caption under the hero photo ("" or missing hides it)
  profile.photo2 / photo2Alt / photo2Pos / photo2Caption
                        second photo in the contact section (fallback: profile.photo)
  profile.since         string   short line under the name, e.g. "Đà Nẵng, từ 2016"
  profile.underline     string   ONE phrase inside profile.tagline that gets a hand-drawn underline
  profile.figure        {value, text}   the big numeral in About, read as one sentence
                                        (fallback: stats[0].value + stats[0].label)
  profile.worksheet     {title, who, rows:[[label, value]], note}
                        the "A4 sheet after the first meeting" in About; values are set in handwriting
                        (missing = the sheet is hidden and the bio takes the full width)
  experience[].tab      string   short label on the folder tab (fallback: period)
  projects[].stage      string   key of the life stage this case sits on (see lifeStages)
  lifeStages            [{key, label, hint?, image?, imageAlt?, pos?, caption?, note?}]
                        the family timeline under the umbrella. image = a real photo for that stage.
                        A stage with no matching project shows its `note` instead of a case.
                        If lifeStages is missing, every project becomes its own stop (image = project.cover).
  sections              { about|experience|activities|journey|contact : {eyebrow, title, lead?} }
                        heading overrides; wrap ONE phrase in *asterisks* for an italic phrase.
                        sections.journey.note = small caption under the journey heading (missing or "" hides it).
  meta.credit           string   small credit line in the footer, e.g. the photo source
  contact.note          string   small honest disclaimer under the contact rows

  Photos: demo photos from Unsplash, credits in img/photo/CREDITS.md.
  Replace them with the client's own photos; keep the same slots and the crops still work.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Đinh Thu Hiền · Tư vấn tài chính & bảo hiểm gia đình",
    description: "Đinh Thu Hiền tư vấn tài chính và bảo hiểm cho gia đình trẻ ở Đà Nẵng từ 2016. Tính quỹ dự phòng trước, chọn bảo hiểm sau, không hứa lợi nhuận.",
    credit: "Ảnh minh hoạ: Unsplash"
  },

  profile: {
    name: "Đinh Thu Hiền",
    shortName: "Thu Hiền",
    role: "Tư vấn tài chính & bảo hiểm gia đình",
    since: "Đà Nẵng, từ 2016",
    tagline: "Trước khi nói đến bảo hiểm, mình hỏi bạn một câu: nếu một người trong nhà phải nghỉ việc ba tháng, nhà mình trụ được bao lâu?",
    underline: "nhà mình trụ được bao lâu",
    bio: [
      "Năm 2015 bố mình nằm viện 47 ngày. Nhà có tiền tiết kiệm, nhưng không ai biết hợp đồng bảo hiểm của bố trả được những gì, và cuối cùng nó trả rất ít.",
      "Sau đó mình ngồi quầy ngân hàng gần ba năm, gặp rất nhiều người ký hợp đồng mà chưa đọc trang loại trừ. Từ 2019 mình chuyển hẳn sang tư vấn, với một nguyên tắc: bạn chưa hiểu thì chưa ký.",
      "Mình không hứa lãi. Phần nào có đầu tư, mình nói rõ là có thể lên và có thể xuống."
    ],
    figure: {
      value: "142",
      text: "gia đình ở Đà Nẵng, Hội An và Tam Kỳ đã ngồi vẽ dòng tiền cùng mình tính đến tháng 11/2026. Khoảng một nửa không mua thêm gì sau buổi đầu, và như vậy cũng ổn."
    },
    location: "Tầng 3, 42 Trần Phú, Hải Châu, Đà Nẵng · tư vấn online toàn quốc",
    availability: "Lịch hẹn mới mở từ tháng 01/2027, mỗi tuần mình nhận bốn gia đình.",

    photo: "img/photo/portrait.jpg",
    photoAlt: "Đinh Thu Hiền mặc vest đen, tay chống cằm, mỉm cười trước một bức tường gạch",
    photoPos: "50% 30%",
    photoCaption: "Thu Hiền trước văn phòng trên đường Trần Phú, tháng 3/2026",
    photo2: "img/photo/portrait-full.jpg",
    photo2Alt: "Thu Hiền đứng chống tay bên hông, mặc vest đen và váy be, phía sau là cửa sổ trắng",
    photo2Pos: "52% 34%",
    photo2Caption: "Giờ hẹn quen thuộc: sáng thứ Bảy, 9 giờ",
    avatar: "",

    worksheet: {
      title: "Tờ A4 sau buổi đầu",
      who: "Anh Quân & chị Thảo, Sơn Trà · 09/2026",
      rows: [
        ["Thu nhập hai vợ chồng", "32 triệu / tháng"],
        ["Chi tiêu cố định", "18 triệu / tháng"],
        ["Quỹ dự phòng nên có", "6 tháng ≈ 108 triệu"],
        ["Hiện đang có", "41 triệu"],
        ["Phí bảo hiểm tối đa", "dưới 3 triệu / tháng"],
        ["Việc làm trước", "thẻ sức khoẻ cho bé Na"]
      ],
      note: "Tên đã đổi, số liệu làm tròn từ một buổi tư vấn thật."
    }
  },

  skills: [
    { group: "Tư vấn", items: ["Hoạch định tài chính cá nhân", "Bảo hiểm nhân thọ & sức khoẻ", "Quỹ dự phòng"] },
    { group: "Đồng hành", items: ["Kế hoạch hưu trí", "Hỗ trợ bồi thường", "Giải thích điều khoản"] }
  ],

  experience: [
    {
      company: "Văn phòng Tư vấn Gia Đình Nhỏ",
      role: "Chuyên viên hoạch định tài chính",
      period: "06/2022 – nay",
      tab: "2022 – nay",
      location: "Đà Nẵng",
      summary: "Tư vấn độc lập, không gắn với một hãng nào. Mỗi gia đình được lập quỹ dự phòng trước, chọn lớp bảo vệ sau, và mỗi tháng 9 mình hẹn xem lại hợp đồng một lần.",
      highlights: ["Rà soát định kỳ toàn bộ 96 hợp đồng đang quản lý", "Workshop “Tiền nhà mình” tối thứ Năm cuối tháng"],
      tags: ["Hoạch định", "Rà soát hợp đồng"]
    },
    {
      company: "Hạt Mầm Life",
      role: "Trưởng nhóm tư vấn bảo hiểm",
      period: "03/2019 – 05/2022",
      tab: "2019 – 2022",
      location: "Đà Nẵng",
      summary: "Dẫn nhóm sáu tư vấn viên. Mình đưa vào một bước bắt buộc: vẽ quyền lợi và điều khoản loại trừ ra giấy cho khách xem trước khi ký.",
      highlights: ["Tỉ lệ khách huỷ hợp đồng năm đầu giảm từ 11% xuống 4%", "Cùng khách làm 38 hồ sơ bồi thường, 35 hồ sơ được chi trả"],
      tags: ["Dẫn nhóm", "Đào tạo"]
    },
    {
      company: "Ngân hàng Lá Xanh, chi nhánh Hải Châu",
      role: "Chuyên viên khách hàng cá nhân",
      period: "07/2016 – 02/2019",
      tab: "2016 – 2019",
      location: "Đà Nẵng",
      summary: "Tư vấn tiết kiệm và vay mua nhà. Ở đây mình thấy rõ một khoản vay 15 năm có thể đè nặng thế nào khi người trụ cột ngã bệnh.",
      highlights: ["Hướng dẫn hơn 200 hồ sơ vay mua nhà", "Nhân viên dịch vụ của chi nhánh năm 2018"],
      tags: ["Tiết kiệm", "Vay mua nhà"]
    }
  ],

  education: [
    { school: "Đại học Kinh tế Đà Nẵng", degree: "Cử nhân Tài chính – Ngân hàng", period: "2012 – 2016" },
    { school: "Khoá Hoạch định tài chính cá nhân", degree: "Chứng chỉ nền tảng", period: "2021" }
  ],

  lifeStages: [
    { key: "cuoi", label: "Cưới", hint: "khoảng 27 tuổi",
      image: "img/photo/wedding.jpg", pos: "64% 30%",
      imageAlt: "Cô dâu áo dài đỏ và chú rể áo sơ mi trắng chắp tay trong lễ gia tiên, cạnh bố mẹ hai bên",
      caption: "Lễ gia tiên, Hoà Vang" },
    { key: "con", label: "Sinh con", hint: "khoảng 30 tuổi",
      image: "img/photo/baby.jpg", pos: "22% 50%",
      imageAlt: "Người mẹ trẻ ôm em bé mặc đồ ngủ vàng nhạt, cúi nhìn con",
      caption: "Bé Bơ, 4 tháng tuổi" },
    { key: "nha", label: "Mua nhà", hint: "khoảng 34 tuổi",
      image: "img/photo/family.jpg", pos: "55% 42%",
      imageAlt: "Người mẹ bế con gái nhỏ, đứng cạnh con gái lớn trước khóm cây xanh",
      caption: "Trước cửa nhà mới, Sơn Trà" },
    { key: "huu", label: "Nghỉ hưu", hint: "sau 60 tuổi",
      image: "img/photo/elder.jpg", pos: "62% 46%",
      imageAlt: "Cô cháu gái đeo kính ôm bà ngoại tóc bạc trong sân gạch",
      caption: "Bà ngoại, 86 tuổi",
      note: "Chặng xa nhất nhưng nên bắt đầu sớm nhất. Mình không hứa trước con số lãi; mình cùng bạn ước tính mỗi tháng sau 60 tuổi cần bao nhiêu, rồi mỗi năm xem lại một lần." }
  ],

  projects: [
    {
      title: "Hai lương giáo viên và một quỹ dự phòng",
      slug: "quy-du-phong",
      stage: "cuoi",
      category: "Vy & Minh, mới cưới",
      year: "2024",
      summary: "Hai bạn định mua một gói đầu tư 20 năm ngay sau đám cưới. Mình đề nghị khoan đã: để dành đủ sáu tháng chi tiêu trước, rồi chọn một gói sức khoẻ cơ bản 4,1 triệu một năm cho cả hai.",
      result: { value: "6 tháng", label: "chi tiêu đã có trong quỹ, sau 14 tháng" },
      steps: ["Ghi thu chi hai tháng", "Tách quỹ dự phòng riêng", "Chọn gói sức khoẻ cơ bản"]
    },
    {
      title: "Bốn gói sức khoẻ trên một trang giấy",
      slug: "don-be",
      stage: "con",
      category: "Chị Mai Anh, đón bé đầu lòng",
      year: "2025",
      summary: "Mình xếp bốn gói cho mẹ và bé lên một trang: phí, thời gian chờ, những gì không chi trả. Chị chọn gói rẻ thứ hai, vì nó trả thẳng cho bệnh viện gần nhà.",
      result: { value: "7,5%", label: "thu nhập dành cho phí, dưới mức 8% hai vợ chồng tự đặt" },
      steps: ["Xếp rủi ro theo thứ tự", "So sánh trên một trang", "Kiểm tra thời gian chờ"]
    },
    {
      title: "Khoản vay 1,2 tỷ và lớp bảo vệ giảm dần",
      slug: "giu-nha",
      stage: "nha",
      category: "Anh Tuấn & chị Linh, vay mua nhà",
      year: "2026",
      summary: "Họ vay 15 năm. Thay vì một hợp đồng lớn, mình chọn mức bảo vệ giảm dần theo dư nợ: đủ để trả hết nhà nếu người trụ cột gặp chuyện, và phí nhẹ hơn mỗi năm.",
      result: { value: "1,2 tỷ", label: "dư nợ được che nếu người trụ cột gặp chuyện" },
      steps: ["Tính dư nợ từng năm", "Chọn mức bảo vệ giảm dần", "Hẹn rà soát mỗi tháng 9"]
    }
  ],

  activities: [
    { org: "Nhóm Tiền Nhà Mình", role: "Dẫn workshop miễn phí cho bố mẹ trẻ", period: "2021 – nay", highlights: ["24 buổi, khoảng 300 phụ huynh"] },
    { org: "CLB Sinh viên Biết Tiêu", role: "Tình nguyện viên giáo dục tài chính", period: "2019 – nay", highlights: ["Soạn bộ bài tập ngân sách 30 ngày"] }
  ],

  testimonials: [
    { quote: "Chị Hiền vẽ hết ra giấy, mình hỏi đi hỏi lại vẫn kiên nhẫn. Lần đầu tiên mình hiểu cái hợp đồng mình ký.", name: "Chị Mai Anh", role: "mẹ của bé Bơ, khách từ 2021" }
  ],

  sections: {
    about: { eyebrow: "Về mình", title: "Bảo vệ trước, rồi mới tính chuyện lớn" },
    experience: { eyebrow: "Kinh nghiệm", title: "Từ quầy ngân hàng đến bàn cà phê", lead: "Ba nơi làm việc, một điều không đổi: nói rõ trước khi ký." },
    activities: { eyebrow: "Ngoài giờ", title: "Những buổi tối nói chuyện tiền" },
    journey: { eyebrow: "Bốn chặng", title: "Mỗi chặng đời, một mức che vừa đủ", note: "Ví dụ từ khách thật, tên đã được đổi." },
    contact: { eyebrow: "Liên hệ", title: "Hẹn một buổi cà phê" }
  },

  contact: {
    email: "thuhien.dinh@example.com",
    phone: "0900 000 000",
    message: "Buổi đầu 45 phút, miễn phí và không ký gì cả. Bạn mang theo câu hỏi và bảng lương nếu tiện, mình mang giấy bút.",
    note: "Nội dung chỉ để tham khảo. Quyền lợi bảo hiểm theo điều khoản của từng sản phẩm; mình không cam kết lợi nhuận đầu tư.",
    links: [
      { label: "Zalo", url: "#", handle: "0900 000 000" },
      { label: "Facebook", url: "#", handle: "/thuhien.taichinh" },
      { label: "LinkedIn", url: "#", handle: "in/dinhthuhien" }
    ]
  }
};
