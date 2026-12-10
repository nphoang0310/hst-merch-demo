# Brochure HEXA

Hai phiên bản, viết bằng HTML/CSS, mở trong trình duyệt là xem được:

- `trifold.html` → `HEXA_Brochure_TriFold.pdf`: tờ gấp 3, khổ A4 ngang, 2 mặt. Panel 97/100/100 mm (panel gập vào trong hẹp hơn 3mm). Đường gấp nét đứt chỉ hiện trên màn hình, không in ra.
- `index.html` → `HEXA_Brochure_Spread.pdf`: bản 20 trang đầy đủ.

## Cấu trúc

| Đường dẫn | Nội dung |
|---|---|
| `index.html` | Toàn bộ nội dung, bố cục và màu sắc (CSS nằm trong thẻ `<style>` đầu file) |
| `img/art/` | Ảnh hiện vật Bảo tàng Lịch sử Quốc gia |
| `img/craft/` | Ảnh làng nghề (Wikimedia Commons, giấy phép CC, giữ nguyên ghi công) |
| `img/web/` | Ảnh chụp giao diện 2 website demo |
| `img/prod/` | Ảnh sản phẩm minh họa |
| `img/logo-*.png` | Logo HEXA (tạm, cần thay bằng file vector) |
| `fonts/` | Font Cormorant và Be Vietnam Pro |
| `HEXA_Brochure_Spread.pdf` | Bản PDF đã xuất |
| `brochure-a4-v1.html` | Bản A4 đầu tiên (lưu lại để tham khảo) |

## Sửa thiết kế

- **Sửa chữ:** tìm đoạn chữ trong `index.html` và sửa trực tiếp. Mỗi trang đôi bắt đầu bằng một chú thích như `<!-- ============ CHƯƠNG 2 · tr.6–7 ============ -->`.
- **Đổi màu:** sửa các biến trong `:root` ở đầu file (`--green`, `--gold`, `--red`, `--indigo`...).
- **Đổi ảnh:** chép ảnh mới vào `img/` rồi đổi đường dẫn trong thẻ `<img src="...">`.
- **Sơ đồ** (dòng thời gian, hệ sinh thái, hành trình 8 bước, 4 lớp): vẽ bằng JavaScript ở cuối file, phần `<script>`.

Sửa ngay trên trình duyệt: mở repo trên GitHub và bấm phím `.` để mở trình soạn thảo github.dev.

## Xuất PDF

```bash
npm i playwright && npx playwright install chromium
node hexa-brochure/tools/render.js
```

Hoặc mở `index.html` bằng Chrome, chọn In, đích là "Lưu dưới dạng PDF", lề "Không", bật "Đồ họa nền".
