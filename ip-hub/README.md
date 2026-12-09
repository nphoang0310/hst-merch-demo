# HIA | IP HUB – Demo kho dữ liệu IP di sản văn hóa

Demo giao diện IP Hub, dựng theo tài liệu đặc tả IP Hub (mục 1.1–1.7, 2.1, 2.2) và ngôn ngữ thiết kế tối màu, điểm nhấn vàng đồng trong ảnh tham khảo. Logo dùng biểu tượng HIA Heritage Innovation Alliance (lấy từ logo của web bán hàng) kèm chữ "IP HUB". Góc trái header có nút HST Store dẫn sang web bán hàng.

Xem online: https://nphoang0310.github.io/hst-merch-demo/ip-hub/

| Trang | File | Mục đặc tả | Nội dung chính |
|---|---|---|---|
| Trang chủ | [`index.html`](index.html) | 1.1, 1.2 | Hero 5 slide có ô tìm kiếm, số liệu kho, Dữ liệu bán chạy (tab theo loại), Bộ dữ liệu theo chủ đề (coverflow), Showcase sản phẩm, Hệ sinh thái HST, đối tác, Hướng dẫn 4 bước |
| Kho dữ liệu | [`kho-du-lieu.html`](kho-du-lieu.html) | 1.5 | Tìm theo tên/mã IPH, tab loại tài nguyên, bộ lọc (giá mua lẻ, định dạng, bộ dữ liệu, loại di sản, thời kỳ, vùng, chất liệu, cách sở hữu, đơn vị cung cấp, quyền chỉnh sửa) có đếm số, chip bộ lọc, sắp xếp, lưới/danh sách |
| Chi tiết tài nguyên | [`chi-tiet.html`](chi-tiet.html) | 1.3, 2.1 | Trống Đồng Ngọc Lũ 3D: xem trước có watermark, xoay/phóng, chọn mua lẻ hoặc tải bằng gói (trừ lượt), tóm tắt quyền sử dụng chuẩn, credit line, thông số, quyền và chia doanh thu, hiện vật gốc, lịch sử phiên bản, sản phẩm merch đã ra đời |
| Bộ dữ liệu | [`bo-du-lieu.html`](bo-du-lieu.html) | 1.4 | 5 bộ chủ đề, thời kỳ, vùng, số tài nguyên, so sánh mua lẻ cả bộ với gói thuê bao, liên kết bộ sưu tập merch |
| Hướng dẫn sử dụng | [`huong-dan.html`](huong-dan.html) | 1.2, 1.6 | Quy trình 4 bước, so sánh mua lẻ và thuê bao, ô tính thử chi phí, 3 gói thuê bao tháng/năm, Quyền sử dụng chuẩn v2.0, hỏi đáp |
| Đóng góp dữ liệu | [`dong-gop.html`](dong-gop.html) | 1.7 | Wizard 5 bước (người đóng góp → tải file → thông tin → quyền & giá mua lẻ → thẩm định), bảng dữ liệu và doanh thu của người đóng góp, tiêu chuẩn kỹ thuật |
| Tài khoản | [`tai-khoan.html`](tai-khoan.html) | 1.6 | Tổng quan, file đã sở hữu (mua lẻ hay tải bằng gói) và chứng nhận, quản lý gói thuê bao (nâng/hạ, hủy gia hạn), lịch sử tải, đơn hàng, đã lưu, gửi Showcase, hồ sơ & hóa đơn |
| Giỏ hàng | [`gio-hang.html`](gio-hang.html) | 1.6 | File mua lẻ và gói thuê bao (`gio-hang.html?goi=pro`), gợi ý đổi sang gói khi rẻ hơn, người mua, thanh toán, VAT, mã `IPHUB10`, đồng ý quyền sử dụng, màn hoàn tất |
| Về chúng tôi | [`ve-chung-toi.html`](ve-chung-toi.html) | 2.2 | Chia 5 nhóm thông tin, chọn ở cột trái (link trực tiếp bằng `#gioi-thieu`, `#he-sinh-thai`, `#doi-tac`, `#lien-he`, `#phap-ly`): giới thiệu và số liệu, dòng chảy giá trị và chia doanh thu, đối tác (lọc theo loại), liên hệ theo chủ đề, thông tin pháp lý |

## Mô hình bán

Web chỉ có hai cách trả tiền cho file:

- **Mua lẻ từng file:** giá ghi trên file, thanh toán một lần.
- **Gói thuê bao:** Cơ bản 199.000 đ/tháng (10 lượt, ảnh/vector/tư liệu), Pro 499.000 đ/tháng (40 lượt, thêm 3D và video), Doanh nghiệp theo hợp đồng. Trả theo năm giảm 20%.

Cả hai cách đều nhận cùng một **Quyền sử dụng chuẩn v2.0**: dùng cá nhân và thương mại, làm hàng hóa tối đa 50.000 bản mỗi sản phẩm, toàn cầu, vĩnh viễn; cấm bán lại file, đăng ký nhãn hiệu, huấn luyện AI. File CC BY/CC0 tải miễn phí. Dữ liệu gói và điều khoản nằm ở `TERMS`, `PLANS` trong `source/lib.js`.

## Tham khảo trong ngành

| Nền tảng | Áp dụng vào demo |
|---|---|
| Envato Elements, Adobe Stock, Freepik | Tìm kiếm là trung tâm (ô tìm trên hero), bộ lọc cột trái có đếm số, chip bộ lọc, gói thuê bao |
| Sketchfab, TurboSquid, CGTrader | Xem trước 3D, chọn cách mua ngay cạnh nút mua, thông số kỹ thuật theo loại file |
| Smithsonian Open Access, Rijksstudio | Nhãn CC0/CC BY, tài nguyên mở miễn phí, Showcase sản phẩm người dùng làm ra |
| Bridgeman Images | Credit line bắt buộc, thông tin hiện vật gốc đi kèm file |
| KOGL (Hàn Quốc) | Cờ "được chỉnh sửa" trên từng tài nguyên |

## Cấu trúc

```
ip-hub/*.html     9 trang
ip-hub/img/       Ảnh và SVG minh họa (tự dựng, không phải ảnh hiện vật thật)
ip-hub/assets/    dc-lite.js
ip-hub/source/    Mảnh giao diện (*.html), logic (*.js), dữ liệu dùng chung (lib.js) và build.py
```

Dữ liệu tài nguyên, gói thuê bao, quyền sử dụng và bộ dữ liệu nằm trong `source/lib.js` (được chép vào từng trang khi build).

## Ghi chú

- Ảnh là ảnh minh họa tự dựng; số liệu, đối tác, giá file, giá gói, tỷ lệ chia doanh thu và nội dung điều khoản là dữ liệu giả định, cần HST xác nhận.
- Ô dạng `[Tên doanh nghiệp]`, `[MST]`, `[Tên studio]` là chỗ trống chờ dữ liệu thật.
