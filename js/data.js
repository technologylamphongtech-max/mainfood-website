/* =========================================================
   DỮ LIỆU WEBSITE MAINFOOD – sửa nội dung tại file này
   ---------------------------------------------------------
   - Chỉ điền thông tin đã được MainFood xác nhận.
   - Ô để trống ("") sẽ tự ẩn hoặc hiện "Liên hệ" trên web.
   - Ảnh: đặt file vào thư mục images/ đúng tên ghi ở "anh".
   Xem thêm HUONG-DAN.md
   ========================================================= */

/* ---------- Thông tin chung ---------- */
window.SITE = {
  hotlines: ["0868 366 399", "0962 581 333"],
  email: "mainfoodvietnam@gmail.com",
  // true: ảnh đang là ảnh minh hoạ (Pexels) → hiện ghi chú "Ảnh minh hoạ".
  // Đổi thành false khi đã thay toàn bộ bằng ảnh thật của MainFood.
  anhMinhHoa: true,
  diaChi: "E12/29P Đường Thới Hòa, Xã Vĩnh Lộc, TP. Hồ Chí Minh",   // theo Giấy chứng nhận ĐKDN – để trống thì ẩn
  banDo: "https://maps.google.com/maps?q=E12/29P%20%C4%90%C6%B0%E1%BB%9Dng%20Th%E1%BB%9Bi%20H%C3%B2a%2C%20V%C4%A9nh%20L%E1%BB%99c%2C%20H%E1%BB%93%20Ch%C3%AD%20Minh&output=embed",  // Link nhúng Google Maps (chỉ phần src="..."), để trống thì ẩn bản đồ
  gioMoCua: [
    { ngay: "Thứ 2 – Thứ 6", gio: "8:00 – 20:30" },
    { ngay: "Thứ 7 – Chủ nhật", gio: "10:00 – 20:30" }
  ],
  // Mạng xã hội: chỉ điền link chính thức, để trống thì không hiện nút
  mangXaHoi: {
    facebook: "",
    zalo: "",
    youtube: "",
    instagram: "",
    tiktok: ""
  }
};

/* ---------- Danh mục thực đơn ---------- */
window.DANH_MUC = [
  { id: "dacsan",  ten: "Đặc sản MainFood",      moTa: "Chà bông, ruốc cá, khô bò, giò chân gà – đạt ISO 22000 & HACCP.", anh: "mon-dac-san.jpg" },
  { id: "com",     ten: "Cơm & món chính",       moTa: "Suất ăn đủ chất, đổi món mỗi ngày.",       anh: "mon-com-van-phong.jpg" },
  { id: "banh",    ten: "Bánh mì & bánh ngọt",   moTa: "Nướng mới mỗi sáng, thơm giòn.",           anh: "mon-banh-mi.jpg" },
  { id: "giadinh", ten: "Món gia đình",          moTa: "Nấu sẵn, hâm nóng là dùng.",               anh: "mon-gia-dinh.jpg" },
  { id: "douong",  ten: "Đồ uống & tráng miệng", moTa: "Trà, cà phê, chè và bánh flan.",           anh: "do-uong.jpg" }
];

/* ---------- Món ăn ----------
   gia:     để "" nếu chưa có giá  → hiện "Liên hệ"
   noiBat:  true → hiện ở mục "Món nổi bật" trang chủ
   chiTiet: các dòng thông tin thêm ở trang chi tiết (khẩu phần, bảo quản...)
   Món trong nhóm "douong" hiển thị dạng bảng giá, không có trang chi tiết. */
window.MON_AN = [
  /* Sản phẩm thuộc phạm vi chứng nhận ISO 22000:2018 & HACCP (GOODVNA28025) */
  { id: "cha-bong", nhom: "dacsan", ten: "Chà bông", gia: "", noiBat: true,
    moTa: "Chà bông do MainFood sản xuất, dùng kèm cơm, cháo, xôi hoặc bánh mì.", anh: "cha-bong.jpg", chiTiet: [["Chứng nhận", "ISO 22000:2018 · HACCP"], ["Quy cách đóng gói", "Liên hệ hotline"]] },
  { id: "ruoc-ca", nhom: "dacsan", ten: "Ruốc cá", gia: "", noiBat: true,
    moTa: "Ruốc cá do MainFood sản xuất, ăn kèm cơm, cháo hoặc xôi.", anh: "ruoc-ca.jpg", chiTiet: [["Chứng nhận", "ISO 22000:2018 · HACCP"], ["Quy cách đóng gói", "Liên hệ hotline"]] },
  { id: "kho-bo", nhom: "dacsan", ten: "Khô bò", gia: "", noiBat: true,
    moTa: "Khô bò do MainFood sản xuất – món ăn vặt, nhâm nhi hay làm quà.", anh: "kho-bo.jpg", chiTiet: [["Chứng nhận", "ISO 22000:2018 · HACCP"], ["Quy cách đóng gói", "Liên hệ hotline"]] },
  { id: "gio-chan-ga", nhom: "dacsan", ten: "Giò chân gà", gia: "", noiBat: true,
    moTa: "Giò chân gà do MainFood sản xuất, cắt lát dùng ngay hoặc ăn kèm cơm, bánh mì.", anh: "gio-chan-ga.jpg", chiTiet: [["Chứng nhận", "ISO 22000:2018 · HACCP"], ["Quy cách đóng gói", "Liên hệ hotline"]] },

  { id: "com-suon-nuong", nhom: "com", ten: "Cơm sườn nướng", gia: "",
    moTa: "Sườn ướp sả, nướng than, kèm dưa leo và canh rau.", anh: "com-suon-nuong.jpg", chiTiet: [] },
  { id: "com-ga-xoi-mo", nhom: "com", ten: "Cơm gà xối mỡ", gia: "",
    moTa: "Gà giòn da, cơm chiên nhẹ, nước mắm tỏi ớt.", anh: "com-ga-xoi-mo.jpg", chiTiet: [] },
  { id: "com-van-phong", nhom: "com", ten: "Cơm văn phòng đổi món", gia: "",
    moTa: "Thực đơn theo tuần: 1 mặn, 1 xào, 1 canh, tráng miệng.", anh: "com-van-phong.jpg", chiTiet: [] },

  { id: "banh-mi-thit-nuong", nhom: "banh", ten: "Bánh mì thịt nướng", gia: "",
    moTa: "Vỏ giòn, thịt nướng than, đồ chua và rau thơm.", anh: "banh-mi-thit-nuong.jpg", chiTiet: [] },
  { id: "cupcake-vani", nhom: "banh", ten: "Cupcake vani", gia: "",
    moTa: "Cốt bánh mềm, kem bơ vani, bán theo set 4 / 6.", anh: "cupcake-vani.jpg", chiTiet: [["Đóng gói", "Set 4 / set 6"]] },
  { id: "banh-socola", nhom: "banh", ten: "Bánh sô-cô-la không đường", gia: "",
    moTa: "Dùng chất tạo ngọt thay thế, phù hợp người ăn kiêng.", anh: "banh-socola.jpg", chiTiet: [] },

  { id: "thit-kho-tau", nhom: "giadinh", ten: "Thịt kho tàu (hộp 500g)", gia: "",
    moTa: "Nấu sẵn, bảo quản mát 3 ngày, hâm nóng là dùng.", anh: "thit-kho-tau.jpg",
    chiTiet: [["Khối lượng", "Hộp 500g"], ["Bảo quản", "Ngăn mát 3 ngày"]] },
  { id: "canh-chua-ca", nhom: "giadinh", ten: "Canh chua cá (2–3 người)", gia: "",
    moTa: "Đủ rau, cá và nước dùng, đóng riêng từng phần.", anh: "canh-chua-ca.jpg", chiTiet: [["Khẩu phần", "2–3 người"]] },
  { id: "combo-gia-dinh", nhom: "giadinh", ten: "Combo gia đình 4 người", gia: "",
    moTa: "2 món mặn, 1 món xào, 1 canh, tặng tráng miệng.", anh: "combo-gia-dinh.jpg", chiTiet: [["Khẩu phần", "4 người"]] },

  { id: "tra-dao-cam-sa",     nhom: "douong", ten: "Trà đào cam sả",     gia: "" },
  { id: "ca-phe-sua-da",      nhom: "douong", ten: "Cà phê sữa đá",      gia: "" },
  { id: "sua-tuoi-tran-chau", nhom: "douong", ten: "Sữa tươi trân châu", gia: "" },
  { id: "che-khuc-bach",      nhom: "douong", ten: "Chè khúc bạch",      gia: "" },
  { id: "nuoc-ep-trai-cay",   nhom: "douong", ten: "Nước ép trái cây",   gia: "" },
  { id: "banh-flan-caramel",  nhom: "douong", ten: "Bánh flan caramel",  gia: "" }
];

/* ---------- Khuyến mãi ----------
   noiBat: true → hiện khối lớn ở đầu trang Khuyến mãi và trang chủ
   tuNgay / denNgay: để "" nếu chưa chốt → hiện "liên hệ hotline để biết thời hạn" */
window.KHUYEN_MAI = [
  { id: "combo-gia-dinh", noiBat: true, nhan: "Ưu đãi nổi bật",
    ten: "Combo gia đình 4 người – tặng kèm món tráng miệng",
    moTa: "Áp dụng cho đơn đặt trước qua hotline. Tặng 1 phần bánh flan hoặc chè khúc bạch cho mỗi combo.",
    tuNgay: "", denNgay: "", anh: "km-combo-gia-dinh.jpg", lienKet: "mon.html?id=combo-gia-dinh" },
  { id: "com-van-phong", badge: "-10%", ten: "Cơm văn phòng đặt theo tuần",
    moTa: "Giảm 10% khi đặt trọn 5 ngày, giao đúng giờ trưa tại văn phòng.",
    tuNgay: "", denNgay: "", anh: "km-com-van-phong.jpg", lienKet: "mon.html?id=com-van-phong" },
  { id: "banh-mi-sang", badge: "Mua 5 tặng 1", ten: "Bánh mì buổi sáng",
    moTa: "Mua 5 ổ bánh mì bất kỳ trước 9:00 sáng, tặng thêm 1 ổ cùng loại.",
    tuNgay: "", denNgay: "", anh: "km-banh-mi.jpg", lienKet: "thuc-don.html#banh" },
  { id: "freeship", badge: "Freeship", ten: "Miễn phí giao hàng",
    moTa: "Miễn phí giao hàng cho đơn đạt giá trị tối thiểu trong bán kính quy định. Gọi hotline để biết điều kiện cụ thể.",
    tuNgay: "", denNgay: "", anh: "km-giao-hang.jpg", lienKet: "lien-he.html" }
];

window.DIEU_KIEN_KM = [
  "Mỗi đơn hàng chỉ áp dụng một chương trình khuyến mãi.",
  "Vui lòng báo mã khuyến mãi khi đặt hàng qua hotline.",
  "MainFood có quyền điều chỉnh chương trình, thông báo trước trên website."
];

/* ---------- Blog ----------
   noiDung: mỗi phần tử là một đoạn văn. Để [] thì trang bài viết
   hiện phần tóm tắt kèm ghi chú "đang cập nhật". */
window.BAI_VIET = [
  { id: "huong-vani", chuDe: "Góc chia sẻ", ngay: "12/07/2026", anh: "blog-vani.jpg",
    tieuDe: "Những điều thú vị về hương vani trong làm bánh",
    tomTat: "Vani tự nhiên và vani tổng hợp khác nhau thế nào, dùng liều lượng ra sao để bánh thơm mà không gắt.", noiDung: [] },
  { id: "thay-the-trung", chuDe: "Bánh mì", ngay: "12/07/2026", anh: "blog-trung.jpg",
    tieuDe: "Nguyên liệu thay thế trứng khi làm bánh",
    tomTat: "Chuối, sữa chua, hạt lanh hay aquafaba – lựa chọn nào phù hợp cho từng loại bánh.", noiDung: [] },
  { id: "fondant", chuDe: "Góc chia sẻ", ngay: "12/07/2026", anh: "blog-fondant.jpg",
    tieuDe: "Những điều cần biết về fondant",
    tomTat: "Cách nhào, cán và bảo quản fondant để lớp phủ bánh mịn, không nứt trong thời tiết nóng ẩm.", noiDung: [] },
  { id: "tinh-chat", chuDe: "Món ăn", ngay: "12/07/2026", anh: "blog-tinh-chat.jpg",
    tieuDe: "Vai trò của tinh chất thực phẩm trong làm bánh",
    tomTat: "Hiểu đúng về hương liệu, màu tự nhiên và cách kết hợp để giữ trọn vị nguyên bản của món ăn.", noiDung: [] },
  { id: "socola-khong-duong", chuDe: "Sô-cô-la", ngay: "12/07/2026", anh: "blog-socola.jpg",
    tieuDe: "Sô-cô-la không đường cho người tiểu đường",
    tomTat: "Chọn loại cacao, chất tạo ngọt thay thế và cách đọc nhãn để thưởng thức an toàn hơn.", noiDung: [] },
  { id: "cupcake-do-uong", chuDe: "Góc chia sẻ", ngay: "12/07/2026", anh: "blog-cupcake.jpg",
    tieuDe: "Top 5 cách kết hợp cupcake với đồ uống",
    tomTat: "Gợi ý 5 cặp đôi cupcake – trà, cà phê, sữa để bữa xế của bạn trọn vị hơn.", noiDung: [] }
];
