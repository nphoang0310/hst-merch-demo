# HST Vietnam Cultural Art – Demo website bán hàng

Bản demo giao diện website bán hàng HST, dựng theo tài liệu **"Đặc tả trường thông tin website bán hàng – v0.3"** (mục 1.1, 1.2, 1.3), dùng hình ảnh và ngôn ngữ thiết kế từ Figma *VTC MERCH – Giới thiệu sản phẩm v2*. Logo "Heritage Innovation Alliance" là logo giả định.

> **Nghiên cứu:** mẫu sales kit cho nhóm khách designer của HIA, xem [`reports/`](reports/README.md).

> **Mới:** demo **HIA | IP HUB** (kho dữ liệu IP di sản văn hóa) ở thư mục [`ip-hub/`](ip-hub/), xem [README riêng](ip-hub/README.md) hoặc online tại https://nphoang0310.github.io/hst-merch-demo/ip-hub/

![IP Hub – Trang chủ](docs/screenshots/ip-hub/index.jpg)

Gồm 12 trang, chạy thẳng trên trình duyệt, không cần cài đặt hay build:

| Trang | File | Mục đặc tả | Nội dung chính |
|---|---|---|---|
| Trang chủ | [`index.html`](index.html) | 1.1, 1.2 | Thanh thông báo, header, menu, hero (video + 4 ảnh), cam kết, sản phẩm tiêu biểu, bộ sưu tập, tin tức, đăng ký nhận tin, quà tặng doanh nghiệp, footer |
| Danh sách sản phẩm | [`san-pham.html`](san-pham.html) | 1.3 | Mua theo bộ sưu tập, nhóm sản phẩm, bộ lọc theo đặc tính, sắp xếp, lưới sản phẩm |
| Chi tiết sản phẩm | [`chi-tiet-san-pham.html`](chi-tiet-san-pham.html) | 1.3 | Móc khóa Trống Đồng: thư viện ảnh, giá, màu, số lượng, giỏ hàng, các mục thông tin, câu chuyện bộ sưu tập, đánh giá, sản phẩm liên quan |
| Bộ sưu tập | [`bo-suu-tap.html`](bo-suu-tap.html) | 1.4 | Banner, giới thiệu bộ sưu tập, hiện vật gốc liên quan (nối IP Hub), hoa văn, sản phẩm trong bộ sưu tập, tin liên quan; chuyển qua lại 3 bộ sưu tập |
| Tin tức | [`tin-tuc.html`](tin-tuc.html) | 1.7.1, 1.7.3 | Banner, bài ghim nổi bật, tab chuyên mục, tìm theo tiêu đề/tag, sắp xếp mới nhất/xem nhiều, thẻ tin (sự kiện có ngày và địa điểm), nút Xem thêm, đăng ký nhận tin |
| Bài viết | [`bai-viet.html`](bai-viet.html) | 1.7.2 | Bài sự kiện mẫu: tác giả, ngày đăng/cập nhật, thời gian đọc, lượt xem, nội dung có ảnh, trích dẫn, gallery; khung thông tin sự kiện và đăng ký; bộ sưu tập, hiện vật, đối tác liên quan; sản phẩm trong bài; 3 bài liên quan |
| Về chúng tôi | [`ve-chung-toi.html`](ve-chung-toi.html) | 1.6 | Sứ mệnh, câu chuyện thương hiệu, đội ngũ, các mốc, chứng nhận và văn bản bảo hộ (file), hình ảnh, **Cách nhận biết hàng thật** (tem, quét QR, tra cứu sê-ri, form báo cáo hàng giả, CSKH) |
| Đối tác | [`doi-tac.html`](doi-tac.html) | 1.6, 2.2 | Lọc theo loại (bảo tàng, di tích, làng nghề, nhà sản xuất, nhà phân phối, studio), thẻ đối tác (logo, tên, loại, mô tả, nội dung hợp tác, địa chỉ, website), form trở thành đối tác |
| Liên hệ & điểm bán | [`lien-he.html`](lien-he.html) | 1.6 | Danh sách điểm bán theo tỉnh/thành, giờ mở cửa, bản đồ, form liên hệ |
| Câu hỏi thường gặp | [`cau-hoi-thuong-gap.html`](cau-hoi-thuong-gap.html) | 1.6 | Nhóm câu hỏi, câu hỏi đóng/mở |
| Chính sách | [`chinh-sach.html`](chinh-sach.html) | 1.6 | Hướng dẫn mua hàng, Chính sách đổi trả, Vận chuyển, Bảo mật, Điều khoản; có ngày cập nhật |
| Giỏ hàng & thanh toán | [`gio-hang.html`](gio-hang.html) | 1.5 | Giỏ hàng, mã giảm giá, người nhận, địa chỉ Tỉnh/TP – Phường/Xã, giao hàng, thanh toán (COD, VietQR, thẻ, ví), gói quà, hóa đơn VAT, màn đặt hàng thành công |

## Xem demo

**Cách nhanh nhất:** tải repo về (nút **Code → Download ZIP**), giải nén rồi mở `index.html` bằng Chrome, Edge, Safari hoặc Firefox.

**Hoặc chạy máy chủ tĩnh:**

```bash
python3 -m http.server 8000
```

Sau đó mở http://localhost:8000.

**Xem online:** https://nphoang0310.github.io/hst-merch-demo/ (website bán hàng) và https://nphoang0310.github.io/hst-merch-demo/ip-hub/ (IP Hub).

## Ảnh màn hình

### Menu chính: Sản phẩm, Bộ sưu tập, Về chúng tôi (menu xổ xuống)
![Menu](docs/screenshots/menu-bo-suu-tap.jpg)

### Bộ lọc sản phẩm đang áp dụng
Nhóm *Phụ kiện*, chất liệu *Đồng mạ vàng*, sắp xếp *Giá tăng dần*.

![Bộ lọc](docs/screenshots/bo-loc.jpg)

Ảnh toàn trang (bấm vào tên để mở):

<details><summary>Trang chủ</summary>

![Trang chủ](docs/screenshots/trang-chu.jpg)

</details>
<details><summary>Danh sách sản phẩm</summary>

![Danh sách sản phẩm](docs/screenshots/danh-sach-san-pham.jpg)

</details>
<details><summary>Chi tiết sản phẩm</summary>

![Chi tiết sản phẩm](docs/screenshots/chi-tiet-san-pham.jpg)

</details>
<details><summary>Bộ sưu tập</summary>

![Bộ sưu tập](docs/screenshots/bo-suu-tap.jpg)

</details>
<details><summary>Tin tức</summary>

![Tin tức](docs/screenshots/tin-tuc.jpg)

</details>
<details><summary>Bài viết</summary>

![Bài viết](docs/screenshots/bai-viet.jpg)

</details>
<details><summary>Về chúng tôi</summary>

![Về chúng tôi](docs/screenshots/ve-chung-toi.jpg)

</details>
<details><summary>Đối tác</summary>

![Đối tác](docs/screenshots/doi-tac.jpg)

</details>
<details><summary>Liên hệ & điểm bán</summary>

![Liên hệ & điểm bán](docs/screenshots/lien-he.jpg)

</details>
<details><summary>Câu hỏi thường gặp</summary>

![Câu hỏi thường gặp](docs/screenshots/cau-hoi-thuong-gap.jpg)

</details>
<details><summary>Chính sách</summary>

![Chính sách](docs/screenshots/chinh-sach.jpg)

</details>
<details><summary>Giỏ hàng & thanh toán</summary>

![Giỏ hàng & thanh toán](docs/screenshots/gio-hang.jpg)

</details>

## Các phần bấm thử được

- **Menu:** rê chuột vào *Sản phẩm*, *Bộ sưu tập* hoặc *Về chúng tôi* để mở menu con. Mọi mục menu, footer và nút chính đều dẫn tới trang tương ứng.
- **Trang chủ:** hero tự chuyển slide mỗi 6 giây và dừng khi rê chuột vào. Có nút trước/sau, chấm chuyển slide, phát/dừng video và bật/tắt tiếng.
- **Danh sách sản phẩm:** lọc theo bộ sưu tập, nhóm sản phẩm, chủ đề văn hóa, mục đích, chất liệu, màu sắc, khoảng giá, tình trạng; số đếm cập nhật theo các lọc khác; bỏ lọc từng thẻ hoặc tất cả; sắp xếp.
- **Chi tiết sản phẩm:** chọn màu, số lượng, thêm vào giỏ (số trên giỏ tăng), xoay 360°, phóng to, đóng/mở các mục thông tin.
- **Bộ sưu tập:** chuyển giữa Di sản Đông Sơn, Thăng Long, Dân gian Việt Nam bằng tab hoặc thẻ “Bộ sưu tập khác”.
- **Tin tức:** đổi chuyên mục, gõ tìm theo tiêu đề hoặc tag, sắp xếp, “Xem thêm bài viết”, đăng ký nhận tin.
- **Bài viết:** đăng ký tham dự sự kiện, sao chép link, thêm sản phẩm trong bài vào giỏ.
- **Về chúng tôi:** tra cứu sê-ri trên tem (thử `VC24DS0001` để thấy kết quả hợp lệ), gửi form báo cáo hàng giả.
- **Đối tác:** lọc theo loại đối tác, gửi đề xuất hợp tác.
- **Liên hệ & điểm bán:** đổi tỉnh/thành, chọn điểm bán trong danh sách hoặc trên bản đồ, gửi câu hỏi.
- **Câu hỏi thường gặp, Chính sách:** chuyển nhóm câu hỏi hoặc trang chính sách ở cột trái, mở từng câu trả lời.
- **Giỏ hàng:** tăng/giảm/xóa sản phẩm, nhập mã `HST10` (giảm 10%), chọn giao hàng và thanh toán, gói quà, hóa đơn VAT, đặt hàng.

## Cấu trúc thư mục

```
index.html                 Trang chủ
san-pham.html              Danh sách sản phẩm
chi-tiet-san-pham.html     Chi tiết sản phẩm
bo-suu-tap.html            Bộ sưu tập
tin-tuc.html, bai-viet.html               Tin tức: danh sách và bài viết
ve-chung-toi.html, doi-tac.html           Về chúng tôi, Đối tác
lien-he.html, cau-hoi-thuong-gap.html, chinh-sach.html   Hỗ trợ khách hàng
gio-hang.html              Giỏ hàng & thanh toán
assets/img/                Logo, ảnh hero, bộ sưu tập, sản phẩm, tin tức
assets/dc-lite.js          Trình chạy nhỏ dựng giao diện từ template của từng trang
source/                    Bản gốc dạng canvas (*.dc.html + canvas.json) để chỉnh tiếp trên Claude
docs/screenshots/          Ảnh màn hình dùng trong README
ip-hub/                    Demo IP Hub (9 trang, xem ip-hub/README.md)
```

Mỗi trang HTML gồm hai phần: một `<template>` chứa giao diện và một đoạn `class Component` trả về dữ liệu (`renderVals`). Muốn sửa danh sách sản phẩm, giá hoặc thuộc tính lọc thì sửa mảng `P` trong `san-pham.html`. Muốn sửa sản phẩm tiêu biểu trên trang chủ thì sửa mảng `products` trong `index.html`.

## Ghi chú về nội dung

- Các ô dạng `[Tên pháp nhân]`, `[Mã số thuế]`, `[__] g`, `[Tên nhà thiết kế]` là chỗ trống chờ dữ liệu thật, theo đúng tài liệu đặc tả.
- Thuộc tính lọc (chất liệu, màu, chủ đề, mục đích) đang gán tạm theo ảnh sản phẩm, cần đối chiếu với dữ liệu sản phẩm thật.
- Ảnh sản phẩm và bộ sưu tập là ảnh minh họa lấy từ file Figma. Ảnh chân dung đội ngũ, ảnh tem, logo đối tác và bản đồ đang là ô giữ chỗ.
- Danh sách đối tác, điểm bán, mốc thời gian, bài viết và nội dung chính sách là dữ liệu minh họa, cần HST xác nhận hoặc thay bằng nội dung thật.
- Một số lựa chọn lọc như "Kiến trúc cổ", "Đỏ son", "Đen" hiện chưa có sản phẩm. Chúng được giữ lại để thể hiện đủ cấu trúc bộ lọc.
