/*@LIB*/
const TABS = [['overview','Tổng quan',''],['owned','File đã sở hữu','4'],['plan','Gói thuê bao',''],['downloads','Lịch sử tải','5'],['orders','Đơn hàng','3'],['saved','Đã lưu','3'],['showcase','Gửi Showcase',''],['contrib','Dữ liệu & doanh thu','4'],['profile','Hồ sơ & hóa đơn','']];
class Component extends DCLogic {
  constructor(p){ super(p); const h = location.hash.slice(1); this.state = { tab: h === 'bao-cao' ? 'showcase' : h === 'du-lieu' ? 'contrib' : TABS.some(t => t[0] === h) ? h : 'overview', cert: null, reported: false, plan: 'pro', cancelled: false }; }
  renderVals(){
    const S = this.state;
    const OWN = [[0,'CN-2026-00731','05/12/2026','Tải bằng gói Pro'],[9,'CN-2026-00688','15/11/2026','Mua lẻ, ' + fmtVnd(ASSETS[9].price)],[10,'CN-2026-00512','03/10/2026','Tải bằng gói Pro'],[4,'CN-2026-00418','21/09/2026','Miễn phí, CC BY']];
    const t = {}; TABS.forEach(([id]) => t[id] = S.tab === id);
    let cert = null;
    if (S.cert != null) { const [k,id,date,via] = OWN[S.cert], a = ASSETS[k];
      cert = { id, rows: [['Mã chứng nhận',id],['Tài nguyên',a.name + ' (' + a.code + ')'],['Người được sử dụng','[Tên doanh nghiệp], MST [MST]'],['Cách sở hữu',via],['Phạm vi',a.isFree ? 'Theo giấy phép ' + a.free : 'Cá nhân và thương mại, tối đa 50.000 bản mỗi sản phẩm'],['Lãnh thổ, thời hạn','Toàn cầu, vĩnh viễn'],['Ngày cấp',date],['Chủ sở hữu quyền',a.provider],['Dòng ghi nguồn','© ' + a.provider + ' / HIA IP Hub – ' + a.code],['Điều khoản áp dụng','Quyền sử dụng chuẩn phiên bản 2.0']].map(([k2,v]) => ({ k: k2, v })) }; }
    const P = PLANS.find(x => x.id === S.plan);
    return {
      menu: TABS.map(([id,name,n]) => ({ name, n, on: S.tab === id, bg: S.tab === id ? '#1f1a0f' : 'transparent', color: S.tab === id ? '#f2b632' : '#cfd0d4', select: () => this.setState({ tab: id, cert: null }) })), t,
      kpis: [['File đã sở hữu','4','2 tải bằng gói, 1 mua lẻ'],['Lượt tải tháng này','12/40','28 lượt còn lại'],['Chi tiêu năm 2026',fmtVnd(2895000),'3 đơn hàng'],['Đã lưu','3','tài nguyên']].map(([l,n,s]) => ({ l, n, s })),
      lics: OWN.map(([k,id,date,via],i) => ({ img: ASSETS[k].img, name: ASSETS[k].name, id, date, via, color: via.startsWith('Mua') ? '#e0b04a' : via.startsWith('Miễn') ? '#5fae7a' : '#cfd0d4', view: () => this.setState({ cert: i }) })),
      cert, closeCert: () => this.setState({ cert: null }),
      myPlan: { name: P.name, desc: P.quota + ' lượt tải/tháng, ' + P.types.join(', ').replace('3D','mô hình 3D') + ', ' + P.users + ' người dùng. Gia hạn ' + (S.cancelled ? 'đã tắt' : 'tự động ngày 01/01/2027'), price: fmtVnd(P.m) + '/tháng', used: 12, quota: P.quota, pct: Math.round(12 / P.quota * 100) + '%', status: S.cancelled ? 'Dừng sau 31/12/2026' : 'Đang hoạt động', color: S.cancelled ? '#f2c45a' : '#5fae7a' },
      planOpts: PLANS.map(p => ({ name: p.name, desc: p.m ? p.quota + ' lượt/tháng' : 'Theo hợp đồng', price: p.m ? fmtVnd(p.m) + '/tháng' : 'Liên hệ', cur: p.id === S.plan, bd: p.id === S.plan ? '#f2b632' : '#24262b', cta: p.id === S.plan ? 'Gói hiện tại' : p.m ? (p.m > P.m ? 'Nâng cấp' : 'Hạ xuống gói này') : 'Liên hệ', pick: () => p.m ? this.setState({ plan: p.id }) : (location.href = 've-chung-toi.html#lien-he') })),
      active: !S.cancelled, cancelled: S.cancelled, cancel: () => this.setState({ cancelled: true }), resume: () => this.setState({ cancelled: false }),
      dls: [[0,'GLB, 248 MB','05/12/2026 09:12','Gói Pro'],[0,'STL, 96 MB','05/12/2026 09:14','Gói Pro (tải lại, không trừ lượt)'],[9,'AI, 8 MB','16/11/2026 14:02','Mua lẻ'],[10,'SVG, 5 MB','03/10/2026 10:40','Gói Pro'],[4,'TIFF, 95 MB','21/09/2026 16:30','Miễn phí']].map(([k,file,date,lic]) => ({ name: ASSETS[k].name, file, date, lic })),
      orders: [['DH-IPH-2026-1201','Gói Pro tháng 12','01/12/2026',499000],['DH-IPH-2026-1115','Mua lẻ: Hoa văn mặt trời 14 cánh','15/11/2026',200000],['DH-IPH-2026-1101','Gói Pro tháng 11','01/11/2026',499000]].map(([id,items,date,v]) => ({ id, items, date, total: fmtVnd(v) })),
      mine: [
        ['a-chim-muong.jpg','Chim, thú trên mặt trống – ảnh cận','IPH-IMG-000214','Đã xuất bản','#5fae7a',412,'Miễn phí'],
        ['a-nguoi-long-chim.jpg','Người hóa trang lông chim – ảnh cận','IPH-IMG-000220','Đã xuất bản','#5fae7a',38,fmtVnd(5700000)],
        ['a-trung-bay.jpg','Không gian trưng bày chuyên đề','IPH-IMG-000501','Đã xuất bản','#5fae7a',9,fmtVnd(810000)],
        ['a-mat-trong.jpg','Hoa văn trống Cổ Loa – ảnh 8K','IPH-SUB-0388','Đang thẩm định','#f2b632',0,'—']
      ].map(([img,name,code,status,color,sold,rev]) => ({ img: IMG + img, name, code, status, color, sold, rev })),
      total: fmtVnd(14260000),
      bars: [['T6',1.2],['T7',1.9],['T8',2.1],['T9',2.6],['T10',3.0],['T11',3.46]].map(([m,v],k) => ({ m, v: String(v).replace('.', ',') + 'tr', full: v + ' triệu đồng', h: Math.round(v / 3.6 * 100) + '%', bg: k === 5 ? '#f2b632' : '#5a4a24' })),
      saved: [ASSETS[12], ASSETS[11], ASSETS[2]],
      notReported: !S.reported, reported: S.reported, report: e => { if (e && e.preventDefault) e.preventDefault(); this.setState({ reported: true }); }
    };
  }
}
