/* Nội dung demo, nhân vật hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.
   Ảnh trong img/photo/ là ảnh demo từ Unsplash (nguồn ở img/photo/CREDITS.md);
   ảnh thật của khách thay vào đúng các đường dẫn này hoặc sửa đường dẫn bên dưới.

   Template "workspace" dùng schema chung (docs/SCHEMA.md) và trình bày cả trang
   như một tài liệu làm việc: ảnh bìa, ảnh chân dung tròn làm biểu tượng trang, cây trang
   bên trái, khối toggle, callout, thẻ màu và một cơ sở dữ liệu chương trình đổi được 3 kiểu xem.
   Giao diện không dùng emoji; biểu tượng đều là SVG vẽ sẵn.

   Giới hạn hiển thị: 2 số liệu (hiện như thuộc tính trang), 8 thẻ kỹ năng, 6 dự án,
   4 kinh nghiệm, 3 nhận xét, 2 ảnh ở phần Giới thiệu.

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   meta.updated        "Sửa lần cuối" trên thanh trên cùng                      (thiếu: ẩn)
   meta.workspace      Tên không gian làm việc ở đầu thanh bên                  (thiếu: "Không gian của " + shortName)
   profile.photo       Ảnh chân dung thật, cắt vuông quanh mặt; hiện tròn, đè lên mép ảnh bìa
                                                                                (thiếu: profile.avatar, rồi chữ cái đầu)
   profile.cover       Ảnh bìa ngang, tỉ lệ khoảng 3:1 đến 4:1, chủ thể ở giữa  (thiếu: dải màu nhạt)
   profile.coverCaption  Chú thích nhỏ ở góc ảnh bìa (nơi chụp, thời gian)     (thiếu: ẩn)
   profile.focus       ["…"] 2–4 thẻ chuyên môn trong bảng thuộc tính          (thiếu: lấy từ skills)
   profile.photos      [{ src, alt, caption? }] 1–2 ảnh làm việc ở phần Giới thiệu (thiếu: ẩn)
   profile.bio         Viết ==chữ== để tô nền vàng nhạt như bút dạ              (không bắt buộc)
   profile.availability  Hiện thành một dòng chữ thường ở phần Liên hệ          (thiếu: ẩn)

   stats[]             { key, value, label } tối đa 2, hiện thành thuộc tính trang:
                       key là tên thuộc tính ("Đã tuyển"), value + label là giá trị (thiếu key: "Số liệu")

   principles          [{ title, body }] Các khối toggle "Cách mình làm việc"
                       ở phần Giới thiệu, tối đa 4                               (thiếu: ẩn)

   projects[]          .status  "Hoàn thành" | "Đang chạy" | "Lên kế hoạch" (chữ tự do,
                                 dùng để chia cột ở kiểu xem Kanban)            (thiếu: "Hoàn thành")
                       .cover   ảnh bìa thật; ảnh này cũng thu nhỏ làm biểu tượng dòng (thiếu: biểu tượng tài liệu)
                       .coverAlt  mô tả ảnh bìa cho trình đọc màn hình          (thiếu: "Ảnh bìa: " + title)
                       .category  thẻ "Loại" (màu thẻ tự chọn theo tên)
                       .problem, .idea, .steps, .result  hiện trong khung xem nhanh

   contact.links[]     Như schema; hiện dạng liên kết trang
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
    photo: "img/photo/portrait.jpg",
    cover: "img/photo/cover-campus-fair.jpg",
    coverCaption: "Ngày hội việc làm IT, Thủ Đức · 03/2026",
    tagline: "Mình tìm đúng người cho đội ngũ đang lớn, và giữ trải nghiệm ứng viên tử tế đến tận ngày đầu đi làm.",
    bio: [
      "Tám năm làm tuyển dụng, mình đã cùng ba doanh nghiệp đi từ vài chục lên vài trăm người.",
      "Mình mạnh nhất ở ==tuyển kỹ sư số lượng lớn== và ==thương hiệu tuyển dụng==, luôn dựa trên số liệu phễu thay vì cảm tính.",
      "Ngoài giờ, mình dẫn một nhóm cố vấn nghề miễn phí cho sinh viên năm cuối."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Nhận dự án từ 01/2027",
    focus: ["Tuyển dụng IT", "Employer branding", "Onboarding"],
    photos: [
      { src: "img/photo/at-work-interview.jpg", alt: "Thu Trang ngồi bàn tròn cạnh cửa sổ, vừa nói vừa cười với một ứng viên quay lưng về phía máy ảnh", caption: "Buổi phỏng vấn thứ 1.000, văn phòng Sao Mai, 09/2025" },
      { src: "img/photo/mentoring-hanoi.jpg", alt: "Hai cô gái ngồi ghế nhựa đỏ trên phố đi bộ, nói chuyện giữa một dãy ghế trống", caption: "Cố vấn nghề sáng thứ Bảy, phố đi bộ Hồ Gươm, 10/2025" }
    ],
    cv: "#"
  },

  stats: [
    { key: "Đã tuyển", value: "420", label: "vị trí từ 2018, phần lớn là kỹ sư" },
    { key: "Giữ chân", value: "91%", label: "người mới còn ở lại sau 12 tháng" }
  ],

  principles: [
    { title: "Tuyển đúng trước, tuyển nhanh sau", body: "Mỗi vị trí bắt đầu bằng một buổi làm rõ chân dung với quản lý trực tiếp. Mô tả công việc chỉ viết sau buổi đó." },
    { title: "Ứng viên nào cũng nhận phản hồi", body: "Kể cả khi trượt, ứng viên nhận email cảm ơn trong 3 ngày làm việc, kèm một góp ý cụ thể nếu họ muốn." },
    { title: "Số liệu phễu dẫn đường", body: "Mỗi tuần mình xem tỉ lệ chuyển đổi từng bước, rồi sửa đúng chỗ nghẽn thay vì đăng thêm tin." }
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
      category: "Tuyển số lượng lớn",
      status: "Hoàn thành",
      year: "2025",
      role: "Trưởng dự án",
      summary: "Mở văn phòng kỹ thuật mới ở Đà Nẵng với đội 60 kỹ sư sau một quý.",
      problem: "Văn phòng mới chưa có thương hiệu tại địa phương, trong khi hạn khai trương đã chốt.",
      idea: "Chia phễu theo ba nhóm vị trí, phỏng vấn dồn trong hai ngày cuối tuần mỗi tháng.",
      steps: ["Làm rõ chân dung với 6 trưởng nhóm", "Hai ngày phỏng vấn tập trung mỗi tháng", "Gửi offer trong 48 giờ sau vòng cuối"],
      result: { value: "60/60", label: "vị trí kịp hạn" },
      cover: "img/photo/p-interview-days.jpg",
      coverAlt: "Một kỹ sư trẻ ngồi sau bàn làm việc, đang nghe người phỏng vấn đặt câu hỏi",
      link: "#"
    },
    {
      title: "Trang tuyển dụng “Về nhà Sao Mai”",
      slug: "trang-tuyen-dung",
      category: "Employer branding",
      status: "Hoàn thành",
      year: "2024",
      role: "Lên ý tưởng, viết nội dung",
      summary: "Trang tuyển dụng kể chuyện thật của nhân viên thay cho danh sách tin đăng khô khan.",
      problem: "Ứng viên giỏi không biết công ty làm gì, đơn ứng tuyển tự nhiên gần như bằng không.",
      idea: "Mỗi nhóm kỹ thuật có một trang riêng: một ngày làm việc, công cụ, lộ trình và người dẫn dắt.",
      steps: ["Phỏng vấn 14 nhân viên", "Chụp ảnh và quay clip ngắn tại văn phòng", "Đo nguồn ứng viên theo từng trang"],
      result: { value: "+210%", label: "đơn ứng tuyển tự nhiên" },
      cover: "img/photo/p-careers-shoot.jpg",
      coverAlt: "Một nhóm kỹ thuật ngồi sofa với laptop, nghe đồng nghiệp trình bày cạnh bảng giấy dán ghi chú",
      link: "#"
    },
    {
      title: "Hành trình 30 ngày đầu",
      slug: "onboarding-30",
      category: "Onboarding",
      status: "Hoàn thành",
      year: "2024",
      role: "Thiết kế chương trình",
      summary: "Lộ trình nhận việc có người đồng hành, mốc kiểm tra và buổi trò chuyện ngày thứ 30.",
      problem: "Một phần năm nhân sự mới nghỉ trước khi hết thử việc.",
      idea: "Gắn mỗi người mới với một “bạn đồng hành” và ba mốc trò chuyện ngắn có kịch bản.",
      steps: ["Bộ chào mừng gửi trước ngày đầu", "Bạn đồng hành trong 30 ngày", "Khảo sát ngày 7, 14 và 30"],
      result: { value: "91%", label: "ở lại sau 12 tháng" },
      cover: "img/photo/p-onboarding-buddy.jpg",
      coverAlt: "Hai đồng nghiệp đứng trò chuyện cạnh bàn làm việc, một người ôm laptop",
      link: "#"
    },
    {
      title: "Ngày hội Campus Sao Mai 2026",
      slug: "campus-2026",
      category: "Tuyển dụng campus",
      status: "Đang chạy",
      year: "2026",
      role: "Điều phối chính",
      summary: "Chuỗi ngày hội tại 5 trường đại học, kết thúc bằng kỳ thực tập hè có lương.",
      problem: "Nguồn kỹ sư mới ra trường ngày càng cạnh tranh, công ty cần chủ động sớm hơn.",
      idea: "Thay gian hàng phát tờ rơi bằng thử thách giải bài toán thật trong 90 phút.",
      steps: ["Ký hợp tác với 5 khoa CNTT", "Thử thách 90 phút tại trường", "Nhận 24 thực tập sinh hè"],
      result: { value: "1.200", label: "sinh viên tham gia" },
      cover: "img/photo/p-campus-graduates.jpg",
      coverAlt: "Hai nữ sinh mặc lễ phục tốt nghiệp tạo dáng trước giảng đường",
      link: "#"
    },
    {
      title: "Bộ phiếu phỏng vấn có cấu trúc",
      slug: "phieu-phong-van",
      category: "Quy trình",
      status: "Hoàn thành",
      year: "2025",
      role: "Thiết kế và đào tạo",
      summary: "Bộ câu hỏi và thang chấm chung cho 30 người phỏng vấn trong công ty.",
      problem: "Mỗi người phỏng vấn chấm một kiểu, hội đồng tranh luận lâu mà vẫn khó chốt.",
      idea: "Bốn tiêu chí rõ ràng, thang 1–4 có mô tả hành vi mẫu cho từng mức.",
      steps: ["Thống nhất 4 tiêu chí với quản lý", "Viết hành vi mẫu cho từng mức", "Tập huấn 30 người phỏng vấn"],
      result: { value: "−35%", label: "thời gian ra quyết định" },
      cover: "img/photo/p-scorecard.jpg",
      coverAlt: "Người phỏng vấn ngồi ghế bành, ghi chép vào phiếu trong lúc nghe ứng viên",
      link: "#"
    },
    {
      title: "Giới thiệu bạn tốt, nhận quà xịn",
      slug: "gioi-thieu-noi-bo",
      category: "Giới thiệu nội bộ",
      status: "Lên kế hoạch",
      year: "2027",
      role: "Đề xuất, đo lường",
      summary: "Phiên bản hai của chương trình giới thiệu nội bộ, thêm bảng xếp hạng theo quý.",
      problem: "Nhân viên muốn giới thiệu bạn bè nhưng không biết vị trí nào đang mở.",
      idea: "Bản tin vị trí mở mỗi thứ Hai và một đường link giới thiệu riêng cho từng người.",
      steps: ["Bản tin vị trí mở hàng tuần", "Link giới thiệu cá nhân", "Vinh danh theo quý"],
      result: { value: "40%", label: "mục tiêu từ giới thiệu" },
      cover: "img/photo/p-referral.jpg",
      coverAlt: "Nhân viên ngồi quanh bàn dài trong văn phòng, trò chuyện sau giờ họp",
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
