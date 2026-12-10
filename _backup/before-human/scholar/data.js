/* Nội dung demo: nhân vật, trường, học bổng và mọi tổ chức đều hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Template "scholar" dùng schema chung (templates/SCHEMA.md). Template chỉ hiện:
   4 con số, 6 mục hồ sơ, 3 kinh nghiệm, 6 huy hiệu (hoạt động + giải thưởng), 3 dự án.

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.accent      Phần tên in nghiêng màu cam, ví dụ "Hà Phương"          (thiếu: hai chữ cuối của tên)
   profile.chips       3–5 chip có emoji dưới câu giới thiệu                     (thiếu: lấy từ skills)
   profile.badges      2–3 bong bóng nhỏ bay quanh ảnh chân dung                 (thiếu: ẩn)
   profile.avatarAlt   Ảnh thứ hai, hiện khi phong bì cuối trang mở ra          (thiếu: dùng avatar)
   profile.facts       [{ icon, label, text }] 2 thẻ nhỏ mục tiêu / sự thật    (thiếu: ẩn)
   profile.tagline     Có thể bọc **cụm từ** để gạch chân màu cam nhạt

   stats[].max         Thang điểm, ví dụ "9.0": vẽ vòng điểm và hiện "/9.0"    (thiếu: không có vòng)
   stats[].detail      Dòng nhỏ dưới nhãn, ví dụ điểm từng kỹ năng             (thiếu: ẩn)
   scorecard           { title, no, stamp } tiêu đề, mã số và con dấu của bảng điểm (thiếu: chữ mặc định)

   dossier             Bìa hồ sơ ở phần Giới thiệu, danh sách tự đánh dấu khi cuộn tới (thiếu: ẩn bìa)
     .title            nhãn trên gáy bìa
     .term             kỳ nhập học, in trên tem
     .items            [{ text, done, note? }] tối đa 6 dòng; done:false là việc đang chờ
     .stamp            chữ trên con dấu cam

   essay               Trích bài luận trên giấy kẻ dòng, ở phần Hành trình       (thiếu: ẩn)
     .label            loại bài luận
     .title            tiêu đề bài
     .lines            2–4 câu trích
     .words            số từ
     .note             lời phê viết tay ở lề

   activities[].emoji  biểu tượng giữa huy hiệu                                  (thiếu: ✦)
   awards[]            hiện thành huy hiệu nơ cạnh các hoạt động                (thiếu: ẩn)
   projects[].emoji    biểu tượng sau tiêu đề                                    (thiếu: ẩn)

   contact.signoff     Dòng viết tay trên tấm thiệp trong phong bì               (thiếu: ẩn)
   contact.seal        Chữ trên con dấu sáp, 1–3 ký tự                           (thiếu: chữ cái đầu tên)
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
    avatar: "img/avatar.svg",
    avatarAlt: "img/avatar-2.svg",
    cv: "#",
    chips: ["🇬🇧 IELTS 8.0", "📚 Ngôn ngữ học", "🎙️ Podcast song ngữ", "🧑‍🏫 Dạy tình nguyện"],
    badges: ["IELTS 8.0 ✨", "SAT 1520 📐", "Đậu 3 học bổng 🎉"],
    facts: [
      { icon: "🎯", label: "Mục tiêu 2027", text: "Ngành Ngôn ngữ học, kèm chứng chỉ giảng dạy tiếng Anh." },
      { icon: "📖", label: "Sự thật nhỏ", text: "Mình đọc một cuốn sách mỗi tuần, xen kẽ Việt và Anh." }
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
    { org: "CLB Tranh biện tiếng Anh", role: "Chủ nhiệm", period: "2025 – nay", emoji: "🗣️" },
    { org: "Báo tường song ngữ The Lantern", role: "Biên tập viên", period: "2024 – nay", emoji: "📰" },
    { org: "Hội nghị Mô phỏng Lam Giang", role: "Đại biểu xuất sắc", period: "2025", emoji: "🌏" },
    { org: "CLB Đàn tranh", role: "Thành viên", period: "2024 – nay", emoji: "🎶" }
  ],

  awards: [
    { title: "Giải Nhất HSG tiếng Anh cấp tỉnh", issuer: "Kỳ thi học sinh giỏi", year: "2026" },
    { title: "Học bổng Mùa hè Sao Biển", issuer: "Quỹ Sao Biển", year: "2025" }
  ],

  projects: [
    {
      title: "Góc sách hai thứ tiếng",
      emoji: "📚",
      slug: "goc-sach",
      category: "Cộng đồng",
      year: "2025",
      summary: "Tủ sách song ngữ tự dịch cho ba điểm trường ở A Lưới, mỗi trang có tiếng Việt và tiếng Anh song song.",
      result: { value: "212", label: "cuốn sách đã tặng" },
      steps: ["Gom sách cũ", "Dịch & chép tay", "Đặt tủ 3 điểm trường", "Phiếu mượn – trả"],
      cover: "img/proj-library.svg",
      link: "#"
    },
    {
      title: "Podcast “Nói đi, đừng ngại”",
      emoji: "🎙️",
      slug: "podcast",
      category: "Truyền thông",
      year: "2026",
      summary: "Mười hai tập podcast bảy phút giúp học sinh tỉnh lẻ bớt sợ nói tiếng Anh.",
      result: { value: "4.800", label: "lượt nghe" },
      steps: ["Phỏng vấn 20 bạn", "Viết kịch bản", "Thu bằng điện thoại", "Đọc phản hồi"],
      cover: "img/proj-podcast.svg",
      link: "#"
    },
    {
      title: "Khảo sát thói quen đọc",
      emoji: "🔍",
      slug: "khao-sat",
      category: "Nghiên cứu nhỏ",
      year: "2026",
      summary: "Khảo sát học sinh ba trường về thói quen đọc, đoạt giải Ba nghiên cứu khoa học cấp trường.",
      result: { value: "350", label: "học sinh tham gia" },
      steps: ["Thiết kế bảng hỏi", "Thu 350 phiếu", "Vẽ biểu đồ", "Trình bày trước hội đồng"],
      cover: "img/proj-survey.svg",
      link: "#"
    }
  ],

  contact: {
    email: "haphuong.ton@example.com",
    phone: "0900 000 000",
    message: "Thầy cô, nhà tuyển sinh hay bạn nào cũng đang làm hồ sơ, cứ nhắn mình nhé. Mình rất vui được trò chuyện.",
    signoff: "Hẹn gặp ở mùa thu 2027 ✈",
    seal: "HP",
    links: [
      { label: "LinkedIn", url: "#", handle: "/in/tonnuhaphuong" },
      { label: "Podcast", url: "#", handle: "Nói đi, đừng ngại" }
    ]
  }
};
