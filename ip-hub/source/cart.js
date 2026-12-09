/*@LIB*/
class Component extends DCLogic {
  constructor(p){ super(p); this.state = { items: [[0,'extended'],[9,'standard']], biz: true, pay: 0, vat: true, agree: false, code: '', applied: false, codeMsg: '', done: false }; }
  renderVals(){
    const S = this.state;
    const items = S.items.map(([k,lid],i) => { const a = ASSETS[k], L = LICENSES.find(l => l.id === lid);
      return Object.assign({}, a, { lid, scope: L.scope + ' · ' + L.qty + ' · ' + L.territory + ' · ' + L.term, priceTxt: fmtVnd(a.price * L.mult), amount: a.price * L.mult, licName: L.name,
        opts: LICENSES.filter(l => l.mult).map(l => ({ id: l.id, name: l.name, on: l.id === lid })),
        setLic: e => { const it = S.items.slice(); it[i] = [k, e.target.value]; this.setState({ items: it }); },
        remove: () => this.setState({ items: S.items.filter((x,j) => j !== i) }) }); });
    const sub = items.reduce((t,a) => t + a.amount, 0), disc = S.applied ? Math.round(sub * .1) : 0, vat = Math.round((sub - disc) * .1), total = sub - disc + vat;
    return {
      notDone: !S.done, done: S.done, items, empty: !items.length, count: items.length,
      isBiz: S.biz, isPerson: !S.biz, setBiz: () => this.setState({ biz: true }), setPerson: () => this.setState({ biz: false }),
      nameLbl: S.biz ? 'Tên pháp nhân' : 'Họ tên', idLbl: S.biz ? 'Mã số thuế' : 'Số CCCD',
      needKyc: items.some(a => a.lid === 'extended'),
      pays: ['Chuyển khoản','Thẻ nội địa','Thẻ quốc tế','Ví điện tử'].map((name,k) => ({ name, on: S.pay === k, bd: S.pay === k ? '#f2b632' : '#2a2d33', bg: S.pay === k ? '#1f1a0f' : '#0d0e10', select: () => this.setState({ pay: k }) })),
      vat: S.vat, toggleVat: e => this.setState({ vat: e.target.checked }),
      code: S.code, setCode: e => this.setState({ code: e.target.value }),
      applyCode: e => { if (e && e.preventDefault) e.preventDefault(); const ok = S.code.trim().toUpperCase() === 'IPHUB10'; this.setState({ applied: ok, codeMsg: ok ? '✓ Đã áp dụng IPHUB10' : 'Mã không hợp lệ' }); },
      codeMsg: S.codeMsg, codeColor: S.applied ? '#5fae7a' : '#e05a4f', hasDisc: S.applied, disc: fmtVnd(disc),
      sub: fmtVnd(sub), vatAmt: fmtVnd(vat), total: fmtVnd(total),
      agree: S.agree, toggleAgree: e => this.setState({ agree: e.target.checked }), cantPay: !S.agree || !items.length,
      pay: () => { this.setState({ done: true }); window.scrollTo(0, 0); },
      issued: items.map((a,i) => ({ name: a.name, lic: a.licName, id: 'LIC-2026-0' + (812 + i) }))
    };
  }
}
