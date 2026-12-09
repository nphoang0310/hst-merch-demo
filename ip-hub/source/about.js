/*@LIB*/
class Component extends DCLogic {
  constructor(p){ super(p); this.state = { kind: 'Tất cả', topic: 0, sent: false }; }
  renderVals(){
    const S = this.state;
    const P = [
      ['BT','Bảo tàng Lịch sử Quốc gia','Bảo tàng','Cung cấp hiện vật gốc, thẩm định chuyên môn bộ Di sản Đông Sơn.','2025'],
      ['VM','Văn Miếu – Quốc Tử Giám','Di tích','Cung cấp tư liệu kiến trúc bộ Thăng Long.','2026'],
      ['ĐB','Xưởng đúc đồng Đại Bái','Làng nghề','Quay tư liệu quy trình đúc, sản xuất merch đồng.','2026'],
      ['ĐH','Nghệ nhân làng tranh','Làng nghề','Bản khắc và tranh dân gian số hóa.','2026'],
      ['ST','[Tên studio]','Studio sáng tạo','Số hóa 3D, minh họa số và vector hoa văn.','2025'],
      ['HST','HST','Đơn vị vận hành','Vận hành nền tảng, xác lập quyền, phân phối và chi trả.','2025']
    ];
    const count = n => ASSETS.filter(a => a.provider === n).length;
    const topics = [['Hỗ trợ khách hàng','Nội dung','Câu hỏi về gói thuê bao, đơn hàng, tải file…'],['Doanh nghiệp / API','Nhu cầu','Số lượng tài nguyên, số người dùng, nhu cầu API…'],['Hợp tác số hóa','Đơn vị và hiện vật','Đơn vị, số lượng hiện vật, loại dữ liệu mong muốn…'],['Báo cáo vi phạm','Mô tả vi phạm','Đường dẫn sản phẩm vi phạm, mã tài nguyên liên quan…']];
    return {
      pillars: [['◈','Xác thực','Mỗi tài nguyên liên kết hiện vật gốc, được hội đồng chuyên môn thẩm định trước khi xuất bản.'],['§','Mua đơn giản','Mua lẻ từng file hoặc dùng gói thuê bao, cùng một quyền sử dụng, có chứng nhận tra cứu công khai.'],['↻','Chia sẻ giá trị','Phần lớn doanh thu cấp phép quay về bảo tàng, nghệ nhân và người số hóa.']].map(([ic,t,d]) => ({ ic, t, d })),
      flow: [['BT','Bảo tàng','Giữ hiện vật, thẩm định'],['ST','Số hóa','Quét 3D, chụp, vẽ vector'],['IP','IP Hub','Bán lẻ và thuê bao'],['TM','Thương mại','Doanh nghiệp, nhà sáng tạo'],['SX','Sản xuất','Làng nghề, xưởng in, đúc']].map(([ic,t,d],k) => ({ ic, t, d, arrow: k < 4 ? 'visible' : 'hidden' })),
      kinds: ['Tất cả','Bảo tàng','Làng nghề','Studio sáng tạo'].map(name => ({ name, on: S.kind === name, select: () => this.setState({ kind: name }) })),
      partners: P.filter(p => S.kind === 'Tất cả' || p[2] === S.kind).map(([ini,name,kind,role,since]) => ({ ini, name, kind, role, since, n: name === 'Nghệ nhân làng tranh' ? 1 : count(name) })),
      topics: topics.map(([name],k) => ({ name, on: S.topic === k, select: () => this.setState({ topic: k }) })),
      msgLbl: topics[S.topic][1], msgPh: topics[S.topic][2], topicName: topics[S.topic][0],
      notSent: !S.sent, sent: S.sent, send: e => { if (e && e.preventDefault) e.preventDefault(); this.setState({ sent: true }); }
    };
  }
}
