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
      ['a-trong-dong-3d.jpg','62% center','Trống đồng mạ vàng','Kho dữ liệu IP di sản văn hóa','Khai thác di sản –','Kiến tạo giá trị mới','Mô hình 3D, vector, hình ảnh, video và tư liệu số hóa từ hiện vật gốc. Mua lẻ từng file hoặc dùng gói thuê bao.','Khám phá ngay'],
      ['v-mat-troi.svg','center','Hoa văn mặt trời 14 cánh','Đồ họa vector','Hoa văn Đông Sơn','sẵn sàng in ấn','Vector AI, EPS, SVG chỉnh màu được, có bản họa tiết lặp liền cho in vải và bao bì.','Tìm vector'],
      ['a-khue-van-cac.jpg','60% center','Khuê Văn Các và hoa sen','Bộ dữ liệu mới','Thăng Long','trên từng điểm ảnh','Minh họa số kiến trúc và biểu tượng kinh thành, bản PSD tách lớp cho designer.','Xem bộ dữ liệu'],
      ['a-trong-can-canh.jpg','center','Cận cảnh thân trống đồng','Video 4K','Làng nghề đúc đồng','qua ống kính','Tư liệu quy trình đúc đồng truyền thống, dùng cho phim tài liệu, triển lãm, quảng cáo.','Xem video'],
      ['a-chim-muong.jpg','center','Hoa văn chim thú trên mặt trống','Tài nguyên miễn phí','Bắt đầu với','dữ liệu CC BY','Ảnh và tư liệu mở cho học tập, nghiên cứu, chỉ cần ghi nguồn theo hướng dẫn.','Tải miễn phí']
    ];
    const s = SL[S.i];
    const types = [['Tất cả','◎'],['3D','⬢'],['Hình ảnh','▣'],['Vector','✦'],['Video','▶']];
    const label = { '3D': 'Mô hình 3D', 'Vector': 'Đồ họa Vector' };
    const heat = a => a.dl / Math.max(7, (Date.parse('2026-12-09') - Date.parse(a.added)) / 864e5);
    const best = ASSETS.filter(a => S.tab === 'Tất cả' || a.type === S.tab).slice().sort((a,b) => heat(b) - heat(a)).slice(0, 6);
    const n = COLLS.length;
    const go = k => this.setState({ flow: ((k % n) + n) % n });
    const flow = COLLS.map((c,k) => { let d = k - S.flow; if (d > n/2) d -= n; if (d < -n/2) d += n; const ad = Math.abs(d);
      return { name: c.name, img: c.img, era: c.era.split(',')[0], count: ASSETS.filter(a => a.coll === c.id).length, on: d === 0,
        label: d === 0 ? 'Mở bộ ' + c.name : 'Lật tới bộ ' + c.name,
        x: d * 250, tz: -ad * 120, rot: d === 0 ? 0 : d < 0 ? 38 : -38, z: 10 - ad, op: ad > 2 ? 0 : 1,
        shade: ad === 0 ? 0 : .35 + ad * .12, sheenDir: d < 0 ? '270deg' : '90deg',
        bd: d === 0 ? '#8a6a2a' : '#2a2d33',
        sh: d === 0 ? '0 30px 60px -20px rgba(0,0,0,.85), 0 0 0 1px rgba(242,182,50,.15)' : '0 20px 40px -20px rgba(0,0,0,.7)',
        select: () => { if (this.moved) return; d === 0 ? (location.href = 'bo-du-lieu.html?bo=' + c.id) : go(k); } }; });
    const providers = new Set(ASSETS.map(a => a.provider));
    const B = '../assets/img/';
    const tiers = Object.values(TIERS).map((t,k) => ({ id: t.id, no: t.no, name: t.name, desc: t.desc, color: t.color, arrow: k > 0, href: 'kho-du-lieu.html?dang=' + t.q,
      n: ASSETS.filter(a => a.tier === t.id).length,
      img: IMG + (k ? 'v-mat-troi.svg' : 'a-mat-trong.jpg'), alt: k ? 'Vector hoa văn mặt trời 14 cánh ' : 'Ảnh 8K mặt trống Đông Sơn ',
      ex: k ? 'Ví dụ: vector mặt trời 14 cánh, trống thu nhỏ bản in 3D' : 'Ví dụ: quét 3D trống Ngọc Lũ, ảnh 8K mặt trống, bản đo vẽ' }));
    return {
      tiers,
      slide: [{ img: IMG + s[0], pos: s[1], alt: s[2], eyebrow: s[3], title: s[4], title2: s[5], desc: s[6], cta: s[7] }],
      dots: SL.map((x,k) => ({ label: 'Slide ' + (k+1), on: k === S.i, w: k === S.i ? '28px' : '8px', bg: k === S.i ? '#f2b632' : '#4a4d55', go: () => this.setState({ i: k }) })),
      prev: () => this.setState({ i: (S.i + 4) % 5 }), next: () => this.setState({ i: (S.i + 1) % 5 }),
      pause: () => { if (!S.hover) this.setState({ hover: true }); }, resume: () => { if (S.hover) this.setState({ hover: false }); },
      go: e => { if (e && e.preventDefault) e.preventDefault(); location.href = 'kho-du-lieu.html'; },
      stats: [[ASSETS.length, 'tài nguyên trong bản demo'], [COLLS.length, 'bộ dữ liệu theo chủ đề'], [providers.size, 'đơn vị cung cấp dữ liệu'], [fmtK(ASSETS.reduce((t,a) => t + a.dl, 0)), 'lượt tải']].map(([n,l]) => ({ n, l })),
      tabs: types.map(([id,icon]) => ({ name: label[id] || id, icon, on: S.tab === id, select: () => this.setState({ tab: id }) })),
      best,
      flow, flowName: COLLS[S.flow].name,
      flowPrev: () => go(S.flow - 1), flowNext: () => go(S.flow + 1),
      flowDots: COLLS.map((c,k) => ({ label: c.name, on: k === S.flow, w: k === S.flow ? '28px' : '8px', bg: k === S.flow ? '#f2b632' : '#5a5d66', go: () => go(k) })),
      dStart: e => { if (e.button > 0) return; this.x0 = e.clientX; this.moved = false; this.fl = e.currentTarget; this.fl.classList.add('dragging'); },
      dMove: e => { if (this.x0 == null) return; const dx = e.clientX - this.x0; if (Math.abs(dx) > 8) this.moved = true; this.fl.style.setProperty('--d', Math.max(-400, Math.min(400, dx))); },
      dEnd: e => { if (this.x0 == null) return; const dx = e.clientX - this.x0; this.x0 = null; this.fl.classList.remove('dragging'); this.fl.style.setProperty('--d', 0);
        const steps = Math.abs(dx) > 60 ? Math.max(1, Math.round(Math.abs(dx) / 250)) * (dx < 0 ? 1 : -1) : 0;
        if (steps) go(S.flow + steps); setTimeout(() => { this.moved = false; }, 0); },
      wheel: e => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 15) return; e.preventDefault(); const t = Date.now(); if (t - (this.wt || 0) < 450) return; this.wt = t; go(S.flow + (e.deltaX > 0 ? 1 : -1)); },
      key: e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(S.flow + 1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); go(S.flow - 1); } else if (e.key === 'Enter') location.href = 'bo-du-lieu.html?bo=' + COLLS[S.flow].id; },
      showcase: [
        ['sp-moc-khoa.jpg','Móc khóa Trống Đồng','Trống đồng thu nhỏ – bản in 3D','HIA Store, gói Pro'],
        ['sp-khuyen-tai.jpg','Khuyên tai Trống Đồng','Hoa văn mặt trời 14 cánh','HIA Store, gói Pro'],
        ['sp-khan-lua.jpg','Khăn lụa hoa văn Lạc Việt','Chim Lạc – dải hoa văn','HIA Store, gói Pro'],
        ['sp-tui-vai.jpg','Túi vải thời Đông Sơn','Chim Lạc – dải hoa văn','[Tên studio], mua lẻ']
      ].map(([img,name,asset,maker]) => ({ img: B + img, name, asset, maker })),
      eco: [['BT','Bảo tàng','Cung cấp hiện vật, thẩm định'],['ST','Cộng đồng sáng tạo','Số hóa, thiết kế, đóng góp'],['TM','Thương mại','Doanh nghiệp mua license'],['SX','Sản xuất','Làng nghề, xưởng in, đúc']].map(([ic,t,d]) => ({ ic, t, d })),
      partners: [['BT','Bảo tàng Lịch sử Quốc gia'],['VM','Văn Miếu – Quốc Tử Giám'],['ĐB','Xưởng đúc đồng Đại Bái'],['ĐH','Làng tranh Đông Hồ'],['ST','[Tên studio]']].map(([ini,name]) => ({ ini, name })),
      steps: [
        ['⌕','Tìm kiếm & Khám phá','Lọc theo loại tài nguyên, thời kỳ, chất liệu, giá. Xem trước 3D và ảnh có watermark.','kho-du-lieu.html','Vào kho'],
        ['◈','Mua lẻ hoặc dùng gói','Mua từng file khi cần ít, hoặc đăng ký gói thuê bao để tải nhiều file mỗi tháng.','huong-dan.html#cach-mua','So sánh hai cách'],
        ['⇩','Tải về & Sử dụng','Tải file gốc kèm chứng nhận quyền sử dụng PDF. Ghi nguồn theo hướng dẫn.','tai-khoan.html','Thư viện của tôi'],
        ['⇪','Đóng góp dữ liệu','Tải dữ liệu đã sáng tạo lên kho, chờ thẩm định và thương mại hóa.','dong-gop.html','Trở thành người đóng góp']
      ].map(([ic,t,d,href,link],k) => ({ ic, t, d, href, link, no: '0' + (k+1) }))
    };
  }
}
