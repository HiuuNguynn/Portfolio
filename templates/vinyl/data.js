/* Nội dung demo, nhân vật hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Template "vinyl" dùng schema chung (docs/SCHEMA.md). Template hiện tối đa:
   2 số liệu (viết thành một câu "ghi chú bìa đĩa"), 4 bản phát hành, 6 dự án sản xuất,
   8 chip kỹ năng, 8 đêm diễn, 3 lời nhận xét.

   Ảnh: img/photo/ là ảnh demo từ Unsplash (xem img/photo/CREDITS.md). Ảnh thật của khách thay vào
   đó, giữ tên file hoặc đổi đường dẫn bên dưới. Ảnh được chỉnh ấm bằng CSS nên ảnh mới vẫn hợp tông.

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.headlineAccent  Từ trong tên in màu hồng ở hero              (thiếu: không nhấn)
   profile.photo           Chân dung thật: thành bìa đĩa ở hero và ảnh ở mục Giới thiệu
                           (thiếu: dùng profile.avatar, rồi tới bìa chữ cái đầu của tên)
   profile.photoAlt        Mô tả ảnh chân dung cho trình đọc màn hình
   profile.photoCaption    Chú thích dưới ảnh ở mục Giới thiệu          (thiếu: dùng tên)

   releases   Bản phát hành của chính nghệ sĩ, hiện thành tracklist. Bản đầu tiên nằm
              trên mâm đĩa ở hero. Mỗi bản:
              { title, type?: "Album" | "EP" | "Single", year?, label?, cover?, note?, link?,
                tracks: [{ title, length?: "3:42", side?: "A" | "B", credit?, single?: true }] }
              (thiếu releases: dùng projects — title, category→type, year, cover, summary→note,
               link; steps hoặc tags thành các dòng tracklist, không có thời lượng)

   shows      Lịch lưu diễn. Mỗi đêm:
              { date: "2027-01-16" (ISO) hoặc chuỗi tự do, city, venue, note?,
                status?: "Còn vé" | "Sắp hết vé" | "Hết vé" | "Đã diễn", link?,
                photo?: ảnh đêm diễn 3:2, photoAlt? }   (thiếu photo: ô vân đĩa than)
              Đêm có status "Đã diễn" hiện mờ ở cuối danh sách.
              (thiếu shows: dùng experience — period→date, location→city, company→venue,
               role→note)

   projects   Khi đã có releases, projects hiện ở mục "Sản xuất cho nghệ sĩ khác".
              Dùng thêm: role (vai trò, vd "Sản xuất · Hoà âm"), result { value, label },
              coverAlt (mô tả ảnh bìa).

   contact.booking         Email riêng cho đặt show                     (thiếu: dùng contact.email)
*/
window.PORTFOLIO = {
  meta: {
    lang: "vi",
    title: "Hứa Linh Đan · Producer & Singer-songwriter",
    description: "Hứa Linh Đan viết, hát và tự sản xuất những bài hát cho đêm muộn. Nghe album mới, xem lịch lưu diễn và đặt show."
  },

  profile: {
    name: "Hứa Linh Đan",
    shortName: "Linh Đan",
    headlineAccent: "Linh Đan",
    role: "Producer & Singer-songwriter",
    tagline: "Mình viết, hát và tự sản xuất những bài hát cho đêm muộn: ấm như tiếng kim trên đĩa, chậm như một ly vang.",
    bio: [
      "Mình lớn lên giữa những chồng đĩa than cũ của bố ở phố Hàng Bạc, nên bài nào cũng bắt đầu từ một tiếng rè nhỏ.",
      "Tám năm qua, mình viết lời, hát và hoà âm trong một căn gác mái, rồi mang chúng đi qua những phòng trà khắp ba miền.",
      "Ngoài bài của mình, mình sản xuất cho ban nhạc trẻ, nhạc phim ngắn."
    ],
    location: "Hà Nội",
    availability: "Nhận show và dự án sản xuất từ 02/2027",
    photo: "img/photo/linh-dan.jpg",
    photoAlt: "Linh Đan mặc váy kem, cầm micro hát trên sân khấu tối",
    photoCaption: "Đêm thu thử album, phòng trà Mây Lửng 2026"
  },

  stats: [
    { value: "48 đêm diễn", label: "ở phòng trà ba miền từ 2022" },
    { value: "15 bài", label: "sản xuất cho ban nhạc trẻ, nhạc phim ngắn" }
  ],

  skills: [
    { group: "Phòng thu", items: ["Sáng tác", "Hoà âm phối khí", "Thu âm giọng", "Mix & master"] },
    { group: "Công cụ", items: ["Ableton Live", "Logic Pro", "Piano", "Guitar mộc"] }
  ],

  releases: [
    {
      title: "Rượu Vang Tháng Chạp",
      type: "Album",
      year: "2026",
      label: "Nhà đĩa Gác Xép",
      cover: "img/photo/linh-dan.jpg",
      note: "Mười bài hát thu trong ba mùa đông, phần lớn hát một lần là giữ.",
      link: "#",
      tracks: [
        { side: "A", title: "Kim Rơi", length: "1:48" },
        { side: "A", title: "Rượu Vang Tháng Chạp", length: "4:12", single: true },
        { side: "A", title: "Phố Hàng Bạc Lúc Ba Giờ", length: "3:56" },
        { side: "A", title: "Đèn Hồng", length: "3:31", credit: "cùng Nhóm Mây Lửng" },
        { side: "A", title: "Thư Không Gửi", length: "4:40" },
        { side: "B", title: "Gác Mái", length: "3:27", single: true },
        { side: "B", title: "Mùa Đông Ở Trong Túi Áo", length: "3:49" },
        { side: "B", title: "Chậm Thôi", length: "4:05", credit: "cùng Kha Ngân" },
        { side: "B", title: "Bến Đợi (bản piano)", length: "2:58" },
        { side: "B", title: "Hết Mặt B", length: "5:14" }
      ]
    },
    {
      title: "Phố Đèn Hồng",
      type: "EP",
      year: "2024",
      label: "Nhà đĩa Gác Xép",
      cover: "img/photo/ep-pho-den-hong.jpg",
      note: "Năm bài viết trên những chuyến xe đêm từ phòng trà về nhà.",
      link: "#",
      tracks: [
        { side: "A", title: "Đèn Hồng", length: "3:31", single: true },
        { side: "A", title: "Xe Đêm Số 9", length: "3:44" },
        { side: "A", title: "Cửa Hàng Băng Đĩa Cũ", length: "4:02" },
        { side: "B", title: "Mưa Trên Mái Tôn", length: "3:18" },
        { side: "B", title: "Về Muộn", length: "4:26" }
      ]
    },
    {
      title: "Gác Mái",
      type: "Single",
      year: "2023",
      label: "Tự phát hành",
      cover: "img/photo/single-gac-mai.jpg",
      note: "Bài đầu tiên mình tự sản xuất từ đầu đến cuối.",
      link: "#",
      tracks: [
        { side: "A", title: "Gác Mái", length: "3:27", single: true },
        { side: "B", title: "Gác Mái (thu mộc)", length: "3:40" }
      ]
    }
  ],

  shows: [
    { date: "2027-01-16", city: "Hà Nội", venue: "Phòng trà Mây Lửng", note: "Đêm ra mắt album", status: "Sắp hết vé", link: "#", photo: "img/photo/show-ha-noi.jpg", photoAlt: "Ca sĩ đứng giữa luồng đèn trắng, khán giả nhìn từ bóng tối" },
    { date: "2027-01-23", city: "Đà Lạt", venue: "Sân khấu Nhà Gỗ", note: "Hát mộc cùng guitar", status: "Còn vé", link: "#", photo: "img/photo/show-da-lat.jpg", photoAlt: "Căn phòng gỗ ấm với loa thùng và kệ đĩa" },
    { date: "2027-02-06", city: "Huế", venue: "Nhà hát Bến Thuyền", status: "Còn vé", link: "#", photo: "img/photo/show-hue.jpg", photoAlt: "Khán phòng kín người dưới chùm đèn hồng" },
    { date: "2027-02-20", city: "TP. Hồ Chí Minh", venue: "Hầm Vang Bến Nghé", note: "Có ban nhạc đầy đủ", status: "Hết vé", photo: "img/photo/show-tp-hcm.jpg", photoAlt: "Tay trống chơi trong phòng tập dưới đèn ống hồng cam" },
    { date: "2027-03-13", city: "Quy Nhơn", venue: "Lễ hội Gió Biển", status: "Còn vé", link: "#", photo: "img/photo/show-quy-nhon.jpg", photoAlt: "Sân khấu ngoài trời giữa biển người buổi tối" },
    { date: "2026-11-28", city: "Hải Phòng", venue: "Câu lạc bộ Cửa Cấm", status: "Đã diễn", photo: "img/photo/show-hai-phong.jpg", photoAlt: "Sân khấu rực đèn cam trước đám đông" }
  ],

  projects: [
    {
      title: "Đi Qua Mùa Mưa",
      slug: "di-qua-mua-mua",
      category: "Nhóm Mây Lửng",
      year: "2025",
      role: "Sản xuất · Hoà âm",
      summary: "EP đầu tay của một ban nhạc sinh viên, thu gần như live trong hai ngày.",
      result: { value: "#3", label: "bảng xếp hạng indie" },
      cover: "img/photo/prod-mua.jpg",
      coverAlt: "Bàn trộn âm lớn trong phòng thu gỗ, đèn vàng",
      link: "#"
    },
    {
      title: "Tàu Đêm",
      slug: "tau-dem",
      category: "Kha Ngân",
      year: "2025",
      role: "Đồng sáng tác · Sản xuất",
      summary: "Một bản ballad điện tử về những chuyến tàu Bắc Nam.",
      result: { value: "860K", label: "lượt nghe" },
      cover: "img/photo/prod-tau.jpg",
      coverAlt: "Micro condenser và màng lọc pop, ảnh đen trắng",
      link: "#"
    },
    {
      title: "Bến Đợi",
      slug: "ben-doi",
      category: "Nhạc phim ngắn",
      year: "2024",
      role: "Nhạc phim · Piano",
      summary: "Nhạc nền cho phim ngắn về một bến đò cuối cùng trên sông Đuống.",
      result: { value: "2", label: "giải liên hoan phim" },
      cover: "img/photo/prod-ben.jpg",
      coverAlt: "Đàn phím, tai nghe và micro trong góc phòng thu",
      link: "#"
    }
  ],

  awards: [
    { title: "Album của năm", issuer: "Giải Âm Nhạc Gió Mùa", year: "2026" },
    { title: "Nghệ sĩ mới nổi bật", issuer: "Tạp chí Đêm Nhạc", year: "2024" }
  ],

  testimonials: [
    { quote: "Đan nghe ra bài hát trước khi bọn mình kịp viết xong. Bản thu cuối ấm hơn mọi thứ bọn mình tưởng tượng.", name: "Lê Quang Thái", role: "Trưởng nhóm Mây Lửng" },
    { quote: "Một giọng hát không cố gắng gây ấn tượng, và chính vì thế mà ở lại rất lâu.", name: "Phan Thu Nguyệt", role: "Biên tập, Tạp chí Đêm Nhạc" },
    { quote: "Ba đêm Đan hát, phòng trà kín chỗ từ tuần trước. Khán giả về mà vẫn còn ngân nga.", name: "Đỗ Hải Yến", role: "Chủ phòng trà Mây Lửng" }
  ],

  contact: {
    email: "linhdan@example.com",
    booking: "datshow.linhdan@example.com",
    phone: "0900 000 000",
    message: "Đặt một đêm diễn, hay cùng làm một bài hát?",
    links: [
      { label: "Nghe nhạc", url: "#", handle: "Hứa Linh Đan" },
      { label: "YouTube", url: "#", handle: "@linhdan.gacmai" },
      { label: "Instagram", url: "#", handle: "@linhdan.gacmai" },
      { label: "TikTok", url: "#", handle: "@linhdan.gacmai" }
    ]
  }
};
