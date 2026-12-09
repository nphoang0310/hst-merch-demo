/*@LIB*/
class Component extends DCLogic {
  constructor(p){ super(p); const m = /bo=([^&]+)/.exec(location.search), ci = m ? COLLS.findIndex(x => x.id === m[1]) : -1; this.state = { c: ci >= 0 ? ci : 2, t: 'Tất cả', follow: false }; }
  renderVals(){
    const S = this.state, c = COLLS[S.c];
    const all = ASSETS.filter(a => a.coll === c.id);
    const items = all.filter(a => S.t === 'Tất cả' || a.type === S.t).sort((x,y) => y.dl - x.dl);
    const sum = all.reduce((t,a) => t + a.price, 0), pl = all.some(a => a.plan === 'Pro') ? PLANS[1] : PLANS[0];
    const types = ['Tất cả'].concat(['3D','Hình ảnh','Vector','Video','Tư liệu'].filter(t => all.some(a => a.type === t)));
    return {
      c, n: all.length, dl: fmtK(all.reduce((t,a) => t + a.dl, 0)),
      colls: COLLS.map((x,k) => ({ name: x.name, img: x.img, on: k === S.c, select: () => this.setState({ c: k, t: 'Tất cả' }) })),
      types: types.map(t => ({ name: t, n: t === 'Tất cả' ? all.length : all.filter(a => a.type === t).length, on: S.t === t, select: () => this.setState({ t }) })),
      items, few: all.length < 4,
      followTxt: S.follow ? '✓ Đã theo dõi' : 'Theo dõi bộ này', follow: () => this.setState({ follow: !S.follow }),
      full: fmtVnd(sum), planName: pl.name, planPrice: fmtVnd(pl.m) + '/tháng', planQuota: pl.quota, planHref: 'gio-hang.html?goi=' + pl.id,
      freeTxt: all.some(a => a.isFree) ? all.filter(a => a.isFree).length + ' file miễn phí tải không cần gói.' : '',
      paid: all.filter(a => !a.isFree).length, freeN: all.filter(a => a.isFree).length, merch: c.id === 'dongson'
    };
  }
}
