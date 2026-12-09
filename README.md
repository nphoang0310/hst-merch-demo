# HST Vietnam Cultural Art – Demo website bán hàng

Bản demo giao diện website bán hàng HST, dựng theo tài liệu **"Đặc tả trường thông tin website bán hàng – v0.3"** (mục 1.1, 1.2, 1.3), dùng hình ảnh và ngôn ngữ thiết kế từ Figma *VTC MERCH – Giới thiệu sản phẩm v2*. Logo "Heritage Innovation Alliance" là logo giả định.

Gồm 3 trang, chạy thẳng trên trình duyệt, không cần cài đặt hay build:

| Trang | File | Nội dung chính |
|---|---|---|
| Trang chủ | [`index.html`](index.html) | Thanh thông báo, header, menu, hero (video + 4 ảnh), cam kết, sản phẩm tiêu biểu, bộ sưu tập, tin tức, đăng ký nhận tin, quà tặng doanh nghiệp, footer |
| Danh sách sản phẩm | [`san-pham.html`](san-pham.html) | Mua theo bộ sưu tập, nhóm sản phẩm, bộ lọc theo đặc tính, sắp xếp, lưới sản phẩm |
| Chi tiết sản phẩm | [`chi-tiet-san-pham.html`](chi-tiet-san-pham.html) | Móc khóa Trống Đồng: thư viện ảnh, giá, màu, số lượng, giỏ hàng, các mục thông tin, câu chuyện bộ sưu tập, đánh giá, sản phẩm liên quan |

## Xem demo

**Cách nhanh nhất:** tải repo về (nút **Code → Download ZIP**), giải nén rồi mở `index.html` bằng Chrome, Edge, Safari hoặc Firefox.

**Hoặc chạy máy chủ tĩnh:**

```bash
python3 -m http.server 8000
```

Sau đó mở http://localhost:8000.

**Muốn có link xem online:** chuyển repo sang Public, vào **Settings → Pages**, chọn *Deploy from a branch*, nhánh `main`, thư mục `/ (root)`. Vài phút sau trang sẽ có ở `https://<tên-tài-khoản>.github.io/hst-merch-demo/`.

## Ảnh màn hình

### Menu chính: Sản phẩm, Bộ sưu tập (menu xổ xuống)
![Menu Bộ sưu tập](docs/screenshots/menu-bo-suu-tap.jpg)

### Danh sách sản phẩm: danh mục theo nhóm và bộ lọc theo đặc tính
![Danh sách sản phẩm](docs/screenshots/danh-sach-san-pham.jpg)

Ví dụ đang lọc: nhóm *Phụ kiện*, chất liệu *Đồng mạ vàng*, sắp xếp *Giá tăng dần*.

![Bộ lọc đang áp dụng](docs/screenshots/bo-loc.jpg)

### Trang chủ
![Trang chủ](docs/screenshots/trang-chu.jpg)

### Chi tiết sản phẩm
![Chi tiết sản phẩm](docs/screenshots/chi-tiet-san-pham.jpg)

## Các phần bấm thử được

- **Trang chủ:** hero tự chuyển slide mỗi 6 giây và dừng khi rê chuột vào. Có nút trước/sau, chấm chuyển slide, phát/dừng video và bật/tắt tiếng.
- **Danh sách sản phẩm:**
  - Bấm thẻ bộ sưu tập hoặc ô nhóm sản phẩm để lọc nhanh.
  - Bộ lọc gồm Bộ sưu tập, Chủ đề văn hóa, Mục đích sử dụng, Chất liệu, Màu sắc, Khoảng giá và Tình trạng. Mỗi lựa chọn hiện số sản phẩm khớp với các lọc khác đang chọn.
  - Bỏ từng lọc bằng thẻ ×, hoặc bỏ hết bằng "Xóa lọc".
  - Sắp xếp theo Nổi bật, Mới nhất, Giá tăng dần hoặc Giá giảm dần.
  - Khi không còn sản phẩm nào khớp, trang hiện thông báo trống.
- **Chi tiết sản phẩm:** chọn màu, tăng/giảm số lượng, "Thêm vào giỏ" (số trên giỏ hàng tăng theo), xoay 360°, phóng to và đóng/mở các mục thông tin.
- **Menu:** rê chuột vào *Sản phẩm* hoặc *Bộ sưu tập* để mở menu con.

## Cấu trúc thư mục

```
index.html                 Trang chủ
san-pham.html              Danh sách sản phẩm
chi-tiet-san-pham.html     Chi tiết sản phẩm
assets/img/                Logo, ảnh hero, bộ sưu tập, sản phẩm, tin tức
assets/dc-lite.js          Trình chạy nhỏ dựng giao diện từ template của từng trang
source/                    Bản gốc dạng canvas (*.dc.html + canvas.json) để chỉnh tiếp trên Claude
docs/screenshots/          Ảnh màn hình dùng trong README
```

Mỗi trang HTML gồm hai phần: một `<template>` chứa giao diện và một đoạn `class Component` trả về dữ liệu (`renderVals`). Muốn sửa danh sách sản phẩm, giá hoặc thuộc tính lọc thì sửa mảng `P` trong `san-pham.html`. Muốn sửa sản phẩm tiêu biểu trên trang chủ thì sửa mảng `products` trong `index.html`.

## Ghi chú về nội dung

- Các ô dạng `[Tên pháp nhân]`, `[Mã số thuế]`, `[__] g`, `[Tên nhà thiết kế]` là chỗ trống chờ dữ liệu thật, theo đúng tài liệu đặc tả.
- Thuộc tính lọc (chất liệu, màu, chủ đề, mục đích) đang gán tạm theo ảnh sản phẩm, cần đối chiếu với dữ liệu sản phẩm thật.
- Ảnh sản phẩm và bộ sưu tập là ảnh minh họa lấy từ file Figma.
- Một số lựa chọn lọc như "Kiến trúc cổ", "Đỏ son", "Đen" hiện chưa có sản phẩm. Chúng được giữ lại để thể hiện đủ cấu trúc bộ lọc.
