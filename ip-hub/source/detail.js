/*@LIB*/
class Component extends DCLogic {
  constructor(p){ super(p); this.state = { v: 0, rot: 0, zoom: 1, lic: 'standard', tab: 'specs', liked: false, copied: false, added: false, sent: false }; }
  renderVals(){
    const S = this.state, a = ASSETS[0];
    const views = [['a-trong-dong-3d.jpg','62% center','cover','Mô hình 3D',true],['a-mat-trong.jpg','center','cover','Mặt trên',false],['a-chim-muong.jpg','center','cover','Chi tiết hoa văn',false],['t-ban-do-ve.svg','center','contain','Bản đo vẽ',false]]
      .map(([img,pos,fit,tag,spin]) => ({ img: IMG + img, pos, fit, tag, spin, alt: a.name + ' – ' + tag }));
    const L = LICENSES.find(l => l.id === S.lic);
    const lics = LICENSES.map(l => { const on = l.id === S.lic; return Object.assign({}, l, { on, priceTxt: l.mult ? fmtVnd(a.price * l.mult) : 'Liên hệ', bd: on ? '#f2b632' : 'transparent', bg: on ? '#1f1a0f' : 'transparent', dot: on ? '#f2b632' : '#4a4d55', fill: on ? 'radial-gradient(#f2b632 40%, transparent 45%)' : 'transparent', select: () => this.setState({ lic: l.id, added: false }) }); });
    const credit = '© Bảo tàng Lịch sử Quốc gia / HST IP Hub – IPH-3D-000123';
    const TABS = [['specs','Mô tả & thông số'],['rights','Quyền & giấy phép'],['artifact','Hiện vật gốc'],['log','Lịch sử phiên bản']];
    const kv = arr => arr.map(([k,v]) => ({ k, v }));
    return {
      a, view: views[S.v], rot: S.rot, zoom: S.zoom,
      thumbs: views.map((t,k) => Object.assign({}, t, { on: k === S.v, bd: k === S.v ? '#f2b632' : '#24262b', select: () => this.setState({ v: k, rot: 0, zoom: 1 }) })),
      setRot: e => this.setState({ rot: +e.target.value }),
      zoomIn: () => this.setState({ zoom: Math.min(2, S.zoom + .25) }), zoomOut: () => this.setState({ zoom: Math.max(1, S.zoom - .25) }),
      liked: S.liked, likes: S.liked ? '3.413' : '3.412', likeColor: S.liked ? '#e05a4f' : '#9a9ca3', like: () => this.setState({ liked: !S.liked }),
      lics, L, isExclusive: !L.mult, notExclusive: !!L.mult,
      add: () => { this.setState({ added: true, toast: true }); clearTimeout(this.t); this.t = setTimeout(() => this.setState({ toast: false }), 3000); },
      addTxt: S.added ? '✓ Đã thêm vào giỏ' : 'Thêm vào giỏ', toast: S.toast,
      credit, copyTxt: S.copied ? '✓ Đã sao chép' : 'Sao chép',
      copy: () => { try { navigator.clipboard.writeText(credit); } catch (e) {} this.setState({ copied: true }); },
      tabs: TABS.map(([id,name]) => ({ name, on: S.tab === id, bd: S.tab === id ? '#f2b632' : 'transparent', color: S.tab === id ? '#fff' : '#9a9ca3', select: () => this.setState({ tab: id }) })),
      tab: { specs: S.tab === 'specs', rights: S.tab === 'rights', artifact: S.tab === 'artifact', log: S.tab === 'log' },
      specs: kv([['Loại tài nguyên','Mô hình 3D'],['Định dạng','GLB, STL, OBJ (kèm texture PBR 8K)'],['Dung lượng','248 MB'],['Số đa giác','2,4 triệu (bản gốc) · 180k (bản tối ưu web)'],['Phương pháp số hóa','Quét laser + chụp quang trắc (photogrammetry)'],['In 3D được','Có (STL đã kiểm tra kín lưới)'],['Bộ dữ liệu','Di sản Đông Sơn'],['Loại di sản','Hiện vật'],['Thời kỳ','Văn hóa Đông Sơn, khoảng 2.500–2.000 năm trước'],['Chất liệu','Đồng']]),
      keywords: ['trống đồng','Ngọc Lũ','Đông Sơn','mặt trời 14 cánh','chim Lạc','bảo vật quốc gia','3D scan'],
      rights: kv([['Chủ sở hữu quyền','Bảo tàng Lịch sử Quốc gia'],['Đơn vị số hóa','HST × Trung tâm số hóa di sản'],['Tình trạng quyền','Đã xác lập, có hợp đồng ủy quyền khai thác số 12/2026/HĐ-HST'],['Giấy phép áp dụng','Cá nhân, Thương mại tiêu chuẩn, Thương mại mở rộng, Độc quyền (theo hợp đồng)'],['Chỉnh sửa / phái sinh','Được phép, giữ ghi nguồn; không thay đổi tên gọi hiện vật'],['Duyệt mẫu','Bắt buộc với giấy phép Thương mại mở rộng'],['Chia doanh thu','60% đơn vị giữ quyền · 25% đơn vị số hóa · 15% HST'],['Điều khoản','Điều khoản cấp phép chuẩn phiên bản 1.2 (01/12/2026)']]),
      artifact: kv([['Tên hiện vật','Trống đồng Ngọc Lũ'],['Ký hiệu','LSb 21718'],['Danh hiệu','Bảo vật quốc gia (đợt 1, 2012)'],['Niên đại','Khoảng 2.500–2.000 năm trước'],['Nơi phát hiện','Ngọc Lũ, Bình Lục, Hà Nam (1893–1894)'],['Kích thước','Cao 63 cm, đường kính mặt 79 cm'],['Nơi lưu giữ','Bảo tàng Lịch sử Quốc gia, Hà Nội']]),
      log: [['v2.1','01/12/2026','Thêm bản tối ưu web 180k đa giác và texture 4K.'],['v2.0','15/11/2026','Quét bổ sung tang trống, tăng độ chi tiết hoa văn chim Lạc.'],['v1.1','20/10/2026','Sửa lỗi lưới STL, bảo đảm in 3D được.'],['v1.0','02/10/2026','Phát hành, đã thẩm định bởi Hội đồng chuyên môn.']].map(([v,d,t]) => ({ v, d, t })),
      related: ASSETS.filter(x => x.coll === 'dongson' && x.k !== 0).sort((x,y) => y.dl - x.dl).slice(0, 4),
      notSent: !S.sent, sent: S.sent, send: e => { if (e && e.preventDefault) e.preventDefault(); this.setState({ sent: true }); }
    };
  }
}
