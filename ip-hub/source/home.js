/*@LIB*/
class Component extends DCLogic {
  constructor(p){ super(p); this.state = { i: 0, hover: false, tab: 'Tất cả', flow: 2 }; }
  componentDidMount(){
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.timer = setInterval(() => { if (!this.state.hover) this.setState({ i: (this.state.i + 1) % 5 }); }, 6000);
  }
  componentWillUnmount(){ clearInterval(this.timer); }
  renderVals(){
    const S = this.state;
    const SL = [
      ['a-trong-dong-3d.jpg','62% center','Trống đồng mạ vàng','Kho dữ liệu IP di sản văn hóa','Khai thác di sản –','Kiến tạo giá trị mới','Mô hình 3D, vector, hình ảnh, video và tư liệu số hóa từ hiện vật gốc, có giấy phép thương mại rõ ràng.','Khám phá ngay'],
      ['v-mat-troi.svg','center','Hoa văn mặt trời 14 cánh','Đồ họa vector','Hoa văn Đông Sơn','sẵn sàng in ấn','Vector AI, EPS, SVG chỉnh màu được, có bản họa tiết lặp liền cho in vải và bao bì.','Tìm vector'],
      ['a-khue-van-cac.jpg','60% center','Khuê Văn Các và hoa sen','Bộ dữ liệu mới','Thăng Long','trên từng điểm ảnh','Minh họa số kiến trúc và biểu tượng kinh thành, bản PSD tách lớp cho designer.','Xem bộ dữ liệu'],
      ['a-trong-can-canh.jpg','center','Cận cảnh thân trống đồng','Video 4K','Làng nghề đúc đồng','qua ống kính','Tư liệu quy trình đúc đồng truyền thống, dùng cho phim tài liệu, triển lãm, quảng cáo.','Xem video'],
      ['a-chim-muong.jpg','center','Hoa văn chim thú trên mặt trống','Tài nguyên miễn phí','Bắt đầu với','dữ liệu CC BY','Ảnh và tư liệu mở cho học tập, nghiên cứu, chỉ cần ghi nguồn theo hướng dẫn.','Tải miễn phí']
    ];
    const s = SL[S.i];
    const types = [['Tất cả','◎'],['3D','⬢'],['Hình ảnh','▣'],['Vector','✦'],['Video','▶']];
    const label = { '3D': 'Mô hình 3D', 'Vector': 'Đồ họa Vector' };
    const best = ASSETS.filter(a => S.tab === 'Tất cả' || a.type === S.tab).slice().sort((a,b) => b.dl - a.dl).slice(0, 6);
    const n = COLLS.length;
    const flow = COLLS.map((c,k) => { let d = k - S.flow; if (d > n/2) d -= n; if (d < -n/2) d += n; const ad = Math.abs(d);
      return { name: c.name, img: c.img, era: c.era.split(',')[0], count: ASSETS.filter(a => a.coll === c.id).length, x: d * 230, scale: ad === 0 ? 1.08 : ad === 1 ? .86 : .7, rot: d === 0 ? 0 : d < 0 ? 18 : -18, z: 10 - ad, op: ad > 2 ? 0 : 1 - ad * .12, select: () => this.setState({ flow: k }) }; });
    const providers = new Set(ASSETS.map(a => a.provider));
    const B = '../assets/img/';
    return {
      slide: [{ img: IMG + s[0], pos: s[1], alt: s[2], eyebrow: s[3], title: s[4], title2: s[5], desc: s[6], cta: s[7] }],
      dots: SL.map((x,k) => ({ label: 'Slide ' + (k+1), on: k === S.i, w: k === S.i ? '28px' : '8px', bg: k === S.i ? '#f2b632' : '#4a4d55', go: () => this.setState({ i: k }) })),
      prev: () => this.setState({ i: (S.i + 4) % 5 }), next: () => this.setState({ i: (S.i + 1) % 5 }),
      pause: () => { if (!S.hover) this.setState({ hover: true }); }, resume: () => { if (S.hover) this.setState({ hover: false }); },
      go: e => { if (e && e.preventDefault) e.preventDefault(); location.href = 'kho-du-lieu.html'; },
      stats: [[ASSETS.length, 'tài nguyên trong bản demo'], [COLLS.length, 'bộ dữ liệu theo chủ đề'], [providers.size, 'đơn vị cung cấp dữ liệu'], [fmtK(ASSETS.reduce((t,a) => t + a.dl, 0)), 'lượt tải']].map(([n,l]) => ({ n, l })),
      tabs: types.map(([id,icon]) => ({ name: label[id] || id, icon, on: S.tab === id, select: () => this.setState({ tab: id }) })),
      best,
      flow, flowName: COLLS[S.flow].name,
      flowPrev: () => this.setState({ flow: (S.flow + n - 1) % n }), flowNext: () => this.setState({ flow: (S.flow + 1) % n }),
      showcase: [
        ['sp-moc-khoa.jpg','Móc khóa Trống Đồng','Trống đồng thu nhỏ – bản in 3D','HST Store · Thương mại mở rộng'],
        ['sp-khuyen-tai.jpg','Khuyên tai Trống Đồng','Hoa văn mặt trời 14 cánh','HST Store · Thương mại mở rộng'],
        ['sp-khan-lua.jpg','Khăn lụa hoa văn Lạc Việt','Chim Lạc – dải hoa văn','HST Store · Thương mại mở rộng'],
        ['sp-tui-vai.jpg','Túi vải thời Đông Sơn','Chim Lạc – dải hoa văn','[Tên studio] · Thương mại tiêu chuẩn']
      ].map(([img,name,asset,maker]) => ({ img: B + img, name, asset, maker })),
      eco: [['BT','Bảo tàng','Cung cấp hiện vật, thẩm định'],['ST','Cộng đồng sáng tạo','Số hóa, thiết kế, đóng góp'],['TM','Thương mại','Doanh nghiệp mua license'],['SX','Sản xuất','Làng nghề, xưởng in, đúc']].map(([ic,t,d]) => ({ ic, t, d })),
      partners: [['BT','Bảo tàng Lịch sử Quốc gia'],['VM','Văn Miếu – Quốc Tử Giám'],['ĐB','Xưởng đúc đồng Đại Bái'],['ĐH','Làng tranh Đông Hồ'],['ST','[Tên studio]']].map(([ini,name]) => ({ ini, name })),
      steps: [
        ['⌕','Tìm kiếm & Khám phá','Lọc theo loại tài nguyên, thời kỳ, chất liệu, giấy phép. Xem trước 3D và ảnh có watermark.','kho-du-lieu.html','Vào kho'],
        ['◈','Lựa chọn & Mua','Chọn loại giấy phép phù hợp mục đích, mua lẻ hoặc dùng gói thuê bao.','huong-dan.html#giay-phep','So sánh giấy phép'],
        ['⇩','Tải về & Sử dụng','Tải file gốc kèm chứng nhận giấy phép PDF. Ghi nguồn theo hướng dẫn.','tai-khoan.html','Thư viện của tôi'],
        ['⇪','Đóng góp dữ liệu','Tải dữ liệu đã sáng tạo lên kho, chờ thẩm định và thương mại hóa.','dong-gop.html','Trở thành người đóng góp']
      ].map(([ic,t,d,href,link],k) => ({ ic, t, d, href, link, no: '0' + (k+1) }))
    };
  }
}
