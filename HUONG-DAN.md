# Hướng dẫn cập nhật website MainFood

Website tĩnh: HTML + CSS + JavaScript, không cần cài đặt gì thêm.

## Cấu trúc

| File | Nội dung |
|---|---|
| `index.html` | Trang chủ |
| `gioi-thieu.html` | Giới thiệu |
| `thuc-don.html` | Thực đơn (lọc theo nhóm món) |
| `mon.html?id=...` | Chi tiết một món (tự lấy từ dữ liệu) |
| `khuyen-mai.html` | Khuyến mãi |
| `blog.html` | Danh sách bài viết |
| `bai-viet.html?id=...` | Đọc chi tiết bài viết |
| `lien-he.html` | Liên hệ, biểu mẫu đặt món, câu hỏi thường gặp |
| `js/data.js` | **Toàn bộ dữ liệu: món, giá, khuyến mãi, bài viết, địa chỉ, mạng xã hội** |
| `css/style.css` | Giao diện (màu sắc ở đầu file, mục `:root`) |
| `images/` | Ảnh – xem `images/DANH-SACH-ANH.txt` |

## Việc thường làm

**Sửa giá / thêm món** – mở `js/data.js`, mục `MON_AN`:
```js
{ id: "com-suon-nuong", nhom: "com", ten: "Cơm sườn nướng", gia: "45.000đ", noiBat: true,
  moTa: "...", anh: "com-suon-nuong.jpg", chiTiet: [["Khẩu phần", "1 người"]] },
```
- `gia: ""` → web hiện "Giá: liên hệ".
- `noiBat: true` → món hiện ở mục "Món nổi bật" trang chủ (tối đa 4 món).
- `id` viết không dấu, không khoảng trắng; đây là đường dẫn `mon.html?id=...`.

**Thời hạn khuyến mãi** – mục `KHUYEN_MAI`, điền `tuNgay`, `denNgay` (VD `"31/12/2026"`).

**Viết bài blog** – mục `BAI_VIET`, điền `noiDung` là danh sách đoạn văn:
```js
noiDung: ["Đoạn 1 ...", "Đoạn 2 ..."]
```

**Địa chỉ, bản đồ, mạng xã hội** – mục `SITE` ở đầu `js/data.js`. Ô để trống sẽ tự ẩn.
- Bản đồ: Google Maps → Chia sẻ → Nhúng bản đồ → chỉ copy phần link trong `src="..."` vào `banDo`.

**Hotline, email, giờ mở cửa** – đang ghi trực tiếp trong header/footer của từng file `.html`
và trong `SITE`. Nếu đổi, dùng tìm & thay thế (VD trong VS Code: Ctrl+Shift+H) cho cả thư mục.

**Câu hỏi thường gặp** – trong `lien-he.html` có 2 câu đang để trong chú thích `<!-- -->`
vì chưa có số liệu; điền rồi bỏ dấu chú thích để hiện.

## Pháp lý & chứng nhận
Thông tin công ty (tên, mã số DN, trụ sở) nằm ở chân trang mọi trang và mục `#chung-nhan` trong `gioi-thieu.html`.
Ảnh giấy chứng nhận: `images/chung-nhan-iso-22000.jpg`, `images/chung-nhan-haccp.jpg` (hiệu lực đến 15/12/2028 –
khi gia hạn, thay ảnh và sửa ngày trong `gioi-thieu.html`, `index.html`).

## Ảnh
Ảnh hiện tại là **ảnh minh hoạ** miễn phí từ Pexels (nguồn từng ảnh: `images/NGUON-ANH.txt`),
không phải món thật của MainFood. Web đang hiện ghi chú "Ảnh minh hoạ".
Khi có ảnh thật: chép đè vào `images/` **đúng tên file cũ**, nén dưới ~300 KB,
rồi đặt `anhMinhHoa: false` trong `js/data.js` để tắt ghi chú.

## Biểu mẫu đặt món
Website tĩnh không có máy chủ, nên khi khách bấm "Gửi yêu cầu", máy khách sẽ mở ứng dụng email
với thư soạn sẵn gửi tới mainfoodvietnam@gmail.com. Muốn nhận đơn tự động (không cần khách
có ứng dụng email), có thể nối form với dịch vụ như Formspree / Google Forms.

## Đưa thay đổi lên mạng
```powershell
git add -A
git commit -m "Cap nhat noi dung"
git push
```
Khoảng 1 phút sau bản trên GitHub Pages (https://technologylamphongtech-max.github.io/mainfood-website/) tự cập nhật.

Tên miền chính **https://mainfood.vn** chạy trên VPS (nginx, thư mục `/srv/mainfood.vn/current`,
chứng chỉ HTTPS Let's Encrypt tự gia hạn). Sau khi commit, cập nhật VPS bằng Git Bash:
```bash
bash deploy.sh
```
Script giữ 5 bản gần nhất trong `/srv/mainfood.vn/releases/` – muốn quay lại bản cũ thì trỏ lại
liên kết `current` tới thư mục bản trước.

## Xem thử trên máy
```powershell
python -m http.server 5500
```
rồi mở http://localhost:5500
