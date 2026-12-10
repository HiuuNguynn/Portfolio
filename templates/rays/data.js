/*
  rays · data.js
  Toàn bộ nội dung của trang nằm ở đây (window.PORTFOLIO). Xem docs/SCHEMA.md.

  Trường riêng của mẫu "rays" (đều tuỳ chọn, thiếu thì tự ẩn hoặc dùng mặc định):
  - profile.tagline:   câu lớn giữa hero. Bọc *chữ* để in nghiêng màu iris.
  - profile.subline:   một câu ngắn dưới tiêu đề hero.
  - skills[].note:     một dòng mô tả cho "lớp" kỹ năng đó trong mạng nơ-ron.
                       Mỗi nhóm kỹ năng là một lớp; nên có 3–4 nhóm, mỗi nhóm 2–3 mục.
  - skillsOutput:      nhãn của nút đầu ra cuối mạng (mặc định "Sản phẩm chạy thật").
  - projects[].client: tên khách hàng / đơn vị dùng mô hình.
  - projects[].result.base: chỉ số trước khi làm (ví dụ "từ 14,8%").
  - projects[].metrics: [{ label, value }] 2–3 dòng thông số của "model card".
  - projects[].curve:  dãy số (8–20 giá trị) vẽ thành đường loss nhỏ trên thẻ.

  Ảnh thật (thay bằng ảnh của chính bạn; nguồn ảnh mẫu ở img/photo/CREDITS.md):
  - profile.photo:        ảnh chân dung chính (dọc, khoảng 4:5). Thiếu thì dùng profile.avatar, rồi tới chữ viết tắt.
  - profile.photoCaption: chú thích nhỏ dưới chân dung (nơi chụp, năm).
  - profile.heroPhoto:    ảnh phủ kín hero, kiểu bìa tạp chí. Nên chọn ảnh có vùng giữa tối và yên
                          để tiêu đề nằm lên. Thiếu ảnh thì hero dùng nền xanh đêm có một quầng sáng.
  - profile.heroPhotoAlt: mô tả ảnh hero.  profile.heroCaption: chú thích ảnh ở chân hero.
  - profile.proof:        một câu chứa tối đa 2 con số có ngữ cảnh. Thiếu thì ghép từ 2 dòng đầu của stats.
  - projects[].coverAlt:  mô tả ảnh của dự án.  projects[].coverCaption: chú thích nhỏ trên ảnh.
  - contact.photo:        ảnh nền mờ của phần liên hệ (tuỳ chọn).
  - contact.availability: một dòng chữ thường về lịch nhận việc, hiện ở phần liên hệ.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Đàm Quốc Bảo · Kỹ sư AI/ML",
    description: "Đàm Quốc Bảo xây mô hình hiểu tiếng Việt: nhận dạng giọng nói, đọc chứng từ, tìm kiếm ngữ nghĩa, và đưa chúng chạy ổn định trên production."
  },

  profile: {
    name: "Đàm Quốc Bảo",
    shortName: "Quốc Bảo",
    role: "Kỹ sư AI/ML",
    tagline: "Tôi dạy máy hiểu *tiếng Việt thật*, rồi để nó tự chạy.",
    subline: "Giọng địa phương, chữ viết tay, văn bản luật. Từ dữ liệu bừa bộn đến mô hình chạy ổn định trên production.",
    bio: [
      "Sáu năm qua tôi xây mô hình cho giọng nói và chữ viết tiếng Việt, từ phòng lab đến hệ thống phục vụ hàng triệu người dùng.",
      "Tôi thích dữ liệu bừa bộn và hạn chót có thật. Với tôi, một mô hình chỉ xong khi nó chạy ổn định trong tay người dùng, không phải trên bảng xếp hạng."
    ],
    proof: "Năm 2026, mô hình tổng đài của tôi cho Ngân hàng số Phù Sa nghe sai 6,2% số từ, giảm từ 14,8% khi bắt đầu, trên chính các cuộc gọi giọng miền Tây.",
    location: "Đà Nẵng · làm việc từ xa",
    photo: "img/photo/portrait.jpg",
    photoCaption: "Đà Nẵng, tháng 10/2026",
    heroPhoto: "img/photo/hero-corridor.jpg",
    heroPhotoAlt: "Hành lang trung tâm dữ liệu về đêm, hai dải đèn trần hắt sáng xuống sàn kim loại",
    heroCaption: "Ảnh bìa: hành lang phòng máy, 2 giờ sáng",
    cv: "#"
  },

  skillsOutput: "Sản phẩm chạy thật",
  skills: [
    { group: "Dữ liệu", note: "Gom, làm sạch và gán nhãn: phần chiếm 60% thời gian, và quyết định 80% kết quả.", items: ["Gán nhãn chủ động", "Spark · SQL"] },
    { group: "Mô hình", note: "Chọn kiến trúc vừa đủ cho bài toán, không chạy theo mô hình to nhất.", items: ["PyTorch", "Transformer · CTC"] },
    { group: "Huấn luyện", note: "Tinh chỉnh trên dữ liệu tiếng Việt, đo bằng bộ kiểm thử do chính người dùng tạo ra.", items: ["Tinh chỉnh LoRA", "Đánh giá · A/B"] },
    { group: "Triển khai", note: "Nén, lượng tử hoá và giám sát để mô hình nhanh, rẻ và không lặng lẽ xuống cấp.", items: ["Triton · ONNX", "Kubernetes · MLOps"] }
  ],

  projects: [
    {
      title: "Nghe Miền Tây",
      slug: "nghe-mien-tay",
      category: "Nhận dạng giọng nói",
      client: "Ngân hàng số Phù Sa",
      year: "2026",
      role: "Trưởng nhóm mô hình",
      summary: "Mô hình chuyển giọng nói thành chữ cho tổng đài, hiểu cả giọng miền Tây và tiếng lóng nghiệp vụ.",
      result: { value: "6,2%", label: "tỉ lệ lỗi từ (WER)", base: "từ 14,8%" },
      metrics: [
        { label: "Tốc độ (RTF)", value: "0,08" },
        { label: "Tham số", value: "120M" },
        { label: "Giờ âm thanh", value: "2.400 h" }
      ],
      curve: [2.9, 2.2, 1.7, 1.42, 1.2, 1.05, 0.96, 0.88, 0.83, 0.79, 0.77, 0.75, 0.74],
      tags: ["Conformer", "CTC", "Tự gán nhãn"],
      cover: "img/photo/asr-studio.jpg",
      coverAlt: "Micro thu âm đặt trong khung chống rung, cạnh màng lọc hơi, trong phòng thu tối",
      coverCaption: "Phòng thu dữ liệu giọng nói, Cần Thơ",
      link: "#"
    },
    {
      title: "Đọc Phiếu Kho",
      slug: "doc-phieu-kho",
      category: "Đọc chứng từ",
      client: "Kho vận Sao Bắc",
      year: "2024",
      summary: "Đọc phiếu xuất kho viết tay, tách mã hàng, số lượng, chữ ký.",
      result: { value: "0,94", label: "F1 trích xuất", base: "từ 0,71" },
      metrics: [
        { label: "Mỗi trang", value: "1,4 s" },
        { label: "Trang / tháng", value: "380k" }
      ],
      curve: [1.9, 1.3, 1.0, 0.82, 0.7, 0.63, 0.58, 0.55, 0.53, 0.52],
      tags: ["OCR", "LayoutLM"],
      cover: "img/photo/ocr-handwriting.jpg",
      coverAlt: "Những trang giấy kẻ dòng viết tay chồng lên nhau, một cây bút nằm ngang",
      coverCaption: "Chữ viết tay: phần khó nhất của dữ liệu",
      link: "#"
    },
    {
      title: "Hỏi Luật",
      slug: "hoi-luat",
      category: "Tìm kiếm ngữ nghĩa",
      client: "Văn phòng luật Minh Đường",
      year: "2025",
      summary: "Tìm đúng điều khoản trong 90.000 văn bản luật, kèm trích dẫn để luật sư kiểm lại.",
      result: { value: "0,89", label: "Recall@5", base: "từ 0,61" },
      metrics: [
        { label: "Độ trễ p95", value: "220 ms" },
        { label: "Văn bản", value: "90k" }
      ],
      curve: [1.6, 1.1, 0.86, 0.72, 0.64, 0.6, 0.57, 0.55, 0.54],
      tags: ["RAG", "Embedding"],
      cover: "img/photo/rag-signing.jpg",
      coverAlt: "Một người đang ký và ghi chú trên xấp văn bản đặt trên bàn",
      coverCaption: "Luật sư kiểm lại trích dẫn",
      link: "#"
    },
    {
      title: "Gợi ý Chợ Phiên",
      slug: "goi-y-cho-phien",
      category: "Hệ gợi ý",
      client: "Ứng dụng Chợ Phiên",
      year: "2022",
      summary: "Xếp hạng lại trang chủ theo thói quen mua sắm của từng người, chạy dưới 40 ms.",
      result: { value: "+18%", label: "tỉ lệ nhấp (CTR)", base: "so với luật cũ" },
      metrics: [
        { label: "NDCG@10", value: "0,42" },
        { label: "Độ trễ p99", value: "35 ms" }
      ],
      curve: [1.2, 0.95, 0.8, 0.71, 0.66, 0.62, 0.6, 0.59],
      tags: ["Two-tower", "Feature store"],
      cover: "img/photo/rec-cables.jpg",
      coverAlt: "Hàng dây mạng xanh cắm vào tủ máy chủ, đèn tín hiệu sáng phía trên",
      coverCaption: "Cụm phục vụ gợi ý, dưới 40 ms",
      link: "#"
    }
  ],

  experience: [
    {
      company: "Sóng Âm Labs",
      role: "Kỹ sư ML chính",
      period: "03/2024 – nay",
      location: "Đà Nẵng",
      summary: "Dẫn nhóm 5 người làm nhận dạng giọng nói tiếng Việt cho ngân hàng và tổng đài.",
      tags: ["ASR", "MLOps"]
    },
    {
      company: "Kho vận Sao Bắc",
      role: "Kỹ sư ML",
      period: "06/2022 – 02/2024",
      location: "Hà Nội",
      summary: "Tự động hoá đọc chứng từ cho 40 kho, thay 30 người nhập liệu mỗi ca.",
      tags: ["OCR", "Thị giác máy"]
    },
    {
      company: "Chợ Phiên",
      role: "Nhà khoa học dữ liệu",
      period: "08/2020 – 05/2022",
      location: "TP. Hồ Chí Minh",
      summary: "Xây hệ gợi ý và đường ống thử nghiệm A/B đầu tiên của công ty.",
      tags: ["RecSys", "A/B"]
    },
    {
      company: "Phòng lab Ngôn ngữ, ĐH Kỹ thuật Sông Hàn",
      role: "Trợ lý nghiên cứu",
      period: "09/2018 – 07/2020",
      location: "Đà Nẵng",
      summary: "Xây bộ dữ liệu giọng nói 300 giờ cho các phương ngữ miền Trung.",
      tags: ["Dữ liệu", "Nghiên cứu"]
    }
  ],

  education: [
    { school: "ĐH Kỹ thuật Sông Hàn", degree: "Thạc sĩ Khoa học máy tính", period: "2018 – 2020" }
  ],

  testimonials: [
    {
      quote: "Bảo không hứa con số đẹp. Anh ấy đưa bộ kiểm thử từ chính cuộc gọi của khách hàng, và mô hình vượt qua nó.",
      name: "Lê Thị Ngọc Hân",
      role: "Giám đốc sản phẩm, Ngân hàng số Phù Sa"
    },
    {
      quote: "Từ nguyên mẫu đến production trong sáu tuần, kèm bảng giám sát mà đội vận hành đọc hiểu được.",
      name: "Trịnh Văn Khải",
      role: "CTO, Kho vận Sao Bắc"
    }
  ],

  contact: {
    email: "quocbao.dam@example.com",
    phone: "0900 000 000",
    message: "Có một bộ dữ liệu khó và một hạn chót có thật? Kể tôi nghe trong một email ngắn.",
    availability: "Tôi nhận thêm một dự án tư vấn từ tháng 02/2027.",
    photo: "img/photo/cta-racks.jpg",
    links: [
      { label: "GitHub", url: "#", handle: "@quocbao-ml" },
      { label: "Hugging Face", url: "#", handle: "quocbao" },
      { label: "LinkedIn", url: "#", handle: "in/damquocbao" }
    ]
  }
};
