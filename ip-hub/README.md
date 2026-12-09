# HST | IP HUB – Demo kho dữ liệu IP di sản văn hóa

Demo giao diện IP Hub, dựng theo tài liệu đặc tả IP Hub (mục 1.1–1.7, 2.1, 2.2) và ngôn ngữ thiết kế tối màu, điểm nhấn vàng đồng trong ảnh tham khảo. Logo theo đặc tả là "HST | IP HUB".

Xem online: https://nphoang0310.github.io/hst-merch-demo/ip-hub/

| Trang | File | Mục đặc tả | Nội dung chính |
|---|---|---|---|
| Trang chủ | [`index.html`](index.html) | 1.1, 1.2 | Hero 5 slide có ô tìm kiếm, số liệu kho, Dữ liệu bán chạy (tab theo loại), Bộ dữ liệu theo chủ đề (coverflow), Showcase sản phẩm, Hệ sinh thái HST, đối tác, Hướng dẫn 4 bước |
| Kho dữ liệu | [`kho-du-lieu.html`](kho-du-lieu.html) | 1.5 | Tìm theo tên/mã IPH, tab loại tài nguyên, bộ lọc (giá, định dạng, bộ dữ liệu, loại di sản, thời kỳ, vùng, chất liệu, giấy phép, đơn vị cung cấp, quyền chỉnh sửa) có đếm số, chip bộ lọc, sắp xếp, lưới/danh sách |
| Chi tiết tài nguyên | [`chi-tiet.html`](chi-tiet.html) | 1.3, 2.1 | Trống Đồng Ngọc Lũ 3D: xem trước có watermark, xoay/phóng, chọn giấy phép và giá, phạm vi/số lượng/lãnh thổ/thời hạn, KYC, credit line, thông số, quyền và chia doanh thu, hiện vật gốc, lịch sử phiên bản, sản phẩm merch đã ra đời, yêu cầu giấy phép riêng |
| Bộ dữ liệu | [`bo-du-lieu.html`](bo-du-lieu.html) | 1.4 | 5 bộ chủ đề, thời kỳ, vùng, số tài nguyên, giá trọn bộ, liên kết bộ sưu tập merch |
| Hướng dẫn sử dụng | [`huong-dan.html`](huong-dan.html) | 1.2, 1.6 | Quy trình 4 bước, so sánh giấy phép (đổi giá ví dụ), gói thuê bao tháng/năm, Điều khoản cấp phép chuẩn v1.2, hỏi đáp |
| Đóng góp dữ liệu | [`dong-gop.html`](dong-gop.html) | 1.7 | Wizard 5 bước (người đóng góp → tải file → thông tin → quyền & giá → thẩm định), bảng dữ liệu và doanh thu của người đóng góp, tiêu chuẩn kỹ thuật |
| Tài khoản | [`tai-khoan.html`](tai-khoan.html) | 1.6 | Tổng quan, giấy phép và chứng nhận giấy phép, lịch sử tải, đơn hàng, đã lưu, báo cáo sử dụng & Showcase, hồ sơ & KYC |
| Giỏ giấy phép | [`gio-hang.html`](gio-hang.html) | 1.6 | Đổi loại giấy phép từng mục, bên được cấp phép, KYC, thanh toán, VAT, mã `IPHUB10`, đồng ý điều khoản theo phiên bản, màn cấp giấy phép |
| Về chúng tôi | [`ve-chung-toi.html`](ve-chung-toi.html) | 2.2 | Giá trị cốt lõi, dòng chảy hệ sinh thái, đối tác (lọc theo loại), liên hệ theo chủ đề (hỗ trợ, doanh nghiệp/API, hợp tác, báo vi phạm) |

## Tham khảo trong ngành

| Nền tảng | Áp dụng vào demo |
|---|---|
| Envato Elements, Adobe Stock, Freepik | Tìm kiếm là trung tâm (ô tìm trên hero), bộ lọc cột trái có đếm số, chip bộ lọc, gói thuê bao |
| Sketchfab, TurboSquid, CGTrader | Xem trước 3D, chọn giấy phép ngay cạnh nút mua, thông số kỹ thuật theo loại file |
| Smithsonian Open Access, Rijksstudio | Nhãn CC0/CC BY, tài nguyên mở miễn phí, Showcase sản phẩm người dùng làm ra |
| Bridgeman Images | Yêu cầu giấy phép tùy chỉnh / độc quyền, credit line bắt buộc |
| KOGL (Hàn Quốc) | Cờ "được chỉnh sửa" và "dùng thương mại" trên từng tài nguyên |

## Cấu trúc

```
ip-hub/*.html     9 trang
ip-hub/img/       Ảnh và SVG minh họa (tự dựng, không phải ảnh hiện vật thật)
ip-hub/assets/    dc-lite.js
ip-hub/source/    Mảnh giao diện (*.html), logic (*.js), dữ liệu dùng chung (lib.js) và build.py
```

Dữ liệu tài nguyên, giấy phép và bộ dữ liệu nằm trong `source/lib.js` (được chép vào từng trang khi build).

## Ghi chú

- Ảnh là ảnh minh họa tự dựng; số liệu, đối tác, giá, tỷ lệ chia doanh thu và nội dung điều khoản là dữ liệu giả định, cần HST xác nhận.
- Ô dạng `[Tên doanh nghiệp]`, `[MST]`, `[Tên studio]` là chỗ trống chờ dữ liệu thật.
