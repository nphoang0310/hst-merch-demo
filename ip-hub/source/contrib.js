/*@LIB*/
class Component extends DCLogic {
  constructor(p){ super(p); this.state = { step: 0, role: 1, files: 0, lic: { personal: true, standard: true, extended: false, exclusive: false }, agree: false }; }
  renderVals(){
    const S = this.state, STEPS = ['Người đóng góp','Tải file','Thông tin','Quyền & giá','Thẩm định'];
    const FILES = [['co-loa-mat-trong_8k.tif','412 MB'],['co-loa-mat-trong_preview.jpg','6 MB']];
    const blocked = (S.step === 1 && !S.files) || (S.step === 3 && !S.agree);
    return {
      perks: [['60%','doanh thu mỗi lượt bán về người đóng góp'],['5–7 ngày','thời gian thẩm định trung bình'],['Hằng tháng','đối soát và chi trả'],['Bảo hộ','theo dõi và xử lý vi phạm quyền']].map(([n,t]) => ({ n, t })),
      steps: STEPS.map((t,k) => ({ t, no: k + 1, bar: k <= S.step ? '#f2b632' : '#2a2d33', color: k === S.step ? '#fff' : '#7d8088' })),
      st: { s0: S.step === 0, s1: S.step === 1, s2: S.step === 2, s3: S.step === 3, s4: S.step === 4 },
      roles: [['Cá nhân sáng tạo','Nhiếp ảnh gia, họa sĩ, nhà nghiên cứu'],['Studio / doanh nghiệp','Đơn vị số hóa, studio 3D'],['Bảo tàng / đơn vị giữ hiện vật','Cung cấp dữ liệu gốc, thẩm định']].map(([t,d],k) => ({ t, d, on: S.role === k, bd: S.role === k ? '#f2b632' : '#2a2d33', bg: S.role === k ? '#1f1a0f' : '#0d0e10', select: () => this.setState({ role: k }) })),
      addFile: () => this.setState({ files: Math.min(2, S.files + 1) }),
      files: FILES.slice(0, S.files).map(([name,size],k) => ({ name, size, pct: '100%', status: k === 0 ? '✓ Đạt chuẩn 8K' : '✓ Đã tải', color: '#5fae7a' })),
      licOpts: LICENSES.map(l => ({ name: l.name, on: !!S.lic[l.id], tick: S.lic[l.id] ? '✓' : '+', toggle: () => this.setState({ lic: Object.assign({}, S.lic, { [l.id]: !S.lic[l.id] }) }) })),
      agree: S.agree, toggleAgree: e => this.setState({ agree: e.target.checked }),
      review: [['Đã gửi','Nhận hồ sơ','09/12/2026','#5fae7a'],['Đang xử lý','Kiểm tra kỹ thuật','Dự kiến 10/12','#f2b632'],['Chờ','Thẩm định chuyên môn','Hội đồng HST','#7d8088'],['Chờ','Xác minh quyền','Pháp chế','#7d8088'],['Chờ','Xuất bản','Gán mã IPH','#7d8088']].map(([s,t,d,color]) => ({ s, t, d, color, bd: color === '#f2b632' ? '#5a4a24' : '#24262b' })),
      back: () => this.setState({ step: Math.max(0, S.step - 1) }), noBack: S.step === 0 || S.step === 4,
      next: () => this.setState({ step: S.step + 1 }), nextTxt: S.step === 3 ? 'Gửi thẩm định' : 'Tiếp tục →', blocked,
      notDone: S.step < 4, done: S.step === 4, restart: () => this.setState({ step: 0, files: 0, agree: false }),
      mine: [
        ['a-chim-muong.jpg','Chim, thú trên mặt trống – ảnh cận','IPH-IMG-000214','Đã xuất bản','#5fae7a',412,'Miễn phí'],
        ['a-nguoi-long-chim.jpg','Người hóa trang lông chim – ảnh cận','IPH-IMG-000220','Đã xuất bản','#5fae7a',38,fmtVnd(5700000)],
        ['a-trung-bay.jpg','Không gian trưng bày chuyên đề','IPH-IMG-000501','Đã xuất bản','#5fae7a',9,fmtVnd(810000)],
        ['a-mat-trong.jpg','Hoa văn trống Cổ Loa – ảnh 8K','IPH-SUB-0388','Đang thẩm định','#f2b632',0,'—']
      ].map(([img,name,code,status,color,sold,rev]) => ({ img: IMG + img, name, code, status, color, sold, rev })),
      total: fmtVnd(14260000),
      bars: [['T6',1.2],['T7',1.9],['T8',2.1],['T9',2.6],['T10',3.0],['T11',3.46]].map(([m,v],k) => ({ m, v: String(v).replace('.', ',') + 'tr', full: v + ' triệu đồng', h: Math.round(v / 3.6 * 100) + '%', bg: k === 5 ? '#f2b632' : '#5a4a24' })),
      specs: [['3D',['≥ 500k đa giác, lưới kín','Texture PBR ≥ 4K','GLB + OBJ/STL']],['Hình ảnh',['≥ 6.000 px cạnh dài','TIFF 16-bit, profile màu','Không watermark']],['Vector',['AI/EPS + SVG','Nét đã outline','Đặt tên layer']],['Video',['≥ 4K, 25 fps','Không nhạc có bản quyền','MP4/ProRes']],['Tư liệu',['PDF/A, WAV 48 kHz','Có nguồn trích dẫn','Không chứa dữ liệu cá nhân']]].map(([t,items]) => ({ t, items, bg: TYPE_BG[t], fg: t === '3D' ? '#111' : '#fff' }))
    };
  }
}
