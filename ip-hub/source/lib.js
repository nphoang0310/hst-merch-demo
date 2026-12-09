const IMG = 'img/';
const fmtVnd = n => n.toLocaleString('vi-VN') + ' đ';
const fmtK = n => n >= 1000 ? (Math.round(n / 100) / 10).toString().replace('.', ',') + 'k' : String(n);
const TYPE_BG = { '3D': '#e0b04a', 'Hình ảnh': '#4f8cc9', 'Vector': '#5fae7a', 'Video': '#d0574f', 'Tư liệu': '#9b7fd1' };
// Một bộ quyền sử dụng chung cho mọi file trả phí, dù mua lẻ hay tải bằng gói thuê bao.
const TERMS = {
  name: 'Quyền sử dụng chuẩn', ver: '2.0', date: '09/12/2026',
  allow: ['Dùng cho dự án cá nhân và thương mại: in ấn, quảng cáo, mạng xã hội, bao bì, xuất bản', 'Làm sản phẩm hàng hóa để bán, tối đa 50.000 bản cho mỗi sản phẩm', 'Chỉnh sửa, phối với thiết kế khác (với file đánh dấu “Được chỉnh sửa”)', 'Dùng trên toàn cầu, không giới hạn thời gian'],
  deny: ['Bán lại, chia sẻ hoặc đăng tải file gốc', 'Đăng ký nhãn hiệu, kiểu dáng với hình hiện vật', 'Dùng huấn luyện AI', 'Dùng trong ngữ cảnh phản cảm, xuyên tạc lịch sử'],
  qty: 'Tối đa 50.000 bản / sản phẩm', territory: 'Toàn cầu', term: 'Vĩnh viễn'
};
const PLANS = [
  { id: 'basic', name: 'Cơ bản', who: 'Freelancer, nhà sáng tạo', m: 199000, y: 1910000, quota: 10, users: 1, types: ['Hình ảnh','Vector','Tư liệu'] },
  { id: 'pro', name: 'Pro', who: 'Studio, agency, thương hiệu', m: 499000, y: 4790000, quota: 40, users: 3, types: ['Hình ảnh','Vector','Tư liệu','3D','Video'] },
  { id: 'biz', name: 'Doanh nghiệp', who: 'Nhà sản xuất, tổ chức lớn', m: 0, y: 0, quota: 0, users: 0, types: ['Hình ảnh','Vector','Tư liệu','3D','Video'] }
];
const planFor = type => ['3D','Video'].includes(type) ? 'Pro' : 'Cơ bản';
const COLLS = [
  { id: 'gom', name: 'Gốm Việt Nam', img: IMG + 'c-gom-viet-nam.svg', era: 'Lý – Trần – Lê', region: 'Bát Tràng, Chu Đậu', desc: 'Họa tiết gốm men lam, men ngọc và gốm hoa nâu qua các triều đại.' },
  { id: 'thanglong', name: 'Thăng Long', img: IMG + 'a-khue-van-cac.jpg', era: 'Lý – Nguyễn', region: 'Hà Nội', desc: 'Kiến trúc, hoa sen và biểu tượng của kinh thành Thăng Long – Hà Nội.' },
  { id: 'dongson', name: 'Di sản Đông Sơn', img: IMG + 'a-mat-trong.jpg', era: 'Đông Sơn, khoảng 2.500–2.000 năm trước', region: 'Lưu vực sông Hồng, sông Mã, sông Cả', desc: 'Trống đồng, hoa văn mặt trời, chim Lạc và đời sống cư dân Đông Sơn, số hóa từ hiện vật gốc.' },
  { id: 'dangian', name: 'Dân gian Việt Nam', img: IMG + 'a-tranh-dan-gian.jpg', era: 'Lê – Nguyễn', region: 'Đồng bằng Bắc Bộ', desc: 'Tranh dân gian, trang phục và sinh hoạt làng quê qua nét khắc gỗ.' },
  { id: 'daiviet', name: 'Đại Việt', img: IMG + 'c-dai-viet.svg', era: 'Lý – Trần – Lê', region: 'Bắc Bộ', desc: 'Hoa văn cung đình, mây cuộn, rồng và lá đề thời Đại Việt.' }
];
// [mã, tên, loại, ảnh, vị trí ảnh, định dạng, MB, giá mua lẻ (0 = miễn phí), giấy phép miễn phí, lượt tải, bộ dữ liệu, loại di sản, thời kỳ, vùng, chất liệu, đơn vị cung cấp, ngày thêm, chỉnh sửa được]
const TIERS = {
  D2: { id: 'D2', q: 'goc', no: '01', tag: 'Gốc', name: 'Dữ liệu gốc', full: 'Dữ liệu gốc – số hóa từ hiện vật', desc: 'Ảnh chụp, bản quét 3D, bản đo vẽ và tư liệu số hóa trực tiếp từ hiện vật, đã chuẩn hóa. Hợp để nghiên cứu, phục dựng hoặc tự thiết kế.', color: '#6fb3e0' },
  D3: { id: 'D3', q: 'thiet-ke', no: '02', tag: 'Thiết kế', name: 'Thiết kế sẵn dùng', full: 'Thiết kế sẵn dùng – phát triển từ dữ liệu gốc', desc: 'Vector họa tiết, mô hình in 3D, minh họa đã được thiết kế lại từ dữ liệu gốc, đưa thẳng vào sản phẩm.', color: '#e0a04a' }
};
// Dạng dữ liệu: D2 hoặc D3; D3 ghi nguồn D2 (mã IPH trong kho, hoặc mô tả nếu D2 chưa công bố)
const TIER_OF = {
  'IPH-3D-000131': ['D3','IPH-3D-000123'], 'IPH-3D-000140': ['D3','IPH-IMG-000210'], 'IPH-IMG-000305': ['D3','Ảnh số hóa Khuê Văn Các, Văn Miếu (chưa công bố)'],
  'IPH-VEC-000601': ['D3','IPH-IMG-000210'], 'IPH-VEC-000602': ['D3','IPH-IMG-000214'], 'IPH-VEC-000610': ['D3','Ảnh số hóa bệ đá chùa Phật Tích (chưa công bố)'],
  'IPH-VEC-000615': ['D3','Ảnh số hóa chân tảng hoa sen thời Lý (chưa công bố)'], 'IPH-VEC-000620': ['D3','Ảnh số hóa bình gốm hoa lam Chu Đậu (chưa công bố)']
};
const ASSETS = [
  ['IPH-3D-000123','Trống Đồng Ngọc Lũ','3D','a-trong-dong-3d.jpg','62% center',['GLB','STL','OBJ'],248,500000,'',27000,'dongson','Hiện vật','Đông Sơn','Hà Nam','Đồng','Bảo tàng Lịch sử Quốc gia','2026-10-02',true],
  ['IPH-3D-000131','Trống đồng thu nhỏ – bản in 3D','3D','a-trong-mini-3d.jpg','center',['STL','OBJ'],36,200000,'',12400,'dongson','Hiện vật','Đông Sơn','Hà Nam','Đồng','HST','2026-11-20',true],
  ['IPH-3D-000140','Vành hoa văn mặt trống – mô hình nổi','3D','a-vanh-hoa-van.jpg','center',['GLB','FBX'],120,350000,'',6100,'dongson','Họa tiết/hoa văn','Đông Sơn','Thanh Hóa','Đồng','HST','2026-11-28',true],
  ['IPH-IMG-000210','Mặt trống Đông Sơn – ảnh 8K','Hình ảnh','a-mat-trong.jpg','center',['TIFF','PNG'],180,300000,'',18200,'dongson','Hiện vật','Đông Sơn','Hà Nam','Đồng','Bảo tàng Lịch sử Quốc gia','2026-09-14',false],
  ['IPH-IMG-000214','Chim, thú trên mặt trống – ảnh cận','Hình ảnh','a-chim-muong.jpg','center',['TIFF','JPG'],95,0,'CC BY',31000,'dongson','Họa tiết/hoa văn','Đông Sơn','Hà Nam','Đồng','Bảo tàng Lịch sử Quốc gia','2026-09-14',true],
  ['IPH-IMG-000220','Người hóa trang lông chim – ảnh cận','Hình ảnh','a-nguoi-long-chim.jpg','center',['TIFF','JPG'],88,250000,'',9400,'dongson','Họa tiết/hoa văn','Đông Sơn','Hà Nam','Đồng','Bảo tàng Lịch sử Quốc gia','2026-10-20',false],
  ['IPH-IMG-000305','Khuê Văn Các và hoa sen – minh họa số','Hình ảnh','a-khue-van-cac.jpg','60% center',['PSD','PNG'],140,400000,'',7300,'thanglong','Kiến trúc','Nguyễn','Hà Nội','Gỗ','[Tên studio]','2026-11-15',true],
  ['IPH-IMG-000410','Thiếu nữ áo tứ thân – tranh dân gian','Hình ảnh','a-tranh-dan-gian.jpg','70% 30%',['PSD','PNG'],120,350000,'',8800,'dangian','Tranh dân gian','Nguyễn','Bắc Ninh','Giấy','Nghệ nhân làng tranh','2026-10-28',true],
  ['IPH-IMG-000501','Không gian trưng bày chuyên đề – ảnh tư liệu','Hình ảnh','a-trung-bay.jpg','center',['JPG'],24,150000,'',2100,'thanglong','Di sản phi vật thể','Cận đại','Hà Nội','Giấy','Bảo tàng Lịch sử Quốc gia','2026-11-23',false],
  ['IPH-VEC-000601','Hoa văn mặt trời 14 cánh','Vector','v-mat-troi.svg','center',['AI','EPS','SVG'],8,200000,'',22100,'dongson','Họa tiết/hoa văn','Đông Sơn','Hà Nam','Đồng','HST','2026-08-30',true],
  ['IPH-VEC-000602','Chim Lạc – dải hoa văn','Vector','v-chim-lac.svg','center',['AI','SVG'],5,200000,'',15800,'dongson','Họa tiết/hoa văn','Đông Sơn','Hà Nam','Đồng','HST','2026-09-05',true],
  ['IPH-VEC-000610','Mây cuộn – họa tiết lặp liền','Vector','v-may-cuon.svg','center',['AI','EPS','SVG','PDF'],6,250000,'',11300,'daiviet','Họa tiết/hoa văn','Lý','Bắc Ninh','Đá','HST','2026-10-10',true],
  ['IPH-VEC-000615','Hoa sen nét mảnh','Vector','v-hoa-sen.svg','center',['SVG','PDF'],2,0,'CC0',26400,'thanglong','Họa tiết/hoa văn','Lý','Hà Nội','Đá','HST','2026-07-21',true],
  ['IPH-VEC-000620','Gốm hoa lam – họa tiết cúc dây','Vector','c-gom-viet-nam.svg','center',['AI','SVG'],4,250000,'',5400,'gom','Họa tiết/hoa văn','Lê','Hải Dương','Gốm sứ','HST','2026-11-30',true],
  ['IPH-VID-000701','Quy trình đúc đồng làng Đại Bái','Video','a-trong-can-canh.jpg','center',['MP4','MOV'],2100,1200000,'',3200,'dongson','Di sản phi vật thể','Cận đại','Bắc Ninh','Đồng','Xưởng đúc đồng Đại Bái','2026-11-05',false],
  ['IPH-VID-000705','Xoay 360° trống đồng Ngọc Lũ','Video','a-trong-dong-3d.jpg','40% center',['MP4','ProRes'],860,600000,'',4700,'dongson','Hiện vật','Đông Sơn','Hà Nam','Đồng','Bảo tàng Lịch sử Quốc gia','2026-10-02',false],
  ['IPH-DOC-000801','Bản đo vẽ mặt trống Ngọc Lũ','Tư liệu','t-ban-do-ve.svg','center',['PDF'],12,0,'CC BY',9800,'dongson','Hiện vật','Đông Sơn','Hà Nam','Đồng','Bảo tàng Lịch sử Quốc gia','2026-09-01',false],
  ['IPH-DOC-000805','Tiếng trống đồng – bản ghi âm','Tư liệu','t-tieng-trong.svg','center',['WAV','MP3'],64,300000,'',2600,'dongson','Di sản phi vật thể','Cận đại','Hà Nội','Đồng','HST','2026-11-12',false]
].map(([code,name,type,img,pos,fmt,mb,price,free,dl,coll,htype,era,region,material,provider,added,editable], k) => ({
  k, code, name, type, img: IMG + img, pos, fmt, mb, price, free, isFree: price === 0, dl, coll, collName: COLLS.find(c => c.id === coll).name,
  htype, era, region, material, provider, added, editable,
  tier: (TIER_OF[code] || ['D2'])[0], srcRef: (TIER_OF[code] || [])[1] || '', tierTag: TIERS[(TIER_OF[code] || ['D2'])[0]].tag, tierColor: TIERS[(TIER_OF[code] || ['D2'])[0]].color,
  plan: price === 0 ? '' : planFor(type), lic: price === 0 ? free : 'Gói ' + planFor(type), licBg: price === 0 ? '#1f6b34' : 'rgba(0,0,0,.6)',
  priceTxt: price === 0 ? 'Miễn phí' : fmtVnd(price), fmtTxt: fmt.join(' · '), dlTxt: fmtK(dl), badgeBg: TYPE_BG[type], badgeFg: type === '3D' ? '#111' : '#fff'
}));
ASSETS.forEach(a => { const src = ASSETS.find(x => x.code === a.srcRef); a.src = src || null; a.srcTxt = src ? src.name + ' (' + src.code + ')' : a.srcRef;
  a.derived = []; });
ASSETS.forEach(a => { if (a.src) a.src.derived.push(a); });
