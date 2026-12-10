/* Nội dung demo, nhân vật và mọi tên đơn vị đều hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Template "pharmacy" dùng schema chung (docs/SCHEMA.md). Template chỉ hiện:
   2 số liệu (viết thành một câu), 7 ngăn hộp thuốc tuần, 3 kinh nghiệm, 2 hoạt động, 3 dự án.

   ẢNH: các ảnh trong img/photo/ là ảnh demo từ Unsplash (xem img/photo/CREDITS.md).
   Khách thay bằng ảnh thật của mình: giữ nguyên tên file hoặc đổi đường dẫn bên dưới.

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.photo       Ảnh chân dung, kẹp lên phiếu như ảnh 3×4      (thiếu: profile.avatar, rồi chữ viết tắt)
   profile.photoAlt    Mô tả ảnh chân dung                             (thiếu: "Chân dung" + tên)
   profile.prefix      Danh xưng trước tên: "DS.", "BS.", "ĐD."       (thiếu: không hiện)
   profile.licence     Số chứng chỉ hành nghề in ở đầu phiếu           (thiếu: ẩn)
   profile.label       Nội dung phiếu tư vấn ở phần đầu trang
     .no               số phiếu in góc phải                            (thiếu: "Rx")
     .rows             [{ k, v }] 2–4 dòng "Chỉ định / Cách dùng / Số lượng"   (thiếu: ẩn)
     .note             dòng "Lưu ý" cuối phiếu                         (thiếu: ẩn)
   profile.facts       [{ label, text }] 2 ghi chú nhỏ ở phần Giới thiệu (thiếu: ẩn)

   photos              Ảnh bối cảnh, mỗi ảnh là { src, alt, caption }  (thiếu ảnh nào thì ô đó ẩn
     .backdrop         Kệ thuốc phía sau phiếu ở đầu trang              hoặc thành nền giấy trơn)
     .detail           Ảnh chi tiết ở phần Giới thiệu
     .work             Ảnh nơi làm việc ở phần Kinh nghiệm
     .counter          Ảnh quầy thuốc ở phần Liên hệ

   organiser           [{ day, title, note, kind? }] 7 ngăn hộp thuốc tuần (T2 → CN),
                       mở nắp ra là kỹ năng hoặc sự thật; kind: "fact" tô màu bạc hà
                                                                       (thiếu: dựng từ skills)
   leaflet             Bìa tờ hướng dẫn gấp ở phần Dự án: { title, note } (thiếu: chữ mặc định)

   projects[]          .cover    ảnh dự án (img/photo/*.jpg)            (thiếu: ẩn ảnh)
                       .coverAlt mô tả ảnh dự án                        (thiếu: tên dự án)

   contact.address     Địa chỉ làm việc                                 (thiếu: profile.location)
   contact.hours       Giờ tư vấn                                       (thiếu: ẩn dòng)
   contact.signoff     Dòng "T.B." cuối thư                             (thiếu: ẩn)
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "DS. Văn Ngọc Ánh · Dược sĩ lâm sàng",
    description: "DS. Văn Ngọc Ánh, dược sĩ lâm sàng sáu năm kinh nghiệm: rà soát đơn thuốc, tư vấn dùng thuốc cho người cao tuổi và đối chiếu thuốc khi ra viện."
  },

  profile: {
    prefix: "DS.",
    name: "Văn Ngọc Ánh",
    shortName: "Ngọc Ánh",
    role: "Dược sĩ lâm sàng",
    tagline: "Mình rà từng đơn thuốc ở khoa Nội để cô chú dùng đúng, đủ, và hiểu vì sao mình uống.",
    bio: [
      "Mình học Dược năm năm, rồi chọn đứng giữa bác sĩ và người bệnh thay vì đứng sau quầy.",
      "Mỗi sáng mình đi buồng cùng ê-kíp khoa Nội, rà đơn, tính lại liều theo chức năng thận và ngồi xuống giải thích cho từng cô chú. Có hôm chỉ một câu hỏi lại cũng phát hiện hai thuốc trùng tác dụng.",
      "Mình tin một lời dặn rõ ràng cũng quan trọng như một viên thuốc đúng."
    ],
    location: "TP. Hồ Chí Minh",
    availability: "Nhận tư vấn và đứng lớp ngoài giờ",
    photo: "img/photo/portrait.jpg",
    photoAlt: "Chân dung DS. Văn Ngọc Ánh mặc áo blouse trắng, ngồi trong phòng pha chế",
    licence: "CCHN 0612/HCM",
    cv: "#",
    label: {
      no: "Rx 0612",
      rows: [
        { k: "Chỉ định", v: "Đơn nhiều thuốc, người lớn tuổi, bệnh mạn tính" },
        { k: "Cách dùng", v: "Hỏi bất cứ khi nào còn băn khoăn" },
        { k: "Số lượng", v: "01 dược sĩ, trả lời trong ngày" }
      ],
      note: "Không có tác dụng phụ đã ghi nhận."
    },
    facts: [
      { label: "Mục tiêu 2027", text: "Hoàn thành chứng chỉ dược lâm sàng nâng cao về lão khoa." },
      { label: "Sự thật nhỏ", text: "Mình đọc tờ hướng dẫn sử dụng kỹ như đọc truyện ngắn." }
    ]
  },

  photos: {
    backdrop: { src: "img/photo/shelves.jpg", alt: "Kho thuốc với nhiều dãy kệ xếp kín hộp thuốc", caption: "Kho cấp phát, khoa Dược" },
    detail: { src: "img/photo/vial-check.jpg", alt: "Hai bàn tay cầm lọ thuốc tiêm, xoay nhãn ra để đọc trước kệ thuốc", caption: "Đọc nhãn lần hai trước khi cấp phát" },
    work: { src: "img/photo/iv-room.jpg", alt: "Dược sĩ treo các túi dịch truyền đã pha lên giá trong phòng pha chế", caption: "Phòng pha chế dịch truyền, ca sáng" },
    counter: { src: "img/photo/counter.jpg", alt: "Một cô gái đứng ở quầy thuốc đọc tờ hướng dẫn, phía sau dược sĩ đang soạn thuốc trên kệ", caption: "Quầy tư vấn, tối thứ Năm" }
  },

  stats: [
    { value: "12.000", label: "đơn thuốc đã rà" },
    { value: "1.400", label: "ca tư vấn 1:1" },
    { value: "6+", label: "năm hành nghề" },
    { value: "−32%", label: "sai lệch khi ra viện" }
  ],

  organiser: [
    { day: "T2", title: "Rà soát đơn", note: "Liều, đường dùng, trùng lặp" },
    { day: "T3", title: "Tương tác thuốc", note: "Cảnh báo theo mức độ" },
    { day: "T4", title: "Chỉnh liều theo thận", note: "Tính độ thanh thải" },
    { day: "T5", title: "Tư vấn người bệnh", note: "Dặn ngắn, hỏi lại để chắc" },
    { day: "T6", title: "Đối chiếu thuốc", note: "Khi nhập viện và ra viện" },
    { day: "T7", title: "Cảnh giác dược", note: "Ghi nhận phản ứng có hại" },
    { day: "CN", title: "Ngày nghỉ", note: "Trồng sả, tía tô ngoài ban công", kind: "fact" }
  ],

  skills: [
    { group: "Chuyên môn", items: ["Rà soát đơn thuốc", "Tương tác thuốc", "Hiệu chỉnh liều", "Cảnh giác dược"] },
    { group: "Con người", items: ["Tư vấn người bệnh", "Đào tạo dược sĩ mới"] }
  ],

  experience: [
    {
      company: "Bệnh viện Đa khoa Hồng Lam",
      role: "Dược sĩ lâm sàng",
      period: "03/2023 – nay",
      location: "TP. Hồ Chí Minh",
      summary: "Đi buồng cùng khoa Nội tổng hợp, rà đơn hằng ngày và phụ trách đối chiếu thuốc khi ra viện.",
      highlights: ["Rà hơn 40 đơn mỗi ngày", "Đề xuất bảng tra tương tác cho khoa"],
      tags: ["Nội khoa", "Lão khoa"]
    },
    {
      company: "Chuỗi nhà thuốc Lá Tía",
      role: "Dược sĩ phụ trách chuyên môn",
      period: "06/2020 – 02/2023",
      location: "Quận 3, TP. HCM",
      summary: "Quản lý chuyên môn ba nhà thuốc, đào tạo nhân viên bán thuốc và mở góc tư vấn cho người cao tuổi.",
      highlights: ["Đào tạo 18 nhân viên", "Góc tư vấn miễn phí cuối tuần"],
      tags: ["Nhà thuốc", "Đào tạo"]
    },
    {
      company: "Khoa Dược, Bệnh viện Thanh Tâm",
      role: "Dược sĩ thực tập",
      period: "07/2019 – 05/2020",
      location: "Biên Hoà",
      summary: "Cấp phát thuốc nội trú, theo dõi phản ứng có hại và viết bản tin thuốc hằng tháng.",
      tags: ["Cấp phát", "Bản tin thuốc"]
    }
  ],

  education: [
    { school: "Trường Đại học Dược Sông Mây", degree: "Dược sĩ đại học", period: "2014 – 2019", note: "Tốt nghiệp loại Giỏi" }
  ],

  activities: [
    { org: "Câu lạc bộ Dược sĩ trẻ", role: "Người dẫn lớp “Đọc đơn trong 5 phút”", period: "2022 – nay" },
    { org: "Chương trình Tủ thuốc nhà mình", role: "Tình nguyện viên tư vấn ở phường", period: "2021 – nay" }
  ],

  projects: [
    {
      title: "Hộp nhắc thuốc cho ông bà",
      slug: "hop-nhac-thuoc",
      category: "Chăm sóc dược",
      year: "2025",
      summary: "Bộ lịch uống thuốc in chữ to kèm tin nhắn nhắc giờ cho người cao tuổi dùng từ năm loại thuốc trở lên.",
      result: { value: "−41%", label: "ca quên liều sau 3 tháng" },
      cover: "img/photo/palm.jpg",
      coverAlt: "Một nắm viên nang và viên nén nhiều màu trong lòng bàn tay",
      steps: ["Phỏng vấn 30 cô chú", "Gom liều theo bữa ăn", "In lịch chữ to", "Gọi lại sau 2 tuần"],
      link: "#"
    },
    {
      title: "Bảng tra tương tác tại khoa",
      slug: "bang-tuong-tac",
      category: "An toàn thuốc",
      year: "2024",
      summary: "Một bảng màu một trang giúp bác sĩ và điều dưỡng tra nhanh các cặp thuốc hay gặp ở khoa Nội.",
      result: { value: "2 phút", label: "thay vì 9 phút tra cứu" },
      cover: "img/photo/blister.jpg",
      coverAlt: "Các vỉ thuốc viên nén đặt chồng lên nhau trên nền xanh",
      steps: ["Lọc 60 cặp thuốc", "Xếp theo 3 mức", "Thử với 12 điều dưỡng", "Dán ở mọi xe thuốc"],
      link: "#"
    },
    {
      title: "Đối chiếu thuốc khi ra viện",
      slug: "doi-chieu-ra-vien",
      category: "Quy trình",
      year: "2023",
      summary: "Quy trình ba bước so đơn trước và sau nằm viện, để không ai về nhà với hai thuốc cùng tác dụng.",
      result: { value: "−32%", label: "sai lệch đơn thuốc" },
      cover: "img/photo/bottles.jpg",
      coverAlt: "Các lọ thuốc viên nhãn trắng xếp thành hàng trên kệ",
      steps: ["Lập mẫu đối chiếu", "Hỏi người nhà thuốc đang dùng", "Ký xác nhận với bác sĩ"],
      link: "#"
    }
  ],

  leaflet: {
    title: "Tờ hướng dẫn sử dụng",
    note: "Cuộn xuống để mở từng nếp gấp"
  },

  contact: {
    email: "ngocanh.duocsi@example.com",
    phone: "0900 000 000",
    address: "Quận 3, TP. Hồ Chí Minh",
    hours: "Tối T3 và T5, 19:00 – 21:00",
    message: "Cần một dược sĩ rà đơn, tư vấn cho người nhà hay đứng lớp cho nhóm của bạn? Nhắn mình, mình trả lời trong ngày.",
    signoff: "Nhớ uống đủ nước nha.",
    links: [
      { label: "LinkedIn", url: "#", handle: "in/ngocanh-duocsi" },
      { label: "Facebook", url: "#", handle: "Góc dược của Ánh" }
    ]
  }
};
