/* Nội dung demo, nhân vật hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Template "workspace" dùng schema chung (templates/SCHEMA.md) và trình bày cả trang
   như một tài liệu làm việc: ảnh bìa, biểu tượng trang, cây trang bên trái, khối toggle,
   callout, thẻ màu và một cơ sở dữ liệu dự án đổi được 3 kiểu xem.

   Giới hạn hiển thị: 4 số liệu, 8 thẻ kỹ năng, 6 dự án, 4 kinh nghiệm, 3 nhận xét.

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   meta.updated        "Sửa lần cuối" trên thanh trên cùng                      (thiếu: ẩn)
   meta.workspace      Tên không gian làm việc ở đầu thanh bên                  (thiếu: "Không gian của " + shortName)
   profile.icon        Emoji làm biểu tượng trang                               (thiếu: 📄)
   profile.cover       Ảnh bìa ngang, tỉ lệ khoảng 4:1                         (thiếu: dải màu nhạt)
   profile.focus       ["…"] 2–4 thẻ chuyên môn trong bảng thuộc tính          (thiếu: lấy từ skills)
   profile.avatarCaption  Chú thích nhỏ dưới ảnh chân dung                      (thiếu: ẩn)
   profile.bio         Viết ==chữ== để tô nền vàng nhạt như bút dạ              (không bắt buộc)

   principles          [{ icon?, title, body }] Các khối toggle "Cách mình làm việc"
                       ở phần Giới thiệu, tối đa 4                               (thiếu: ẩn)

   projects[]          .status  "Hoàn thành" | "Đang chạy" | "Lên kế hoạch" (chữ tự do,
                                 dùng để chia cột ở kiểu xem Kanban)            (thiếu: "Hoàn thành")
                       .emoji   biểu tượng của trang dự án                        (thiếu: 📄)
                       .category  thẻ "Loại" (màu thẻ tự chọn theo tên)
                       .problem, .idea, .steps, .result  hiện trong khung xem nhanh

   contact.links[]     Như schema; hiện dạng liên kết trang ↗
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Lương Thu Trang · HR / Talent Acquisition",
    description: "Lương Thu Trang, trưởng nhóm tuyển dụng với 8 năm xây đội ngũ cho công ty công nghệ và bán lẻ: tuyển số lượng lớn, thương hiệu tuyển dụng và onboarding.",
    updated: "08/12/2026",
    workspace: "Không gian của Trang"
  },

  profile: {
    name: "Lương Thu Trang",
    shortName: "Thu Trang",
    role: "HR / Talent Acquisition Lead",
    icon: "🌿",
    cover: "img/cover.svg",
    tagline: "Mình tìm đúng người cho đội ngũ đang lớn, và giữ trải nghiệm ứng viên tử tế đến tận ngày đầu đi làm.",
    bio: [
      "Tám năm làm tuyển dụng, mình đã cùng ba doanh nghiệp đi từ vài chục lên vài trăm người.",
      "Mình mạnh nhất ở ==tuyển kỹ sư số lượng lớn== và ==thương hiệu tuyển dụng==, luôn dựa trên số liệu phễu thay vì cảm tính.",
      "Ngoài giờ, mình dẫn một nhóm cố vấn nghề miễn phí cho sinh viên năm cuối."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Nhận dự án từ 01/2027",
    focus: ["Tuyển dụng IT", "Employer branding", "Onboarding"],
    avatar: "img/avatar.svg",
    avatarCaption: "Trang, buổi phỏng vấn thứ 1.000",
    cv: "#"
  },

  stats: [
    { value: "420+", label: "vị trí đã tuyển thành công" },
    { value: "26", label: "ngày tuyển trung bình mỗi vị trí" },
    { value: "91%", label: "nhân sự mới ở lại sau 12 tháng" },
    { value: "4.8/5", label: "điểm trải nghiệm của ứng viên" }
  ],

  principles: [
    { icon: "🎯", title: "Tuyển đúng trước, tuyển nhanh sau", body: "Mỗi vị trí bắt đầu bằng một buổi làm rõ chân dung với quản lý trực tiếp. Mô tả công việc chỉ viết sau buổi đó." },
    { icon: "💌", title: "Ứng viên nào cũng nhận phản hồi", body: "Kể cả khi trượt, ứng viên nhận email cảm ơn trong 3 ngày làm việc, kèm một góp ý cụ thể nếu họ muốn." },
    { icon: "📈", title: "Số liệu phễu dẫn đường", body: "Mỗi tuần mình xem tỉ lệ chuyển đổi từng bước, rồi sửa đúng chỗ nghẽn thay vì đăng thêm tin." }
  ],

  skills: [
    { group: "Tuyển dụng", items: ["Tuyển dụng IT", "Headhunt cấp quản lý", "Phỏng vấn hành vi"] },
    { group: "Thương hiệu", items: ["Employer branding", "Tuyển dụng campus"] },
    { group: "Vận hành", items: ["Hệ thống ATS", "Phân tích phễu", "Onboarding"] }
  ],

  experience: [
    {
      company: "Công ty Công nghệ Sao Mai",
      role: "Trưởng nhóm Tuyển dụng",
      period: "03/2023 – nay",
      location: "TP. Hồ Chí Minh",
      summary: "Dẫn nhóm 5 người, phụ trách toàn bộ tuyển dụng khối kỹ thuật và sản phẩm.",
      highlights: ["Tuyển 180 vị trí trong 2 năm, giữ chân 91% sau 12 tháng", "Rút thời gian tuyển từ 41 xuống 26 ngày"]
    },
    {
      company: "Ví điện tử Lúa Vàng",
      role: "Chuyên viên Tuyển dụng IT",
      period: "06/2020 – 02/2023",
      location: "TP. Hồ Chí Minh",
      summary: "Tuyển kỹ sư backend, mobile và dữ liệu trong giai đoạn công ty mở rộng gấp ba.",
      highlights: ["Xây chương trình giới thiệu nội bộ, đóng góp 38% số người nhận việc"]
    },
    {
      company: "Chuỗi bán lẻ Mầm Xanh",
      role: "Chuyên viên Nhân sự tổng hợp",
      period: "07/2018 – 05/2020",
      location: "Bình Dương",
      summary: "Tuyển nhân viên cửa hàng cho 40 điểm bán và chuẩn hoá quy trình nhận việc."
    }
  ],

  education: [
    { school: "Trường Đại học Kinh tế Phương Nam", degree: "Cử nhân Quản trị Nhân lực", period: "2014 – 2018", note: "Tốt nghiệp loại Giỏi" }
  ],

  projects: [
    {
      title: "Tuyển 60 kỹ sư trong 90 ngày",
      slug: "60-ky-su",
      emoji: "🚀",
      category: "Tuyển số lượng lớn",
      status: "Hoàn thành",
      year: "2025",
      role: "Trưởng dự án",
      summary: "Mở văn phòng kỹ thuật mới ở Đà Nẵng với đội 60 kỹ sư sau một quý.",
      problem: "Văn phòng mới chưa có thương hiệu tại địa phương, trong khi hạn khai trương đã chốt.",
      idea: "Chia phễu theo ba nhóm vị trí, phỏng vấn dồn trong hai ngày cuối tuần mỗi tháng.",
      steps: ["Làm rõ chân dung với 6 trưởng nhóm", "Hai ngày phỏng vấn tập trung mỗi tháng", "Gửi offer trong 48 giờ sau vòng cuối"],
      result: { value: "60/60", label: "vị trí kịp hạn" },
      cover: "img/proj-funnel.svg",
      link: "#"
    },
    {
      title: "Trang tuyển dụng “Về nhà Sao Mai”",
      slug: "trang-tuyen-dung",
      emoji: "🏡",
      category: "Employer branding",
      status: "Hoàn thành",
      year: "2024",
      role: "Lên ý tưởng, viết nội dung",
      summary: "Trang tuyển dụng kể chuyện thật của nhân viên thay cho danh sách tin đăng khô khan.",
      problem: "Ứng viên giỏi không biết công ty làm gì, đơn ứng tuyển tự nhiên gần như bằng không.",
      idea: "Mỗi nhóm kỹ thuật có một trang riêng: một ngày làm việc, công cụ, lộ trình và người dẫn dắt.",
      steps: ["Phỏng vấn 14 nhân viên", "Chụp ảnh và quay clip ngắn tại văn phòng", "Đo nguồn ứng viên theo từng trang"],
      result: { value: "+210%", label: "đơn ứng tuyển tự nhiên" },
      cover: "img/proj-careers.svg",
      link: "#"
    },
    {
      title: "Hành trình 30 ngày đầu",
      slug: "onboarding-30",
      emoji: "🧭",
      category: "Onboarding",
      status: "Hoàn thành",
      year: "2024",
      role: "Thiết kế chương trình",
      summary: "Lộ trình nhận việc có người đồng hành, mốc kiểm tra và buổi trò chuyện ngày thứ 30.",
      problem: "Một phần năm nhân sự mới nghỉ trước khi hết thử việc.",
      idea: "Gắn mỗi người mới với một “bạn đồng hành” và ba mốc trò chuyện ngắn có kịch bản.",
      steps: ["Bộ chào mừng gửi trước ngày đầu", "Bạn đồng hành trong 30 ngày", "Khảo sát ngày 7, 14 và 30"],
      result: { value: "91%", label: "ở lại sau 12 tháng" },
      cover: "img/proj-onboarding.svg",
      link: "#"
    },
    {
      title: "Ngày hội Campus Sao Mai 2026",
      slug: "campus-2026",
      emoji: "🎓",
      category: "Tuyển dụng campus",
      status: "Đang chạy",
      year: "2026",
      role: "Điều phối chính",
      summary: "Chuỗi ngày hội tại 5 trường đại học, kết thúc bằng kỳ thực tập hè có lương.",
      problem: "Nguồn kỹ sư mới ra trường ngày càng cạnh tranh, công ty cần chủ động sớm hơn.",
      idea: "Thay gian hàng phát tờ rơi bằng thử thách giải bài toán thật trong 90 phút.",
      steps: ["Ký hợp tác với 5 khoa CNTT", "Thử thách 90 phút tại trường", "Nhận 24 thực tập sinh hè"],
      result: { value: "1.200", label: "sinh viên tham gia" },
      cover: "img/proj-campus.svg",
      link: "#"
    },
    {
      title: "Bộ phiếu phỏng vấn có cấu trúc",
      slug: "phieu-phong-van",
      emoji: "📝",
      category: "Quy trình",
      status: "Hoàn thành",
      year: "2025",
      role: "Thiết kế và đào tạo",
      summary: "Bộ câu hỏi và thang chấm chung cho 30 người phỏng vấn trong công ty.",
      problem: "Mỗi người phỏng vấn chấm một kiểu, hội đồng tranh luận lâu mà vẫn khó chốt.",
      idea: "Bốn tiêu chí rõ ràng, thang 1–4 có mô tả hành vi mẫu cho từng mức.",
      steps: ["Thống nhất 4 tiêu chí với quản lý", "Viết hành vi mẫu cho từng mức", "Tập huấn 30 người phỏng vấn"],
      result: { value: "−35%", label: "thời gian ra quyết định" },
      cover: "img/proj-scorecard.svg",
      link: "#"
    },
    {
      title: "Giới thiệu bạn tốt, nhận quà xịn",
      slug: "gioi-thieu-noi-bo",
      emoji: "🤝",
      category: "Giới thiệu nội bộ",
      status: "Lên kế hoạch",
      year: "2027",
      role: "Đề xuất, đo lường",
      summary: "Phiên bản hai của chương trình giới thiệu nội bộ, thêm bảng xếp hạng theo quý.",
      problem: "Nhân viên muốn giới thiệu bạn bè nhưng không biết vị trí nào đang mở.",
      idea: "Bản tin vị trí mở mỗi thứ Hai và một đường link giới thiệu riêng cho từng người.",
      steps: ["Bản tin vị trí mở hàng tuần", "Link giới thiệu cá nhân", "Vinh danh theo quý"],
      result: { value: "40%", label: "mục tiêu từ giới thiệu" },
      cover: "img/proj-referral.svg",
      link: "#"
    }
  ],

  testimonials: [
    { quote: "Trang hiểu kỹ sư cần gì trước khi họ kịp nói ra. Đội backend của tôi gần như không phải phỏng vấn lại vòng nào.", name: "Phan Đức Huy", role: "CTO, Công nghệ Sao Mai" },
    { quote: "Mình trượt vòng đầu, nhưng email góp ý của chị Trang tử tế đến mức năm sau mình ứng tuyển lại và đậu.", name: "Võ Minh Khôi", role: "Kỹ sư mobile" },
    { quote: "Bộ phiếu phỏng vấn của Trang giúp hội đồng chốt người trong một buổi thay vì ba buổi.", name: "Đặng Ngọc Hà", role: "Trưởng phòng Sản phẩm" }
  ],

  contact: {
    email: "trang.luong@example.com",
    phone: "0900 000 000",
    message: "Đội của bạn sắp lớn? Gửi mình vài dòng, mình trả lời trong một ngày làm việc.",
    links: [
      { label: "LinkedIn", url: "#", handle: "/in/luongthutrang" },
      { label: "Bản tin “Tuyển đúng người”", url: "#", handle: "mỗi thứ Sáu" }
    ]
  }
};
