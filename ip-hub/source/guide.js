/*@LIB*/
class Component extends DCLogic {
  constructor(p){ super(p); this.state = { base: 500000, yearly: false, open: 0 }; }
  renderVals(){
    const S = this.state, y = S.yearly;
    const show = LICENSES;
    const terms = [
      ['1. Định nghĩa','“Tài nguyên” là dữ liệu số trong IP Hub; “Bên được cấp phép” là cá nhân/tổ chức đứng tên trên chứng nhận; “Sản phẩm cuối” là sản phẩm có sử dụng tài nguyên.'],
      ['2. Phạm vi cấp phép','Quyền sử dụng không độc quyền (trừ giấy phép Độc quyền), không chuyển nhượng, trong giới hạn số lượng, lãnh thổ và thời hạn ghi trên chứng nhận.'],
      ['3. Ghi nguồn','Sản phẩm cuối phải ghi dòng credit đi kèm tài nguyên ở vị trí hợp lý (bao bì, phần mô tả, credit phim…).'],
      ['4. Chỉnh sửa và tác phẩm phái sinh','Được chỉnh sửa nếu tài nguyên đánh dấu “Được chỉnh sửa”. Không làm sai lệch tên gọi, niên đại, ý nghĩa của hiện vật.'],
      ['5. Duyệt mẫu','Giấy phép Thương mại mở rộng và Độc quyền phải gửi mẫu duyệt trước khi phát hành; thời hạn phản hồi tối đa 5 ngày làm việc.'],
      ['6. Hạn chế','Không bán lại hoặc phân phối file gốc; không đăng ký nhãn hiệu, kiểu dáng công nghiệp với hình ảnh hiện vật; không dùng huấn luyện AI nếu không có thỏa thuận riêng.'],
      ['7. Chấm dứt và xử lý vi phạm','HST có quyền thu hồi giấy phép khi vi phạm; bên được cấp phép ngừng phát hành sản phẩm vi phạm trong 15 ngày.'],
      ['8. Chia sẻ doanh thu','Doanh thu từ mỗi giấy phép được chia cho đơn vị giữ quyền, đơn vị số hóa và HST theo tỷ lệ công bố trên trang tài nguyên.']
    ];
    const plans = [
      ['Miễn phí','Sinh viên, người tìm hiểu', '0 đ', '', ['Tải không giới hạn tài nguyên CC BY / CC0','Xem trước 3D và ảnh có watermark','Lưu bộ sưu tập yêu thích'], 'tai-khoan.html', 'Tạo tài khoản', false],
      ['Cá nhân','Freelancer, nhà sáng tạo', y ? '1.910.000 đ' : '199.000 đ', y ? '/năm' : '/tháng', ['10 lượt tải / tháng','Giấy phép Cá nhân','Ảnh độ phân giải đầy đủ'], 'gio-hang.html', 'Chọn gói', false],
      ['Pro','Studio, agency', y ? '4.790.000 đ' : '499.000 đ', y ? '/năm' : '/tháng', ['40 lượt tải / tháng','Giấy phép Thương mại tiêu chuẩn','Mô hình 3D, video 4K','Ưu tiên duyệt mẫu'], 'gio-hang.html', 'Chọn gói Pro', true],
      ['Doanh nghiệp','Nhà sản xuất, thương hiệu', 'Liên hệ', '', ['Số lượt tải theo hợp đồng','Thương mại mở rộng, nhiều người dùng','Truy cập API và tải hàng loạt','Quản lý tài khoản riêng'], 've-chung-toi.html#lien-he', 'Liên hệ tư vấn', false]
    ];
    return {
      toc: [['#giay-phep','So sánh giấy phép'],['#goi','Gói thuê bao'],['#dieu-khoan','Điều khoản cấp phép'],['#hoi-dap','Câu hỏi thường gặp'],['dong-gop.html','Đóng góp dữ liệu']].map(([href,name],k) => ({ href, name, no: '0' + (k+1) })),
      steps: [
        ['Tìm kiếm & Khám phá',['Tìm theo từ khóa hoặc mã IPH','Lọc loại tài nguyên, thời kỳ, chất liệu, giấy phép','Xem trước 3D, ảnh có watermark']],
        ['Lựa chọn & Mua',['Chọn giấy phép theo mục đích','Mua lẻ, mua trọn bộ hoặc dùng gói','Doanh nghiệp xác minh KYC cho giấy phép mở rộng']],
        ['Tải về & Sử dụng',['Tải file gốc trong Tài khoản','Nhận chứng nhận giấy phép PDF có mã tra cứu','Ghi nguồn theo dòng credit']],
        ['Đóng góp dữ liệu',['Đăng ký người đóng góp','Tải dữ liệu, khai báo quyền','Hội đồng thẩm định, nhận chia sẻ doanh thu']]
      ].map(([t,items],k) => ({ t, items, no: '0' + (k+1) })),
      bases: [[200000,'Vector 200.000 đ'],[500000,'Mô hình 3D 500.000 đ'],[1200000,'Video 4K 1.200.000 đ']].map(([v,name]) => ({ v, name, on: S.base === v })),
      setBase: e => this.setState({ base: +e.target.value }),
      lics: show.map(l => ({ name: l.name, sub: l.sub, price: l.mult ? fmtVnd(S.base * l.mult) : 'Liên hệ', hd: l.id === 'extended' ? '#1f1a0f' : 'transparent' })),
      rows: [
        ['Mục đích', show.map(l => l.scope)], ['Số lượng', show.map(l => l.qty)], ['Lãnh thổ', show.map(l => l.territory)], ['Thời hạn', show.map(l => l.term)],
        ['Dùng thương mại', ['Không','Có','Có','Có']], ['Merch / hàng hóa', ['Không','Không','Có','Có']], ['Duyệt mẫu', ['Không','Không','Bắt buộc','Bắt buộc']], ['Xác minh KYC', show.map(l => l.kyc ? 'Bắt buộc' : 'Không')], ['Độc quyền', ['Không','Không','Không','Có, theo ngành hàng/lãnh thổ']]
      ].map(([k,v]) => ({ k, v })),
      monthly: !y, yearly: y, setM: () => this.setState({ yearly: false }), setY: () => this.setState({ yearly: true }),
      plans: plans.map(([name,who,price,per,items,href,cta,hot]) => ({ name, who, price, per, items, href, cta, hot, bd: hot ? '#f2b632' : '#24262b', cls: hot ? 'btn' : 'btn btn-ghost' })),
      terms: terms.map(([t,d],k) => ({ t, d, open: S.open === k, arrow: S.open === k ? '−' : '+', toggle: () => this.setState({ open: S.open === k ? -1 : k }) })),
      faq: [
        ['Mua một lần dùng được bao lâu?','Theo thời hạn ghi trên giấy phép: Cá nhân và Mở rộng là vĩnh viễn, Tiêu chuẩn là 24 tháng kể từ ngày cấp.'],
        ['Tôi có thể nâng cấp giấy phép?','Có. Vào Tài khoản → Giấy phép của tôi, chọn Nâng cấp và chỉ trả phần chênh lệch.'],
        ['Làm sao chứng minh tôi có quyền dùng?','Mỗi giấy phép có mã tra cứu công khai. Đối tác có thể kiểm tra tính hợp lệ bằng mã này.'],
        ['Hết hạn thuê bao thì sao?','Các file đã tải vẫn dùng được theo giấy phép đã cấp; chỉ không tải thêm được.'],
        ['Có xuất hóa đơn VAT không?','Có. Nhập thông tin doanh nghiệp ở bước thanh toán, hóa đơn điện tử gửi qua email.'],
        ['Tôi phát hiện dữ liệu bị dùng sai?','Gửi báo cáo vi phạm tại trang Về chúng tôi → Liên hệ. HST xử lý trong 3 ngày làm việc.']
      ].map(([q,a]) => ({ q, a }))
    };
  }
}
