/* Nội dung demo, nhân vật và công ty đều hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Template "blueprint" dùng schema chung (docs/SCHEMA.md). Template hiện tối đa:
   2 số liệu (viết thành một câu ghi chú trong phần giới thiệu), 3 năng lực, 8 chip phần mềm,
   6 dự án, 4 kinh nghiệm, 3 lời nhận xét.

   ẢNH: các ảnh trong img/photo/ là ảnh demo từ Unsplash (nguồn ở img/photo/CREDITS.md).
   Thay bằng ảnh thật của khách; ảnh màu nào cũng được, template tự phủ tông xanh bản vẽ.

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.photo           Ảnh chân dung / ảnh làm việc thật, dọc 4:5     (thiếu: profile.avatar, rồi chữ viết tắt)
   profile.photoAlt        Mô tả ảnh chân dung                           (thiếu: tự tạo từ tên)
   profile.photoCaption    Chú thích dưới ảnh chân dung                  (thiếu: tên · khu vực)
   profile.detailPhoto     Ảnh chi tiết nhỏ đặt cạnh chân dung            (thiếu: ẩn)
   profile.detailPhotoAlt  Mô tả ảnh chi tiết
   profile.heroPhoto       Ảnh công trường/cần trục phủ kín khung bản vẽ đầu trang, ngang 3:2
                           (thiếu: đầu trang chỉ còn chữ và khung tên)
   profile.heroPhotoAlt    Mô tả ảnh đầu trang
   profile.heroCaption     Chú thích nhỏ ở góc ảnh đầu trang              (thiếu: ẩn)
   profile.heroFocus       Điểm lấy nét của ảnh, theo CSS object-position (thiếu: "50% 60%")
   profile.headline        Câu lớn ở đầu trang                          (thiếu: dùng profile.role)
   profile.headlineAccent  Cụm từ trong headline gạch chân vàng          (thiếu: không nhấn)
   profile.license         Dòng chứng chỉ hành nghề trong phần giới thiệu (thiếu: ẩn)
   profile.floors          Số tầng của sơ đồ mặt đứng ở phần Năng lực, 8–20 (thiếu: 14)
   profile.aboutTitle      Tiêu đề phần giới thiệu                       (thiếu: "Giới thiệu")
   contact.headline        Câu lớn ở phần liên hệ                        (thiếu: "Có công trình cần một kỹ sư chủ trì?")
   contact.headlineAccent  Cụm từ in vàng trong contact.headline         (thiếu: không nhấn)

   services   [{ title, text, icon? }] Năng lực chính, hiện như bảng ký hiệu bản vẽ.
              icon: "frame" | "gantt" | "inspect" | "bridge" | "steel"   (thiếu services: lấy từ skills)

   projects[].coverAlt     Mô tả ảnh bìa dự án                            (thiếu: "Ảnh dự án " + tên)
   projects[].coverCaption Chú thích nhỏ trên ảnh bìa                      (thiếu: ẩn)
   projects[].code    Số hiệu bản vẽ, ví dụ "KC-12"                       (thiếu: tự đánh số)
   projects[].size    Quy mô, ví dụ "24 tầng, 38.500 m² sàn"            (thiếu: ẩn)
   projects[].gantt   Biểu đồ tiến độ của dự án:
                      { unit?: "tháng", total: 26, actual?: 24.9,
                        phases: [{ name, start, len }] }   (start, len tính theo unit, bắt đầu từ 0)
                      (thiếu: ẩn biểu đồ)

   testimonials[].doc  Số biên bản hiện trên đầu thẻ, ví dụ "BB-07/2023" (thiếu: tự đánh số)
   meta.photoCredit    Dòng ghi nguồn ảnh ở chân trang                 (thiếu: ẩn)
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Vi Trung Kiên · Kỹ sư kết cấu & quản lý dự án",
    description: "Vi Trung Kiên, kỹ sư kết cấu và quản lý dự án tại Đà Nẵng. 12 năm chủ trì kết cấu và tiến độ cho nhà cao tầng, nhà xưởng và cầu.",
    photoCredit: "Ảnh demo: Unsplash"
  },

  profile: {
    name: "Vi Trung Kiên",
    shortName: "Kiên",
    role: "Kỹ sư kết cấu · Quản lý dự án",
    headline: "Tính đúng từng tầng, giao đúng từng ngày.",
    headlineAccent: "giao đúng từng ngày",
    aboutTitle: "Từ công trường lên bàn tính, rồi trở lại.",
    tagline: "12 năm chủ trì kết cấu và tiến độ cho nhà cao tầng, nhà xưởng và cầu.",
    bio: [
      "Tôi bắt đầu ở công trường, ngồi bàn tính toán bảy năm, rồi quay lại công trường với vai trò quản lý dự án.",
      "Nhờ vậy bản vẽ của tôi thi công được, còn tiến độ của tôi có cơ sở tính toán.",
      "Tôi nhận dự án từ 5 đến 30 tầng, nhà xưởng khung thép và công trình cải tạo, gia cố."
    ],
    location: "Đà Nẵng",
    availability: "Nhận dự án mới từ quý II/2027",
    license: "Chứng chỉ hành nghề thiết kế kết cấu hạng I",
    photo: "img/photo/engineer.jpg",
    photoAlt: "Kỹ sư cầm bản vẽ mặt bằng, đứng đối chiếu bên cửa sổ trong một căn phòng đang hoàn thiện",
    photoCaption: "Đối chiếu bản vẽ hoàn thiện tại hiện trường",
    detailPhoto: "img/photo/detail-drawing.jpg",
    detailPhotoAlt: "Đầu bút chì đặt trên bản vẽ kết cấu có ghi cao độ và mác bê tông",
    heroPhoto: "img/photo/hero-crane.jpg",
    heroPhotoAlt: "Cần trục tháp vươn cần trên một công trình khung bê tông đang bọc giàn giáo",
    heroCaption: "Cần trục tháp trên công trình khung bê tông",
    heroFocus: "50% 70%",
    floors: 14,
    cv: "#"
  },

  stats: [
    { value: "38", label: "công trình đã bàn giao kể từ 2013" },
    { value: "96%", label: "trong số đó về đích đúng hoặc sớm hơn hạn hợp đồng" }
  ],

  services: [
    { icon: "frame", title: "Thiết kế kết cấu", text: "Khung bê tông, sàn dự ứng lực, kết cấu thép. Hồ sơ đủ để thẩm tra qua lần đầu." },
    { icon: "gantt", title: "Quản lý dự án", text: "Lập và giữ tiến độ, điều phối nhà thầu phụ, báo cáo tuần cho chủ đầu tư." },
    { icon: "inspect", title: "Thẩm tra & gia cố", text: "Kiểm định công trình cũ, đề xuất phương án gia cố để cư dân không phải dời đi." }
  ],

  skills: [
    { group: "Phần mềm", items: ["ETABS", "SAFE", "SAP2000", "Tekla Structures", "Revit", "AutoCAD", "MS Project", "Primavera P6"] }
  ],

  projects: [
    {
      title: "Tháp văn phòng Lam Sơn",
      slug: "lam-son-tower",
      code: "KC-12",
      category: "Nhà cao tầng",
      year: "2023",
      role: "Chủ trì kết cấu & điều hành thi công",
      size: "24 tầng, 38.500 m² sàn",
      summary: "Khung lõi bê tông cốt thép, sàn dự ứng lực căng sau giúp giảm 12% bê tông so với phương án gốc.",
      result: { value: "−32 ngày", label: "về đích sớm" },
      gantt: { unit: "tháng", total: 26, actual: 24.9, phases: [
        { name: "Cọc & móng", start: 0, len: 6 },
        { name: "Phần thân", start: 5, len: 14 },
        { name: "Hoàn thiện", start: 16, len: 10 }
      ] },
      tags: ["Sàn dự ứng lực", "Lõi cứng"],
      cover: "img/photo/site-tower.jpg",
      coverAlt: "Cần trục tháp nhìn từ chân công trình, cạnh mặt dựng nhà cao tầng đang thi công",
      coverCaption: "Phần thân, tháng thứ 14",
      link: "#"
    },
    {
      title: "Cầu đi bộ Sông Mây",
      slug: "cau-song-may",
      code: "KC-15",
      category: "Cầu & hạ tầng",
      year: "2024",
      role: "Thiết kế kết cấu",
      size: "Nhịp chính 86 m",
      summary: "Cầu vòm thép một nhịp, cẩu lắp trong ba đêm để không chặn luồng thuyền trên sông.",
      result: { value: "3 đêm", label: "lắp dựng nhịp chính" },
      gantt: { unit: "tháng", total: 14, actual: 14, phases: [
        { name: "Mố & trụ", start: 0, len: 5 },
        { name: "Chế tạo vòm", start: 3, len: 6 },
        { name: "Lắp dựng", start: 9, len: 5 }
      ] },
      tags: ["Vòm thép", "Lắp ban đêm"],
      cover: "img/photo/site-bridge.jpg",
      coverAlt: "Cầu dây văng chiếu sáng xanh bắc qua sông lúc chập tối, bên cạnh toà nhà phủ cờ đỏ sao vàng",
      coverCaption: "Ảnh tham khảo: cầu Ba Son, TP.HCM",
      link: "#"
    },
    {
      title: "Nhà xưởng Phúc Hưng",
      slug: "nha-xuong-phuc-hung",
      code: "KC-09",
      category: "Công nghiệp",
      year: "2021",
      role: "Quản lý dự án EPC",
      size: "Khẩu độ 42 m, 18.000 m²",
      summary: "Khung thép tiền chế có dầm cầu trục 20 tấn; móng và chế tạo khung chạy song song.",
      result: { value: "−18%", label: "khối lượng thép" },
      gantt: { unit: "tháng", total: 10, actual: 9.5, phases: [
        { name: "Móng", start: 0, len: 3 },
        { name: "Dựng khung", start: 2, len: 5 },
        { name: "Mái & bao che", start: 6, len: 4 }
      ] },
      tags: ["Khung thép", "Cầu trục 20 t"],
      cover: "img/photo/site-steel.jpg",
      coverAlt: "Cần trục tháp với cần dàn thép dài vươn ngang trên nền trời sáng",
      coverCaption: "Cần trục phục vụ lắp dựng khung thép",
      link: "#"
    },
    {
      title: "Gia cố chung cư C4 Hoà Minh",
      slug: "gia-co-c4",
      code: "KC-21",
      category: "Cải tạo & gia cố",
      year: "2025",
      role: "Thẩm tra & thiết kế gia cố",
      size: "9 tầng, 216 căn hộ",
      summary: "Gia cố dầm sàn bằng tấm sợi carbon, cư dân vẫn ở nhà suốt thời gian thi công.",
      result: { value: "0", label: "hộ phải di dời" },
      gantt: { unit: "tháng", total: 7, actual: 7, phases: [
        { name: "Khảo sát", start: 0, len: 2 },
        { name: "Thiết kế", start: 1, len: 2 },
        { name: "Thi công", start: 3, len: 4 }
      ] },
      tags: ["Sợi carbon", "Kiểm định"],
      cover: "img/photo/site-retrofit.jpg",
      coverAlt: "Mặt ngoài chung cư cũ, một nửa đã bọc giàn giáo để gia cố",
      coverCaption: "Giàn giáo bao che mặt đứng trục 1–9",
      link: "#"
    }
  ],

  experience: [
    {
      company: "Ban QLDA Khu đô thị Sông Mây",
      role: "Giám đốc dự án",
      period: "2022 – nay",
      location: "Đà Nẵng",
      summary: "Điều hành 3 gói thầu song song, tổng mức đầu tư 1.200 tỷ đồng."
    },
    {
      company: "Tổng thầu Đông Hải E&C",
      role: "Chỉ huy trưởng công trường",
      period: "2018 – 2022",
      location: "Đà Nẵng",
      summary: "Đưa tháp Lam Sơn về đích sớm 32 ngày, 0 sự cố mất an toàn."
    },
    {
      company: "Kết cấu Nam Việt Consult",
      role: "Kỹ sư thiết kế kết cấu chính",
      period: "2015 – 2018",
      location: "Quảng Nam",
      summary: "Chủ trì 14 hồ sơ kết cấu nhà cao tầng và nhà xưởng."
    },
    {
      company: "Xây dựng Trường Phúc",
      role: "Kỹ sư giám sát hiện trường",
      period: "2013 – 2015",
      location: "Huế",
      summary: "Giám sát cốt thép, ván khuôn và nghiệm thu bê tông."
    }
  ],

  education: [
    { school: "Trường Đại học Kỹ thuật Sông Hàn", degree: "Thạc sĩ Kỹ thuật xây dựng", period: "2017" },
    { school: "Trường Đại học Kỹ thuật Sông Hàn", degree: "Kỹ sư Xây dựng dân dụng & công nghiệp", period: "2013" }
  ],

  awards: [
    { title: "Công trình chất lượng cao", issuer: "Hiệp hội Nhà thầu Duyên hải", year: "2023" },
    { title: "Chứng chỉ quản lý dự án hạng I", issuer: "Sở Xây dựng", year: "2021" }
  ],

  testimonials: [
    {
      doc: "BB-07/2023",
      quote: "Anh Kiên đưa tháp Lam Sơn về đích sớm 32 ngày mà không phải đánh đổi một mẻ bê tông nào.",
      name: "Ông Hồ Đức Thịnh",
      role: "Giám đốc Ban QLDA Lam Sơn"
    },
    {
      doc: "BB-11/2021",
      quote: "Bản tính rõ ràng, phản hồi trong ngày. Hồ sơ thẩm tra của anh qua ngay lần đầu.",
      name: "Bà Lương Mỹ Hạnh",
      role: "Trưởng phòng Kỹ thuật, Đầu tư Phúc Hưng"
    },
    {
      doc: "BB-03/2025",
      quote: "Cư dân C4 gần như không biết tòa nhà vừa được gia cố. Đó là lời khen lớn nhất.",
      name: "Ông Đàm Văn Lộc",
      role: "Trưởng ban Quản trị chung cư C4"
    }
  ],

  contact: {
    headline: "Có công trình cần một kỹ sư chủ trì?",
    headlineAccent: "một kỹ sư chủ trì?",
    email: "kien.vi@example.com",
    phone: "0900 000 000",
    message: "Gửi tôi mặt bằng sơ bộ và mốc bàn giao mong muốn. Tôi phản hồi phương án kết cấu và tiến độ trong 48 giờ.",
    links: [
      { label: "LinkedIn", url: "#", handle: "/in/vitrungkien" },
      { label: "Zalo", url: "#", handle: "0900 000 000" },
      { label: "Hồ sơ năng lực", url: "#", handle: "PDF · 4,2 MB" }
    ]
  }
};
