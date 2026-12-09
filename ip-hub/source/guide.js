/*@LIB*/
class Component extends DCLogic {
  constructor(p){ super(p); this.state = { yearly: false, open: 0, n: 8, k3d: false }; }
  renderVals(){
    const S = this.state, y = S.yearly;
    const avg = S.k3d ? 450000 : 250000, plan = (S.k3d ? PLANS.slice(1, 2) : PLANS.slice(0, 2)).find(x => S.n <= x.quota) || PLANS[1];
    const buy = S.n * avg, subOk = S.n <= plan.quota, sub = subOk ? plan.m : null;
    const terms = [
      ['1. Áp dụng cho ai','Cho tài khoản đã mua lẻ file hoặc tải file bằng lượt của gói thuê bao. Mỗi lần mua hoặc tải tạo ra một chứng nhận có mã tra cứu riêng.'],
      ['2. Được làm gì'].concat([TERMS.allow.join('. ') + '.']),
      ['3. Không được làm gì'].concat([TERMS.deny.join('. ') + '.']),
      ['4. Ghi nguồn','Sản phẩm phải ghi dòng nguồn đi kèm file ở vị trí hợp lý: bao bì, phần mô tả, credit phim…'],
      ['5. Khi hết thuê bao','File đã tải trong thời gian thuê bao vẫn dùng được vĩnh viễn theo quyền sử dụng này. Chỉ không tải thêm được file mới.'],
      ['6. Vượt 50.000 bản','Mỗi sản phẩm tối đa 50.000 bản. Cần nhiều hơn thì mua lẻ thêm một lần cho cùng file, hạn mức được cộng dồn.'],
      ['7. Xử lý vi phạm','HST có quyền thu hồi chứng nhận khi vi phạm; bên vi phạm ngừng phát hành sản phẩm trong 15 ngày.'],
      ['8. Chia sẻ doanh thu','Tiền mua lẻ và tiền thuê bao (chia theo lượt tải) được chuyển cho đơn vị giữ quyền, đơn vị số hóa và HST theo tỷ lệ công bố trên trang tài nguyên.']
    ];
    const plans = PLANS.map(p => {
      const biz = p.id === 'biz';
      return { name: p.name, who: p.who, hot: p.id === 'pro', bd: p.id === 'pro' ? '#f2b632' : '#24262b', cls: p.id === 'pro' ? 'btn' : 'btn btn-ghost',
        price: biz ? 'Liên hệ' : fmtVnd(y ? p.y : p.m), per: biz ? '' : y ? '/năm' : '/tháng',
        items: biz ? ['Số lượt tải và số người dùng theo hợp đồng','Tất cả loại file, gồm 3D và video','Truy cập API, tải hàng loạt','Hóa đơn tập trung, quản lý tài khoản riêng']
          : [p.quota + ' lượt tải mỗi tháng', 'Loại file: ' + p.types.join(', ').replace('3D','mô hình 3D'), p.users + ' người dùng', 'Lượt chưa dùng không chuyển sang tháng sau'],
        href: biz ? 've-chung-toi.html#lien-he' : 'gio-hang.html?goi=' + p.id, cta: biz ? 'Liên hệ tư vấn' : 'Đăng ký gói ' + p.name };
    });
    return {
      toc: [['#cach-mua','Mua lẻ hoặc thuê bao'],['#goi','Các gói thuê bao'],['#dieu-khoan','Quyền sử dụng chuẩn'],['#hoi-dap','Câu hỏi thường gặp'],['dong-gop.html','Đóng góp dữ liệu']].map(([href,name],k) => ({ href, name, no: '0' + (k+1) })),
      steps: [
        ['Tìm kiếm & Khám phá',['Tìm theo từ khóa hoặc mã IPH','Lọc loại tài nguyên, thời kỳ, chất liệu','Xem trước 3D, ảnh có watermark']],
        ['Mua lẻ hoặc dùng gói',['Mua lẻ: thêm file vào giỏ và thanh toán','Có gói: bấm Tải, trừ 1 lượt','Cả hai cách cùng một quyền sử dụng']],
        ['Tải về & Sử dụng',['Tải file gốc trong Tài khoản','Nhận chứng nhận PDF có mã tra cứu','Ghi nguồn theo dòng credit']],
        ['Đóng góp dữ liệu',['Đăng ký người đóng góp','Tải dữ liệu, khai báo quyền','Hội đồng thẩm định, nhận chia sẻ doanh thu']]
      ].map(([t,items],k) => ({ t, items, no: '0' + (k+1) })),
      ways: [
        ['Mua lẻ từng file','Trả tiền cho đúng file bạn cần, không cần đăng ký gì.',['Giá ghi trên từng file, từ 150.000 đ','Thanh toán một lần, dùng vĩnh viễn','Mua được mọi loại file, kể cả 3D và video','Có hóa đơn VAT cho từng đơn'],'Hợp với người cần vài file mỗi tháng.'],
        ['Gói thuê bao','Trả cố định mỗi tháng hoặc năm, đổi lấy một số lượt tải.',['Mỗi lượt tải = 1 file, không cần thanh toán lại','Gói Cơ bản: ảnh, vector, tư liệu','Gói Pro: thêm mô hình 3D và video','Hủy bất cứ lúc nào, file đã tải vẫn dùng tiếp'],'Hợp với designer, studio dùng đều đặn.']
      ].map(([t,d,items,fit]) => ({ t, d, items, fit })),
      n: S.n, setN: e => this.setState({ n: +e.target.value }),
      kindImg: !S.k3d, kind3d: S.k3d, setImg: () => this.setState({ k3d: false }), set3d: () => this.setState({ k3d: true }),
      calc: [
        { t: 'Mua lẻ', v: fmtVnd(buy), note: S.n + ' file × khoảng ' + fmtVnd(avg), best: subOk && buy < sub },
        { t: 'Gói ' + plan.name, v: subOk ? fmtVnd(sub) : 'Vượt hạn mức', note: subOk ? 'Dùng ' + S.n + '/' + plan.quota + ' lượt' : 'Hơn 40 file: liên hệ gói Doanh nghiệp', best: subOk && sub <= buy }
      ].map(c => Object.assign(c, { bd: c.best ? '#f2b632' : '#24262b', bg: c.best ? '#1f1a0f' : '#0d0e10' })),
      monthly: !y, yearly: y, setM: () => this.setState({ yearly: false }), setY: () => this.setState({ yearly: true }),
      plans,
      terms: terms.map(([t,d],k) => ({ t, d, open: S.open === k, arrow: S.open === k ? '−' : '+', toggle: () => this.setState({ open: S.open === k ? -1 : k }) })),
      faq: [
        ['Mua lẻ và tải bằng gói có khác quyền không?','Không. Cả hai cách đều nhận cùng Quyền sử dụng chuẩn, dùng cho cả mục đích thương mại.'],
        ['Hết thuê bao thì file đã tải có dùng tiếp được không?','Được, vĩnh viễn. Bạn chỉ không tải thêm file mới.'],
        ['Lượt tải chưa dùng có cộng dồn không?','Không. Lượt được làm mới vào ngày đầu mỗi chu kỳ.'],
        ['Gói Cơ bản muốn tải mô hình 3D thì sao?','Mua lẻ riêng file 3D đó, hoặc nâng lên gói Pro.'],
        ['Làm sao chứng minh tôi có quyền dùng?','Mỗi lần mua hoặc tải có mã chứng nhận tra cứu công khai.'],
        ['Có xuất hóa đơn VAT không?','Có, cho cả đơn mua lẻ và phí thuê bao. Hóa đơn điện tử gửi qua email.']
      ].map(([q,a]) => ({ q, a }))
    };
  }
}
