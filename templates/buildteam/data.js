/*
  buildteam · data.js
  Toàn bộ nội dung của trang nằm ở đây (window.PORTFOLIO). Xem docs/SCHEMA.md.
  Mẫu này dành cho MỘT ĐỘI nhỏ (không phải một người): profile là thông tin của đội.

  Trường riêng của mẫu "buildteam" (đều tuỳ chọn, thiếu thì tự ẩn hoặc dùng giá trị mặc định):
  - profile.wordmark:  chữ thật to ở hero và chân trang, ví dụ "NHÀ MỘC". Mặc định: profile.shortName, rồi profile.name.
  - profile.since:     năm thành lập, hiện ở dải thông tin trên cùng, ví dụ "2017".
  - profile.stamp:     chữ chạy vòng quanh con dấu gạch ở hero. Mặc định: "<số người> NGƯỜI · MỘT ĐỘI · ".
  - profile.banner:    { src, alt, caption? } — ảnh ngang thật (xưởng, căn phòng vừa sửa xong) nằm dưới chữ NHÀ MỘC.
                       Nên rộng ≥ 1600px; trang tự cắt thành dải panorama. Thiếu thì dùng profile.photo; không có ảnh thì dải tự ẩn.
  - stats[]:           chỉ 2 số đầu được dùng, viết thành một câu ở hero (ví dụ "214 căn nhà đã sửa xong").
  - team[]:            { name, role, photo?, avatar?, focus?, years?, line? } — thành viên của đội, nên 3–6 người.
                       photo: ảnh chân dung thật, khung dọc 4:5 (avatar là tên cũ, vẫn dùng được). Thiếu ảnh thì hiện chữ cái đầu.
                       focus: chuyên môn ngắn.
                       years: ví dụ "30 năm nghề". line: một câu ngắn về người đó.
                       Số người trong mảng là con số lớn trên con dấu hero. Không có team thì con dấu và mục Đội ngũ tự ẩn.
  - services[]:        { title, text?, from? } — dịch vụ, tối đa 4. from: giá tham khảo, ví dụ "từ 3,2 triệu/m²".
  - process[]:         { title, time?, text? } — các bước làm việc, nên 4–6 bước.
  - projects[].before, .after:  ảnh trước/sau CÙNG khung hình (cùng tỉ lệ 16:10, tốt nhất cùng góc máy) cho thanh kéo so sánh.
                       Thiếu một trong hai thì trang hiện projects[].cover (hoặc ảnh còn lại) thay cho thanh kéo.
  - projects[].beforeAlt, .afterAlt, .coverAlt: mô tả ảnh cho người đọc màn hình (tuỳ chọn).
  - projects[].note:   chú thích nhỏ dưới ảnh, ví dụ góc chụp, ngày chụp hoặc ghi chú "ảnh minh hoạ".
  - projects[].location, .area, .duration, .budget:  địa điểm, quy mô, thời gian thi công, chi phí.
  - quote:             { types?: [...], budgets?: [...], note? } — lựa chọn trong phiếu báo giá.
                       Mặc định types = tên các dịch vụ; budgets = 4 mức có sẵn. Phiếu gửi bằng mailto tới contact.email.
  - contact.address, contact.hours: địa chỉ xưởng và giờ làm việc.
  - profile.availability: một dòng chữ thường ở mục Báo giá (không phải nhãn ở hero).
  Các mục chung trong SCHEMA không dùng ở mẫu này: experience, education, activities, profile.photos.

  Ảnh trong img/photo/ là ảnh mẫu từ Unsplash (xem img/photo/CREDITS.md). Khách hàng thay bằng ảnh thật của đội mình.
  Các cặp trước/sau ở bản mẫu là ảnh minh hoạ, không chụp cùng một căn nhà; chú thích (note) đã nói rõ điều đó.
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Nhà Mộc 5 Người · Thiết kế & thi công sửa nhà",
    description: "Đội 5 người thiết kế và thi công sửa nhà ống, căn hộ tập thể và đồ gỗ đặt riêng ở Hà Nội. Một đội từ bản vẽ đến chìa khoá, không thầu phụ."
  },

  profile: {
    name: "Nhà Mộc 5 Người",
    shortName: "Nhà Mộc",
    wordmark: "NHÀ MỘC",
    role: "Thiết kế & thi công sửa nhà",
    tagline: "Năm người, một đội, không thầu phụ. Chúng tôi sửa nhà cũ thành nhà muốn ở, đúng hẹn và đúng dự toán.",
    bio: [
      "Chúng tôi gặp nhau ở một công trình năm 2017 rồi quyết định làm cùng nhau luôn.",
      "Mỗi căn nhà chỉ do đúng năm người này lo, từ buổi khảo sát đầu tiên đến lúc trao chìa khoá."
    ],
    location: "Hà Nội",
    since: "2017",
    availability: "Còn 3 lịch khảo sát trong tháng 1/2027",
    stamp: "NĂM NGƯỜI · MỘT ĐỘI · KHÔNG THẦU PHỤ · ",
    banner: {
      src: "img/photo/workshop.jpg",
      alt: "Xưởng mộc vách gỗ, nắng chiếu qua cửa sổ xuống hai bàn bào bày đục, bào và phôi gỗ",
      caption: "Xưởng mộc của đội, nơi đóng cầu thang và tủ trước khi mang tới công trình"
    },
    cv: "#"
  },

  stats: [
    { value: "214", label: "căn nhà đã sửa xong từ 2017" },
    { value: "24", label: "tháng bảo hành cho mỗi công trình" }
  ],

  team: [
    { name: "Lương Văn Tùng", role: "Trưởng nhóm · Kiến trúc sư", photo: "img/photo/team-tung.jpg", focus: "Khảo sát & thiết kế", years: "14 năm nghề", line: "Người đo nhà bạn đầu tiên và ký biên bản bàn giao cuối cùng." },
    { name: "Phùng Văn Lộc", role: "Thợ cả mộc", photo: "img/photo/team-loc.jpg", focus: "Cầu thang, mộng gỗ", years: "31 năm nghề", line: "Cả đội gọi là bác Lộc. Bác không dùng đinh khi còn dùng được mộng." },
    { name: "Kha Thị Thảo", role: "Kỹ sư kết cấu & điện nước", photo: "img/photo/team-thao.jpg", focus: "Gia cố, chống thấm", years: "11 năm nghề", line: "Kiểm tra mọi bức tường trước khi ai được phép đục." },
    { name: "Mẫn Ngọc Vy", role: "Thiết kế nội thất", photo: "img/photo/team-vy.jpg", focus: "Màu, vật liệu, ánh sáng", years: "7 năm nghề", line: "Chọn màu sơn dưới nắng thật của nhà bạn, không chọn trên catalogue." },
    { name: "Tống Gia Bảo", role: "Giám sát công trình", photo: "img/photo/team-bao.jpg", focus: "Tiến độ & hoàn thiện", years: "9 năm nghề", line: "Gửi ảnh tiến độ cho gia chủ lúc 5 giờ chiều, ngày nào cũng vậy." }
  ],

  services: [
    { title: "Cải tạo nhà ống", text: "Mở giếng trời, làm lại cầu thang, đổi công năng từng tầng.", from: "từ 3,2 triệu/m²" },
    { title: "Sửa căn hộ tập thể", text: "Bếp, nhà tắm, điện nước cũ: làm gọn trong 3–5 tuần.", from: "từ 2,6 triệu/m²" },
    { title: "Đồ gỗ đặt riêng", text: "Tủ, kệ, cầu thang gỗ đóng tại xưởng, vừa khít từng góc.", from: "từ 6,5 triệu/m dài" },
    { title: "Gia cố & chống thấm", text: "Xử lý nứt, thấm, mái dột trước khi làm đẹp.", from: "khảo sát miễn phí" }
  ],

  skills: [
    { group: "Vật liệu quen tay", items: ["Gỗ sồi", "Gỗ thông ghép", "Gạch thông gió", "Terrazzo", "Sơn khoáng", "Vi xi măng", "Kính cường lực", "Ngói đất nung"] }
  ],

  projects: [
    {
      title: "Nhà ống phố Khâm Thiên", slug: "kham-thien", category: "Cải tạo nhà phố", year: "2026",
      summary: "Phòng khách tầng 1 tối và ẩm được mở giếng trời, thay cầu thang bê tông bằng bậc gỗ và vách lam.",
      location: "Đống Đa, Hà Nội", area: "3 tầng · 42 m² sàn", duration: "68 ngày", budget: "~ 610 triệu",
      result: { value: "+40%", label: "ánh sáng tự nhiên ở tầng 1" },
      before: "img/photo/khamthien-before.jpg", after: "img/photo/khamthien-after.jpg",
      beforeAlt: "Căn phòng đang đục tường, lộ gạch cũ, thang gỗ và giàn chống giữa phòng",
      afterAlt: "Phòng khách sáng, sàn gỗ, sofa da bò và cây xanh cạnh cửa sổ",
      note: "Ảnh minh hoạ: khung trước là phòng đang đục tường, khung sau là phòng khách đã xong. Hai ảnh không chụp cùng một căn."
    },
    {
      title: "Bếp tập thể Kim Liên", slug: "kim-lien", category: "Sửa căn hộ", year: "2025",
      summary: "Bếp 9 m² của khu tập thể cũ được đi lại điện nước, làm tủ gỗ sồi và mặt ốp terrazzo.",
      location: "Kim Liên, Hà Nội", area: "Bếp 9 m²", duration: "21 ngày", budget: "~ 145 triệu",
      result: { value: "×2", label: "chỗ cất đồ so với bếp cũ" },
      before: "img/photo/kimlien-before.jpg", after: "img/photo/kimlien-after.jpg",
      beforeAlt: "Bếp đang thi công, tủ trắng bọc ni lông và giấy, thang nhôm dựng bên cạnh",
      afterAlt: "Bếp trắng đã hoàn thiện, đèn thả trên bàn đảo và ô cửa sổ lớn",
      note: "Ảnh minh hoạ: hai căn bếp khác nhau, chọn vì cùng bố cục tủ và cửa sổ."
    },
    {
      title: "Mặt tiền nhà Ngọc Hà", slug: "ngoc-ha", category: "Cải tạo mặt tiền", year: "2025",
      summary: "Bỏ chuồng cọp và cửa cuốn, thay bằng gạch thông gió, lam gỗ và vườn trên mái.",
      location: "Ba Đình, Hà Nội", area: "Mặt tiền 4,5 m", duration: "30 ngày", budget: "~ 230 triệu",
      result: { value: "−3°C", label: "trong phòng ngủ tầng 2 lúc trưa" },
      before: "img/photo/ngocha-before.jpg", after: "img/photo/ngocha-after.jpg",
      beforeAlt: "Mặt tiền nhà cũ sơn vàng bong tróc, cửa chớp gỗ, cây đổ bóng trên mái",
      afterAlt: "Mặt tiền nhà ở Hà Nội với cổng gỗ, chậu cây xanh và cờ đỏ trước cửa",
      note: "Ảnh minh hoạ chụp ở Hà Nội: hai ngôi nhà khác nhau, không phải cùng một mặt tiền."
    },
    {
      title: "Tủ sách gác xép Thụy Khuê", slug: "thuy-khue", category: "Đồ gỗ đặt riêng", year: "2024",
      summary: "Tủ sách gỗ thông chạy theo mái dốc, có thang trượt, đóng tại xưởng và lắp trong hai ngày.",
      location: "Tây Hồ, Hà Nội", area: "3,9 × 2,4 m", duration: "12 ngày", budget: "~ 68 triệu",
      result: { value: "312", label: "cuốn sách có chỗ đứng" },
      cover: "img/photo/thuykhue-cover.jpg",
      coverAlt: "Thợ mộc cúi người bào một tấm ván thông trên bàn, bày bào và dụng cụ xung quanh",
      note: "Công đoạn bào ván tại xưởng, trước khi mang tới gác xép."
    }
  ],

  process: [
    { title: "Khảo sát tại nhà", time: "1 buổi", text: "Đo đạc, kiểm tra kết cấu, nghe cả nhà kể nhu cầu. Miễn phí." },
    { title: "Bản vẽ & dự toán", time: "5–7 ngày", text: "Mặt bằng, phối cảnh và bảng giá chi tiết từng hạng mục." },
    { title: "Ký hợp đồng trọn gói", time: "1 ngày", text: "Giá chốt trên giấy. Phát sinh chỉ khi bạn đổi ý." },
    { title: "Thi công", time: "3–10 tuần", text: "Ảnh tiến độ mỗi chiều, nghiệm thu từng giai đoạn." },
    { title: "Bàn giao & bảo hành", time: "24 tháng", text: "Dọn sạch, trao chìa khoá, quay lại khi bạn cần." }
  ],

  testimonials: [
    { quote: "Đội làm đúng 68 ngày như đã hứa. Giờ chiều nào nắng cũng rọi xuống tận chân cầu thang.", name: "Chị Đinh Thu Hà", role: "Gia chủ nhà Khâm Thiên" },
    { quote: "Bác Lộc đóng cái tủ sách vừa khít mái dốc, không hở một đốt ngón tay.", name: "Anh Viên Quốc Huy", role: "Gia chủ gác xép Thụy Khuê" },
    { quote: "Mẹ tôi 70 tuổi vẫn tự nấu được trong căn bếp mới. Mọi thứ đều nằm trong tầm tay.", name: "Chị Lều Minh Nguyệt", role: "Gia chủ bếp Kim Liên" }
  ],

  awards: [
    { title: "Top 10 công trình cải tạo nhỏ", issuer: "Giải Nhà Thường Ngày", year: "2025" },
    { title: "Đội thi công được gia chủ đánh giá cao", issuer: "Cộng đồng Sửa Nhà Hà Nội", year: "2024" }
  ],

  quote: {
    types: ["Cải tạo nhà ống", "Sửa căn hộ tập thể", "Đồ gỗ đặt riêng", "Gia cố & chống thấm", "Việc khác"],
    budgets: ["Dưới 100 triệu", "100–300 triệu", "300–700 triệu", "Trên 700 triệu", "Chưa rõ, cần tư vấn"],
    note: "Chúng tôi gọi lại trong vòng một ngày làm việc."
  },

  contact: {
    email: "baogia@example.com",
    phone: "0900 000 000",
    message: "Kể cho chúng tôi nghe về căn nhà của bạn.",
    address: "Xưởng mộc: Đống Đa, Hà Nội",
    hours: "T2–T7 · 7:30–17:30",
    links: [
      { label: "Facebook", url: "#", handle: "/nhamoc5nguoi" },
      { label: "Zalo", url: "#", handle: "0900 000 000" },
      { label: "YouTube", url: "#", handle: "Nhật ký công trình" }
    ]
  }
};
