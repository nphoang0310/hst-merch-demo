/*@LIB*/
const TABS = [['overview','Tổng quan',''],['licenses','Giấy phép của tôi','3'],['downloads','Lịch sử tải','5'],['orders','Đơn hàng','3'],['saved','Đã lưu','3'],['report','Báo cáo sử dụng',''],['profile','Hồ sơ & KYC','']];
class Component extends DCLogic {
  constructor(p){ super(p); const h = location.hash.slice(1); this.state = { tab: h === 'bao-cao' ? 'report' : TABS.some(t => t[0] === h) ? h : 'overview', cert: null, reported: false }; }
  renderVals(){
    const S = this.state;
    const LICS = [
      [0,'LIC-2026-00731','Thương mại mở rộng','02/12/2026','Vĩnh viễn · 100.000 bản · Toàn cầu'],
      [9,'LIC-2026-00688','Thương mại tiêu chuẩn','15/11/2026','24 tháng · 5.000 bản · Việt Nam'],
      [10,'LIC-2026-00512','Cá nhân','03/10/2026','Vĩnh viễn · phi thương mại']
    ];
    const t = {}; TABS.forEach(([id]) => t[id] = S.tab === id);
    let cert = null;
    if (S.cert != null) { const [k,id,type,date,term] = LICS[S.cert], a = ASSETS[k];
      cert = { id, rows: [['Mã giấy phép',id],['Tài nguyên',a.name + ' (' + a.code + ')'],['Bên được cấp phép','[Tên doanh nghiệp] · MST [MST]'],['Loại giấy phép',type],['Phạm vi',term],['Ngày cấp',date],['Chủ sở hữu quyền',a.provider],['Dòng ghi nguồn','© ' + a.provider + ' / HST IP Hub – ' + a.code],['Điều khoản áp dụng','Điều khoản cấp phép chuẩn phiên bản 1.2 (01/12/2026)'],['Đơn hàng','DH-IPH-2026-1207']].map(([k2,v]) => ({ k: k2, v })) }; }
    return {
      menu: TABS.map(([id,name,n]) => ({ name, n, on: S.tab === id, bg: S.tab === id ? '#1f1a0f' : 'transparent', color: S.tab === id ? '#f2b632' : '#cfd0d4', select: () => this.setState({ tab: id, cert: null }) })), t,
      kpis: [['Giấy phép đang hiệu lực','3','1 cần gửi mẫu duyệt'],['Lượt tải tháng này','12','28 lượt còn lại'],['Chi tiêu năm 2026',fmtVnd(9850000),'3 đơn hàng'],['Đã lưu','3','tài nguyên']].map(([l,n,s]) => ({ l, n, s })),
      lics: LICS.map(([k,id,type,date,term],i) => ({ img: ASSETS[k].img, name: ASSETS[k].name, id, type, date, term, view: () => this.setState({ cert: i }) })),
      cert, closeCert: () => this.setState({ cert: null }),
      dls: [[0,'GLB · 248 MB','05/12/2026 09:12'],[0,'STL · 96 MB','05/12/2026 09:14'],[9,'AI · 8 MB','16/11/2026 14:02'],[10,'SVG · 5 MB','03/10/2026 10:40'],[4,'TIFF · 95 MB','21/09/2026 16:30']].map(([k,file,date]) => ({ name: ASSETS[k].name, file, date, lic: ASSETS[k].isFree ? ASSETS[k].free : k === 0 ? 'Mở rộng' : k === 9 ? 'Tiêu chuẩn' : 'Cá nhân' })),
      orders: [['DH-IPH-2026-1207','Trống Đồng Ngọc Lũ – Mở rộng','02/12/2026',4500000],['DH-IPH-2026-1102','Hoa văn mặt trời – Tiêu chuẩn; Gói Pro tháng 11','15/11/2026',1099000],['DH-IPH-2026-0930','Bộ “Di sản Đông Sơn” (trọn bộ)','30/09/2026',4251000]].map(([id,items,date,v]) => ({ id, items, date, total: fmtVnd(v) })),
      saved: [ASSETS[12], ASSETS[11], ASSETS[6]],
      notReported: !S.reported, reported: S.reported, report: e => { if (e && e.preventDefault) e.preventDefault(); this.setState({ reported: true }); },
      kyc: [['✓ Giấy chứng nhận đăng ký doanh nghiệp – đã duyệt 28/11/2026','#5fae7a'],['✓ Giấy tờ người đại diện – đã duyệt','#5fae7a'],['✓ Đủ điều kiện mua giấy phép Thương mại mở rộng và Độc quyền','#5fae7a']].map(([t,c]) => ({ t, c }))
    };
  }
}
