/*@LIB*/
const Q2T = { '3D': '3D', anh: 'Hình ảnh', vector: 'Vector', video: 'Video', tulieu: 'Tư liệu' };
const GROUPS = [
  ['fmt', 'Định dạng file', a => a.fmt],
  ['coll', 'Bộ dữ liệu', a => [a.collName]],
  ['htype', 'Loại di sản', a => [a.htype]],
  ['era', 'Thời kỳ', a => [a.era]],
  ['region', 'Vùng miền', a => [a.region]],
  ['material', 'Chất liệu', a => [a.material]],
  ['provider', 'Đơn vị cung cấp', a => [a.provider]],
  ['edit', 'Quyền chỉnh sửa', a => [a.editable ? 'Được chỉnh sửa/phái sinh' : 'Giữ nguyên bản']]
];
const PRICES = [['Tất cả', () => true], ['Miễn phí', a => a.isFree], ['Dưới 300.000 đ', a => !a.isFree && a.price < 300000], ['300.000 – 600.000 đ', a => a.price >= 300000 && a.price <= 600000], ['Trên 600.000 đ', a => a.price > 600000]];
class Component extends DCLogic {
  constructor(p){ super(p);
    const m = /loai=([^&]+)/.exec(location.search), d = /dang=([a-z-]+)/i.exec(location.search), dt = d && Object.values(TIERS).find(t => t.q === d[1]);
    this.state = { tier: dt ? dt.id : '', q: '', type: m && Q2T[m[1]] || 'Tất cả', f: {}, price: 0, sort: 'best', view: 'grid', open: { fmt: true, coll: true, era: true } };
  }
  renderVals(){
    const S = this.state;
    const toggle = (g, v) => { const f = Object.assign({}, S.f); const s = (f[g] || []).slice(); const i = s.indexOf(v); i < 0 ? s.push(v) : s.splice(i, 1); f[g] = s; this.setState({ f }); };
    const q = S.q.trim().toLowerCase();
    const pass = (a, skip) => (!S.tier || a.tier === S.tier) && (S.type === 'Tất cả' || a.type === S.type) && (!q || (a.name + ' ' + a.code + ' ' + a.collName + ' ' + a.htype).toLowerCase().includes(q)) && PRICES[S.price][1](a) &&
      GROUPS.every(([id,,get]) => id === skip || !(S.f[id] || []).length || get(a).some(v => S.f[id].includes(v)));
    const sorter = { best: (a,b) => b.dl - a.dl, new: (a,b) => b.added.localeCompare(a.added), dl: (a,b) => b.dl - a.dl, up: (a,b) => a.price - b.price, down: (a,b) => b.price - a.price }[S.sort];
    const items = ASSETS.filter(a => pass(a)).sort(sorter);
    const chips = [];
    if (S.tier) chips.push({ name: TIERS[S.tier].full, remove: () => this.setState({ tier: '' }) });
    if (S.type !== 'Tất cả') chips.push({ name: S.type, remove: () => this.setState({ type: 'Tất cả' }) });
    if (S.price) chips.push({ name: PRICES[S.price][0], remove: () => this.setState({ price: 0 }) });
    GROUPS.forEach(([id]) => (S.f[id] || []).forEach(v => chips.push({ name: v, remove: () => toggle(id, v) })));
    if (q) chips.push({ name: '“' + S.q + '”', remove: () => this.setState({ q: '' }) });
    const base = ASSETS.filter(a => (!S.tier || a.tier === S.tier) && (!q || (a.name + ' ' + a.code).toLowerCase().includes(q)));
    const tq = ASSETS.filter(a => !q || (a.name + ' ' + a.code).toLowerCase().includes(q));
    return {
      tiers: [['', 'Tất cả dữ liệu', 'Dữ liệu gốc và thiết kế sẵn dùng', '#9a9da5']].concat(Object.values(TIERS).map(t => [t.id, t.name, t.desc, t.color])).map(([id, name, desc, color]) => { const on = S.tier === id; return { name, desc, color, on, n: id ? tq.filter(a => a.tier === id).length : tq.length, bd: on ? color : '#2a2d33', bg: on ? 'rgba(242,182,50,.06)' : '#16171a', select: () => this.setState({ tier: id }) }; }),
      q: S.q, setQ: e => this.setState({ q: e.target.value }), noop: e => e && e.preventDefault && e.preventDefault(),
      types: ['Tất cả','3D','Hình ảnh','Vector','Video','Tư liệu'].map(t => ({ name: t === '3D' ? 'Mô hình 3D' : t === 'Vector' ? 'Đồ họa Vector' : t, n: t === 'Tất cả' ? base.length : base.filter(a => a.type === t).length, on: S.type === t, select: () => this.setState({ type: t }) })),
      prices: PRICES.map(([name], k) => ({ name, on: S.price === k, bd: S.price === k ? '#f2b632' : '#4a4d55', bg: S.price === k ? 'radial-gradient(#f2b632 40%, transparent 45%)' : 'transparent', toggle: () => this.setState({ price: k }) })),
      groups: GROUPS.map(([id, name, get]) => { const vals = {}; ASSETS.filter(a => pass(a, id)).forEach(a => get(a).forEach(v => vals[v] = (vals[v] || 0) + 1));
        ASSETS.forEach(a => get(a).forEach(v => { if (!(v in vals)) vals[v] = 0; }));
        const open = !!S.open[id];
        return { name, open, arrow: open ? '−' : '+', fold: () => this.setState({ open: Object.assign({}, S.open, { [id]: !open }) }),
          opts: Object.keys(vals).sort((x,y) => vals[y] - vals[x]).map(v => { const on = (S.f[id] || []).includes(v); return { name: v, n: vals[v], on, tick: on ? '✓' : '', bd: on ? '#f2b632' : '#4a4d55', bg: on ? '#f2b632' : 'transparent', toggle: () => toggle(id, v) }; }) }; }),
      active: chips.length, chips, reset: () => this.setState({ tier: '', q: '', type: 'Tất cả', f: {}, price: 0 }),
      count: items.length, items, empty: items.length === 0,
      sorts: [['best','Bán chạy'],['new','Mới nhất'],['dl','Tải nhiều'],['up','Giá tăng dần'],['down','Giá giảm dần']].map(([id,name]) => ({ id, name, on: S.sort === id })),
      setSort: e => this.setState({ sort: e.target.value }),
      isGrid: S.view === 'grid', isList: S.view === 'list', toGrid: () => this.setState({ view: 'grid' }), toList: () => this.setState({ view: 'list' })
    };
  }
}
