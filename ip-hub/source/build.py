import os,sys,json,re
G=os.path.dirname(os.path.abspath(__file__)); OUT=sys.argv[1]
LIB=open(os.path.join(G,'lib.js'),encoding='utf-8').read()
CARD=open(os.path.join(G,'card.html'),encoding='utf-8').read()
CSS=''':root{--e1:inset 0 1px 0 rgba(255,255,255,.06),0 1px 2px rgba(0,0,0,.3),0 10px 26px -14px rgba(0,0,0,.65);--e2:inset 0 1px 0 rgba(255,255,255,.08),0 2px 4px rgba(0,0,0,.3),0 24px 44px -18px rgba(0,0,0,.8)}\nbody{margin:0;background:#0d0e10;color:#ececee;font-family:Inter,system-ui,sans-serif}
a{color:inherit;text-decoration:none}a:hover{color:#f2c45a}
:focus-visible{outline:2px solid #f2b632;outline-offset:2px}
button,input,select,textarea{font-family:inherit}
.wrap{max-width:1240px;margin:0 auto;padding:0 28px}
.mont{font-family:Montserrat,sans-serif}
.eyebrow{font-family:Montserrat,sans-serif;font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#e0b04a}
.h1{margin:0;font-family:Montserrat,sans-serif;font-weight:700;font-size:44px;line-height:1.15}
.h2{margin:0;font-family:Montserrat,sans-serif;font-weight:700;font-size:24px;line-height:1.3;text-transform:uppercase;letter-spacing:.02em}
.sec-head{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:24px}
.sec-head a{font-size:14px;font-weight:600;color:#e0b04a}
.p{margin:0;font-size:15px;line-height:1.7;color:#b8bac1}
.muted{color:#9a9ca3}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:13px 24px;font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:.03em;border:1px solid #f2b632;background:#f2b632;color:#111;cursor:pointer;border-radius:4px}
.btn:hover{background:#ffc94d;color:#111}
.btn-ghost{background:transparent;color:#ececee;border-color:#3a3d44}.btn-ghost:hover{border-color:#f2b632;color:#f2c45a;background:transparent}
.panel{background:linear-gradient(180deg,#2a2b31,#16171a 140px);border:1px solid #24262b;border-radius:8px;box-shadow:var(--e1)}
.chip{display:inline-flex;align-items:center;gap:6px;background:#22242a;border:1px solid #30333a;padding:5px 10px;border-radius:999px;font-size:12px;color:#d6d7db}
.tab{background:#16171a;box-shadow:inset 0 1px 0 rgba(255,255,255,.05),0 1px 2px rgba(0,0,0,.3);border:1px solid #2a2d33;color:#cfd0d4;padding:9px 16px;border-radius:6px;font-size:14px;cursor:pointer;display:inline-flex;align-items:center;gap:8px}
.tab:hover{border-color:#4a4d55}
.tab[aria-selected=true],.tab[aria-pressed=true]{background:#f2b632;border-color:#f2b632;color:#111;font-weight:600}
.inp{width:100%;box-sizing:border-box;background:#111215;border:1px solid #2e3138;color:#ececee;padding:12px 14px;border-radius:6px;font-size:14px}
.inp:focus{border-color:#f2b632;outline:none}.inp::placeholder{color:#6f727a}
textarea.inp{min-height:100px;resize:vertical}
.lbl{display:flex;flex-direction:column;gap:6px;font-size:13px;font-weight:500;color:#cfd0d4}
.crumb{font-size:13px;color:#8d9097;display:flex;gap:8px;flex-wrap:wrap}.crumb a{color:#8d9097}
.grid-assets{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:20px}
.acard{display:flex;flex-direction:column;background:#16171a;border:1px solid #24262b;border-radius:8px;overflow:hidden;box-shadow:var(--e1);transition:border-color .2s,transform .25s,box-shadow .25s}
.acard:hover{border-color:#8a6a2a;transform:translateY(-4px);box-shadow:var(--e2);color:inherit}
@media (prefers-reduced-motion:reduce){.acard,.acard:hover,.acard-img img{transition:none;transform:none}}
.acard-img{position:relative;display:block;aspect-ratio:4/3;background:#101113;overflow:hidden}
.acard-img img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .5s}
.acard:hover .acard-img img{transform:scale(1.04)}
.badge{position:absolute;top:10px;left:10px;font-size:11px;font-weight:700;padding:3px 8px;border-radius:4px}
.lic{position:absolute;top:10px;right:10px;font-size:11px;font-weight:600;color:#fff;padding:3px 8px;border-radius:4px;backdrop-filter:blur(4px)}
.acard-body{display:flex;flex-direction:column;gap:8px;padding:14px 14px 12px}
.acard-name{font-size:15px;font-weight:600;line-height:1.35;color:#f1f1f2;min-height:40px}
.acard-meta{display:flex;justify-content:space-between;gap:8px;font-size:12px;color:#8d9097}
.acard-meta span{display:inline-flex;align-items:center;gap:4px}
.acard-foot{display:flex;justify-content:space-between;align-items:center;border-top:1px solid #24262b;padding-top:10px}
.acard-price{display:inline-flex;align-items:center;gap:6px;font-weight:700;font-size:15px}
.acard-cart{width:34px;height:34px;border-radius:6px;border:1px solid #30333a;display:flex;align-items:center;justify-content:center;color:#cfd0d4}
.acard:hover .acard-cart{background:#f2b632;border-color:#f2b632;color:#111}
.dd{position:relative;display:flex}.dd-menu{display:none;position:absolute;top:100%;left:50%;transform:translateX(-50%);min-width:220px;background:#16171a;border:1px solid #2a2d33;border-radius:8px;box-shadow:0 16px 40px rgba(0,0,0,.5);padding:8px 0;z-index:30;text-transform:none;letter-spacing:0;font-family:Inter,sans-serif;font-weight:400}
.dd:hover .dd-menu,.dd:focus-within .dd-menu{display:flex;flex-direction:column}.dd-menu a{padding:10px 20px;font-size:14px;display:flex;justify-content:space-between;gap:16px}.dd-menu a:hover{background:#1f2125}
.prose h2{font-family:Montserrat,sans-serif;font-size:20px;margin:32px 0 10px;color:#f1f1f2}.prose p,.prose li{font-size:15px;line-height:1.8;color:#b8bac1;margin:0 0 12px}
.flow.dragging{cursor:grabbing}.flow.dragging>button{transition:none!important}.flow:focus-visible{outline:2px solid #f2b632;outline-offset:-2px;border-radius:12px}
@media (prefers-reduced-motion:reduce){.flow>button{transition:none!important}}
.tbl{width:100%;border-collapse:collapse;font-size:14px}.tbl th,.tbl td{border-bottom:1px solid #26282e;padding:12px 14px;text-align:left;vertical-align:top}.tbl th{color:#9a9ca3;font-weight:500;font-size:13px}
@media (prefers-reduced-motion:reduce){.acard,.acard-img img{transition:none}}'''
def header(active):
    def st(k): return 'padding: 8px 0 14px; border-bottom: 2px solid %s; %s' % ('#f2b632' if k==active else 'transparent', 'color: #fff; font-weight: 700' if k==active else 'color: #c9cad0')
    CH='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>'
    types=''.join('<a href="kho-du-lieu.html?loai=%s">%s<span class="muted">%s</span></a>'%(q,t,n) for q,t,n in [('3D','Mô hình 3D','GLB · STL · OBJ'),('anh','Hình ảnh','TIFF · PSD · PNG'),('vector','Đồ họa Vector','AI · EPS · SVG'),('video','Video','MP4 · MOV'),('tulieu','Tư liệu','PDF · WAV')])+'<a href="bo-du-lieu.html" style="border-top:1px solid #2a2d33;margin-top:6px;padding-top:12px;font-weight:600">Bộ dữ liệu theo chủ đề</a>'
    guide='<a href="huong-dan.html">Lộ trình 4 bước</a><a href="huong-dan.html#giay-phep">Giấy phép &amp; giá</a><a href="huong-dan.html#goi">Gói thuê bao</a><a href="huong-dan.html#dieu-khoan">Điều khoản cấp phép</a>'
    return f'''<header style="background: #0d0e10; border-bottom: 1px solid #202227; position: relative; z-index: 20">
<div class="wrap" style="display: grid; grid-template-columns: minmax(0,1fr) auto minmax(0,1fr); align-items: center; padding-top: 14px">
<a href="../index.html" style="justify-self: start; font-size: 12px; color: #9a9ca3; display: flex; align-items: center; gap: 6px">← HST Store</a>
<a href="index.html" aria-label="HST IP Hub – về trang chủ" style="display: flex; flex-direction: column; align-items: center; gap: 4px; color: #fff">
<span style="display: flex; align-items: center; gap: 10px; font-family: Montserrat, sans-serif; font-weight: 800; font-size: 26px; letter-spacing: .04em"><span>HST</span><span style="width: 2px; height: 24px; background: #f2b632"></span><span style="font-weight: 600; font-size: 20px; letter-spacing: .12em">IP HUB</span></span>
<span style="font-size: 9px; letter-spacing: .22em; color: #9a9ca3; text-transform: uppercase">Kho dữ liệu IP di sản văn hóa</span></a>
<div style="justify-self: end; display: flex; align-items: center; gap: 4px">
<a href="dong-gop.html" class="hide-sm" style="font-size: 13px; font-weight: 600; color: #f2c45a; border: 1px solid #5a4a24; padding: 7px 12px; border-radius: 4px; margin-right: 8px">Đóng góp dữ liệu</a>
<a href="kho-du-lieu.html" aria-label="Tìm kiếm" style="padding: 10px; display: flex"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#ececee" stroke-width="1.7" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-4-4"></path></svg></a>
<a href="tai-khoan.html" aria-label="Tài khoản" style="padding: 10px; display: flex"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#ececee" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="8" r="4"></circle><path d="M4 21c0-4 4-6 8-6s8 2 8 6"></path></svg></a>
<a href="gio-hang.html" aria-label="Giỏ hàng, 2 tài nguyên" style="padding: 10px; display: flex; position: relative"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#ececee" stroke-width="1.7" aria-hidden="true"><path d="M3 4h2l2.4 11h10.2L20 8H6.2"></path><circle cx="9" cy="19.5" r="1.3"></circle><circle cx="17" cy="19.5" r="1.3"></circle></svg><span style="position: absolute; top: 3px; right: 2px; min-width: 16px; height: 16px; border-radius: 8px; background: #d0453d; color: #fff; font-size: 10px; font-weight: 700; line-height: 16px; text-align: center">2</span></a>
</div></div>
<nav aria-label="Menu chính" style="display: flex; justify-content: center; gap: 4px 48px; flex-wrap: wrap; padding: 12px 24px 0; font-family: Montserrat, sans-serif; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: .06em">
<a href="index.html" style="{st('home')}">Trang chủ</a>
<div class="dd"><a href="kho-du-lieu.html" aria-haspopup="true" style="{st('kho')}; display: flex; align-items: center; gap: 6px">Kho dữ liệu {CH}</a><div class="dd-menu">{types}</div></div>
<div class="dd"><a href="huong-dan.html" aria-haspopup="true" style="{st('guide')}; display: flex; align-items: center; gap: 6px">Hướng dẫn sử dụng {CH}</a><div class="dd-menu">{guide}</div></div>
<a href="ve-chung-toi.html" style="{st('about')}">Về chúng tôi</a>
</nav></header>'''
FOOTER='''<footer style="background: #0a0a0c; border-top: 1px solid #202227">
<div class="wrap" style="padding-top: 56px; padding-bottom: 28px; display: flex; flex-direction: column; gap: 36px">
<div style="display: flex; flex-wrap: wrap; gap: 40px">
<div style="flex: 1 1 300px; display: flex; flex-direction: column; gap: 12px">
<span style="display: flex; align-items: center; gap: 10px; font-family: Montserrat, sans-serif; font-weight: 800; font-size: 24px; color: #fff"><span>HST</span><span style="width: 2px; height: 22px; background: #f2b632"></span><span style="font-weight: 600; font-size: 18px; letter-spacing: .12em">IP HUB</span></span>
<p class="p" style="font-size: 14px; max-width: 320px">Kho dữ liệu IP di sản văn hóa Việt Nam cho designer, nhà sản xuất và doanh nghiệp.</p>
<a href="../index.html" style="font-size: 13px; color: #e0b04a">Xem sản phẩm merch tại HST Store ↗</a>
</div>
<nav aria-label="Kho dữ liệu" style="flex: 0 1 170px; display: flex; flex-direction: column; gap: 11px; font-size: 14px; color: #b8bac1"><strong style="color: #fff; font-size: 14px">Kho dữ liệu</strong><a href="kho-du-lieu.html?loai=3D">Mô hình 3D</a><a href="kho-du-lieu.html?loai=anh">Hình ảnh</a><a href="kho-du-lieu.html?loai=vector">Đồ họa Vector</a><a href="kho-du-lieu.html?loai=video">Video</a><a href="kho-du-lieu.html?loai=tulieu">Tư liệu</a></nav>
<nav aria-label="Hỗ trợ" style="flex: 0 1 200px; display: flex; flex-direction: column; gap: 11px; font-size: 14px; color: #b8bac1"><strong style="color: #fff; font-size: 14px">Hỗ trợ</strong><a href="huong-dan.html">Hướng dẫn sử dụng</a><a href="huong-dan.html#giay-phep">So sánh giấy phép</a><a href="huong-dan.html#dieu-khoan">Điều khoản cấp phép chuẩn</a><a href="huong-dan.html#hoi-dap">Câu hỏi thường gặp</a><a href="ve-chung-toi.html#lien-he">Liên hệ</a></nav>
<nav aria-label="HST" style="flex: 0 1 170px; display: flex; flex-direction: column; gap: 11px; font-size: 14px; color: #b8bac1"><strong style="color: #fff; font-size: 14px">HST</strong><a href="ve-chung-toi.html">Về chúng tôi</a><a href="ve-chung-toi.html#doi-tac">Đối tác</a><a href="dong-gop.html">Đóng góp dữ liệu</a><a href="tai-khoan.html">Tài khoản</a></nav>
<div style="flex: 0 1 180px; display: flex; flex-direction: column; gap: 12px"><strong style="color: #fff; font-size: 14px">Kết nối với chúng tôi</strong><div style="display: flex; gap: 14px; color: #b8bac1; font-size: 13px"><a href="#" aria-label="Facebook">Fb</a><a href="#" aria-label="Instagram">Ig</a><a href="#" aria-label="Behance">Bē</a><a href="#" aria-label="YouTube">Yt</a></div></div>
</div>
<div style="border-top: 1px solid #202227; padding-top: 20px; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; font-size: 12px; color: #74777e">
<span>©2026 HST IP Hub. All rights reserved.</span><span>Công ty [Tên pháp nhân] · MST [Mã số thuế] · Điều khoản cấp phép chuẩn phiên bản 1.2 (01/12/2026)</span>
</div></div></footer>'''

TONE={'#0d0e10':'#1b1c20','#16171a':'#25262b','#121315':'#222327','#111215':'#1c1d21','#101113':'#1c1d21',
 '#24262b':'#35373e','#2a2d33':'#3b3d44','#22242a':'#2f3137','#30333a':'#43454d','#202227':'#2c2d33','#1f2125':'#31333a',
 '#26282e':'#35373e','#2e3138':'#3d3f47','#2f3238':'#3d3f47','#1f1a0f':'#3a2f1b','#241d0e':'#3a2f17','#2a2418':'#3a3122',
 'rgba(13,14,16':'rgba(27,28,32','#4a4d55':'#5a5d66','#3a3d44':'#4b4e56'}
def tone(h):
    for a,b in TONE.items(): h=h.replace(a,b).replace(a.upper(),b)
    return h
def page(name, out, title, active):
    body=open(os.path.join(G,'pages',name+'.html'),encoding='utf-8').read()
    js=open(os.path.join(G,'pages',name+'.js'),encoding='utf-8').read()
    body=re.sub(r'<!--@CARD (\w+)-->', lambda m: CARD.replace('{{ X.', '{{ %s.'%m.group(1)), body)
    js=js.replace('/*@LIB*/', LIB)
    html=f'''<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>HST IP Hub – {title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@500;600;700;800&amp;family=Inter:wght@400;500;600;700&amp;display=swap" rel="stylesheet">
<style>{CSS}
@media (max-width:760px){{.hide-sm{{display:none !important}}.h1{{font-size:32px}}}}</style>
<script src="assets/dc-lite.js" defer></script>
</head>
<body>
<div id="dc-root"></div>
<template id="dc-template">
<div style="min-width: 320px">
{header(active)}
{body}
{FOOTER}
</div>
</template>
<script type="text/x-dc" data-dc-script data-props='{{}}'>
{js}
</script>
</body>
</html>
'''
    open(os.path.join(OUT,out),'w',encoding='utf-8').write(tone(html))
for name,(out,title,active) in json.load(open(os.path.join(G,'pages','pages.json'),encoding='utf-8')).items():
    page(name,out,title,active)
print('ok')
