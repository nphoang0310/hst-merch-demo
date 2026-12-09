/*@LIB*/
const GROUPS = [
  ['gioi-thieu','Giới thiệu','Sứ mệnh, giá trị, số liệu','◎','IP Hub số hóa di sản, bán dữ liệu minh bạch và trả giá trị về cho đơn vị giữ di sản.'],
  ['he-sinh-thai','Hệ sinh thái','Dòng chảy giá trị, chia doanh thu','↻','Từ hiện vật gốc tới sản phẩm trên kệ, và cách doanh thu được chia lại.'],
  ['doi-tac','Đối tác','Đơn vị cung cấp dữ liệu','◇','Bảo tàng, di tích, làng nghề và studio đang cung cấp dữ liệu cho IP Hub.'],
  ['lien-he','Liên hệ & hỗ trợ','Kênh liên lạc, gửi yêu cầu','✉','Chọn đúng chủ đề để yêu cầu tới thẳng bộ phận phụ trách.'],
  ['phap-ly','Thông tin pháp lý','Pháp nhân, điều khoản, chính sách','§','Thông tin doanh nghiệp vận hành và các văn bản áp dụng khi dùng IP Hub.']
];
const P = [
  ['BT','Bảo tàng Lịch sử Quốc gia','Bảo tàng','Cung cấp hiện vật gốc, thẩm định chuyên môn bộ Di sản Đông Sơn.','2025'],
  ['VM','Văn Miếu – Quốc Tử Giám','Di tích','Cung cấp tư liệu kiến trúc bộ Thăng Long.','2026'],
  ['ĐB','Xưởng đúc đồng Đại Bái','Làng nghề','Quay tư liệu quy trình đúc, sản xuất merch đồng.','2026'],
  ['ĐH','Nghệ nhân làng tranh','Làng nghề','Bản khắc và tranh dân gian số hóa.','2026'],
  ['ST','[Tên studio]','Studio sáng tạo','Số hóa 3D, minh họa số và vector hoa văn.','2025'],
  ['HST','HST','Đơn vị vận hành','Vận hành nền tảng, xác lập quyền, phân phối và chi trả.','2025']
];
class Component extends DCLogic {
  constructor(p){ super(p); this.state = { grp: this.fromHash(), kind: 'Tất cả', topic: 0, sent: false }; }
  fromHash(){ const h = location.hash.slice(1); return GROUPS.some(g => g[0] === h) ? h : 'gioi-thieu'; }
  componentDidMount(){ window.addEventListener('hashchange', () => this.setState({ grp: this.fromHash() })); }
  renderVals(){
    const S = this.state, G = GROUPS.find(g => g[0] === S.grp);
    const pick = id => e => { if (e) e.preventDefault(); history.replaceState(null, '', '#' + id); this.setState({ grp: id }); window.scrollTo({ top: 0 }); };
    const count = n => n === 'Nghệ nhân làng tranh' ? 1 : ASSETS.filter(a => a.provider === n).length;
    const topics = [['Hỗ trợ khách hàng','Nội dung','Câu hỏi về gói thuê bao, đơn hàng, tải file…'],['Doanh nghiệp / API','Nhu cầu','Số lượng file, số người dùng, nhu cầu API…'],['Hợp tác số hóa','Đơn vị và hiện vật','Tên đơn vị, số lượng hiện vật, loại dữ liệu mong muốn…'],['Báo cáo vi phạm','Mô tả vi phạm','Link sản phẩm vi phạm, mã tài nguyên liên quan…']];
    const kinds = ['Tất cả','Bảo tàng','Di tích','Làng nghề','Studio sáng tạo'];
    return {
      cur: { id: G[0], t: G[1], lead: G[4] },
      g: { gioi: S.grp === 'gioi-thieu', eco: S.grp === 'he-sinh-thai', doitac: S.grp === 'doi-tac', lienhe: S.grp === 'lien-he', phaply: S.grp === 'phap-ly' },
      groups: GROUPS.map(([id,t,d,ic]) => { const on = id === S.grp; return { href: '#' + id, t, d, ic, on, select: pick(id), bd: on ? '#8a6a2a' : '#24262b', bg: on ? 'linear-gradient(90deg, #2a2213, #16171a)' : '', icBg: on ? '#f2b632' : '#2a2d33', icFg: on ? '#111' : '#cfd0d4', color: on ? '#fff' : '#d8d9dd' }; }),
      pillars: [['◈','Xác thực','Mỗi file liên kết hiện vật gốc, được hội đồng chuyên môn thẩm định trước khi xuất bản.'],['§','Mua đơn giản','Mua lẻ từng file hoặc dùng gói thuê bao, cùng một quyền sử dụng, có chứng nhận tra cứu công khai.'],['↻','Chia sẻ giá trị','60% doanh thu quay về bảo tàng, di tích, làng nghề giữ di sản.']].map(([ic,t,d]) => ({ ic, t, d })),
      stats: [[ASSETS.length,'tài nguyên trong bản demo'],[COLLS.length,'bộ dữ liệu theo chủ đề'],[P.length,'đơn vị cung cấp'],[fmtK(ASSETS.reduce((t,a) => t + a.dl, 0)),'lượt tải']].map(([n,l]) => ({ n, l })),
      flow: [['BT','Bảo tàng','Giữ hiện vật, thẩm định'],['ST','Số hóa','Quét 3D, chụp, vẽ vector'],['IP','IP Hub','Bán lẻ và thuê bao'],['TM','Người dùng','Designer, doanh nghiệp'],['SX','Sản xuất','Làng nghề, xưởng in, đúc']].map(([ic,t,d],k) => ({ ic, t, d, arrow: k < 4 ? 'visible' : 'hidden' })),
      share: [['60%','Đơn vị giữ di sản','Bảo tàng, di tích, làng nghề','#f2b632','#111'],['25%','Đơn vị số hóa','Studio, nhiếp ảnh gia, người đóng góp','#c98a2a','#111'],['15%','HIA vận hành','Hạ tầng, pháp lý, thẩm định','#5a4a24','#fff']].map(([n,t,d,bg,fg]) => ({ n, t, d, bg, fg, w: n })),
      kinds: kinds.map(name => ({ name, n: name === 'Tất cả' ? P.length : P.filter(p => p[2] === name).length, on: S.kind === name, select: () => this.setState({ kind: name }) })),
      partners: P.filter(p => S.kind === 'Tất cả' || p[2] === S.kind).map(([ini,name,kind,role,since]) => ({ ini, name, kind, role, since, n: count(name) })),
      toPartnerForm: () => { history.replaceState(null, '', '#lien-he'); this.setState({ grp: 'lien-he', topic: 2, sent: false }); },
      channels: [['✉','Email','iphub@[tên miền]','Phản hồi trong 1 ngày làm việc'],['☎','Hotline','[Số hotline]','8:00–17:30, thứ Hai đến thứ Sáu'],['⌖','Văn phòng','[Địa chỉ văn phòng], Hà Nội','Hẹn trước qua email']].map(([ic,t,v,d]) => ({ ic, t, v, d })),
      topics: topics.map(([name],k) => ({ name, on: S.topic === k, select: () => this.setState({ topic: k }) })),
      msgLbl: topics[S.topic][1], msgPh: topics[S.topic][2], topicName: topics[S.topic][0],
      notSent: !S.sent, sent: S.sent, send: e => { if (e && e.preventDefault) e.preventDefault(); this.setState({ sent: true }); },
      legal: [['Thương hiệu','HIA Heritage Innovation Alliance'],['Đơn vị vận hành','Công ty [Tên pháp nhân]'],['Mã số thuế','[Mã số thuế]'],['Địa chỉ','[Địa chỉ đăng ký kinh doanh]'],['Người đại diện','[Họ tên], [Chức vụ]'],['Điều khoản áp dụng','Quyền sử dụng chuẩn phiên bản 2.0 (09/12/2026)']].map(([k,v]) => ({ k, v })),
      docs: [['Quyền sử dụng chuẩn','Áp dụng cho file mua lẻ và file tải bằng gói','huong-dan.html#dieu-khoan','Đọc điều khoản'],['Chính sách bảo mật','Cách IP Hub thu thập và dùng dữ liệu cá nhân','#','Đọc chính sách'],['Báo cáo vi phạm','Báo sản phẩm dùng dữ liệu sai quyền','#lien-he','Gửi báo cáo']].map(([t,d,href,cta]) => ({ t, d, href, cta }))
    };
  }
}
