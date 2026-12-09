/*@LIB*/
class Component extends DCLogic {
  constructor(p){ super(p); const m = /goi=(\w+)/.exec(location.search), pl = m && PLANS.find(x => x.id === m[1] && x.m);
    this.state = { items: pl ? [] : [0, 9], plan: pl ? pl.id : '', yearly: false, biz: true, pay: 0, vat: true, agree: false, code: '', applied: false, codeMsg: '', done: false }; }
  renderVals(){
    const S = this.state;
    const items = S.items.map((k,i) => Object.assign({}, ASSETS[k], { amount: ASSETS[k].price, remove: () => this.setState({ items: S.items.filter((x,j) => j !== i) }) }));
    const P = PLANS.find(x => x.id === S.plan), planAmt = P ? (S.yearly ? P.y : P.m) : 0;
    const plan = P && { name: P.name, quota: P.quota, desc: P.quota + ' lượt tải/tháng, ' + P.types.join(', ').replace('3D','mô hình 3D'), mo: !S.yearly, yr: S.yearly, priceTxt: fmtVnd(planAmt) + (S.yearly ? '/năm' : '/tháng'),
      setM: () => this.setState({ yearly: false }), setY: () => this.setState({ yearly: true }), remove: () => this.setState({ plan: '' }) };
    const sub = items.reduce((t,a) => t + a.amount, 0) + planAmt, disc = S.applied ? Math.round(sub * .1) : 0, vat = Math.round((sub - disc) * .1), total = sub - disc + vat;
    // Gợi ý chuyển sang gói khi gói rẻ hơn tổng tiền mua lẻ
    let upsell = null;
    if (!P && items.length) { const need = items.some(a => a.plan === 'Pro') ? PLANS[1] : PLANS[0], fileSum = items.reduce((t,a) => t + a.amount, 0);
      if (need.m < fileSum) upsell = { t: 'Gói ' + need.name + ' rẻ hơn mua lẻ ' + items.length + ' file này', d: 'Mua lẻ: ' + fmtVnd(fileSum) + '. Gói ' + need.name + ': ' + fmtVnd(need.m) + '/tháng, tải được ' + need.quota + ' file. Hủy gói bất cứ lúc nào, file đã tải vẫn dùng vĩnh viễn.', cta: 'Đổi sang gói ' + need.name,
        go: () => this.setState({ plan: need.id, items: [], swapped: S.items.slice() }) }; }
    const parts = []; if (P) parts.push('gói ' + P.name); if (items.length) parts.push(items.length + ' file');
    return {
      notDone: !S.done, done: S.done, items, plan, upsell, empty: !items.length && !P, countTxt: parts.join(' + ') || 'trống',
      isBiz: S.biz, isPerson: !S.biz, setBiz: () => this.setState({ biz: true }), setPerson: () => this.setState({ biz: false }),
      nameLbl: S.biz ? 'Tên doanh nghiệp' : 'Họ tên', idLbl: S.biz ? 'Mã số thuế' : 'Số CCCD',
      pays: ['Chuyển khoản','Thẻ nội địa','Thẻ quốc tế','Ví điện tử'].map((name,k) => ({ name, on: S.pay === k, bd: S.pay === k ? '#f2b632' : '#2a2d33', bg: S.pay === k ? '#1f1a0f' : '#0d0e10', select: () => this.setState({ pay: k }) })),
      vat: S.vat, toggleVat: e => this.setState({ vat: e.target.checked }),
      code: S.code, setCode: e => this.setState({ code: e.target.value }),
      applyCode: e => { if (e && e.preventDefault) e.preventDefault(); const ok = S.code.trim().toUpperCase() === 'IPHUB10'; this.setState({ applied: ok, codeMsg: ok ? '✓ Đã áp dụng IPHUB10' : 'Mã không hợp lệ' }); },
      codeMsg: S.codeMsg, codeColor: S.applied ? '#5fae7a' : '#e05a4f', hasDisc: S.applied, disc: fmtVnd(disc),
      sub: fmtVnd(sub), vatAmt: fmtVnd(vat), total: fmtVnd(total),
      renewTxt: P ? ' và việc gia hạn tự động gói ' + P.name + ' mỗi ' + (S.yearly ? 'năm' : 'tháng') + ' (hủy được bất cứ lúc nào)' : '',
      payTxt: P && !items.length ? 'Thanh toán và kích hoạt gói' : 'Thanh toán',
      payNote: P ? 'Gói kích hoạt ngay sau khi thanh toán. Lượt tải dùng được cho mọi file trong gói.' : 'Link tải file gốc và chứng nhận gửi ngay sau khi thanh toán.',
      agree: S.agree, toggleAgree: e => this.setState({ agree: e.target.checked }), cantPay: !S.agree || (!items.length && !P),
      pay: () => { this.setState({ done: true }); window.scrollTo(0, 0); },
      doneNote: P ? 'Gói ' + P.name + ' đã kích hoạt. Thông tin gói và hóa đơn đã gửi về email.' : 'Chứng nhận quyền sử dụng đã gửi về email và lưu trong Tài khoản.',
      issued: items.map((a,i) => ({ name: a.name, id: 'CN-2026-0' + (812 + i) }))
    };
  }
}
