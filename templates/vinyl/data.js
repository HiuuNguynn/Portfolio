/* Nội dung demo, nhân vật hư cấu. Thay toàn bộ file này bằng dữ liệu thật của khách.

   Template "vinyl" dùng schema chung (docs/SCHEMA.md). Template hiện tối đa:
   4 số liệu, 4 bản phát hành, 6 dự án sản xuất, 8 chip kỹ năng, 8 đêm diễn, 3 lời nhận xét.

   Trường TUỲ CHỌN riêng của template (thiếu thì phần tương ứng tự ẩn hoặc dùng dự phòng):

   profile.headlineAccent  Từ trong tên in màu hồng ở hero              (thiếu: không nhấn)

   releases   Bản phát hành của chính nghệ sĩ, hiện thành tracklist. Bản đầu tiên nằm
              trên mâm đĩa ở hero. Mỗi bản:
              { title, type?: "Album" | "EP" | "Single", year?, label?, cover?, note?, link?,
                tracks: [{ title, length?: "3:42", side?: "A" | "B", credit?, single?: true }] }
              (thiếu releases: dùng projects — title, category→type, year, cover, summary→note,
               link; steps hoặc tags thành các dòng tracklist, không có thời lượng)

   shows      Lịch lưu diễn. Mỗi đêm:
              { date: "2027-01-16" (ISO) hoặc chuỗi tự do, city, venue, note?,
                status?: "Còn vé" | "Sắp hết vé" | "Hết vé" | "Đã diễn", link? }
              Đêm có status "Đã diễn" hiện mờ ở cuối danh sách.
              (thiếu shows: dùng experience — period→date, location→city, company→venue,
               role→note)

   projects   Khi đã có releases, projects hiện ở mục "Sản xuất cho nghệ sĩ khác".
              Dùng thêm: role (vai trò, vd "Sản xuất · Hoà âm"), result { value, label }.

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
      "Ngoài bài của mình, mình sản xuất cho ban nhạc trẻ và nhạc phim ngắn."
    ],
    location: "Hà Nội",
    availability: "Nhận show và dự án sản xuất từ 02/2027",
    avatar: "img/avatar.svg"
  },

  stats: [
    { value: "2,4M", label: "lượt nghe trực tuyến" },
    { value: "3", label: "bản phát hành" },
    { value: "48", label: "đêm diễn từ 2022" },
    { value: "15", label: "bài sản xuất cho nghệ sĩ khác" }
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
      cover: "img/cover-album.svg",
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
      cover: "img/cover-ep.svg",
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
      cover: "img/cover-single.svg",
      note: "Bài đầu tiên mình tự sản xuất từ đầu đến cuối.",
      link: "#",
      tracks: [
        { side: "A", title: "Gác Mái", length: "3:27", single: true },
        { side: "B", title: "Gác Mái (thu mộc)", length: "3:40" }
      ]
    }
  ],

  shows: [
    { date: "2027-01-16", city: "Hà Nội", venue: "Phòng trà Mây Lửng", note: "Đêm ra mắt album", status: "Sắp hết vé", link: "#" },
    { date: "2027-01-23", city: "Đà Lạt", venue: "Sân khấu Nhà Gỗ", note: "Hát mộc cùng guitar", status: "Còn vé", link: "#" },
    { date: "2027-02-06", city: "Huế", venue: "Nhà hát Bến Thuyền", status: "Còn vé", link: "#" },
    { date: "2027-02-20", city: "TP. Hồ Chí Minh", venue: "Hầm Vang Bến Nghé", note: "Có ban nhạc đầy đủ", status: "Hết vé" },
    { date: "2027-03-13", city: "Quy Nhơn", venue: "Lễ hội Gió Biển", status: "Còn vé", link: "#" },
    { date: "2026-11-28", city: "Hải Phòng", venue: "Câu lạc bộ Cửa Cấm", status: "Đã diễn" }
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
      cover: "img/prod-mua.svg",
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
      cover: "img/prod-tau.svg",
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
      cover: "img/prod-ben.svg",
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
