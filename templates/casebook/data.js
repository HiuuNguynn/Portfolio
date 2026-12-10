/* Nội dung demo, nhân vật hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Template "casebook" dùng schema chung (docs/SCHEMA.md) và có 2 trang đọc cùng file này:
     index.html                trang chủ
     case.html?p=<slug>        trang case study của từng dự án (slug lấy từ projects[].slug)
   Trang chủ hiện tối đa: 2 số liệu (viết thành câu chú thích), 8 kỹ năng, 6 dự án, 4 kinh nghiệm, 3 lời nhận xét.

   ẢNH: các file trong img/photo/ là ảnh demo từ Unsplash (nguồn ở img/photo/CREDITS.md).
   Khách thay bằng ảnh thật của mình: giữ nguyên tên file, hoặc đổi đường dẫn bên dưới.

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.photo          Ảnh thật của bạn khi đang làm việc, chiếm nửa trái đầu trang
                          (thiếu: dùng profile.avatar, rồi tới chữ cái đầu tên trên nền ultramarine)
   profile.photoAlt       Mô tả ảnh cho trình đọc màn hình            (thiếu: "Ảnh <tên> đang làm việc")
   profile.photoCaption   Chú thích nhỏ góc ảnh, ví dụ nơi chụp       (thiếu: ẩn)
   profile.photoFocus     Điểm giữ lại khi cắt ảnh, CSS object-position, ví dụ "62% 40%"
   profile.headline       Một câu dưới tên ở đầu trang                (thiếu: dùng profile.role)
   profile.highlight      Một cụm trong headline được gạch chân tay   (thiếu: không gạch)
   profile.workPhoto      { src, alt?, caption? } ảnh buổi làm việc ở mục "Về mình"   (thiếu: ẩn)
   profile.availability   Một dòng chữ thường ở mục liên hệ           (thiếu: ẩn)

   clients                [{ name, note? }] tên các đơn vị đã làm cùng, hiện thành hàng chữ  (thiếu: ẩn)
   process                [{ title, text, time? }] 3–5 bước làm việc ở mục "Về mình"        (thiếu: ẩn)

   projects[]             .client     tên khách hàng/sản phẩm hiện trên thẻ và trang case
                          .cover      ảnh bối cảnh của dự án (ảnh thật, tỉ lệ ngang)
                          .coverAlt   mô tả ảnh bìa                (thiếu: "Ảnh bìa dự án <tên>")
                          .coverCaption  chú thích dưới ảnh bìa ở trang case, ví dụ nơi chụp
                          .coverFocus điểm giữ lại khi cắt ảnh bìa, CSS object-position
                          .case       nội dung trang case study, MỌI mục con đều tuỳ chọn;
                                      mục nào thiếu thì ẩn khỏi trang và khỏi mục lục.
     .case.duration       "10 tuần"
     .case.team           "1 PM · 2 designer · 4 dev"
     .case.tools          ["Figma", "Maze"]
     .case.problem        { text, points?: ["…"], quote? }            (thiếu: dùng projects[].problem)
     .case.research       { text?, methods?: [{ value, label }], insights?: ["…"] }
     .case.persona        { name, meta, quote?, goals?: ["…"], pains?: ["…"], avatar?, avatarAlt? }
                          avatar là ảnh thật nhỏ (vuông); thiếu thì hiện chữ cái đầu
     .case.journey        [{ stage, feeling (-2…2), note? }]  bản đồ hành trình có đường cảm xúc
     .case.wireframes     [{ src, caption? }]
     .case.final          { before?, after?, caption?, labels?: ["Trước", "Sau"] }
                          có cả before + after thì hiện thanh trượt so sánh; chỉ có after thì hiện ảnh
     .case.results        [{ value, label }]                          (thiếu: dùng projects[].result)
     .case.learnings      ["…"]
   Dự án không có .case vẫn mở được trang case: trang dùng summary, problem, idea, steps, result, images.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Đoàn Khánh Vy · UX/UI Designer",
    description: "Portfolio của Đoàn Khánh Vy, UX/UI designer chuyên sản phẩm tài chính: ví điện tử, ngân hàng số, tiết kiệm."
  },

  profile: {
    name: "Đoàn Khánh Vy",
    shortName: "Khánh Vy",
    role: "UX/UI Designer · Fintech",
    headline: "Thiết kế app tài chính mà bố mẹ bạn cũng dùng được.",
    highlight: "bố mẹ bạn",
    tagline: "Sáu năm thiết kế ví điện tử, ngân hàng số và app tiết kiệm. Phần lớn thời gian đó mình ngồi ở chợ, ở quán cà phê và ở tổng đài, xem người ta thật sự bấm vào đâu.",
    bio: [
      "Mình bắt đầu mọi dự án bằng một buổi ngồi cạnh người dùng thật, không phải bằng một file Figma.",
      "Sáu năm qua mình làm onboarding, chuyển tiền và tiết kiệm cho ba công ty fintech tại TP. Hồ Chí Minh.",
      "Mình tin một luồng tiền tốt là luồng người dùng không phải nhìn lại lần thứ hai."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Nhận dự án từ 01/2027",
    photo: "img/photo/vy-ban-lam-viec.jpg",
    photoAlt: "Khánh Vy gõ laptop bên cửa kính, phía sau là nhà cửa Quận 1 nhìn từ trên cao",
    photoCaption: "Tầng 21, văn phòng SenPay, Quận 1 · 2025",
    photoFocus: "64% 50%",
    workPhoto: {
      src: "img/photo/ban-do-hanh-trinh.jpg",
      alt: "Nhiều bàn tay dán giấy note lên một tấm bản đồ hành trình in khổ lớn",
      caption: "Dán bản đồ hành trình cùng team Gom, tháng 3/2024"
    },
    cv: "#"
  },

  stats: [
    { value: "2,1 triệu", label: "người dùng mỗi tháng đi qua các luồng mình thiết kế (số liệu 10/2026)" },
    { value: "126", label: "phiên test người dùng từ 2019, phần lớn ở chợ Tân Bình và quán cà phê quanh Quận 3" }
  ],

  clients: [
    { name: "SenPay" },
    { name: "Hải Đăng Bank" },
    { name: "Gom" },
    { name: "Lúa Credit" },
    { name: "An Khang Care" },
    { name: "Mực Tím Studio" }
  ],

  skills: [
    { group: "Thiết kế", items: ["UX research", "Usability test", "Interaction design", "Design system"] },
    { group: "Công cụ", items: ["Figma", "Maze", "Mixpanel", "Protopie"] }
  ],

  process: [
    { title: "Lắng nghe", text: "Phỏng vấn, đọc ticket CSKH và dữ liệu hành vi.", time: "1–2 tuần" },
    { title: "Vẽ bản đồ", text: "Hành trình, luồng màn hình và giả thuyết cần kiểm chứng.", time: "1 tuần" },
    { title: "Thử nhanh", text: "Wireframe, prototype, test với 5–8 người mỗi vòng.", time: "2–4 tuần" },
    { title: "Bàn giao & đo", text: "Spec, design token và bảng chỉ số sau khi ra mắt.", time: "liên tục" }
  ],

  experience: [
    {
      company: "SenPay", role: "Lead Product Designer", period: "03/2024 – nay", location: "TP. Hồ Chí Minh",
      summary: "Dẫn nhóm 4 designer cho ví điện tử 1,4 triệu người dùng; phụ trách onboarding và thanh toán QR."
    },
    {
      company: "Hải Đăng Bank", role: "Senior UX/UI Designer", period: "06/2021 – 02/2024", location: "TP. Hồ Chí Minh",
      summary: "Thiết kế lại chuyển tiền, biên lai và thông báo biến động số dư cho app ngân hàng số."
    },
    {
      company: "Lúa Credit", role: "UI Designer", period: "08/2019 – 05/2021",
      summary: "Xây Lúa DS, hệ thống thiết kế dùng chung cho bốn sản phẩm vay tiêu dùng."
    },
    {
      company: "Mực Tím Studio", role: "Junior Designer", period: "07/2018 – 07/2019",
      summary: "Làm landing page và app nhỏ cho các khách hàng bán lẻ, học Figma từ ngày đầu."
    }
  ],

  education: [
    { school: "Đại học Kiến trúc TP. HCM", degree: "Thiết kế Đồ họa", period: "2014 – 2018" }
  ],

  projects: [
    {
      title: "Mở ví trong 90 giây",
      slug: "senpay-ekyc",
      client: "SenPay",
      category: "Ví điện tử · Onboarding",
      year: "2025",
      role: "Lead designer",
      summary: "Thiết kế lại bước xác minh danh tính để người dùng mới không bỏ cuộc giữa chừng.",
      result: { value: "+41%", label: "hoàn tất eKYC" },
      tags: ["Onboarding", "eKYC", "Người lớn tuổi"],
      cover: "img/photo/cover-senpay.jpg",
      coverAlt: "Hai người phụ nữ đội nón lá chụm đầu xem màn hình điện thoại",
      coverCaption: "Hai cô bán hàng thử bản prototype, Phú Nhuận · 2025",
      coverFocus: "60% 35%",
      case: {
        duration: "10 tuần",
        team: "1 PM · 2 designer · 4 dev",
        tools: ["Figma", "Maze", "Mixpanel"],
        problem: {
          text: "58% người dùng mới thoát ở bước chụp căn cước. Họ không biết ảnh sai ở đâu, và mỗi lần thoát app là phải làm lại từ đầu.",
          points: ["7 màn hình, 23 trường nhập", "Lỗi chỉ hiện sau khi bấm gửi", "Thoát app là mất dữ liệu"],
          quote: "Chụp tới lần thứ năm vẫn báo lỗi, tôi xoá app luôn."
        },
        research: {
          text: "Hai tuần ngồi cùng người dùng tại nhà và ngoài chợ, kết hợp dữ liệu ghi màn hình.",
          methods: [
            { value: "12", label: "phỏng vấn sâu" },
            { value: "1.480", label: "phiên ghi màn hình" },
            { value: "5", label: "app đối thủ" }
          ],
          insights: [
            "Người lớn tuổi chụp căn cước trên mặt bàn tối, ảnh gần như luôn bị lóa.",
            "Họ không ngại nhiều bước, họ ngại không biết còn bao nhiêu bước.",
            "Thông báo lỗi kỹ thuật khiến người dùng nghĩ mình đang bị lừa."
          ]
        },
        persona: {
          name: "Cô Ba Hạnh",
          meta: "54 tuổi · chủ sạp vải, chợ Tân Bình",
          avatar: "img/photo/persona-hanh.jpg",
          avatarAlt: "Một người phụ nữ trung niên mặc áo hoa nghe điện thoại giữa chợ",
          quote: "Cô sợ bấm sai là mất tiền, nên làm gì cũng hỏi con.",
          goals: ["Nhận tiền khách chuyển mà không cần nhờ con", "Biết chắc tiền đã vào ví"],
          pains: ["Chữ nhỏ, nút sát nhau", "Không hiểu vì sao bị từ chối"]
        },
        journey: [
          { stage: "Tải app", feeling: 1, note: "Con gái giới thiệu" },
          { stage: "Nhập số điện thoại", feeling: 1, note: "Quen thuộc, dễ" },
          { stage: "Chụp căn cước", feeling: -2, note: "Ảnh lóa, lỗi khó hiểu" },
          { stage: "Quay khuôn mặt", feeling: -1, note: "Không biết nhìn vào đâu" },
          { stage: "Chờ duyệt", feeling: 0, note: "Không rõ bao lâu" },
          { stage: "Nạp tiền lần đầu", feeling: 2, note: "Nhận thưởng 20.000đ" }
        ],
        wireframes: [
          { src: "img/wf-senpay.svg", caption: "Ba hướng cho bước chụp căn cước: khung tự căn, tự chụp khi đủ nét và hướng dẫn bằng giọng nói." }
        ],
        final: {
          before: "img/before-senpay.svg",
          after: "img/after-senpay.svg",
          caption: "Từ 7 màn hình xuống 4. Khung chụp tự phát hiện lóa và tự chụp khi ảnh đủ nét."
        },
        results: [
          { value: "+41%", label: "người dùng mới hoàn tất eKYC" },
          { value: "90 giây", label: "thời gian mở ví trung vị, trước đây 4 phút 10 giây" },
          { value: "−63%", label: "ticket CSKH về ảnh căn cước" }
        ],
        learnings: [
          "Test với người lớn tuổi trước: họ làm được thì ai cũng làm được.",
          "Một thanh tiến trình trung thực có giá trị hơn mười dòng hướng dẫn.",
          "Ngồi cùng dev từ tuần đầu giúp tính năng tự chụp khả thi về kỹ thuật."
        ]
      }
    },
    {
      title: "Chuyển tiền không cần nhìn hai lần",
      slug: "haidang-transfer",
      client: "Hải Đăng Bank",
      category: "Ngân hàng số · Chuyển tiền",
      year: "2023",
      role: "Senior designer",
      summary: "Luồng chuyển tiền mới giúp người dùng kiểm tra đúng người nhận trước khi tiền rời tài khoản.",
      result: { value: "−52%", label: "giao dịch chuyển nhầm" },
      tags: ["Chuyển tiền", "Biên lai", "An toàn"],
      cover: "img/photo/cover-haidang.jpg",
      coverAlt: "Một người đàn ông ngồi ghế đẩu vỉa hè, chăm chú nhìn điện thoại",
      coverCaption: "Người dùng đọc lại tên người nhận trước khi chuyển, Quận 3 · 2023",
      coverFocus: "62% 40%",
      case: {
        duration: "14 tuần",
        team: "1 PO · 2 designer · 6 dev · 1 QA",
        tools: ["Figma", "Protopie", "Hotjar"],
        problem: {
          text: "Mỗi tháng tổng đài nhận hơn 3.000 cuộc gọi xin hoàn tiền vì chuyển nhầm tài khoản. Màn hình xác nhận hiển thị số tài khoản, không hiển thị tên người nhận.",
          points: ["Tên người nhận nằm ở màn hình trước", "Số tiền dễ thừa một số 0", "OTP che mất thông tin giao dịch"]
        },
        research: {
          methods: [
            { value: "9", label: "phỏng vấn sâu" },
            { value: "3.200", label: "cuộc gọi tổng đài được phân loại" },
            { value: "2", label: "vòng test A/B" }
          ],
          insights: [
            "Người dùng nhận ra người nhận qua tên và ảnh, không qua số tài khoản.",
            "Số tiền lớn được đọc thành chữ thì ít bị nhập thừa số 0 hơn.",
            "Ai chuyển nhiều mỗi ngày cần lối tắt, không cần thêm bước xác nhận."
          ]
        },
        persona: {
          name: "Anh Khoa",
          meta: "31 tuổi · nhân viên kinh doanh, chuyển tiền 15 lần/ngày",
          avatar: "img/photo/persona-khoa.jpg",
          avatarAlt: "Một người đàn ông xem điện thoại bên bát phở",
          quote: "Tôi chuyển nhanh lắm, nên chỉ cần nhầm một lần là mất cả tuần đòi lại.",
          goals: ["Chuyển cho người quen trong vài giây", "Có biên lai gửi ngay cho khách"],
          pains: ["Phải mở lại danh bạ để dò số tài khoản", "Biên lai xấu, khách không tin"]
        },
        journey: [
          { stage: "Mở app", feeling: 1, note: "Face ID nhanh" },
          { stage: "Chọn người nhận", feeling: -1, note: "Phải gõ lại số tài khoản" },
          { stage: "Nhập số tiền", feeling: -2, note: "Dễ thừa số 0" },
          { stage: "Nhập OTP", feeling: -1, note: "Che mất thông tin" },
          { stage: "Nhận biên lai", feeling: 0, note: "Khó chia sẻ" }
        ],
        wireframes: [
          { src: "img/wf-haidang.svg", caption: "Thử ba cách hiển thị người nhận: thẻ có ảnh, danh sách gần đây và quét mã QR." }
        ],
        final: {
          before: "img/before-haidang.svg",
          after: "img/after-haidang.svg",
          caption: "Tên và ảnh người nhận luôn ở đầu màn hình, số tiền đọc thành chữ ngay khi gõ."
        },
        results: [
          { value: "−52%", label: "giao dịch chuyển nhầm sau 3 tháng" },
          { value: "19 giây", label: "trung bình một lần chuyển, trước đây 47 giây" },
          { value: "SUS 86", label: "điểm khả dụng, tăng từ 64" }
        ],
        learnings: [
          "Dữ liệu tổng đài là kho nghiên cứu rẻ nhất mà ít ai mở ra.",
          "An toàn không có nghĩa là thêm bước, mà là đặt đúng thông tin đúng chỗ."
        ]
      }
    },
    {
      title: "Hũ tiết kiệm cho tuổi đôi mươi",
      slug: "gom-goals",
      client: "Gom",
      category: "Tiết kiệm · Thói quen",
      year: "2024",
      role: "Product designer",
      summary: "Biến việc để dành thành những chiếc hũ nhỏ có mục tiêu, nhắc nhở và phần thưởng.",
      result: { value: "×3,2", label: "mục tiêu tạo mỗi người" },
      tags: ["Gamification", "Gen Z", "Thói quen"],
      cover: "img/photo/cover-gom.jpg",
      coverAlt: "Cô gái đội mũ len đỏ dùng laptop ở quán vỉa hè",
      coverCaption: "Phiên phỏng vấn tại quán cà phê vỉa hè, Hà Nội · 2024",
      coverFocus: "52% 35%",
      case: {
        duration: "8 tuần",
        team: "1 PM · 1 designer · 3 dev",
        tools: ["Figma", "Maze", "Amplitude"],
        problem: {
          text: "Người dùng trẻ mở tài khoản tiết kiệm rồi bỏ quên. 71% không nạp thêm lần nào sau tuần đầu tiên.",
          points: ["Một tài khoản chung cho mọi mục đích", "Lãi suất là thứ duy nhất được nhấn mạnh", "Không có lý do để quay lại app"]
        },
        research: {
          methods: [
            { value: "18", label: "nhật ký chi tiêu 2 tuần" },
            { value: "420", label: "phiếu khảo sát" },
            { value: "6", label: "buổi thảo luận nhóm" }
          ],
          insights: [
            "Gen Z để dành cho một thứ cụ thể: chuyến đi, chiếc máy ảnh, học phí.",
            "Họ thích số tiền nhỏ, đều đặn hơn một khoản lớn hiếm hoi.",
            "Chia sẻ tiến độ với bạn bè là động lực mạnh hơn lãi suất."
          ]
        },
        persona: {
          name: "Minh Thư",
          meta: "22 tuổi · sinh viên năm cuối, làm thêm ở quán cà phê",
          avatar: "img/photo/persona-thu.jpg",
          avatarAlt: "Một cô gái trẻ cầm ly cà phê sữa đá trong quán",
          quote: "Lương làm thêm về là tiêu hết, đến lúc cần đi Đà Lạt thì không còn đồng nào.",
          goals: ["Đi Đà Lạt cùng nhóm bạn vào tháng 4", "Mua máy ảnh film trước khi tốt nghiệp"],
          pains: ["Quên mất mình đang để dành", "App ngân hàng trông như bảng tính"]
        },
        journey: [
          { stage: "Nhận lương", feeling: 2, note: "Vui, muốn mua sắm" },
          { stage: "Nghĩ tới tiết kiệm", feeling: 0, note: "Không biết bắt đầu từ đâu" },
          { stage: "Mở tài khoản", feeling: -1, note: "Toàn số và lãi suất" },
          { stage: "Tuần thứ hai", feeling: -2, note: "Quên hẳn" },
          { stage: "Thấy bạn khoe", feeling: 1, note: "Muốn thử lại" }
        ],
        wireframes: [
          { src: "img/wf-gom.svg", caption: "Hũ mục tiêu, lịch nạp tự động và màn hình ăn mừng khi đạt mốc." }
        ],
        final: {
          before: "img/before-gom.svg",
          after: "img/after-gom.svg",
          caption: "Mỗi mục tiêu là một chiếc hũ đầy dần, nhắc nhẹ vào ngày nhận lương."
        },
        results: [
          { value: "×3,2", label: "số mục tiêu mỗi người tạo" },
          { value: "64%", label: "vẫn nạp tiền đều sau 8 tuần" },
          { value: "4,8/5", label: "điểm đánh giá trên App Store và Google Play sau 8 tuần" }
        ],
        learnings: [
          "Hình ảnh chiếc hũ đầy dần nói nhiều hơn mọi con số lãi suất.",
          "Phần thưởng nhỏ và thường xuyên giữ chân tốt hơn phần thưởng lớn.",
          "Cần test cả những người không thích tiết kiệm, không chỉ người đã thích."
        ]
      }
    },
    {
      title: "Lúa DS: một hệ thống cho bốn sản phẩm",
      slug: "lua-design-system",
      client: "Lúa Credit",
      category: "Design system",
      year: "2021",
      role: "UI designer",
      summary: "Gom hàng trăm biến thể giao diện rời rạc thành một bộ component và token dùng chung.",
      result: { value: "−45%", label: "thời gian bàn giao" },
      tags: ["Design token", "Component", "Tài liệu"],
      cover: "img/photo/cover-lua.jpg",
      coverAlt: "Hai bàn tay xếp các thẻ giấy ghi tên component trên mặt bàn",
      coverCaption: "Kiểm kê 640 màn hình bằng thẻ giấy, văn phòng Lúa Credit · 2021",
      coverFocus: "50% 60%",
      case: {
        duration: "6 tháng",
        team: "2 designer · 2 frontend",
        tools: ["Figma", "Storybook", "Tokens Studio"],
        problem: {
          text: "Bốn sản phẩm vay của Lúa Credit dùng bốn bộ giao diện khác nhau. Mỗi màn hình mới mất trung bình 6 ngày từ thiết kế tới code.",
          points: ["87 kiểu nút khác nhau", "41 mã màu xanh", "Không ai chắc file nào là bản mới nhất"]
        },
        research: {
          text: "Kiểm kê toàn bộ giao diện đang chạy và phỏng vấn mọi người dùng file Figma.",
          methods: [
            { value: "640", label: "màn hình được kiểm kê" },
            { value: "11", label: "phỏng vấn dev, PM, QA" }
          ]
        },
        final: {
          before: "img/before-lua.svg",
          after: "img/after-lua.svg",
          caption: "Từ 87 kiểu nút còn 4 biến thể, toàn bộ màu chạy bằng token."
        },
        results: [
          { value: "−45%", label: "thời gian từ thiết kế tới code" },
          { value: "4", label: "sản phẩm dùng chung một thư viện" },
          { value: "212", label: "component có tài liệu" }
        ],
        learnings: [
          "Design system là sản phẩm nội bộ: cần người dùng, lộ trình và changelog.",
          "Đặt tên token cùng dev ngay từ đầu tiết kiệm hàng tuần sửa sau này."
        ]
      }
    }
  ],

  testimonials: [
    {
      quote: "Vy là designer đầu tiên mang biên bản phỏng vấn vào buổi họp sprint. Team tranh luận bằng dữ liệu chứ không bằng cảm giác.",
      name: "Lâm Quốc Thịnh", role: "Head of Product, SenPay"
    },
    {
      quote: "Luồng chuyển tiền mới giảm một nửa cuộc gọi xin hoàn tiền ngay trong quý đầu.",
      name: "Trịnh Mỹ Duyên", role: "Giám đốc Ngân hàng số, Hải Đăng Bank"
    },
    {
      quote: "File Figma của Vy đặt tên component chuẩn tới mức dev không phải hỏi lại câu nào.",
      name: "Hồ Tấn Phát", role: "Mobile Lead, Gom"
    }
  ],

  contact: {
    email: "khanhvy.design@example.com",
    phone: "0900 000 000",
    message: "Có một luồng thanh toán đang khiến khách hàng bỏ cuộc? Kể mình nghe nhé.",
    links: [
      { label: "Dribbble", url: "#", handle: "@khanhvy.ux" },
      { label: "Behance", url: "#", handle: "khanhvy" },
      { label: "LinkedIn", url: "#", handle: "doan-khanh-vy" }
    ]
  }
};
