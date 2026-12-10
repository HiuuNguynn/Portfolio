# Portfolio Studio: kho mẫu portfolio

Trang catalog cho khách xem và chọn mẫu. Khách chọn xong thì mình code mẫu đó với nội dung của khách.

```
index.html              ← trang catalog (khách xem, lọc, xem thử, bấm "Chọn mẫu này")
catalog.js              ← danh sách mẫu, do script tự sinh, KHÔNG sửa tay
scripts/build_catalog.py
scripts/build_color_registry.py ← sinh docs/COLOR-REGISTRY.md (bảng màu của mọi mẫu)
docs/                   ← TẤT CẢ quy tắc, màu sắc, phong cách (đọc docs/README.md trước)
  COLOR.md              ← luật màu: theo ngành nghề, nền riêng, 6 nguyên tắc phối màu
  COLOR-REGISTRY.md     ← bảng màu từng mẫu (tự sinh)
  STYLE-HUMAN.md        ← chống "nhìn như AI": ảnh thật, chuẩn UI/UX
  BRIEF.md, SCHEMA.md, STYLE-SKY/WEB/DECK.md
  batches/              ← brief các đợt làm trước (để tham khảo)
templates/
  <tên-mẫu>/
    index.html          ← bố cục + CSS + JS (đọc dữ liệu từ data.js)
    data.js             ← TOÀN BỘ nội dung (tên, kinh nghiệm, dự án…)
    template.json       ← thông tin hiển thị trên catalog
    img/                ← ảnh của mẫu
    thumb-*.png         ← ảnh chụp tự động cho catalog
```

> Riêng mẫu `sky` (mẫu đầu tiên) đang viết nội dung thẳng trong `index.html`, chưa tách ra `data.js`.

## Xem trên máy
Mở thẳng `index.html` bằng trình duyệt, hoặc chạy server:
```bash
python3 -m http.server 8000   # rồi mở http://localhost:8000
```

## Thêm một mẫu mới
0. Muốn nhờ Claude làm thì đưa nó thư mục `docs/` (bắt đầu từ `docs/README.md`): luật màu `COLOR.md`, luật ảnh thật và chuẩn UI/UX `STYLE-HUMAN.md`, luật chung `BRIEF.md`, kèm mô tả ngành, nhân vật và ý tưởng bố cục.
   Chọn phong cách theo bộ sưu tập:
   - `docs/STYLE-SKY.md` cho bộ Nhẹ nhàng
   - `docs/STYLE-DECK.md` cho bộ Trình chiếu (slide, chữ lớn, ảnh tách nền chồng lên chữ)
   - `docs/STYLE-WEB.md` cho bộ Hiện đại (nền sáng) và Tông tối. Danh sách 25 mẫu của đợt đó nằm trong `docs/batches/BATCH-WEB.md`.
   Lưu ý màu: ngành y tế và giáo dục chỉ dùng màu sáng, nhạt; màu đậm dành cho ngành thiết kế, sáng tạo, truyền thông. Mỗi mẫu một màu nền riêng, không dùng nền kem chung (xem `docs/COLOR.md`).
   - bộ Cá tính thì tự do
1. Tạo `templates/<tên>/` với `index.html`, `data.js` (theo `docs/SCHEMA.md`) và `template.json`.
2. Chạy `python3 scripts/build_catalog.py`, rồi `python3 scripts/build_color_registry.py` để cập nhật bảng màu. Script chụp thumbnail desktop + mobile bằng Chrome headless và cập nhật `catalog.js`. Muốn chụp lại vài mẫu thì ghi tên mẫu, ví dụ `python3 scripts/build_catalog.py sunny orbit`.
3. Muốn đổi thứ tự hoặc nhãn lọc thì sửa `ORDER` / `DEFAULT_TAGS` trong script, hoặc thêm `"tags"` vào `template.json`.
   Các nhãn lọc có sẵn: `dev`, `design`, `marketing`, `business`, `finance`, `legal`, `health`, `education`, `food`, `media`, `fashion`, `sport`, `creative`, `student`.
   Bộ sưu tập lấy từ `"collection"` trong `template.json`: `soft` (Nhẹ nhàng), `deck` (Trình chiếu), `web` (Hiện đại), `night` (Tông tối), `bold` (Cá tính).
4. Nếu thumbnail bị đen hoặc trắng vì hiệu ứng mở đầu không chạy trong Chrome headless, thêm `"thumb_reduced_motion": true` vào `template.json`. Script sẽ chụp ở chế độ giảm chuyển động (mẫu `deck-noir` đang dùng cách này).

## Làm cho một khách hàng
1. Copy nguyên thư mục mẫu khách chọn ra một repo hoặc thư mục mới.
2. Viết lại `data.js` bằng nội dung của khách (CV, dự án, link). Nếu thiếu mục nào thì xoá hẳn mục đó, mẫu sẽ tự ẩn phần tương ứng.
3. Thay ảnh trong `img/` (nên dùng WebP, ảnh chân dung nên tách nền).
4. Nếu khách muốn đổi màu hoặc font: sửa các biến CSS ở đầu `index.html` (`:root{…}`).
5. Deploy: kéo thả thư mục lên Netlify Drop, Vercel hoặc GitHub Pages. Đây là site tĩnh, không cần server.

## Trước khi đưa catalog lên mạng
- Đổi `CONTACT_EMAIL` và các link Zalo/Facebook trong `index.html` (catalog) thành của bạn.
- Đổi tên thương hiệu "Portfolio Studio" nếu muốn.
