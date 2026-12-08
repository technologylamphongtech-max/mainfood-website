# Hướng dẫn cập nhật website MainFood – Chà Bông Cá Lóc

Website một trang (landing page) giới thiệu **Chà Bông Cá Lóc MainFood**: HTML + CSS + JavaScript, không cần cài thêm gì.

## Cấu trúc
| File | Nội dung |
|---|---|
| `index.html` | **Toàn bộ nội dung trang**: đầu trang, đặc điểm, quy cách, cách dùng, video, hình ảnh, chứng nhận, đặt hàng, chân trang |
| `css/style.css` | Giao diện (màu ở đầu file, mục `:root`) |
| `js/main.js` | Menu điện thoại, hiệu ứng cuộn, xem ảnh lớn |
| `images/` | Ảnh – xem `images/DANH-SACH-ANH.txt` |
| `media/cha-bong-ca-loc.mp4` | Video sản phẩm |
| `gioi-thieu.html`, `thuc-don.html`, ... | Trang cũ – chỉ tự chuyển về trang chính (giữ để link cũ không bị lỗi) |

## Liên hệ & nút kêu gọi (CTA)
- Gọi điện: `tel:0868366399` (hotline phụ 0962 581 333).
- Messenger: `https://m.me/61597236503785`.
- Fanpage: `https://www.facebook.com/profile.php?id=61597236503785`.
Nếu fanpage đổi sang tên riêng (VD facebook.com/mainfood.vn), dùng tìm & thay thế (VS Code: Ctrl+Shift+H)
đổi `61597236503785` thành tên mới trong `index.html`.

Các nút có ở: đầu trang, phần mở đầu, mục video, mục Đặt hàng, nút nổi góc phải (máy tính)
và thanh dưới cùng (điện thoại).

## Sửa nội dung thường gặp
- **Giá:** trong `index.html`, tìm dòng `<th>Giá</th>` ở bảng quy cách.
- **Thông số:** bảng `class="spec"` và khối `hero-facts` ở đầu trang.
- **Ảnh:** chép đè vào `images/` đúng tên file cũ, nén dưới ~300 KB.

## Pháp lý & chứng nhận
Thông tin công ty ở mục `#chung-nhan` và chân trang. Ảnh giấy chứng nhận: `images/chung-nhan-iso-22000.jpg`,
`images/chung-nhan-haccp.jpg` (hiệu lực đến 15/12/2028 – khi gia hạn, thay ảnh và sửa ngày trong `index.html`).

## Đưa thay đổi lên mạng
```powershell
git add -A
git commit -m "Cap nhat noi dung"
git push
```
Bản GitHub Pages (https://technologylamphongtech-max.github.io/mainfood-website/) tự cập nhật sau ~1 phút.

Tên miền chính **https://mainfood.vn** chạy trên VPS (nginx, thư mục `/srv/mainfood.vn/current`,
HTTPS Let's Encrypt tự gia hạn). Sau khi commit, cập nhật VPS bằng Git Bash:
```bash
bash deploy.sh
```
Script giữ 5 bản gần nhất trong `/srv/mainfood.vn/releases/`.

## Xem thử trên máy
```powershell
python -m http.server 5500
```
rồi mở http://localhost:5500
