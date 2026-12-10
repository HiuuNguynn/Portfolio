/* Nội dung demo: nhân vật, trường, học bổng và mọi tổ chức đều hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.
   Ảnh trong img/photo/ là ảnh Unsplash minh hoạ (nguồn ở img/photo/CREDITS.md). Ảnh thật của khách thay vào đúng các đường dẫn bên dưới.

   Template "scholar" dùng schema chung (docs/SCHEMA.md). Template chỉ hiện:
   4 dòng điểm, 6 mục hồ sơ, 3 kinh nghiệm, 6 huy hiệu (hoạt động + giải thưởng), 3 dự án.

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.photo        Ảnh chân dung kiểu ảnh thẻ, kẹp lên bìa hồ sơ (dọc 4:5 hoặc 3:4)   (thiếu: profile.avatar, rồi chữ cái đầu tên)
   profile.photoAlt     Mô tả ảnh chân dung                                              (thiếu: "Ảnh chân dung <tên>")
   profile.heroImage    Ảnh nền đầu trang: thư viện, giảng đường, sân trường (ngang)      (thiếu: nền xanh đậm kẻ dòng)
   profile.heroImageAlt Mô tả ảnh nền
   profile.heroCaption  Chú thích nhỏ ở góc ảnh nền                                      (thiếu: ẩn)
   profile.major        Ngành dự định, in trong ô "Ngành dự định" trên bìa hồ sơ          (thiếu: bỏ ô này)
   profile.fields       [{ label, value }] thay toàn bộ các ô trên bìa hồ sơ (tối đa 4)    (thiếu: tự lấy từ major, education, location, dossier.term)
   profile.facts        [{ label, text }] 2 dòng mục tiêu / sự thật ở phần Giới thiệu      (thiếu: ẩn)
   profile.tagline      Lời tự giới thiệu trên bìa. Bọc **một cụm từ** để gạch chân tay

   stats[].max          Thang điểm, ví dụ "9.0": vẽ thanh điểm và hiện "/9.0"             (thiếu: chỉ hiện điểm)
   stats[].detail       Dòng nhỏ dưới tên bài thi, ví dụ điểm từng kỹ năng                (thiếu: ẩn)
   scorecard            { title, no, stamp } tiêu đề, mã hồ sơ (in cả trên bìa) và con dấu (thiếu: chữ mặc định)

   dossier              Bìa kẹp hồ sơ ở phần Giới thiệu, danh sách tự đánh dấu khi cuộn tới (thiếu: ẩn bìa)
     .title             nhãn trên gáy bìa
     .term              kỳ nhập học
     .items             [{ text, done, note? }] tối đa 6 dòng; done:false là việc đang chờ
     .stamp             chữ trên con dấu cam

   essay                Trích bài luận trên giấy kẻ dòng, ở phần Hành trình              (thiếu: ẩn)
     .label .title .lines (2–4 câu) .words .note (lời phê viết tay ở lề)

   activities[].mark    Chữ in trên huy hiệu, ngắn (≤ 10 ký tự)                          (thiếu: năm trong period)
   awards[]             hiện thành huy hiệu có nơ cạnh các hoạt động                     (thiếu: ẩn)
   boardPhoto           { src, alt, caption } một tấm ảnh in ghim trên bảng nỉ ngoại khoá (thiếu: ẩn)
   projects[].cover     Ảnh dự án (ngang, 4:3 đẹp nhất); projects[].coverAlt mô tả ảnh   (thiếu: chỉ hiện chữ)

   contact.signoff      Dòng viết tay trên tấm thiệp trong phong bì                       (thiếu: ẩn)
   contact.seal         Chữ trên con dấu sáp, 1–3 ký tự                                   (thiếu: chữ cái đầu tên)
   contact.cardPhoto    Ảnh in trên tấm thiệp trong phong bì; contact.cardPhotoAlt mô tả  (thiếu: ảnh chân dung)
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Tôn Nữ Hà Phương · Hồ sơ du học",
    description: "Tôn Nữ Hà Phương, học sinh lớp 12 chuyên Anh: IELTS 8.0, SAT 1520, đang nộp hồ sơ du học và học bổng ngành Ngôn ngữ học."
  },

  profile: {
    name: "Tôn Nữ Hà Phương",
    shortName: "Hà Phương",
    accent: "Hà Phương",
    role: "Học sinh lớp 12 chuyên Anh",
    tagline: "Học sinh 12 chuyên Anh, đang nộp hồ sơ du học **Ngôn ngữ học**. Mình thích dạy, đọc và kể chuyện bằng **hai thứ tiếng**.",
    bio: [
      "Mình lớn lên ở Huế, học tiếng Anh từ chồng truyện cũ mẹ cất trong tủ.",
      "Ba năm chuyên Anh dạy mình rằng ngôn ngữ là cách để người ta hiểu nhau, không chỉ là điểm số.",
      "Mình muốn học Ngôn ngữ học để sau này làm sách song ngữ cho trẻ em vùng xa."
    ],
    location: "TP. Huế",
    availability: "Dự kiến nhập học mùa thu 2027",
    major: "Ngôn ngữ học, kèm chứng chỉ giảng dạy tiếng Anh",
    photo: "img/photo/portrait.jpg",
    photoAlt: "Hà Phương mặc áo len xám, tựa cằm trên cuốn sách mở trong lớp học",
    heroImage: "img/photo/library.jpg",
    heroImageAlt: "Phòng đọc thư viện trần vòm gỗ, kệ sách hai tầng và đèn bàn xanh",
    heroCaption: "Phòng đọc kiểu mình mong được ngồi vào mùa thu 2027",
    cv: "#",
    facts: [
      { label: "Mục tiêu 2027", text: "Ngành Ngôn ngữ học, kèm chứng chỉ giảng dạy tiếng Anh." },
      { label: "Thói quen", text: "Mỗi tuần một cuốn sách, xen kẽ tiếng Việt và tiếng Anh." }
    ]
  },

  stats: [
    { value: "8.0", max: "9.0", label: "IELTS Academic", detail: "L 8.5 · R 9.0 · W 7.0 · S 7.5" },
    { value: "1520", max: "1600", label: "SAT", detail: "Đọc–Viết 760 · Toán 760" },
    { value: "9.6", max: "10", label: "GPA lớp 10–12", detail: "Thủ khoa đầu vào" },
    { value: "3", max: "5", label: "học bổng đã đậu", detail: "2 hồ sơ đang chờ" }
  ],

  scorecard: { title: "Bảng điểm học thuật", no: "HP-2027-0412", stamp: "Đã xác nhận" },

  dossier: {
    title: "Hồ sơ du học",
    term: "Mùa thu 2027",
    stamp: "Đã nộp",
    items: [
      { text: "Bảng điểm THPT ba năm", done: true },
      { text: "IELTS 8.0 · SAT 1520", done: true },
      { text: "Bài luận chính 650 từ", done: true },
      { text: "Hai thư giới thiệu", done: true },
      { text: "Hồ sơ hoạt động ngoại khoá", done: true },
      { text: "Phỏng vấn học bổng", done: false, note: "12/2026" }
    ]
  },

  essay: {
    label: "Bài luận chính · trích",
    title: "Những cuốn truyện có hai thứ tiếng",
    lines: [
      "Mùa hè năm lớp 10, mình dạy tiếng Anh cho mười bốn đứa trẻ ở một bản nhỏ trên A Lưới.",
      "Không máy chiếu, không giáo trình, chỉ có chồng truyện tranh mình tự dịch và chép tay hai thứ tiếng.",
      "Buổi cuối, bé Y Lan đọc to cả trang mà không cần ai nhắc."
    ],
    words: "612 / 650 từ",
    note: "Giữ câu cuối nhé! — cô Hạnh"
  },

  skills: [
    { group: "Ngôn ngữ", items: ["Tiếng Anh C1", "Tiếng Nhật N4", "Dịch song ngữ"] },
    { group: "Kỹ năng", items: ["Tranh biện", "Thuyết trình", "Biên tập"] }
  ],

  experience: [
    {
      company: "Dự án Cánh Diều Xanh",
      role: "Trợ giảng tiếng Anh tình nguyện",
      period: "06/2025 – nay",
      location: "A Lưới, Huế",
      summary: "Mỗi hè lên bản dạy tiếng Anh qua truyện tranh cho học sinh lớp 3–5.",
      highlights: ["Soạn 24 bài học từ truyện tự dịch", "Lớp tăng từ 14 lên 40 em sau hai mùa hè"],
      tags: ["Giảng dạy", "Soạn bài"]
    },
    {
      company: "Nhà sách Thiên Thanh",
      role: "Thực tập biên tập sách thiếu nhi",
      period: "07/2025 – 08/2025",
      location: "TP. Huế",
      summary: "Đọc soát bản dịch và góp ý lời thoại cho bộ truyện tranh song ngữ.",
      highlights: ["Soát 6 đầu sách trước khi in"],
      tags: ["Biên tập", "Dịch thuật"]
    },
    {
      company: "Tuần lễ Văn hoá Hương Giang",
      role: "Tình nguyện viên phiên dịch",
      period: "04/2024",
      location: "TP. Huế",
      summary: "Dẫn đoàn khách quốc tế tham quan và phiên dịch tại các buổi trình diễn.",
      highlights: ["Hỗ trợ hơn 120 khách trong 5 ngày"],
      tags: ["Phiên dịch"]
    }
  ],

  education: [
    { school: "THPT Chuyên Ngữ Lam Giang", degree: "Lớp 12 chuyên Anh", period: "2024 – 2027", note: "GPA 9.6/10" }
  ],

  activities: [
    { org: "CLB Tranh biện tiếng Anh", role: "Chủ nhiệm", period: "2025 – nay", mark: "Debate" },
    { org: "Báo tường song ngữ The Lantern", role: "Biên tập viên", period: "2024 – nay", mark: "Lantern" },
    { org: "Hội nghị Mô phỏng Lam Giang", role: "Đại biểu xuất sắc", period: "2025", mark: "MUN" },
    { org: "CLB Đàn tranh", role: "Thành viên", period: "2024 – nay", mark: "Đàn tranh" }
  ],

  boardPhoto: {
    src: "img/photo/club.jpg",
    alt: "Nhóm bạn ôm hoa chụp ảnh trên bãi cỏ trước toà nhà trường",
    caption: "Buổi chia tay khoá trên của CLB Tranh biện, 5/2026"
  },

  awards: [
    { title: "Giải Nhất HSG tiếng Anh cấp tỉnh", issuer: "Kỳ thi học sinh giỏi", year: "2026" },
    { title: "Học bổng Mùa hè Sao Biển", issuer: "Quỹ Sao Biển", year: "2025" }
  ],

  projects: [
    {
      title: "Góc sách hai thứ tiếng",
      slug: "goc-sach",
      category: "Cộng đồng",
      year: "2025",
      summary: "Tủ sách song ngữ tự dịch cho ba điểm trường ở A Lưới, mỗi trang có tiếng Việt và tiếng Anh song song.",
      result: { value: "212", label: "cuốn sách đã tặng" },
      steps: ["Gom sách cũ", "Dịch & chép tay", "Đặt tủ 3 điểm trường", "Phiếu mượn – trả"],
      cover: "img/photo/class.jpg",
      coverAlt: "Học sinh tiểu học ngồi học trong lớp, bảng xanh và tranh treo tường phía sau",
      link: "#"
    },
    {
      title: "Podcast “Nói đi, đừng ngại”",
      slug: "podcast",
      category: "Truyền thông",
      year: "2026",
      summary: "Mười hai tập podcast bảy phút giúp học sinh tỉnh lẻ bớt sợ nói tiếng Anh.",
      result: { value: "4.800", label: "lượt nghe" },
      steps: ["Phỏng vấn 20 bạn", "Viết kịch bản", "Thu bằng điện thoại", "Đọc phản hồi"],
      cover: "img/photo/podcast.jpg",
      coverAlt: "Một bạn nữ ngồi ghi chép bên bàn, điện thoại dựng trước mặt để thu âm",
      link: "#"
    },
    {
      title: "Khảo sát thói quen đọc",
      slug: "khao-sat",
      category: "Nghiên cứu nhỏ",
      year: "2026",
      summary: "Khảo sát học sinh ba trường về thói quen đọc, đoạt giải Ba nghiên cứu khoa học cấp trường.",
      result: { value: "350", label: "học sinh tham gia" },
      steps: ["Thiết kế bảng hỏi", "Thu 350 phiếu", "Vẽ biểu đồ", "Trình bày trước hội đồng"],
      cover: "img/photo/survey.jpg",
      coverAlt: "Nhóm học sinh mặc áo đồng phục trắng tạo dáng bên cửa sổ lớp học",
      link: "#"
    }
  ],

  contact: {
    email: "haphuong.ton@example.com",
    phone: "0900 000 000",
    message: "Thầy cô, nhà tuyển sinh hay bạn nào cũng đang làm hồ sơ, cứ nhắn mình nhé. Mình rất vui được trò chuyện.",
    signoff: "Hẹn gặp ở mùa thu 2027",
    cardPhoto: "img/photo/passport.jpg",
    cardPhotoAlt: "Cuốn hộ chiếu mở, các trang đóng nhiều dấu xuất nhập cảnh",
    seal: "HP",
    links: [
      { label: "LinkedIn", url: "#", handle: "/in/tonnuhaphuong" },
      { label: "Podcast", url: "#", handle: "Nói đi, đừng ngại" }
    ]
  }
};
