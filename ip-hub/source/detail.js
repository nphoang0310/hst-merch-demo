/*@LIB*/
class Component extends DCLogic {
  constructor(p){ super(p); this.state = { v: 0, rot: 0, zoom: 1, way: 'buy', used: false, tab: 'specs', liked: false, copied: false, added: false, sent: false }; }
  renderVals(){
    const S = this.state, ma = (/ma=([^&]+)/.exec(location.search) || [])[1], a = ASSETS.find(x => x.code === ma) || ASSETS[0], main = a.k === 0;
    const typeName = { '3D': 'Mô hình 3D', 'Vector': 'Đồ họa Vector' }[a.type] || a.type, typeQ = { '3D': '3D', 'Hình ảnh': 'anh', 'Vector': 'vector', 'Video': 'video', 'Tư liệu': 'tulieu' }[a.type];
    const isGoc = a.tier === 'D2', srcName = a.src ? a.src.name : a.srcRef.replace(/\s*\(chưa công bố\)/, '');
    const fmtDate = d => d.split('-').reverse().join('/');
    const views = !main ? [{ img: a.img, pos: a.pos, fit: a.type === 'Vector' || a.type === 'Tư liệu' ? 'contain' : 'cover', tag: typeName, spin: a.type === '3D', alt: a.name }] : [['a-trong-dong-3d.jpg','62% center','cover','Mô hình 3D',true],['a-mat-trong.jpg','center','cover','Mặt trên',false],['a-chim-muong.jpg','center','cover','Chi tiết hoa văn',false],['t-ban-do-ve.svg','center','contain','Bản đo vẽ',false]]
      .map(([img,pos,fit,tag,spin]) => ({ img: IMG + img, pos, fit, tag, spin, alt: a.name + ' – ' + tag }));
    const ways0 = a.isFree ? [['buy','Tải miễn phí','Giấy phép ' + a.free + ', không cần gói','Miễn phí']] : null;
    const ways = (ways0 || [['buy','Mua lẻ file này','Thanh toán một lần, dùng vĩnh viễn', fmtVnd(a.price)],['sub','Tải bằng gói thuê bao','Có trong gói ' + a.plan + '. Mỗi lần tải trừ 1 lượt', '1 lượt']])
      .map(([id,name,sub,price]) => { const on = S.way === id; return { name, sub, price, on, bd: on ? '#f2b632' : 'transparent', bg: on ? '#1f1a0f' : 'transparent', dot: on ? '#f2b632' : '#4a4d55', fill: on ? 'radial-gradient(#f2b632 40%, transparent 45%)' : 'transparent', select: () => this.setState({ way: id }) }; });
    const flash = t => { this.setState({ toast: t }); clearTimeout(this.t); this.t = setTimeout(() => this.setState({ toast: '' }), 3000); };
    const credit = '© ' + a.provider + ' / HIA IP Hub – ' + a.code;
    const TABS = [['specs','Mô tả & thông số'],['rights','Quyền sử dụng'],['artifact','Hiện vật gốc'],['log','Lịch sử phiên bản']];
    const kv = arr => arr.map(([k,v]) => ({ k, v }));
    return {
      a, main, typeName, typeQ, isGoc, isDesign: !isGoc, multiView: views.length > 1, ver: main ? '2.1' : '1.0',
      src: a.src ? { href: 'chi-tiet.html?ma=' + a.src.code, img: a.src.img, name: a.src.name, code: a.src.code, fmtTxt: a.src.fmtTxt, priceTxt: a.src.priceTxt } : null,
      srcNote: a.src ? '' : srcName + '. Bản dữ liệu gốc này chưa công bố trên kho.',
      desc: main ? 'Mô hình 3D quét laser độ phân giải cao của trống đồng Ngọc Lũ, Bảo vật quốc gia, giữ đủ hoa văn mặt trời 14 cánh, chim Lạc và cảnh sinh hoạt cư dân Đông Sơn trên mặt và tang trống.'
        : isGoc ? typeName + ' số hóa từ hiện vật, thuộc bộ ' + a.collName + ' (' + a.era + ', ' + a.material.toLowerCase() + '). Định dạng ' + a.fmt.join(', ') + ', dung lượng ' + a.mb + ' MB.'
        : typeName + ' thiết kế lại từ dữ liệu gốc, sẵn sàng đưa vào in ấn, bao bì và sản phẩm. Thuộc bộ ' + a.collName + '. Định dạng ' + a.fmt.join(', ') + '.',
      note: main ? 'Trống đồng là Bảo vật quốc gia. Không dùng hình ảnh trong ngữ cảnh xúc phạm, phản cảm hoặc xuyên tạc lịch sử. Khi dùng tên “Trống đồng Ngọc Lũ” trên sản phẩm, ghi đúng tên gọi và niên đại của hiện vật.' : 'Không dùng hình ảnh trong ngữ cảnh xúc phạm, phản cảm hoặc xuyên tạc lịch sử. Khi đưa lên sản phẩm, ghi đúng tên gọi và nguồn gốc di sản.',
      artImg: main ? IMG + 'a-mat-trong.jpg' : (a.src || a).img,
      tier: TIERS[a.tier], derived: a.derived, hasDerived: a.derived.length > 0, view: views[S.v], rot: S.rot, zoom: S.zoom,
      thumbs: views.map((t,k) => Object.assign({}, t, { on: k === S.v, bd: k === S.v ? '#f2b632' : '#24262b', select: () => this.setState({ v: k, rot: 0, zoom: 1 }) })),
      setRot: e => this.setState({ rot: +e.target.value }),
      zoomIn: () => this.setState({ zoom: Math.min(2, S.zoom + .25) }), zoomOut: () => this.setState({ zoom: Math.max(1, S.zoom - .25) }),
      liked: S.liked, likes: S.liked ? '3.413' : '3.412', likeColor: S.liked ? '#e05a4f' : '#9a9ca3', like: () => this.setState({ liked: !S.liked }),
      ways, isBuy: S.way === 'buy', isSub: S.way === 'sub', allow: TERMS.allow, deny: TERMS.deny,
      quotaLeft: S.used ? 27 : 28, dlDone: S.used, dlTxt: S.used ? '✓ Đã tải, xem trong Tài khoản' : 'Tải file gốc (trừ 1 lượt)',
      dl: () => { this.setState({ used: true }); flash('Đã bắt đầu tải ' + a.name + ' (' + a.fmt[0] + '). Gói Pro còn 27 lượt.'); },
      add: () => { this.setState({ added: true }); flash('Đã thêm ' + a.name + ' vào giỏ hàng.'); },
      addTxt: S.added ? '✓ Đã thêm vào giỏ' : 'Thêm vào giỏ', toast: !!S.toast, toastTxt: S.toast,
      credit, copyTxt: S.copied ? '✓ Đã sao chép' : 'Sao chép',
      copy: () => { try { navigator.clipboard.writeText(credit); } catch (e) {} this.setState({ copied: true }); },
      tabs: TABS.map(([id,name]) => ({ name, on: S.tab === id, bd: S.tab === id ? '#f2b632' : 'transparent', color: S.tab === id ? '#fff' : '#9a9ca3', select: () => this.setState({ tab: id }) })),
      tab: { specs: S.tab === 'specs', rights: S.tab === 'rights', artifact: S.tab === 'artifact', log: S.tab === 'log' },
      specs: !main ? kv([['Dạng dữ liệu', TIERS[a.tier].name],['Loại tài nguyên', typeName],['Định dạng', a.fmt.join(', ')],['Dung lượng', a.mb + ' MB']].concat(isGoc ? [] : [['Làm từ dữ liệu gốc', a.src ? a.srcTxt : srcName]]).concat([['Bộ dữ liệu', a.collName],['Loại di sản', a.htype],['Thời kỳ', a.era],['Vùng miền', a.region],['Chất liệu', a.material],['Đơn vị cung cấp', a.provider],['Được chỉnh sửa', a.editable ? 'Có' : 'Không']])) : kv([['Dạng dữ liệu', TIERS[a.tier].full],['Loại tài nguyên','Mô hình 3D'],['Định dạng','GLB, STL, OBJ (kèm texture PBR 8K)'],['Dung lượng','248 MB'],['Số đa giác','2,4 triệu (bản gốc) · 180k (bản tối ưu web)'],['Phương pháp số hóa','Quét laser + chụp quang trắc (photogrammetry)'],['In 3D được','Có (STL đã kiểm tra kín lưới)'],['Bộ dữ liệu','Di sản Đông Sơn'],['Loại di sản','Hiện vật'],['Thời kỳ','Văn hóa Đông Sơn, khoảng 2.500–2.000 năm trước'],['Chất liệu','Đồng']]),
      keywords: !main ? [a.collName, a.htype, a.era, a.material, typeName] : ['trống đồng','Ngọc Lũ','Đông Sơn','mặt trời 14 cánh','chim Lạc','bảo vật quốc gia','3D scan'],
      rights: !main ? kv([['Đơn vị cung cấp', a.provider],['Cách sở hữu', a.isFree ? 'Miễn phí, giấy phép ' + a.free : 'Mua lẻ ' + fmtVnd(a.price) + ' hoặc tải bằng gói ' + a.plan],['Phạm vi','Cá nhân và thương mại, tối đa 50.000 bản mỗi sản phẩm, toàn cầu, vĩnh viễn'],['Chỉnh sửa / phái sinh', a.editable ? 'Được phép, giữ ghi nguồn' : 'Không'],['Điều khoản','Quyền sử dụng chuẩn phiên bản 2.0 (09/12/2026)']]) : kv([['Chủ sở hữu quyền','Bảo tàng Lịch sử Quốc gia'],['Đơn vị số hóa','HST × Trung tâm số hóa di sản'],['Tình trạng quyền','Đã xác lập, có hợp đồng ủy quyền khai thác số 12/2026/HĐ-HST'],['Cách sở hữu','Mua lẻ ' + fmtVnd(a.price) + ' hoặc tải bằng gói ' + a.plan],['Phạm vi','Cá nhân và thương mại, tối đa 50.000 bản mỗi sản phẩm, toàn cầu, vĩnh viễn'],['Chỉnh sửa / phái sinh','Được phép, giữ ghi nguồn; không thay đổi tên gọi hiện vật'],['Chia doanh thu','60% đơn vị giữ quyền, 25% đơn vị số hóa, 15% HST (cả mua lẻ và lượt tải từ gói)'],['Điều khoản','Quyền sử dụng chuẩn phiên bản 2.0 (09/12/2026)']]),
      artifact: !main ? kv([['Loại di sản', a.htype],['Thời kỳ', a.era],['Vùng miền', a.region],['Chất liệu', a.material],['Đơn vị giữ hiện vật / cung cấp', a.provider]]) : kv([['Tên hiện vật','Trống đồng Ngọc Lũ'],['Ký hiệu','LSb 21718'],['Danh hiệu','Bảo vật quốc gia (đợt 1, 2012)'],['Niên đại','Khoảng 2.500–2.000 năm trước'],['Nơi phát hiện','Ngọc Lũ, Bình Lục, Hà Nam (1893–1894)'],['Kích thước','Cao 63 cm, đường kính mặt 79 cm'],['Nơi lưu giữ','Bảo tàng Lịch sử Quốc gia, Hà Nội']]),
      log: !main ? [{ v: 'v1.0', d: fmtDate(a.added), t: 'Phát hành, đã thẩm định bởi Hội đồng chuyên môn.' }] : [['v2.1','01/12/2026','Thêm bản tối ưu web 180k đa giác và texture 4K.'],['v2.0','15/11/2026','Quét bổ sung tang trống, tăng độ chi tiết hoa văn chim Lạc.'],['v1.1','20/10/2026','Sửa lỗi lưới STL, bảo đảm in 3D được.'],['v1.0','02/10/2026','Phát hành, đã thẩm định bởi Hội đồng chuyên môn.']].map(([v,d,t]) => ({ v, d, t })),
      related: ASSETS.filter(x => x.coll === a.coll && x.k !== a.k).sort((x,y) => y.dl - x.dl).slice(0, 4),
    };
  }
}
