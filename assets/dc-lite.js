/* dc-lite: trình chạy tối giản cho các file .dc.html của demo, để mở trực tiếp trên trình duyệt.
   Hỗ trợ: {{ path }}, <sc-for list as>, <sc-if value>, sự kiện onClick/onMouseEnter/..., setState. */
(function () {
  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g, ONLY = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/;
  function get(scope, path) {
    path = path.trim();
    if (path === 'true') return true; if (path === 'false') return false;
    var parts = path.split('.');
    for (var i = scope.length - 1; i >= 0; i--) {
      if (scope[i] && parts[0] in scope[i]) {
        var v = scope[i][parts[0]];
        for (var k = 1; k < parts.length; k++) v = v == null ? undefined : v[parts[k]];
        return v;
      }
    }
  }
  function interp(s, scope) { return s.replace(HOLE, function (m, p) { var v = get(scope, p); return v == null ? '' : String(v); }); }
  function build(src, scope, out) {
    src.childNodes.forEach(function (n) {
      if (n.nodeType === 3) { out.appendChild(document.createTextNode(interp(n.data, scope))); return; }
      if (n.nodeType !== 1) return;
      var tag = n.localName;
      if (tag === 'sc-for') {
        var list = get(scope, (n.getAttribute('list') || '').replace(/[{}]/g, '')) || [], as = n.getAttribute('as');
        list.forEach(function (item) { var o = {}; o[as] = item; build(n, scope.concat([o]), out); });
        return;
      }
      if (tag === 'sc-if') { if (get(scope, (n.getAttribute('value') || '').replace(/[{}]/g, ''))) build(n, scope, out); return; }
      var el = document.importNode(n, false);
      Array.prototype.slice.call(el.attributes).forEach(function (a) {
        var name = a.name, m = a.value.match(ONLY);
        if (name.indexOf('hint-') === 0) { el.removeAttribute(name); return; }
        if (/^on/i.test(name)) {
          el.removeAttribute(name);
          var fn = m && get(scope, m[1]);
          if (typeof fn === 'function') el.addEventListener(name.slice(2).toLowerCase(), function (e) { fn(e); });
          return;
        }
        if (m) {
          var v = get(scope, m[1]);
          if (/^aria-/.test(name)) { el.setAttribute(name, String(!!v === v ? v : v == null ? '' : v)); return; }
          if (v === false || v == null) { el.removeAttribute(name); return; }
          el.setAttribute(name, v === true ? '' : String(v));
          return;
        }
        if (HOLE.test(a.value)) { HOLE.lastIndex = 0; el.setAttribute(name, interp(a.value, scope)); }
        HOLE.lastIndex = 0;
      });
      build(n, scope, el);
      out.appendChild(el);
    });
  }
  function start() {
    var tpl = document.getElementById('dc-template');
    var helmet = tpl.content.querySelector('helmet');
    if (helmet) { Array.prototype.slice.call(helmet.childNodes).forEach(function (c) { document.head.appendChild(document.importNode(c, true)); }); helmet.remove(); }
    var sc = document.querySelector('script[data-dc-script]');
    var props = {}, decl = JSON.parse(sc.getAttribute('data-props') || '{}');
    Object.keys(decl).forEach(function (k) { if (decl[k] && 'default' in decl[k]) props[k] = decl[k].default; });
    var root = document.getElementById('dc-root'), comp, queued = false;
    function render() {
      queued = false;
      var a = document.activeElement, fid = a && a.id, s0 = null, s1 = null;
      try { if (fid) { s0 = a.selectionStart; s1 = a.selectionEnd; } } catch (e) {}
      var frag = document.createDocumentFragment();
      build(tpl.content, [comp.renderVals()], frag);
      root.replaceChildren(frag);
      if (fid) { var b = document.getElementById(fid); if (b) { b.focus(); try { if (s0 != null) b.setSelectionRange(s0, s1); } catch (e) {} } }
    }
    function DCLogic(p) { this.props = p || {}; this.state = {}; }
    DCLogic.prototype.setState = function (s) {
      Object.assign(this.state, typeof s === 'function' ? s(this.state) : s);
      if (!queued) { queued = true; requestAnimationFrame(render); }
    };
    var Component = new Function('DCLogic', sc.textContent + '\nreturn Component;')(DCLogic);
    comp = new Component(props);
    render();
    if (comp.componentDidMount) comp.componentDidMount();
    if (location.hash) { var t = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (t) t.scrollIntoView(); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
