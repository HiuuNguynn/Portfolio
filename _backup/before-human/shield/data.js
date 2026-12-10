/*
  shield · data.js — every piece of content lives here.

  Standard fields follow templates/SCHEMA.md. Optional template-specific fields
  (each one has a fallback, so they can be deleted safely):

  profile.chips      [string]                 hero emoji chips (fallback: first skill items)
  profile.badges     [string] (≤3)            floating speech bubbles around the hero portrait
  profile.note       string                   tiny handwritten promise under the hero buttons
  profile.avatarAlt  string                   second portrait for the contact card (fallback: avatar)
  profile.policy     {no, insured, since}     lines on the "policy card" in About (fallback: hidden rows)
  profile.promises   [{icon,title,text}] (≤2) the two benefit cards on the policy card
                                              (fallback: location / availability)
  experience[].tab   string                   short label on the folder tab (fallback: period)
  projects[].stage   string                   key of the life stage this case sits on (see lifeStages)
  lifeStages         [{key, emoji, label, hint?, note?, image?}]
                     the family life timeline under the umbrella. A stage with no matching
                     project shows its `note` instead of a case card. If lifeStages is missing,
                     every project becomes its own stop on the timeline.
  sections           { about|experience|activities|journey|contact : {eyebrow, title, lead?} }
                     heading overrides; wrap ONE phrase in *asterisks* for the italic accent.
                     sections.journey.note = small caption under the journey heading ("" hides it).
  contact.note       string                   small honest disclaimer under the contact rows
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Đinh Thu Hiền · Tư vấn tài chính & bảo hiểm",
    description: "Đinh Thu Hiền, tư vấn tài chính và bảo hiểm cho gia đình trẻ tại Đà Nẵng. Bảo vệ trước, đầu tư sau, minh bạch từng điều khoản."
  },

  profile: {
    name: "Đinh Thu Hiền",
    shortName: "Thu Hiền",
    role: "Tư vấn tài chính & bảo hiểm gia đình",
    tagline: "Mình giúp các gia đình trẻ hiểu rõ mình cần bảo vệ điều gì, bao nhiêu là vừa, trước khi nghĩ tới chuyện đầu tư.",
    bio: [
      "Mình từng ngồi quầy ngân hàng và gặp rất nhiều gia đình mua bảo hiểm mà không rõ mình được gì.",
      "Giờ mình ngồi cùng bạn vẽ ra dòng tiền và những rủi ro thật, rồi mới chọn sản phẩm vừa túi.",
      "Mình không hứa lợi nhuận, chỉ hứa giải thích đến khi bạn thật sự hiểu."
    ],
    location: "Đà Nẵng · tư vấn online toàn quốc",
    availability: "Nhận lịch hẹn mới từ tháng 01/2027",
    avatar: "img/avatar.svg",
    avatarAlt: "img/avatar-wave.svg",
    chips: ["🛡️ Nhân thọ", "🏥 Sức khoẻ", "🏡 Mua nhà", "🌅 Hưu trí"],
    badges: ["☂️ Bảo vệ trước, đầu tư sau", "📑 Đọc kỹ điều khoản cùng bạn", "🤝 140+ gia đình"],
    note: "Không hứa lãi, chỉ hứa minh bạch.",
    policy: { no: "ĐTH-2016-0912", insured: "Gia đình bạn", since: "Từ 2016 · không kỳ hạn" },
    promises: [
      { icon: "🧾", title: "Minh bạch phí", text: "Phí, thời gian chờ và điều khoản loại trừ đều ghi rõ trên giấy." },
      { icon: "⏰", title: "Có mặt khi cần", text: "Cùng bạn chuẩn bị hồ sơ bồi thường trong 24 giờ làm việc." }
    ]
  },

  stats: [
    { value: "9", label: "năm trong nghề" },
    { value: "140+", label: "gia đình đồng hành" },
    { value: "96%", label: "khách tự tái tục" },
    { value: "38", label: "hồ sơ bồi thường hỗ trợ" }
  ],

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
      summary: "Tư vấn độc lập cho gia đình trẻ: lập quỹ dự phòng, chọn lớp bảo vệ vừa túi và rà soát hợp đồng mỗi năm.",
      highlights: ["Đồng hành cùng 140+ gia đình", "Rà soát định kỳ 100% hợp đồng đang quản lý", "Workshop miễn phí mỗi tháng"],
      tags: ["Hoạch định", "Rà soát hợp đồng"]
    },
    {
      company: "Hạt Mầm Life",
      role: "Trưởng nhóm tư vấn bảo hiểm",
      period: "03/2019 – 05/2022",
      tab: "2019 – 2022",
      location: "Đà Nẵng",
      summary: "Dẫn nhóm 6 tư vấn viên, xây quy trình giải thích điều khoản bằng hình vẽ trước khi khách ký.",
      highlights: ["Tỉ lệ huỷ hợp đồng năm đầu giảm còn 4%", "Soạn bộ thẻ minh hoạ quyền lợi", "Hỗ trợ 38 hồ sơ bồi thường"],
      tags: ["Dẫn nhóm", "Đào tạo"]
    },
    {
      company: "Ngân hàng Lá Xanh",
      role: "Chuyên viên khách hàng cá nhân",
      period: "07/2016 – 02/2019",
      tab: "2016 – 2019",
      location: "Đà Nẵng",
      summary: "Tư vấn tiết kiệm và khoản vay mua nhà, nơi mình bắt đầu quan tâm đến chuyện bảo vệ khoản vay.",
      highlights: ["Nhân viên dịch vụ xuất sắc 2018", "Hướng dẫn 200+ hồ sơ vay mua nhà"],
      tags: ["Tiết kiệm", "Vay mua nhà"]
    }
  ],

  education: [
    { school: "Đại học Kinh tế", degree: "Cử nhân Tài chính – Ngân hàng", period: "2012 – 2016" },
    { school: "Khoá Hoạch định tài chính cá nhân", degree: "Chứng chỉ nền tảng", period: "2021" }
  ],

  lifeStages: [
    { key: "cuoi", emoji: "💍", label: "Cưới", hint: "khoảng 27 tuổi" },
    { key: "con", emoji: "👶", label: "Sinh con", hint: "khoảng 30 tuổi" },
    { key: "nha", emoji: "🏡", label: "Mua nhà", hint: "khoảng 34 tuổi" },
    { key: "huu", emoji: "🌅", label: "Nghỉ hưu", hint: "sau 60 tuổi",
      note: "Chặng xa nhất cần chuẩn bị sớm nhất. Mình cùng bạn ước tính nhu cầu, không hứa trước con số.",
      image: "img/stage-retire.svg" }
  ],

  projects: [
    {
      title: "Quỹ dự phòng cho đôi mới cưới 💍",
      slug: "quy-du-phong",
      stage: "cuoi",
      category: "Mới cưới",
      year: "2024",
      summary: "Giúp một cặp vợ chồng trẻ tách quỹ dự phòng trước, rồi mới chọn gói bảo vệ sức khoẻ cơ bản.",
      result: { value: "6 tháng", label: "chi tiêu có dự phòng" },
      steps: ["Ghi thu chi 2 tháng", "Chia tiền vào 3 hũ", "Chọn gói sức khoẻ cơ bản"],
      cover: "img/case-wedding.svg"
    },
    {
      title: "Đón bé đầu lòng 👶",
      slug: "don-be",
      stage: "con",
      category: "Gia đình có con nhỏ",
      year: "2025",
      summary: "So sánh bốn gói sức khoẻ cho mẹ và bé trên một trang, giữ tổng phí dưới 8% thu nhập.",
      result: { value: "< 8%", label: "thu nhập dành cho phí" },
      steps: ["Xếp rủi ro ưu tiên", "Bảng so sánh một trang", "Kiểm tra thời gian chờ"],
      cover: "img/case-baby.svg"
    },
    {
      title: "Mua nhà, giữ nhà 🏡",
      slug: "giu-nha",
      stage: "nha",
      category: "Vay mua nhà",
      year: "2026",
      summary: "Thiết kế lớp bảo vệ giảm dần theo dư nợ, để nếu có biến cố gia đình vẫn giữ được căn nhà.",
      result: { value: "1,2 tỷ", label: "dư nợ được che chắn" },
      steps: ["Tính dư nợ từng năm", "Chọn mức bảo vệ giảm dần", "Hẹn rà soát mỗi năm"],
      cover: "img/case-home.svg"
    }
  ],

  activities: [
    { org: "Nhóm Tiền Nhà Mình", role: "Dẫn workshop miễn phí cho bố mẹ trẻ", period: "2021 – nay", highlights: ["24 buổi · 300+ phụ huynh"] },
    { org: "CLB Sinh viên Biết Tiêu", role: "Tình nguyện viên giáo dục tài chính", period: "2019 – nay", highlights: ["Bộ bài tập ngân sách 30 ngày"] }
  ],

  testimonials: [
    { quote: "Chị Hiền vẽ hết ra giấy, mình hỏi đi hỏi lại vẫn kiên nhẫn. Lần đầu mình hiểu hợp đồng mình ký.", name: "Chị Mai Anh", role: "mẹ của bé Bơ, khách từ 2021" }
  ],

  sections: {
    about: { eyebrow: "Vài dòng về mình", title: "Bảo vệ trước, *rồi mới tính chuyện lớn*" },
    experience: { eyebrow: "Chặng đường đã qua", title: "Từ quầy ngân hàng đến *bàn cà phê*", lead: "Ba nơi làm việc, một điều không đổi: nói rõ trước khi ký." },
    activities: { eyebrow: "Ngoài giờ tư vấn", title: "Kiến thức tài chính *cho mọi nhà*" },
    journey: { eyebrow: "Một chiếc ô cho từng chặng", title: "Hành trình *của một gia đình*" },
    contact: { eyebrow: "Cảm ơn bạn đã ghé", title: "Cùng chọn *một chiếc ô vừa vặn*" }
  },

  contact: {
    email: "thuhien.dinh@example.com",
    phone: "0900 000 000",
    message: "Một buổi cà phê 45 phút, miễn phí và không cần ký gì cả. Bạn mang câu hỏi, mình mang giấy bút.",
    note: "Nội dung chỉ để tham khảo. Quyền lợi bảo hiểm theo điều khoản của từng sản phẩm; mình không cam kết lợi nhuận đầu tư.",
    links: [
      { label: "Zalo", url: "#", handle: "0900 000 000" },
      { label: "Facebook", url: "#", handle: "/thuhien.taichinh" },
      { label: "LinkedIn", url: "#", handle: "in/dinhthuhien" }
    ]
  }
};
