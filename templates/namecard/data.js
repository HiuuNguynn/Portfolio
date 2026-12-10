/*
  namecard · data.js
  Toàn bộ nội dung của trang nằm ở đây (window.PORTFOLIO). Xem docs/SCHEMA.md.

  Ảnh: các ảnh trong img/photo/ là ảnh Unsplash minh hoạ (nguồn ở img/photo/CREDITS.md).
  Khi bàn giao, thay bằng ảnh thật của khách: giữ nguyên tên tệp hoặc sửa đường dẫn bên dưới.

  Trường riêng của mẫu "namecard" (đều tuỳ chọn, thiếu thì tự ẩn hoặc dùng giá trị mặc định):
  - profile.photo:        ảnh chân dung thật trên tấm thẻ (dọc, ~4:5). Thiếu thì dùng profile.avatar,
                          rồi tới chữ viết tắt của tên. Ảnh lỗi cũng tự chuyển về chữ viết tắt.
  - profile.photoAlt:     mô tả ảnh chân dung cho trình đọc màn hình. Thiếu thì "Chân dung <tên>".
  - profile.photoCaption: dòng chú thích nhỏ ở chân ảnh chân dung (nơi chụp, năm).
  - profile.backdrop:     ảnh nền phía sau tấm thẻ (ngang, yên tĩnh, ít chi tiết). Thiếu thì nền màu sương.
  - profile.photos[]:     { src, alt, caption } tối đa 2 ảnh ở phần "Về tôi": ảnh lớn + một ảnh nhỏ dán băng keo.
  - profile.availability: một dòng chữ thường ở phần Liên hệ (không phải nhãn trạng thái).
  - stats[]:              tối đa 2 con số, được viết thành một câu: "<value> <label>, <value> <label>."
  - contact.photo:        { src, alt } ảnh ngang trong khối Liên hệ cuối trang. Thiếu thì khối chỉ có chữ.
  - profile.prefix:     học vị đứng trước tên, ví dụ "ThS.", "TS.", "BS.". Thiếu thì không hiện.
  - profile.languages:  dòng ngôn ngữ tham vấn, ví dụ "Tiếng Việt · English".
  - profile.motto:      một câu lớn (serif) mở đầu phần "Về tôi". Thiếu thì dùng câu đầu của bio.
  - profile.practice:   tên phòng tham vấn; hiện ở chân trang và ghi vào danh bạ (.vcf, ORG).
  - profile.website:    địa chỉ trang, ghi vào danh bạ (URL). Thiếu thì dùng địa chỉ trang hiện tại.
  - services[]:         { title, text, duration?, format?, price?, highlight? } tối đa 5 dòng bảng giá.
                        highlight: true tô nền mơ và gắn nhãn "Bắt đầu từ đây".
  - servicesNote:       ghi chú nhỏ dưới bảng giá.
  - steps[]:            { title, text } 3 bước bắt đầu. Thiếu thì ẩn phần này.
  - faq[]:              { q, a } câu hỏi thường gặp. Câu đầu mở sẵn.
  - slots[]:            { day, date?, times: ["09:00", …] } khung giờ trống trong hộp "Đặt lịch".
  - contact.booking:    đường dẫn đặt lịch ngoài (Calendly, form…). Có thì nút "Đặt lịch" mở thẳng link này;
                        không có thì mở hộp đặt lịch, gửi yêu cầu bằng email.
  - contact.address:    địa chỉ ghi vào danh bạ (ADR).
  - contact.note:       dòng bảo mật nhỏ trên thẻ.
  - contact.emergency:  lời nhắc khẩn cấp ở cuối trang.
  - contact.qr:         ảnh QR THẬT (png/svg) khi bàn giao. Thiếu thì thẻ vẽ một hoa văn QR minh hoạ (không quét được).
  - contact.links[]:    link đầu tiên có nhãn Zalo / Messenger / Telegram / WhatsApp thành nút "Nhắn …" trên thẻ;
                        các link còn lại thành hàng mạng xã hội nhỏ.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "ThS. Quan Bảo Ngọc · Tham vấn tâm lý",
    description: "ThS. Quan Bảo Ngọc, chuyên viên tâm lý: tham vấn cá nhân, cặp đôi và nhóm, trực tiếp tại Quận 3 hoặc trực tuyến. Kín đáo, không phán xét."
  },

  profile: {
    prefix: "ThS.",
    name: "Quan Bảo Ngọc",
    shortName: "Bảo Ngọc",
    role: "Chuyên viên tâm lý · Tham vấn",
    tagline: "Một khoảng lặng an toàn để bạn nói ra điều khó nói, theo nhịp của riêng bạn.",
    motto: "Bạn không cần phải ổn rồi mới được bắt đầu.",
    bio: [
      "Tôi đồng hành cùng người trưởng thành đang mỏi mệt vì công việc, các mối quan hệ hay những đổi thay lớn trong đời.",
      "Ở phòng tham vấn không có câu trả lời đúng hay sai: chúng ta cùng chậm lại, gọi tên cảm xúc và tìm cách bước tiếp hợp với bạn."
    ],
    location: "Quận 3, TP. HCM · và trực tuyến",
    languages: "Tiếng Việt · English",
    availability: "Tuần này còn 3 khung giờ trống, chủ yếu buổi tối.",
    photo: "img/photo/portrait.jpg",
    photoAlt: "Chân dung ThS. Quan Bảo Ngọc: tóc dài, mỉm cười nhẹ, ngồi trên ghế sofa xanh",
    photoCaption: "Phòng tham vấn Lặng · 2025",
    backdrop: "img/photo/backdrop.jpg",
    photos: [
      { src: "img/photo/room.jpg", alt: "Phòng tham vấn sáng, sofa xám cạnh cửa sổ, bàn gỗ thấp và nhiều chậu cây xanh", caption: "Phòng tham vấn ở tầng 3: cửa cách âm, rèm sáng, không có bàn làm việc chắn giữa hai người." },
      { src: "img/photo/tea.jpg", alt: "Khay trà gỗ với ấm và chén sứ, đặt cạnh cửa sổ mở ra khoảng vườn", caption: "Trà ô long, pha trước mỗi buổi." }
    ],
    practice: "Phòng tham vấn Lặng",
    website: "https://example.com"
  },

  stats: [
    { value: "9", label: "năm đồng hành cùng người trưởng thành ở Sài Gòn" },
    { value: "1.400", label: "giờ ngồi lắng nghe, tính tới cuối năm 2025" }
  ],

  skills: [
    { group: "Cách tiếp cận", items: ["Lắng nghe không phán xét", "Nhận thức – hành vi", "Chánh niệm", "Tập trung vào cảm xúc", "Trị liệu kể chuyện"] }
  ],

  education: [
    { school: "Học viện Tâm lý & Giáo dục Phương Nam", degree: "Thạc sĩ Tâm lý học lâm sàng", period: "2015 – 2017" },
    { school: "Viện Thực hành Tham vấn Sông Trà", degree: "Chứng chỉ thực hành Nhận thức – hành vi", period: "2019" },
    { school: "Mạng lưới Tham vấn viên Nam Bộ", degree: "Hội viên, giám sát chuyên môn định kỳ", period: "từ 2018" }
  ],

  services: [
    { title: "Buổi làm quen", text: "Trò chuyện ngắn để bạn xem mình có thấy thoải mái khi làm việc cùng nhau không.", duration: "20 phút", format: "Gọi video", price: "Miễn phí", highlight: true },
    { title: "Tham vấn cá nhân", text: "Không gian riêng cho áp lực công việc, những đêm khó ngủ vì nghĩ nhiều, hay một ngã rẽ lớn.", duration: "50 phút", format: "Trực tiếp · Trực tuyến", price: "700.000đ" },
    { title: "Tham vấn cặp đôi", text: "Cùng nhau tập cách nói và cách nghe, khi những cuộc trò chuyện cứ lặp lại thành tranh cãi.", duration: "75 phút", format: "Trực tiếp · Trực tuyến", price: "1.100.000đ" },
    { title: "Nhóm “Sau giờ làm”", text: "Sáu người, sáu tối thứ Năm: học cách nghỉ ngơi mà không thấy có lỗi.", duration: "6 buổi × 90 phút", format: "Trực tiếp", price: "2.400.000đ" }
  ],
  servicesNote: "Có mức phí linh hoạt cho sinh viên. Cứ hỏi, không ngại.",

  steps: [
    { title: "Nhắn hẹn", text: "Chọn một khung giờ hoặc nhắn tin. Bạn có thể kể vài dòng, hoặc chưa cần kể gì." },
    { title: "Buổi làm quen", text: "20 phút để hỏi mọi điều: cách làm việc, chi phí, sự bảo mật." },
    { title: "Đồng hành", text: "Cùng đặt nhịp gặp phù hợp. Bạn có thể dừng lại bất cứ lúc nào." }
  ],

  faq: [
    { q: "Những gì tôi kể có được giữ kín không?", a: "Có. Điều bạn chia sẻ chỉ ở lại trong phòng tham vấn. Ngoại lệ duy nhất là khi có nguy cơ gây hại nghiêm trọng cho bạn hoặc người khác, và điều này được nói rõ ngay từ buổi đầu." },
    { q: "Tham vấn khác gì với khám tâm thần?", a: "Tham vấn đồng hành cùng bạn với những khó khăn trong đời sống thường ngày, không chẩn đoán hay kê thuốc. Khi cần đánh giá chuyên sâu, Ngọc sẽ giới thiệu bạn tới bác sĩ phù hợp." },
    { q: "Tôi cần gặp bao nhiêu buổi?", a: "Không có con số cố định. Chúng ta sẽ cùng nhìn lại sau mỗi bốn buổi để xem điều gì đang giúp được bạn." },
    { q: "Gặp trực tuyến có ổn không?", a: "Với phần lớn chủ đề là ổn. Bạn chỉ cần một góc yên tĩnh, tai nghe và kết nối mạng ổn định." },
    { q: "Tôi muốn đổi hoặc huỷ lịch thì sao?", a: "Được. Hãy báo trước 24 giờ để khung giờ đó kịp dành cho một người khác." }
  ],

  slots: [
    { day: "Thứ Ba", date: "15/12", times: ["09:00", "14:00", "19:30"] },
    { day: "Thứ Năm", date: "17/12", times: ["10:00", "19:30"] },
    { day: "Thứ Bảy", date: "19/12", times: ["08:30", "10:00"] }
  ],

  contact: {
    email: "baongoc@example.com",
    phone: "0900 000 000",
    message: "Khi bạn sẵn sàng, Ngọc ở đây. Không cần chuẩn bị gì cả.",
    address: "Tầng 3, 12 đường Hoa Sứ, Quận 3, TP. HCM",
    note: "Mọi trao đổi được giữ kín theo quy tắc đạo đức nghề tham vấn.",
    photo: { src: "img/photo/window.jpg", alt: "Một chiếc cốc sứ trên bậu cửa sổ gỗ, ngoài kia là đồi thông mờ sương" },
    emergency: "Nếu bạn hoặc ai đó đang gặp nguy hiểm, hãy gọi 115 hoặc tới cơ sở y tế gần nhất. Trang này không dành cho tình huống khẩn cấp.",
    links: [
      { label: "Zalo", url: "#", handle: "0900 000 000" },
      { label: "Facebook", url: "#", handle: "Phòng tham vấn Lặng" },
      { label: "Podcast", url: "#", handle: "Ngồi lại một chút" },
      { label: "YouTube", url: "#" }
    ]
  }
};
