# 用法：python3 shorts/editorial.py shorts/projects/<名稱>.py
# 「纏道漫長」editorial 風格剪輯渲染器（取代 build.py 的舊樣式）
#   配色：石墨黑 #15171B、深灰 #262A30、柔白 #F5F5F5、香檳銅金 #C5A575（漲跌才用低飽和紅綠）
#   字型：中文 Noto Sans TC（標題 Bold、字幕 Medium）、英數 Inter
#   版面：K 線在左側畫框、右側留白當註解欄、字幕在底部獨立區域；所有文字在 90% 安全框內
#   畫面：大部分時間保留 K 線（實盤臨場感）；長段圖解用「分割畫面」：K 線縮到左邊繼續播、右邊畫圖解
#   動畫：淡入淡出、細線延展、文字揭露、局部放大；不用彈跳、旋轉、炫光
#   聲音：去點擊＋降噪、句中停頓縮短；低音量氛圍音（人聲出現時自動壓低）＋細緻音效
# 專案檔（projects/*.py）就是可二次修改的剪輯專案：改段落、字幕、場景時間後重跑即可。
import sys, os, math, subprocess, wave, csv
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
P = {}
exec(open(sys.argv[1], encoding='utf-8').read(), P)
NAME = os.path.splitext(os.path.basename(sys.argv[1]))[0]
OUT = os.path.join(HERE, 'out', NAME); os.makedirs(OUT, exist_ok=True)
SRC = os.path.join(ROOT, P['SRC'])
FPS, SR = P.get('FPS', 30), 44100
SPEED = P.get('SPEED', 1.0)                       # 語速（atempo 保持音高）；畫面同倍率，最後重新取樣回原幀率
W, H = 1920, 1080                                  # 維持原片 1080p

INK, PANEL, TEXT, GOLD = (21, 23, 27), (38, 42, 48), (245, 245, 245), (197, 165, 117)
MUTED, LINE = (139, 144, 152), (58, 63, 71)
UP, DOWN = (110, 160, 130), (190, 110, 105)        # 低飽和綠／紅，只給實際漲跌用

# ---------- 字型 ----------
FD = os.path.join(HERE, 'out', '_fonts'); _fc = {}
def _font(kind, w, size):
    k = (kind, w, size)
    if k not in _fc:
        f = '/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc' if kind == 'wqy' else os.path.join(FD, f'{kind}-{w}.woff2')
        if not os.path.exists(f):
            import urllib.request; os.makedirs(FD, exist_ok=True)
            url = (f'https://cdn.jsdelivr.net/npm/@fontsource/noto-sans-tc@5.0.0/files/noto-sans-tc-chinese-traditional-{w}-normal.woff2' if kind == 'tc'
                   else f'https://cdn.jsdelivr.net/npm/@fontsource/inter@5.0.0/files/inter-latin-{w}-normal.woff2')
            urllib.request.urlretrieve(url, f)
        _fc[k] = ImageFont.truetype(f, size)
    return _fc[k]
def is_latin(ch): return ord(ch) < 0x2000
_nd = {}
def has(f, ch):
    if f not in _nd: _nd[f] = bytes(f.getmask('\uffff'))
    return bytes(f.getmask(ch)) != _nd[f]
def _fallback(size): return _font('wqy', 0, size)

def text(t, size, w=500, color=TEXT, hl=GOLD, track=0):
    """[括號] 內的字用 hl 色。回傳緊貼的 RGBA 圖。"""
    runs, on = [], False
    for part in t.replace(']', '[').split('['):
        for ch in part:
            kind = 'inter' if is_latin(ch) else 'tc'
            f = _font(kind, w if kind == 'inter' else (700 if w >= 600 else 500), size)
            if kind == 'tc' and not has(f, ch): f = _fallback(size)          # 網路字型子集缺全形標點時改用系統字型
            if runs and runs[-1][1] is f and runs[-1][2] == on: runs[-1][0] += ch
            else: runs.append([ch, f, on])
        on = not on
    widths = [sum(f.getlength(c) + track for c in r) for r, f, _ in runs]
    asc = max(f.getmetrics()[0] for _, f, _ in runs); desc = max(f.getmetrics()[1] for _, f, _ in runs)
    im = Image.new('RGBA', (max(1, int(sum(widths)) + 4), asc + desc + 4)); d = ImageDraw.Draw(im); x = 2
    for (r, f, h_), wd in zip(runs, widths):
        for c in r: d.text((x, 2 + asc), c, font=f, fill=(hl if h_ else color) + (255,), anchor='ls'); x += f.getlength(c) + track
    return im

def ease(x): x = min(max(x, 0), 1); return 1 - (1 - x) ** 3
def ease_io(x): x = min(max(x, 0), 1); return x * x * (3 - 2 * x)
def fade(img, a):
    if a >= .999: return img
    c = img.copy(); c.putalpha(c.split()[3].point(lambda v: int(v * max(a, 0)))); return c
def reveal(img, p):
    p = ease(p)
    if p <= 0: return None
    if p >= 1: return img
    c = img.copy(); a = np.array(c.split()[3]); w = int(img.width * p)
    ramp = np.clip((w - np.arange(img.width)) / 24, 0, 1)        # 柔邊擦出
    c.putalpha(Image.fromarray((a * ramp[None, :]).astype(np.uint8))); return c
def put(im, img, x, y, a=1):
    if img is not None and a > .002: im.alpha_composite(fade(img, a), (int(x), int(y)))
def line(d, p0, p1, color, a=1, w=1):
    d.line((p0[0], p0[1], p1[0], p1[1]), fill=color + (int(255 * max(0, min(a, 1))),), width=w)
def draw_poly(d, pts, p, color, a=1, w=2):
    """細線延展：沿著折線畫到進度 p。"""
    if p <= 0 or len(pts) < 2: return None
    seg = [math.dist(pts[i], pts[i + 1]) for i in range(len(pts) - 1)]; L = sum(seg) * min(p, 1); out = [pts[0]]
    for i, s_ in enumerate(seg):
        if L >= s_: out.append(pts[i + 1]); L -= s_
        else:
            u = L / s_ if s_ else 0; out.append((pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u)); break
    d.line(out, fill=color + (int(255 * a),), width=w, joint='curve'); return out[-1]

# ---------- 聲音：去點擊＋降噪 ----------
bsrc = open(os.path.join(HERE, 'build.py'), encoding='utf-8').read()
_i = bsrc.index('def declick('); _j = bsrc.index('\n\n', bsrc.index('return lo + hi * g', _i))
_g = {'np': np}; exec(bsrc[_i:_j], _g); declick = _g['declick']
def read_wav(p):
    w = wave.open(p); a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    return a.reshape(-1, w.getnchannels()).mean(1)
def write_wav(p, x, ch=1):
    with wave.open(p, 'w') as w:
        w.setnchannels(ch); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())
raw = os.path.join(OUT, 'raw.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-ac', '1', '-ar', str(SR), raw], check=True)
x = read_wav(raw)
for _ in range(3): x, _c = declick(x, SR, skip_voiced=True)
write_wav(raw, x)
model = os.path.join(HERE, 'out', '_models', 'sh.rnnn')
if not os.path.exists(model):
    import urllib.request; os.makedirs(os.path.dirname(model), exist_ok=True)
    urllib.request.urlretrieve('https://cdn.jsdelivr.net/gh/GregorR/rnnoise-models@master/somnolent-hogwash-2018-09-01/sh.rnnn', model)
den = os.path.join(OUT, 'den.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', f'highpass=f=80,arnndn=m={model}:mix=0.9,afftdn=nf=-50:tn=1', '-ac', '1', '-ar', str(SR), den], check=True)
VOICE = read_wav(den)
for _ in range(2): VOICE, _c = declick(VOICE, SR, skip_voiced=True)
rms = np.sqrt(np.convolve(VOICE ** 2, np.ones(441) / 441, 'same'))[::441]
rms30 = np.convolve(rms, np.ones(3) / 3, 'same'); THR = np.percentile(rms, 30) * 1.5

# ---------- 時間軸 ----------
def quiet(t, a, b):
    i0, i1 = max(int((t - a) * 100), 0), int((t + b) * 100)
    return (i0 + int(np.argmin(rms30[i0:i1]))) / 100
clips, t_out = [], 0.0
for c in P['CLIPS']:
    s, e = quiet(c['s'], .2, .06), quiet(c['e'], .06, .2)
    v = np.where(rms[int(s * 100):int(e * 100)] > THR)[0]
    if len(v): s, e = s + max(v[0] / 100 - .1, 0), min(s + v[-1] / 100 + .18, e)
    mn = round(c.get('squeeze', P.get('SQUEEZE', .25)) * 100)
    segs, cur, i = [], s, int(s * 100)
    while i < int(e * 100):
        if rms30[i] < THR:
            j = i
            while j + 1 < int(e * 100) and rms30[j + 1] < THR: j += 1
            if j - i + 1 >= mn: segs.append((cur, i / 100 + .06)); cur = (j + 1) / 100 - .06
            i = j + 1
        else: i += 1
    segs.append((cur, e))
    segs = [(a_, a_ + max(round((b_ - a_) * FPS), 1) / FPS) for a_, b_ in segs if b_ - a_ > .03]
    n = sum(round((b_ - a_) * FPS) for a_, b_ in segs)
    clips.append(dict(c, s=s, e=e, segs=segs, n=n, t0=t_out)); t_out += n / FPS
MAIN = t_out; END = P.get('END_DUR', 6.0); TOTAL = MAIN + END
print(f'{len(clips)} 段，正片 {MAIN:.1f}s ＋ 片尾 {END}s')
def src2out(c, t):
    o = 0
    for a_, b_ in c['segs']:
        if t < a_: return o
        if t <= b_: return o + t - a_
        o += b_ - a_
    return o

# ---------- 版面（全部在 5% 安全邊距內）----------
SAFE_X, SAFE_Y = 96, 54
FX, FY, FW = 96, 104, 1300; FH = FW * 9 // 16           # 全幅 K 線畫框
SW = 800; SH = SW * 9 // 16                               # 分割畫面時 K 線縮小的大小
GX0, GX1, GY0, GY1 = FX + SW + 72, 1824, 120, 820         # 分割畫面時右側圖解區
RAIL_X = FX + FW + 40                                     # 右側註解欄
CAP_X, CAP_Y0 = 96, 884                                   # 字幕區
CAP_SIZE = P.get('CAP_SIZE', 38)

def wrap(t, size, maxw):
    """自然語意斷句：太長時在標點或中間斷成兩行，最多兩行。"""
    t = t.replace('[', '').replace(']', '')
    if text(t, size).width <= maxw: return [t]
    best, bi = 1e9, len(t) // 2
    for i, ch in enumerate(t):
        if ch in '，、；：':
            sc = abs(i - len(t) / 2)
            if sc < best: best, bi = sc, i + 1
    return [t[:bi].rstrip('，'), t[bi:]]
caps = []
for c in clips:
    cs = c.get('caps', [])
    for i, (t, tx) in enumerate(cs):
        a = c['t0'] + src2out(c, t); b = c['t0'] + (src2out(c, cs[i + 1][0]) if i + 1 < len(cs) else c['n'] / FPS)
        ls = [text(l, CAP_SIZE, 500, TEXT, TEXT) for l in wrap(tx, CAP_SIZE, 1240)]
        img = Image.new('RGBA', (max(l.width for l in ls), sum(l.height for l in ls) + 8 * (len(ls) - 1)))
        y = 0
        for l in ls: img.alpha_composite(l, (0, y)); y += l.height + 8
        caps.append((a, b, img))

WORDMARK = text('纏道漫長', 20, 700, GOLD, track=4)
SUB = text('CHAN THEORY · LIVE NOTES', 12, 500, MUTED, track=2)
FOOT = text(P.get('FOOTER', '教學分享 · 非投資建議'), 16, 500, MUTED)
chap_imgs = {k: (text(v[0], 52, 600, GOLD), text(v[1], 28, 700, TEXT)) for k, v in P.get('CHAPTERS', {}).items()}

CX_, CY_, CW_, CH_ = P['CHART']
def chart_img(fr, size, zoom=None):
    im = Image.fromarray(fr)
    if zoom: zx, zy, zw, zh = zoom; im = im.crop((int(zx), int(zy), int(zx + zw), int(zy + zh)))
    im = im.resize(size, Image.LANCZOS)
    return im.filter(ImageFilter.UnsharpMask(radius=1.0, percent=40, threshold=2))

def frame_box(split):
    w = FW + (SW - FW) * split; h = w * 9 / 16
    return FX, FY, int(w), int(h)

def base(chart_rgba, split, dim=0.0):
    im = Image.new('RGBA', (W, H), INK + (255,)); d = ImageDraw.Draw(im)
    put(im, WORDMARK, SAFE_X, SAFE_Y - 6); put(im, SUB, SAFE_X + WORDMARK.width + 18, SAFE_Y)
    if chart_rgba is not None:
        x, y, w, h = frame_box(split)
        im.alpha_composite(chart_rgba, (x, y))
        if dim > 0: im.alpha_composite(Image.new('RGBA', (w, h), INK + (int(255 * dim),)), (x, y))
        d.rectangle((x - 1, y - 1, x + w, y + h), outline=LINE + (255,), width=1)
    line(d, (CAP_X, 860), (1824, 860), LINE); line(d, (CAP_X, 860), (CAP_X + 56, 860), GOLD, w=2)
    put(im, FOOT, 1824 - FOOT.width, 1026 - FOOT.height)
    return im

# ---------- 圖解（畫在分割畫面右側 GX0..GX1）----------
def g_quote(im, st, sc):
    """鉤子金句：K 線變暗保留在背景，左邊一條金線延展，文字逐行揭露。"""
    d = ImageDraw.Draw(im); k = st - sc['o0']
    x0, y0 = 220, 300
    line(d, (x0 - 40, y0), (x0 - 40, y0 + 330 * ease(k / .9)), GOLD, w=2)
    put(im, text(sc['label'], 34, 700, GOLD, track=3), x0, y0 - 14, ease(k / .4))
    y = y0 + 70
    for ts, ln in sc['lines']:
        put(im, reveal(text(ln, 64, 700, TEXT, GOLD), (st - ts) / .8), x0, y); y += 104

def g_name(im, st, sc):
    """纏 中 說 禪：四字依序浮現；focus 時其他字變淡、金線延展、定義揭露。K 線在背景變暗。"""
    d = ImageDraw.Draw(im); k = st - sc['o0']; chars = '纏中說禪'; x0, y0, step = 230, 260, 230
    foc = None
    for ft, fi in sc.get('focus', []):
        if st >= ft: foc = (ft, fi)
    put(im, text('纏中說禪', 22, 500, GOLD, track=6), x0, y0 - 64, ease(k / .6))
    for j, chh in enumerate(chars):
        a = ease((k - j * .16) / .55)
        if foc: a *= 1 if j == foc[1] else 1 - .72 * ease((st - foc[0]) / .45)
        put(im, text(chh, 176, 700, TEXT), x0 + j * step, y0 + (1 - ease((k - j * .16) / .55)) * 14, a)
    if foc:
        xs = x0 + foc[1] * step; p = ease((st - foc[0]) / .7)
        line(d, (xs + 4, y0 + 262), (xs + 4 + 172 * p, y0 + 262), GOLD, w=2)
        for ln_t, ln, sz in sc.get('defs', {}).get(foc[1], []):
            put(im, reveal(text(ln, sz, 700, TEXT, GOLD), (st - ln_t) / .7), xs + 4, y0 + 292)

def zone_geom():
    x0, x1, y0, y1 = GX0 + 10, GX1 - 150, GY0 + 140, GY1 - 140
    top, bot = y0 + (y1 - y0) * .34, y0 + (y1 - y0) * .66
    xs = np.linspace(0, 1, 160); pts = []
    for u in xs:
        if u < .14: yy = .08 + u / .14 * .42
        else: v_ = (u - .14) / .86; yy = .5 + .15 * math.sin(v_ * 2 * math.pi * 2.6) * (1 - .2 * v_) + .025 * math.sin(v_ * 41)
        pts.append((x0 + (x1 - x0) * .9 * u, y0 + (y1 - y0) * yy))
    return x0, x1, y0, y1, top, bot, pts
def g_zone(im, st, sc):
    """中樞示意：區間細線延展、價格線在區間裡來回；breakout 時金色線突破上緣，關鍵字沿路揭露。"""
    d = ImageDraw.Draw(im); k = st - sc['o0']; x0, x1, y0, y1, top, bot, pts = zone_geom()
    a = ease((k - .2) / .6)
    ov = Image.new('RGBA', (W, H)); ImageDraw.Draw(ov).rectangle((x0, top, x1, bot), fill=GOLD + (int(20 * a),)); im.alpha_composite(ov)
    pz = ease((k - .2) / .9)
    line(d, (x0, top), (x0 + (x1 - x0) * pz, top), GOLD, a); line(d, (x0, bot), (x0 + (x1 - x0) * pz, bot), GOLD, a)
    put(im, text('中樞', 26, 700, GOLD), x1 + 20, top - 6, a)
    put(im, text('價格重疊區間', 16, 500, MUTED), x1 + 20, top + 30, a)
    put(im, text('空方壓力', 15, 500, MUTED), x0, top - 30, a); put(im, text('多方承接', 15, 500, MUTED), x0, bot + 10, a)
    bo = sc.get('breakout')
    end = draw_poly(d, pts, 1 if bo else ease((k - .3) / sc.get('dur', 2.6)), TEXT, .92, 2)
    if end and not bo:
        d.ellipse((end[0] - 4, end[1] - 4, end[0] + 4, end[1] + 4), fill=TEXT + (255,))
    for lt, lb, (lx, ly) in sc.get('words', []):
        if st >= lt: put(im, text(lb, 24, 500, MUTED), x0 + (x1 - x0) * lx, y0 + (y1 - y0) * ly, ease((st - lt) / .7) * .95)
    if bo:
        bt = st - bo['t']; x2, y2 = pts[-1]; tx, ty = x1 + 40, y0 - 20
        if bt > 0:
            p = ease(bt / 1.4); ex, ey = x2 + (tx - x2) * p, y2 + (ty - y2) * p
            d.line((x2, y2, ex, ey), fill=GOLD + (255,), width=3); d.ellipse((ex - 5, ey - 5, ex + 5, ey + 5), fill=GOLD + (255,))
        yy = y0 - 50
        for j, (lt, lb) in enumerate(bo['labels']):
            if st >= lt:
                put(im, reveal(text(lb, 30 if j == 0 else 24, 700 if j == 0 else 500, GOLD if j == 0 else TEXT), (st - lt) / .6), GX0 + 10 + (0 if j == 0 else (j - 1) * 96), yy if j == 0 else yy + 50)

def g_map(im, st, sc):
    """學習地圖：直向時間軸，細線往下延展，每講到一個概念就揭露一個節點；最後的買賣點用金色。"""
    d = ImageDraw.Draw(im); k = st - sc['o0']; x0, y0 = GX0 + 20, GY0 + 40
    put(im, text(sc['label'], 14, 600, GOLD, track=3), x0, y0, ease(k / .5))
    put(im, reveal(text(sc['title'], 40, 700, TEXT, GOLD), k / .8), x0, y0 + 30)
    nodes = sc['nodes']; ny0, ny1 = y0 + 130, GY1 - 30; step = (ny1 - ny0) / (len(nodes) - 1); lx = x0 + 8
    shown = [i for i, (nt, _) in enumerate(nodes) if st >= nt]
    if shown:
        last = max(shown); p = ease((st - nodes[last][0]) / .45)
        line(d, (lx, ny0), (lx, ny0 + step * max(0, last - 1 + p)), LINE, w=2)
    for i, (nt, lb) in enumerate(nodes):
        if st < nt: continue
        a = ease((st - nt) / .45); yy = ny0 + step * i; fin = i == len(nodes) - 1
        d.ellipse((lx - 5, yy - 5, lx + 5, yy + 5), fill=(GOLD if fin else TEXT) + (int(255 * a),))
        put(im, text(f'{i + 1:02d}', 14, 600, GOLD), lx + 26, yy - 22, a)
        put(im, text(lb, 30 if not fin else 34, 700, GOLD if fin else TEXT), lx + 70, yy - 22 - (2 if fin else 0), a)
    if sc.get('links_t') and st >= sc['links_t']:
        put(im, text(sc['links_note'], 18, 500, MUTED), x0 + 300, ny0 + step * 2.5, ease((st - sc['links_t']) / .8))

def g_data(im, st, sc):
    """真實數據：上證指數月收盤，線條由左往右延展，標出區間高低點與資料來源。"""
    d = ImageDraw.Draw(im); k = st - sc['o0']
    rows = [(r['month'], float(r['close'])) for r in csv.DictReader(open(os.path.join(ROOT, sc['csv'])))]
    x0, x1, y0, y1 = GX0 + 10, GX1 - 20, GY0 + 150, GY1 - 110
    vals = np.array([v for _, v in rows]); lo, hi = 0, math.ceil(vals.max() / 1000) * 1000
    put(im, text(sc['label'], 14, 600, GOLD, track=3), x0, GY0 + 40, ease(k / .5))
    put(im, reveal(text(sc['title'], 34, 700, TEXT, GOLD), k / .8), x0, GY0 + 68)
    for g in range(0, hi + 1, 2000):
        yy = y1 - (y1 - y0) * g / hi; line(d, (x0, yy), (x1, yy), PANEL)
        put(im, text(f'{g:,}', 13, 500, MUTED), x1 - 40, yy - 20, ease(k / .6))
    pts = [(x0 + (x1 - x0) * i / (len(rows) - 1), y1 - (y1 - y0) * v / hi) for i, (_, v) in enumerate(rows)]
    dr = sc.get('draw', 3.2); p = ease((k - .3) / dr); end = draw_poly(d, pts, p, TEXT, .95, 2)
    for yr in range(2000, 2030, 5):
        idx = next((i for i, (m, _) in enumerate(rows) if m.startswith(str(yr))), None)
        if idx is not None: put(im, text(str(yr), 13, 500, MUTED), pts[idx][0] - 14, y1 + 10, ease(k / .6))
    imax = int(vals.argmax())
    if p * (len(rows) - 1) >= imax:
        mx, my = pts[imax]; a = ease((k - .3 - dr * imax / len(rows)) / .6)
        d.ellipse((mx - 4, my - 4, mx + 4, my + 4), fill=GOLD + (int(255 * a),))
        put(im, text(f'{rows[imax][0].replace("-", "/")}  {rows[imax][1]:,.0f}', 15, 600, GOLD), mx + 10, my - 26, a)
    if end and p >= 1:
        put(im, text(f'{rows[-1][0].replace("-", "/")}  {rows[-1][1]:,.0f}', 15, 600, TEXT), end[0] - 150, end[1] - 34, ease((k - dr - .3) / .6))
    put(im, text(sc['source'], 13, 500, MUTED), x0, GY1 - 20, ease((k - 1) / .8))
    for lt, ln in sc.get('notes', []):
        if st >= lt: put(im, reveal(text(ln, 22, 500, TEXT, GOLD), (st - lt) / .6), x0, GY1 - 62)

def g_rail(im, st, sc):
    d = ImageDraw.Draw(im); k = st - sc['o0']; y = sc.get('y', 300)
    line(d, (RAIL_X, y), (RAIL_X + 48 * ease(k / .5), y), GOLD, w=2)
    put(im, text(sc['label'], 13, 600, GOLD, track=3), RAIL_X, y + 16, ease(k / .5))
    yy = y + 48
    for lt, ln, sz in sc['lines']:
        if st >= lt: put(im, reveal(text(ln, sz, 700 if sz >= 30 else 500, TEXT if sz >= 30 else MUTED, GOLD), (st - lt) / .6), RAIL_X, yy)
        yy += sz * 1.6 + 4

def zoom_view(fr, sc, st, size):
    """K 線局部放大：凍結那一格慢慢推近，金色細線描出中樞。"""
    k = st - sc['o0']; zd = sc.get('zdur', 1.6); od = sc.get('odelay', 1.1); p = ease_io(k / zd)
    zx, zy, zw, zh = sc['to']; cur = (zx * p, zy * p, CW_ + (zw - CW_) * p, CH_ + (zh - CH_) * p)
    img = chart_img(fr, size, cur).convert('RGBA'); d = ImageDraw.Draw(img)
    bx0, by0, bx1, by1 = sc['box']
    def m(xx, yy): return (xx - cur[0]) / cur[2] * size[0], (yy - cur[1]) / cur[3] * size[1]
    q = ease((k - od) / .8)
    if q > 0:
        (a0, b0), (a1, b1) = m(bx0, by0), m(bx1, by1); a1 = min(a1, size[0] - 3)
        draw_poly(d, [(a0, b0), (a1, b0), (a1, b1), (a0, b1), (a0, b0)], q, GOLD, 1, 2)
        put(img, text(sc['label'], 28, 700, GOLD), a0 + 4, b0 - 48, q)
        if sc.get('sub'): put(img, text(sc['sub'], 18, 500, TEXT), a0 + 4, b1 + 10, ease((k - od - .5) / .6))
    return img

SCENES = P.get('SCENES', [])
SPLIT_KINDS = ('zone', 'map', 'data'); FULL_KINDS = ('quote', 'name')
def scene_at(st):
    for sc in SCENES:
        if sc['t0'] <= st < sc['t1']: return sc
    return None

FR = {}
def grab(t):
    if t not in FR:
        r = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{t:.3f}', '-i', SRC, '-frames:v', '1', '-vf', f'crop={CW_}:{CH_}:{CX_}:{CY_}',
                            '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
        FR[t] = np.frombuffer(r, np.uint8).reshape(CH_, CW_, 3)
    return FR[t]

# ---------- 逐格輸出 ----------
enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                        '-c:v', 'libx264', '-preset', 'medium', '-crf', '14', '-pix_fmt', 'yuv420p', os.path.join(OUT, 'video.mp4')], stdin=subprocess.PIPE)
SPLIT = 0.0; DIM = 0.0; prev_ch, ch_t = None, 0; EVENTS = []         # EVENTS：給音效用（章節、節點）
for ci, c in enumerate(clips):
    if c['chapter'] != prev_ch:
        prev_ch, ch_t = c['chapter'], c['t0']
        if ci: EVENTS.append(('chapter', c['t0']))
    plan = [(c['s'], c['n'])] if c.get('free_video') else [(a_, round((b_ - a_) * FPS)) for a_, b_ in c['segs']]
    def frames():
        for a_, m_ in plan:
            dd = subprocess.Popen(['ffmpeg', '-v', 'error', '-ss', f'{a_:.3f}', '-i', SRC, '-t', f'{m_ / FPS + .2:.3f}', '-r', str(FPS), '-frames:v', str(m_),
                                   '-vf', f'crop={CW_}:{CH_}:{CX_}:{CY_}', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
            for k_ in range(m_): yield dd.stdout.read(CW_ * CH_ * 3), a_ + k_ / FPS
            dd.stdout.close(); dd.wait()
    fr = None
    for i, (buf, st) in enumerate(frames()):
        if len(buf) == CW_ * CH_ * 3: fr = np.frombuffer(buf, np.uint8).reshape(CH_, CW_, 3)
        t = c['t0'] + i / FPS; sc = scene_at(st)
        if sc and 'o0' not in sc:
            sc['o0'] = st; EVENTS.append(('scene', t))
            for nt, _ in sc.get('nodes', []): EVENTS.append(('node', t + (nt - st)))
        kind = sc['kind'] if sc else None
        # 分割畫面／背景變暗都用平滑過渡（每格往目標移動），不硬切
        SPLIT += ((1.0 if kind in SPLIT_KINDS else 0.0) - SPLIT) * .14
        DIM += ((.78 if kind in FULL_KINDS else 0.0) - DIM) * .16
        x_, y_, w_, h_ = frame_box(SPLIT)
        src = grab(sc['freeze']) if kind == 'zoom' else fr
        chart = (zoom_view(src, sc, st, (w_, h_)) if kind == 'zoom' else chart_img(src, (w_, h_)).convert('RGBA')) if src is not None else None
        im = base(chart, SPLIT, DIM)
        if kind == 'quote': g_quote(im, st, sc)
        elif kind == 'name': g_name(im, st, sc)
        elif kind == 'zone': g_zone(im, st, sc)
        elif kind == 'map': g_map(im, st, sc)
        elif kind == 'data': g_data(im, st, sc)
        elif kind == 'rail': g_rail(im, st, sc)
        # 章節標示：換章時在右側欄出現約 4 秒後淡出（分割畫面、註解欄使用中時不顯示）
        if c['chapter'] in chap_imgs and SPLIT < .05 and kind != 'rail' and DIM < .05:
            kk = t - ch_t; a = ease(kk / .6) * (1 - ease((kk - 4) / .8))
            if a > 0:
                num, ttl = chap_imgs[c['chapter']]; d = ImageDraw.Draw(im)
                put(im, num, RAIL_X, 110, a); line(d, (RAIL_X, 186), (RAIL_X + 48 * ease(kk / .8), 186), GOLD, a, 2); put(im, ttl, RAIL_X, 204, a)
        if kind != 'quote':
            for s_, e_, img in caps:
                if s_ <= t < e_: put(im, img, CAP_X, CAP_Y0, ease((t - s_) / .15))
        enc.stdin.write(im.convert('RGB').tobytes())
    print(f"  {c['t0']:6.1f}s  {c['caps'][0][1] if c.get('caps') else ''}", flush=True)

# ---------- 片尾 ----------
E = P.get('END', {}); EVENTS.append(('chapter', MAIN))
for i in range(round(END * FPS)):
    t = i / FPS; im = Image.new('RGBA', (W, H), INK + (255,)); d = ImageDraw.Draw(im)
    line(d, (220, 470), (220 + 520 * ease(t / 1.0), 470), GOLD, w=2)
    put(im, text('纏道漫長', 84, 700, TEXT, track=6), 220, 340, ease(t / .8))
    y = 510
    for j, (ln, sz, col) in enumerate(E.get('lines', [])):
        put(im, reveal(text(ln, sz, 500, col, GOLD), (t - .6 - j * .35) / .6), 220, y); y += sz * 1.8
    put(im, FOOT, 220, 900, ease((t - 1.4) / .6))
    a = min(1, max(0, (END - t) / 1.2))
    if a < 1: im.alpha_composite(Image.new('RGBA', (W, H), INK + (int(255 * (1 - a)),)))
    enc.stdin.write(im.convert('RGB').tobytes())
enc.stdin.close(); enc.wait()

# ---------- 聲音合成：人聲＋低音量氛圍音（人聲閃避）＋細緻音效 ----------
N = int(TOTAL * SR); voice = np.zeros(N, np.float32)
for c in clips:
    parts = []
    for a_, b_ in c['segs']:
        pp = VOICE[int(a_ * SR):int(a_ * SR) + int(round((b_ - a_) * FPS) / FPS * SR)].copy()
        k_ = min(len(pp) // 2, int(.012 * SR)); pp[:k_] *= np.linspace(0, 1, k_); pp[-k_:] *= np.linspace(1, 0, k_)
        parts.append(pp)
    seg = np.concatenate(parts); f = min(len(seg) // 2, int(.035 * SR)); seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f)
    a = int(c['t0'] * SR); voice[a:a + len(seg)] = seg[:N - a]
voice *= .2 / (np.sqrt(np.mean(voice[np.abs(voice) > .01] ** 2)) + 1e-9)
t = np.arange(N) / SR
music = np.zeros(N, np.float32)
if P.get('MUSIC', True):
    prog = [[45, 52, 57, 60], [41, 48, 53, 57], [48, 55, 60, 64], [43, 50, 55, 59]]   # Am F C G，低音域、長音
    bar = 6.0; idx = (t // bar).astype(int) % len(prog); pos = t % bar
    env = np.minimum(1, pos / 1.2) * np.minimum(1, (bar - pos) / 1.2)            # 每個和弦都慢慢起音、慢慢收，不會爆音
    for v_ in range(4):
        fq = 440 * 2 ** ((np.array([ch[v_] for ch in prog])[idx] - 69) / 12)
        ph = np.cumsum(2 * np.pi * fq / SR)
        music += (np.sin(ph) + .25 * np.sin(2 * ph + .3)) * env * (.05 if v_ else .07)
    music = np.convolve(music, np.ones(24) / 24, 'same')                         # 柔化高頻
    music *= np.minimum(1, t / 2.5) * np.minimum(1, (TOTAL - t) / 2.5)
    venv = np.convolve(np.abs(voice), np.ones(SR // 20) / (SR // 20), 'same')
    duck = np.convolve((venv > .01).astype(np.float32), np.ones(SR // 3) / (SR // 3), 'same')
    music *= (1 - .6 * np.clip(duck, 0, 1)) * P.get('MUSIC_VOL', .32)
sfx = np.zeros(N, np.float32)
def add(arr, at):
    a_ = int(at * SR); b_ = min(N, a_ + len(arr))
    if 0 <= a_ < N: sfx[a_:b_] += arr[:b_ - a_]
tt = np.arange(int(1.6 * SR)) / SR
swell = np.sin(2 * np.pi * 98 * tt) * np.sin(np.pi * tt / 1.6) ** 2 * .10 + np.sin(2 * np.pi * 147 * tt) * np.sin(np.pi * tt / 1.6) ** 2 * .05
tk = np.arange(int(.08 * SR)) / SR
tick = np.sin(2 * np.pi * 1320 * tk) * np.exp(-tk * 60) * np.minimum(1, tk / .002) * .035
for kind_, at in EVENTS:
    if kind_ in ('chapter', 'scene'): add(swell, at - .3)
    elif kind_ == 'node': add(tick, at)
mix = voice + music + sfx
write_wav(os.path.join(OUT, 'audio.wav'), np.tanh(mix * 1.05) * .92)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(OUT, 'video.mp4'), '-i', os.path.join(OUT, 'audio.wav'),
                '-filter_complex', f'[0:v]setpts=PTS/{SPEED}[v];[1:a]atempo={SPEED},loudnorm=I=-14:TP=-1.5[a]', '-map', '[v]', '-map', '[a]',
                '-c:v', 'libx264', '-crf', '16', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-r', str(FPS), '-c:a', 'aac', '-b:a', '192k',
                '-movflags', '+faststart', os.path.join(OUT, 'final.mp4')], check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(P.get('COVER_AT', 2.0)), '-i', os.path.join(OUT, 'final.mp4'), '-frames:v', '1',
                os.path.join(OUT, 'cover.png')], check=True)
open(os.path.join(OUT, 'caption.txt'), 'w').write(P.get('CAPTION', '').strip() + '\n')
for f in ('video.mp4', 'audio.wav', 'raw.wav', 'den.wav'):
    if os.path.exists(os.path.join(OUT, f)): os.remove(os.path.join(OUT, f))
print('完成 →', os.path.join(OUT, 'final.mp4'))
