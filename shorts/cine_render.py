# 用法：python3 shorts/cine_render.py shorts/projects/<名稱>.py
# cinematic 版：時間軸、去點擊、降噪、配樂、輸出沿用 editorial.py；畫面用 cinematic.py（滿版 K 線、景深背景、大字動態標題）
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
VERT = os.environ.get('CR_VERT') == '1'   # 直式 9:16 版：盤面置中、字幕放大在下方
OUT = os.path.join(HERE, 'out', NAME + ('-vertical' if VERT else '')); os.makedirs(OUT, exist_ok=True)
SRC = os.path.join(ROOT, P['SRC'])
SR = 44100
SPEED = P.get('SPEED', 1.0)                       # 語速（atempo 保持音高）
KW = sorted(P.get('KEYWORDS', []), key=len, reverse=True)
def hl_kw(tx, n=1):
    """自動把重點詞包成 [詞]（每句最多 n 個，避免整句都金色）。"""
    if '[' in tx or not KW: return tx
    taken, out = [], []
    for k in KW:
        i = tx.find(k)
        if i >= 0 and not any(i < b and a < i + len(k) for a, b in taken): taken.append((i, i + len(k)))
    for a, b in sorted(sorted(taken, key=lambda r: -(r[1] - r[0]))[:n], reverse=True): tx = tx[:a] + '[' + tx[a:b] + ']' + tx[b:]
    return tx

FPS_OUT = P.get('FPS', 30); FPS = FPS_OUT / SPEED  # 以 FPS_OUT/SPEED 算圖，加速後剛好回到 30 fps，不丟格（推鏡才順）
FPS_RATE = f'{FPS_OUT * 1000}/{round(SPEED * 1000)}'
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
PART = os.environ.get('CR_PART')     # 平行渲染的子程序：'起:迄:第幾段:共幾段'
if PART: VOICE = np.load(os.path.join(OUT, 'voice.npy'))
else:
    raw = os.path.join(OUT, 'raw.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-ac', '1', '-ar', str(SR), raw], check=True)
    x = read_wav(raw)
    for c_ in P['CLIPS']:      # 只處理用到的段落（整支長片跑三次太慢）
        a_, b_ = max(int((c_['s'] - 1) * SR), 0), min(int((c_['e'] + 1) * SR), len(x)); seg = x[a_:b_]
        for _ in range(3): seg, _c = declick(seg, SR, skip_voiced=True)
        x[a_:b_] = seg[:b_ - a_]
    write_wav(raw, x)
    model = os.path.join(HERE, 'out', '_models', 'sh.rnnn')
    if not os.path.exists(model):
        import urllib.request; os.makedirs(os.path.dirname(model), exist_ok=True)
        urllib.request.urlretrieve('https://cdn.jsdelivr.net/gh/GregorR/rnnoise-models@master/somnolent-hogwash-2018-09-01/sh.rnnn', model)
    den = os.path.join(OUT, 'den.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', f'highpass=f=80,arnndn=m={model}:mix=0.9,afftdn=nf=-50:tn=1,equalizer=f=180:t=q:w=1:g=-2,equalizer=f=3200:t=q:w=1.2:g=2.5,deesser=i=0.3,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120', '-ac', '1', '-ar', str(SR), den], check=True)
    VOICE = read_wav(den)
    for _ in range(2): VOICE, _c = declick(VOICE, SR, skip_voiced=True)
    np.save(os.path.join(OUT, 'voice.npy'), VOICE)
rms = np.sqrt(np.convolve(VOICE ** 2, np.ones(441) / 441, 'same'))[::441]
rms30 = np.convolve(rms, np.ones(3) / 3, 'same'); THR = np.percentile(rms, 30) * 1.5

# ---------- 時間軸 ----------
def quiet(t, a, b):
    i0, i1 = max(int((t - a) * 100), 0), int((t + b) * 100)
    return (i0 + int(np.argmin(rms30[i0:i1]))) / 100
clips, t_out = [], 0.0
for c in P['CLIPS']:
    if c.get('keep'): s, e = c['s'], c['e']       # 無人聲的文字卡段落：原長保留，不去靜音
    else:
        s, e = quiet(c['s'], .2, .06), quiet(c['e'], .06, .2)
        v = np.where(rms[int(s * 100):int(e * 100)] > THR)[0]
        if len(v): s, e = s + max(v[0] / 100 - .1, 0), min(s + v[-1] / 100 + .18, e)
    mn = 10 ** 6 if c.get('keep') else round(c.get('squeeze', P.get('SQUEEZE', .25)) * 100)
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


# ================= cinematic 畫面層 =================
sys.path.insert(0, HERE)
from cinematic import (fullbleed, depth_bg, text, mask_up, put, ease, ease_io, fade, vignette, low_gradient, caption_img,
                       draw_caption, footer, zone_mini, sc_name, sc_zoom, sc_data, sc_map, GOLD, GOLD_HI, INK, TEXT, MUTED)
VW, VH = 1080, 1920
_vcap = []
if VERT:
    _footer16 = footer
    def footer(im): pass                        # 直式版的頁尾畫在直式畫面上
    def draw_caption(im, img, a=1): _vcap.append((img, a))
_vhead = None
_prog = [0.0]
def emit(im, outro=0.0):
    """輸出一格：橫式直接輸出；直式則把 16:9 畫面組進 1080×1920。"""
    global _vhead
    if not VERT: return im.convert('RGB').tobytes()
    q = ease_io(min(max(outro, 0), 1)); src = im.convert('RGB'); cx0, cx1 = 100 + 280 * q, 1820 - 280 * q   # 片尾：0.8 秒平滑推近，不跳
    sc_ = VW / (cx1 - cx0); ch_ = round(H * sc_); y0 = round(540 + ((VH - ch_) // 2 - 540) * q)
    small = src.resize((96, 54), Image.BILINEAR).filter(ImageFilter.GaussianBlur(3))
    cv = small.resize((round(VH * 16 / 9), VH), Image.BILINEAR).crop((round(VH * 16 / 9 - VW) // 2, 0, round(VH * 16 / 9 - VW) // 2 + VW, VH))
    cv = Image.blend(cv, Image.new('RGB', (VW, VH), (12, 13, 17)), .78).convert('RGBA')
    cv.alpha_composite(src.resize((VW, ch_), Image.LANCZOS, box=(cx0, 0, cx1, H)).convert('RGBA'), (0, y0))
    if _vhead is None:
        _vhead = Image.new('RGBA', (VW, VH), (0, 0, 0, 0)); vt = P.get('VTITLE', ('纏道漫長', ''))
        b_ = text(vt[0], 34, 700, GOLD_HI, track=6); _vhead.alpha_composite(b_, ((VW - b_.width) // 2, 300))
        if vt[1]: t_ = text(vt[1], 78, 900, TEXT); _vhead.alpha_composite(t_, ((VW - t_.width) // 2, 360))
        _vhead = (_vhead, Image.new('RGBA', (VW, VH), (0, 0, 0, 0))); f_ = text(P.get('FOOTER', ''), 26, 500, MUTED); _vhead[1].alpha_composite(f_, ((VW - f_.width) // 2, VH - 150))
    cv.alpha_composite(_vhead[1])
    if q >= 1: _vcap.clear(); return cv.convert('RGB').tobytes()
    la = int(90 * (1 - q)); d = ImageDraw.Draw(cv); d.line((0, y0, VW, y0), fill=GOLD + (la,), width=2); d.line((0, y0 + ch_, VW, y0 + ch_), fill=GOLD + (la,), width=2)
    d.line((0, y0 + ch_, round(VW * min(_prog[0], 1)), y0 + ch_), fill=GOLD_HI + (int(230 * (1 - q)),), width=4)   # 進度條：盤面下緣的金線往右長
    cv.alpha_composite(_vhead[0] if q == 0 else fade(_vhead[0], 1 - q))
    for img, a in _vcap:
        k = min(1.25, 1000 / img.width); ci = img.resize((round(img.width * k), round(img.height * k)), Image.LANCZOS)
        put(cv, ci, (VW - ci.width) // 2, y0 + ch_ + 90, a)
    _vcap.clear()
    return cv.convert('RGB').tobytes()

_dim = {}
def sweep(img, p):
    """逐字亮起：還沒講到的字先半透明，講到的字亮起（柔邊往右掃）；兩行字幕上下行各掃一半。"""
    if img is None: return img
    p = min(max(p, 0), 1)
    if p >= 1: return img
    k = id(img)
    if k not in _dim: _dim[k] = (img.copy(), img.split()[3])
    base, al = _dim[k]; w, h = img.size
    two = h > CAP_SIZE_ * 1.7; rows = [(0, h // 2, min(p * 2, 1)), (h // 2, h, max(p * 2 - 1, 0))] if two else [(0, h, p)]
    m = np.full((h, w), .42, np.float32); xs = np.arange(w)
    for y0_, y1_, q_ in rows:
        cols = np.where(np.asarray(al)[y0_:y1_].max(0) > 0)[0]
        if not len(cols): continue
        a_, b_ = cols[0], cols[-1]; edge = a_ + (b_ - a_ + 60) * q_ - 30
        m[y0_:y1_] = .42 + .58 * np.clip((edge - xs) / 30 + .5, 0, 1)[None, :]
    out = base.copy(); out.putalpha(Image.fromarray((np.asarray(al) * m).astype(np.uint8)))
    return out
import cinematic as CN
if P.get('SAFE'): CN.SAFE = P['SAFE']
CAP_SIZE_ = CN.CAP_SIZE

caps = []
for c in clips:
    cs = c.get('caps', [])
    for i, (t, tx) in enumerate(cs):
        a = c['t0'] + src2out(c, t); b = c['t0'] + (src2out(c, cs[i + 1][0]) if i + 1 < len(cs) else c['n'] / FPS)
        caps.append((a, b, caption_img(hl_kw(tx))))

def dark(im, a): im.alpha_composite(Image.new('RGBA', (W, H), INK + (int(a),)))

def r_quote(fr, st, sc):
    k = sc.get('_lt', st - sc['o0'])
    im, _ = fullbleed(fr, zoom=1.08 + .05 * min(k / 7, 1), cx=.55, cy=.4); dark(im, 150); im.alpha_composite(vignette(.5))
    put(im, text(sc['label'], 46, 700, GOLD_HI), 150, 300, ease(k / .4), sh=True)
    (t1, l1), (t2, l2) = sc['lines']
    put(im, mask_up(text(l1.rstrip('，'), 104, 900, TEXT), (st - t1) / .6), 150, 380, sh=True)
    put(im, mask_up(text(l2.rstrip('。'), 132, 900, TEXT), (st - t2) / .6), 150, 530, sh=True)
    d = ImageDraw.Draw(im); d.line((150, 720, 150 + 560 * ease((st - t2 - .4) / .8), 720), fill=GOLD + (255,), width=4)
    return im

def r_card(fr, st, sc):
    """文字卡（開場人物介紹／結尾致敬）：盤面壓暗緩推，一行一行由下往上浮現，置中。"""
    k = sc.get('_lt', st - sc['o0']); dur = sc['t1'] - sc['t0']
    if sc.get('video'): im = kenburns(video_frame(sc, k), min(k / max(dur, 1), 1), 1.03, 1.1, .5, .5)   # 動態素材當背景
    else: im, _ = fullbleed(fr, zoom=1.04 + .06 * min(k / max(dur, 1), 1), cx=.5, cy=.5)
    dark(im, sc.get('dim', 185)); im.alpha_composite(vignette(.6))
    col = {'gold': GOLD_HI, 'muted': MUTED}
    imgs = [(t_, text(tx, sz, wt, col.get(c_, TEXT), hl=GOLD_HI)) for t_, tx, sz, wt, c_ in sc['lines']]
    gap = sc.get('gap', 34); tot = sum(i_.height for _, i_ in imgs) + gap * (len(imgs) - 1); y = (H - tot) // 2 - 20
    for t_, i_ in imgs:
        put(im, mask_up(i_, (st - t_) / .7), (W - i_.width) // 2, y, ease((st - t_) / .5), sh=True); y += i_.height + gap
    if sc.get('rule'):
        q = ease((st - sc['rule']) / 1.0); d = ImageDraw.Draw(im); cx = W // 2
        d.line((cx - 260 * q, y + 6, cx + 260 * q, y + 6), fill=GOLD + (int(220 * q),), width=2)
    return im

def r_title(fr, st, sc):
    """大字疊在滿版 K 線上（左下）：K 線照常播，左側輕微壓暗讓字站得住。"""
    k = sc.get('_lt', st - sc['o0']); im, _ = fullbleed(fr, zoom=1.03 + .03 * min(k / 6, 1), cx=.6, cy=.45)
    g = np.clip(1 - np.arange(W) / (W * .62), 0, 1) ** 1.5 * 150
    lay = Image.new('RGBA', (W, H), INK + (0,)); lay.putalpha(Image.fromarray(np.repeat(g[None, :], H, 0).astype(np.uint8))); im.alpha_composite(lay)
    y = 470
    for j, (lt, ln, sz) in enumerate(sc['lines']):
        big = j == 0
        img = text(ln, 128 if big else 52, 900 if big else 700, TEXT, grad=big)
        put(im, mask_up(img, (st - lt) / .6), 150, y, sh=True); y += img.height + (18 if big else 10)
    return im

def zone_layer(im, k, x0=140, x1=1500, y0=430, y1=900, draw=1.0):
    top, bot = y0 + (y1 - y0) * .35, y0 + (y1 - y0) * .7
    lay = Image.new('RGBA', (W, H)); d = ImageDraw.Draw(lay); a = ease(k / .5)
    d.rectangle((x0, top, x1, bot), fill=GOLD + (int(34 * a),)); d.line((x0, top, x0 + (x1 - x0) * ease(k / .7), top), fill=GOLD + (200,), width=2)
    d.line((x0, bot, x0 + (x1 - x0) * ease(k / .7), bot), fill=GOLD + (200,), width=2)
    pts = []
    for i in range(161):
        u = i / 160; yy = .05 + u / .1 * .45 if u < .1 else .52 + .14 * math.sin((u - .1) / .9 * 2 * math.pi * 3) * (1 - .2 * u)
        pts.append((x0 + (x1 - x0) * u * .92, y0 + (y1 - y0) * yy))
    n = max(2, int(len(pts) * min(draw, 1)))
    d.line(pts[:n], fill=TEXT + (225,), width=3, joint='curve'); im.alpha_composite(lay)
    put(im, text('中樞', 34, 900, GOLD_HI), x1 + 20, top - 6, a)
    return pts

def r_zone(fr, st, sc):
    """人性的貪婪與糾結：K 線暗化，前景價格在中樞裡來回，關鍵詞大字揭露。"""
    k = st - sc['o0']; im, _ = fullbleed(fr, zoom=1.1 + .03 * min(k / 5, 1), cx=.5, cy=.45); dark(im, 140)
    bo = sc.get('breakout')
    pts = zone_layer(im, k, draw=1 if bo else ease((k - .2) / sc.get('dur', 1.8)))
    if not bo:
        xx = 150
        for lt, lb, _ in sc.get('words', []):
            img = text(lb, 140, 900, TEXT, grad=True); put(im, mask_up(img, (st - lt) / .5), xx, 150, sh=True); xx += img.width + 70
    else:
        bt = ease((st - bo['t']) / 1.2); x2, y2 = pts[-1]; ex, ey = x2 + (1780 - x2) * bt, y2 + (180 - y2) * bt
        if bt > 0:
            lay = Image.new('RGBA', (W, H)); ImageDraw.Draw(lay).line((x2, y2, ex, ey), fill=GOLD_HI + (255,), width=7); im.alpha_composite(lay)
            glow = Image.new('L', (W, H)); ImageDraw.Draw(glow).ellipse((ex - 90, ey - 90, ex + 90, ey + 90), fill=int(140 * bt))
            gl = Image.new('RGBA', (W, H), GOLD_HI + (0,)); gl.putalpha(glow.filter(ImageFilter.GaussianBlur(50))); im.alpha_composite(gl)
        labs = bo['labels']
        put(im, mask_up(text(labs[0][1], 150, 900, TEXT, grad=True), (st - labs[0][0]) / .6), 140, 110, sh=True)
        xx = 150
        for lt, lb in labs[1:]:
            img = text(lb, 56, 700, TEXT); put(im, mask_up(img, (st - lt) / .5), xx, 330, sh=True); xx += img.width + 60
    im.alpha_composite(vignette(.35))
    return im

def r_map(fr, st, sc):
    k = st - sc['o0']; nodes = sc['nodes']
    active = max([i for i, (nt, _) in enumerate(nodes) if st >= nt], default=-1)
    im = sc_map(fr, k, [lb for _, lb in nodes], max(active, 0) if active >= 0 else -1, sc['title'])
    return im

def chapter_title(im, kk, ch):
    if ch not in P.get('CHAPTERS', {}) or kk > 2.6: return
    num, ttl = P['CHAPTERS'][ch]; a = 1 - ease((kk - 2.0) / .6)
    put(im, fade(text(num, 40, 700, GOLD_HI), a), 150, 120)
    put(im, mask_up(text(ttl, 88, 900, TEXT), kk / .55), 150, 170, a, sh=True)

# ---------- Unsplash 真實照片 ----------
import json as _json
CREDITS = _json.load(open(os.path.join(ROOT, 'shorts/assets/unsplash/credits.json'), encoding='utf-8'))
_ph = {}
def photo(name):
    """讀照片並調色：降飽和、壓暗、高光偏銅金，融入黑金風格。"""
    if name not in _ph:
        im = Image.open(os.path.join(ROOT, f'shorts/assets/unsplash/{name}.jpg')).convert('RGB')
        x = np.asarray(im).astype(np.float32) / 255; lum = x.mean(2, keepdims=True)
        x = x * .55 + lum * .45                                   # 降飽和
        x = np.clip((x - .5) * 1.12 + .5 - .06, 0, 1)             # 對比＋稍微壓暗
        g = np.array(GOLD, np.float32) / 255; x = x * (1 - .16 * lum) + g * .16 * lum
        _ph[name] = Image.fromarray((x * 255).astype(np.uint8))
    return _ph[name]
_vf = {}
def vid_dir(v): return os.path.join(ROOT, 'shorts/out/_video', str(v['id']))
def fetch_videos():
    """動態素材（Mixkit 免費授權影片）：首次使用時下載並拆成 30fps 圖片序列；授權不允許轉散布，所以放在 out/（不進 git）。"""
    for sc in P.get('SCENES', []):
        v = sc.get('video')
        if not v: continue
        d = vid_dir(v)
        if os.path.exists(os.path.join(d, 'done')): continue
        os.makedirs(d, exist_ok=True); mp4 = os.path.join(d, 'src.mp4')
        if not os.path.exists(mp4): subprocess.run(['curl', '-sL', '-o', mp4, v['url']], check=True)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(v.get('at', 0)), '-i', mp4, '-t', '12', '-vf', 'fps=30,scale=1920:-2', '-q:v', '2',
                        os.path.join(d, '%05d.jpg')], check=True)
        open(os.path.join(d, 'done'), 'w').close()
def grade(im):
    x = np.asarray(im.convert('RGB')).astype(np.float32) / 255; lum = x.mean(2, keepdims=True)
    x = x * .55 + lum * .45
    x = np.clip((x - .5) * 1.12 + .5 - .06, 0, 1)
    g = np.array(GOLD, np.float32) / 255; x = x * (1 - .16 * lum) + g * .16 * lum
    return Image.fromarray((x * 255).astype(np.uint8))
def video_frame(sc, k):
    v = sc['video']; d = vid_dir(v); n = len([f for f in os.listdir(d) if f.endswith('.jpg')]) if d not in _vf else _vf[d]; _vf[d] = n
    i = min(int(k * 30 * v.get('speed', .85)), n - 1) + 1
    return grade(Image.open(os.path.join(d, f'{i:05d}.jpg')))
def kenburns(img, p, z0=1.04, z1=1.12, ax=.5, ay=.5, size=(W, H)):
    """緩慢推近：從 z0 推到 z1，裁成目標比例。"""
    tw, th = size; iw, ih = img.size; base = max(tw / iw, th / ih); z = base * (z0 + (z1 - z0) * min(p, 1.3))   # 等速推近（起步在 r_photo 柔和加速），換鏡時仍在動，不會先停住再切
    cw, ch = tw / z, th / z; x0 = min(max(ax * iw - cw / 2, 0), iw - cw); y0 = min(max(ay * ih - ch / 2, 0), ih - ch)
    return img.resize(size, Image.BICUBIC, box=(x0, y0, x0 + cw, y0 + ch)).convert('RGBA')   # 次像素，慢推不抖
def credit(im, name):
    c = CREDITS[name]; f = text(f'Photo: {c["photographer"].split()[0]} {c["photographer"].split()[-1]} / Unsplash', 18, 500, MUTED)
    put(im, f, W - 96 - f.width, 1046 - f.height)
_feather = {}
def feather_mask(side, frac=.56, soft=260):
    k = (side, frac)
    if k not in _feather:
        x = np.arange(W); edge = W * (1 - frac) if side == 'right' else W * frac
        a = np.clip((x - edge) / soft + .5, 0, 1) if side == 'right' else np.clip((edge - x) / soft + .5, 0, 1)
        _feather[k] = Image.fromarray((np.repeat(a[None, :], H, 0) * 255).astype(np.uint8))
    return _feather[k]
def r_photo(fr, st, sc):
    k = sc['_lt']; dur = sc['t1'] - sc['t0']; p = (k - .3 * (1 - math.exp(-k / .3))) / max(dur * .85, .1); mode = sc.get('mode', 'full')
    ph = video_frame(sc, k) if sc.get('video') else photo(sc['img'])
    if mode == 'full':
        im = kenburns(ph, p, *sc.get('kb', (1.04, 1.12, .5, .5)))
        g = np.clip((np.arange(W) - W * .1) / (W * .7), 0, 1); g = (1 - g) ** 1.4 * 120          # 左側輕壓暗讓大字站得住
        lay = Image.new('RGBA', (W, H), INK + (0,)); lay.putalpha(Image.fromarray(np.repeat(g[None, :], H, 0).astype(np.uint8))); im.alpha_composite(lay)
        tx = 150; ty = sc.get('ty', 430)
    else:   # inset：K 線滿版照常播（背景），照片用羽化遮罩從一側融進來（前景）
        im, _ = fullbleed(fr, zoom=1.06, cx=.5, cy=.45); dark(im, 110)
        side = sc.get('side', 'right'); pimg = kenburns(ph, p, *sc.get('kb', (1.04, 1.1, .5, .5)))
        reveal_p = ease(k / .6); m = feather_mask(side).point(lambda v: int(v * reveal_p))
        pimg.putalpha(m); im.alpha_composite(pimg)
        tx = 150 if side == 'right' else int(W * .52); ty = sc.get('ty', 360)
    y = ty
    for j, (lt, ln, sz) in enumerate(sc.get('lines', [])):
        big = sz >= 90
        img = text(ln, sz, 900 if big else 700, TEXT, grad=big)
        put(im, mask_up(img, (st - lt) / .55), tx, y, sh=True); y += img.height + 14
    im.alpha_composite(vignette(.38))
    if not sc.get('video'): credit(im, sc['img'])
    return im


_stk = {}
def r_sticker(im, sc):
    if sc['img'] not in _stk:
        a = Image.open(os.path.join(ROOT, f"shorts/assets/unsplash/{sc['img']}.png")).convert('RGBA')
        if sc.get('h'): h_ = sc['h']; a = a.resize((round(a.width * h_ / a.height), h_), Image.LANCZOS)
        else: w_ = sc.get('w', 260); a = a.resize((w_, round(a.height * w_ / a.width)), Image.LANCZOS)
        x = np.asarray(a).astype(np.float32); lum = x[..., :3].mean(2, keepdims=True)
        x[..., :3] = x[..., :3] * .6 + lum * .4                          # 降飽和，融進盤面
        sh = Image.fromarray(x.astype(np.uint8)).split()[3].filter(ImageFilter.GaussianBlur(14))
        _stk[sc['img']] = (Image.fromarray(x.astype(np.uint8)), sh)
    a, sh = _stk[sc['img']]; k = sc['_lt']; dur = sc.get('show', 2.2)
    q = min(ease(k / .4), ease((dur - k) / .4)) if k < dur else 0
    if q <= 0: return
    cx, cy = sc['at']; dy = int(10 * (1 - q)); x0, y0 = int(cx - a.width / 2), int(cy - a.height / 2) + dy
    shadow = Image.new('RGBA', a.size, (0, 0, 0, 0)); shadow.putalpha(sh.point(lambda v: int(v * .35 * q)))
    im.alpha_composite(shadow, (x0 + 6, y0 + 10))
    gw, gh = int(a.width * 1.1), 34; g = Image.new('L', (gw, gh), 0); ImageDraw.Draw(g).ellipse((0, 0, gw - 1, gh - 1), fill=int(150 * q))
    gs = Image.new('RGBA', (gw, gh), (0, 0, 0, 0)); gs.putalpha(g.filter(ImageFilter.GaussianBlur(9)))       # 腳下柔和地面陰影，不像浮在空中
    im.alpha_composite(gs, (x0 + (a.width - gw) // 2, y0 + a.height - gh // 2 - 4)); im.alpha_composite(fade(a, q), (x0, y0))
    credit(im, sc['img'].replace('-cut', ''))

FX = P.get('FX', [])
def fx_env(st, f, fin=.3, fout=.4):
    if st < f['t0'] or st > f['t1']: return 0
    return min(ease_io((st - f['t0']) / fin), ease_io((f['t1'] - st) / fout))
def punch(st):
    z, c = 1.0, None
    for f in FX:
        if f['kind'] == 'punch':
            q = fx_env(st, f, .45, .45)
            if q > 0: z, c = 1 + (f.get('z', 1.06) - 1) * q, f.get('c')
    return z, c
def draw_fx(im, st, reg):
    x0, y0, rw, rh = reg; sx, sy = W / rw, H / rh
    P_ = lambda x, y: ((x - x0) * sx, (y - y0) * sy)
    for f in FX:
        q = fx_env(st, f)
        if q <= 0 or f['kind'] == 'punch': continue
        if f['kind'] == 'zs':      # 常駐中樞框（像在 TradingView 上畫的矩形）：細線＋淡填色，右緣跟著回放的 K 線往右長
            x1 = float(np.interp(st, *zip(*f['grow']))) if f.get('grow') else f['box'][2]
            a, b = P_(*f['box'][:2]); c, d = P_(x1, f['box'][3]); col = f.get('color', (86, 196, 214))
            o = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ImageDraw.Draw(o).rectangle((a, b, c, d), fill=col + (int(26 * q),), outline=col + (int(230 * q),), width=3); im.alpha_composite(o)
            continue
        if f['kind'] == 'stroke':  # 纏論的「筆」：從一個分型畫到下一個分型，金色細線＋柔光，畫完常駐，累積成走勢結構
            (ax, ay), (bx, by) = P_(*f['p0']), P_(*f['p1']); u = ease_io((st - f['t0']) / f.get('draw', .8))
            if P.get('FRONT'):     # 回放素材：筆的線不能跑在 K 線前面，跟著回放的最右一根一起長
                xf = float(np.interp(st, *zip(*P['FRONT']))); u = min(u, max(0., (xf - f['p0'][0]) / max(f['p1'][0] - f['p0'][0], 1)))
            ex, ey = ax + (bx - ax) * u, ay + (by - ay) * u
            L = Image.new('L', (W, H), 0); ImageDraw.Draw(L).line((ax, ay, ex, ey), fill=255, width=7)
            g = Image.new('RGBA', (W, H), GOLD + (0,)); g.putalpha(L.filter(ImageFilter.GaussianBlur(9)).point(lambda v: int(v * .55 * q))); im.alpha_composite(g)
            o = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(o)
            d.line((ax, ay, ex, ey), fill=GOLD_HI + (int(225 * q),), width=3)
            for cx_, cy_ in ((ax, ay),) + (((ex, ey),) if u > .98 else ()):
                d.ellipse((cx_ - 5, cy_ - 5, cx_ + 5, cy_ + 5), fill=GOLD_HI + (int(255 * q),))
            im.alpha_composite(o); continue
        if f['kind'] == 'tag':     # 進場點標籤：點下方金色三角＋文字，標出來後常駐（像在盤上寫 1、2、2'、3）
            x_, y_ = P_(*f['at']); o = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(o); g = f.get('gap', 14)
            tri = [(x_, y_ + g), (x_ - 13, y_ + g + 22), (x_ + 13, y_ + g + 22)]
            d.polygon([(a + 0, b + 3) for a, b in tri], fill=(0, 0, 0, int(160 * q))); d.polygon(tri, fill=GOLD_HI + (int(255 * q),))
            im.alpha_composite(o); t_ = text(f['text'], f.get('size', 40), 900, GOLD_HI)
            if f.get('side') == 'left': put(im, t_, int(x_ - 26 - t_.width), int(y_ + g + 11 - t_.height / 2), q, sh=True)   # 貼近畫面下緣時改放左邊，避開字幕
            else: put(im, t_, int(x_ - t_.width / 2), int(y_ + g + 30), q, sh=True)
            continue
        if f['kind'] == 'glow':
            a, b = P_(*f['box'][:2]); c, d = P_(*f['box'][2:]); col = GOLD
            L = Image.new('L', (W, H), 0); ImageDraw.Draw(L).rectangle((a, b, c, d), outline=255, width=6)
            g = Image.new('RGBA', (W, H), col + (0,)); g.putalpha(L.filter(ImageFilter.GaussianBlur(10)).point(lambda v: int(min(255, v * 2) * q))); im.alpha_composite(g)
            o = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ImageDraw.Draw(o).rectangle((a, b, c, d), fill=col + (int(24 * q),), outline=col + (int(255 * q),), width=3); im.alpha_composite(o)
        elif f['kind'] == 'pulse':
            cx, cy = P_(*f['at']); r0 = f.get('r', 46) * sx; k = st - f['t0']
            o = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(o)
            L = Image.new('L', (W, H), 0); ImageDraw.Draw(L).ellipse((cx - r0 * 1.25, cy - r0 * 1.25, cx + r0 * 1.25, cy + r0 * 1.25), outline=int(110 * q), width=int(r0 * .35))   # 只發光環，中間透明不擋標記
            g = Image.new('RGBA', (W, H), GOLD + (0,)); g.putalpha(L.filter(ImageFilter.GaussianBlur(24))); im.alpha_composite(g)
            d.ellipse((cx - r0, cy - r0, cx + r0, cy + r0), outline=GOLD + (int(235 * q),), width=4)
            for ph in (0, .5):
                u = ((k / 1.1) + ph) % 1; r = r0 * (1 + .9 * u)
                d.ellipse((cx - r, cy - r, cx + r, cy + r), outline=GOLD + (int(170 * q * (1 - u)),), width=3)
            im.alpha_composite(o)
        elif f['kind'] == 'arrow':
            (ax, ay), (bx, by) = P_(*f['p0']), P_(*f['p1']); u = ease_io((st - f['t0']) / .6)
            ex, ey = ax + (bx - ax) * u, ay + (by - ay) * u; ang = math.atan2(by - ay, bx - ax)
            o = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(o); c_ = TEXT + (int(255 * q),)
            d.line((ax, ay, ex, ey), fill=c_, width=6)
            if u > .15: d.polygon([(ex + 22 * math.cos(ang), ey + 22 * math.sin(ang)), (ex + 20 * math.cos(ang + 2.4), ey + 20 * math.sin(ang + 2.4)), (ex + 20 * math.cos(ang - 2.4), ey + 20 * math.sin(ang - 2.4))], fill=c_)
            sh = o.copy(); sh.putalpha(o.split()[3].filter(ImageFilter.GaussianBlur(6)).point(lambda v: v // 2))
            blk = Image.new('RGBA', (W, H), (0, 0, 0, 0)); blk.paste((0, 0, 0, 255), mask=sh.split()[3]); im.alpha_composite(blk, (0, 3)); im.alpha_composite(o)

TDUR = {'cut': .2, 'dip': .6, 'push': .42, 'zoom': .4, 'iris': .5, 'wipe': .5, 'flash': .5, 'fade': .4}
_yy, _xx = np.mgrid[0:H, 0:W]; _RAD = np.hypot(_xx - W / 2, (_yy - H / 2) * 1.1); _XR = np.arange(W)[None, :].repeat(H, 0)
def _scale(img, z):
    w_, h_ = int(W * z), int(H * z); r_ = img.resize((w_, h_), Image.BILINEAR)
    if z >= 1: return r_.crop(((w_ - W) // 2, (h_ - H) // 2, (w_ - W) // 2 + W, (h_ - H) // 2 + H))
    o_ = Image.new('RGBA', (W, H), INK + (255,)); o_.paste(r_, ((W - w_) // 2, (H - h_) // 2)); return o_
def _mask(a): return Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8))
def transition(k, a, b, q):
    q = min(max(q, 0), 1); e = ease_io(q)
    if k == 'wipe':   # 柔邊遮罩由左往右擦出
        return Image.composite(b, a, _mask(((W + 420) * e - _XR) / 420))
    if k == 'push':   # 舊畫面往左推出（帶視差、壓暗），新畫面從右推入
        off = int(W * e); a2 = a.copy(); dark(a2, 140 * e)
        o_ = Image.new('RGBA', (W, H), INK + (255,)); o_.paste(a2, (-int(off * .5), 0)); o_.paste(b, (W - off, 0)); return o_
    if k == 'zoom':   # 穿越推進：舊畫面放大淡出、新畫面從微縮推到正常
        return Image.blend(_scale(a, 1 + .22 * e), _scale(b, 1.06 - .06 * e), e)
    if k == 'iris':   # 由中心柔光圈打開
        return Image.composite(b, a, _mask((e * 1180 - _RAD) / 220))
    if k == 'dip':    # 章節切換：先壓暗再亮起
        o_ = (a if q < .5 else b).copy(); dark(o_, 255 * (1 - abs(q - .5) * 2) * .92); return o_
    if k == 'flash':  # 全片只用一次：關鍵瞬間香檳金閃光
        o_ = Image.blend(a, b, min(1, q * 2.5)); fl = max(0, 1 - abs(q - .22) / .3) * .5
        if fl > 0: o_.alpha_composite(Image.new('RGBA', (W, H), (255, 244, 222, int(255 * fl))))
        return o_
    return Image.blend(a, b, e)

# 去除原片 TradingView 上的「纏中說禪」文字標籤（含選取框與滑鼠游標）：每格模板比對位置，再用周圍背景修補
import cv2
_WM = np.load(os.path.join(ROOT, 'shorts/assets/wm_chanzhong.npy'))
def clean(a):
    for (mx0, my0, mx1, my1) in P.get('MASKS', []):    # 原片座標；用框邊緣的中位色填平（瀏覽器彈窗等）
        a = np.array(a); y0_, y1_, x0_, x1_ = max(my0 - CY_, 0), max(my1 - CY_, 0), max(mx0 - CX_, 0), max(mx1 - CX_, 0)
        if y1_ > y0_ and x1_ > x0_:
            ring = np.concatenate([a[max(y0_ - 3, 0):y0_, x0_:x1_].reshape(-1, 3), a[y0_:y1_, x1_:x1_ + 3].reshape(-1, 3)])
            a[y0_:y1_, x0_:x1_] = np.median(ring, 0).astype(np.uint8) if len(ring) else a[y0_:y1_, x0_:x1_]
    g = cv2.cvtColor(a, cv2.COLOR_RGB2GRAY); r = cv2.matchTemplate(g, _WM, cv2.TM_CCOEFF_NORMED); _, mx, _, (x, y) = cv2.minMaxLoc(r)
    if mx < .55: return a
    th, tw = _WM.shape; m = np.zeros(g.shape, np.uint8); m[max(y - 9, 0):y + th + 18, max(x - 11, 0):x + tw + 24] = 255
    return cv2.inpaint(np.ascontiguousarray(a), m, 6, cv2.INPAINT_TELEA)

FR = {}
def grab(t):
    if t not in FR:
        r = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{t:.3f}', '-i', SRC, '-frames:v', '1', '-vf', f'crop={CW_}:{CH_}:{CX_}:{CY_}',
                            '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
        FR[t] = clean(np.frombuffer(r, np.uint8).reshape(CH_, CW_, 3))
    return FR[t]
CX_, CY_, CW_, CH_ = P['CHART']
_sw, _sh = map(int, subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', SRC],
                                   capture_output=True, text=True).stdout.strip().split(',')[:2])
if CX_ + CW_ > _sw or CY_ + CH_ > _sh:   # 超出時 ffmpeg 會把裁切往內推，FX 座標就會整片偏掉
    sys.exit(f'CHART 超出原片：{P["CHART"]}（格式是 x, y, 寬, 高；原片 {_sw}×{_sh}）')
SCENES = P.get('SCENES', [])
def scene_at(st, c=None):
    for sc in SCENES:
        if sc['t0'] <= st < sc['t1']:
            # 段落只是邊緣擦到場景（重疊不到 0.3 秒）就不算：避免開場大標題在別段結尾閃一下
            if c is not None and min(sc['t1'], c['segs'][-1][1]) - max(sc['t0'], c['segs'][0][0]) < .3: continue
            return sc
    return None
# 場景在段落結束前不到 0.3 秒就結束 → 延到段落結束（否則最後一兩格露出盤面，下一個轉場變成從盤面開始＝看起來像硬切）
for c_ in clips:
    ce = c_['segs'][-1][1]
    for sc in SCENES:
        if c_['s'] < sc['t1'] < ce and ce - sc['t1'] < .3 and not any(o is not sc and o['t0'] <= sc['t1'] < o['t1'] for o in SCENES):
            sc['t1'] = ce + .01

def draw(sc, kind, fr, st, t, lt, chap, ch_t):
    if kind == 'quote': im = r_quote(fr, st, sc)
    elif kind == 'card': im = r_card(fr, st, sc)
    elif kind == 'name':
        foc = sc.get('focus', [[0, None]])[0][1] if sc.get('focus') else None
        dfn = sc['defs'][foc][0][1] if foc is not None else None
        im = sc_name(fr, st - sc['o0'], focus=foc, define=dfn, mini=zone_mini if foc == 0 else None)
    elif kind == 'zoom': im = sc_zoom(grab(sc['freeze']), lt, sc['box'], sc['to'], sc['label'], sc.get('sub', ''))
    elif kind == 'data': im = sc_data(fr, lt, sc['csv'], sc.get('big', sc['label']), sc['source'])
    elif kind == 'zone': im = r_zone(fr, st, sc)
    elif kind == 'map': im = r_map(fr, st, sc)
    elif kind == 'rail': im = r_title(fr, st, sc)
    elif kind == 'photo': im = r_photo(fr, st, sc)
    elif kind == 'sticker':     # 盤面照常（主視覺），去背小圖短暫點綴在空白處
        kk = t - ch_t; im, _ = fullbleed(fr, zoom=1.0 + .05 * min(kk / 12, 1), cx=.5, cy=.45); im.alpha_composite(vignette(.3))
        r_sticker(im, sc)
    else:
        kk = t - ch_t; pz, pc = punch(st); cx_, cy_ = pc if pc else (.5, .45)
        im, reg = fullbleed(fr, zoom=(1.0 + .05 * min(kk / 12, 1)) * pz, cx=cx_, cy=cy_)
        im.alpha_composite(vignette(.3)); draw_fx(im, st, reg); chapter_title(im, kk, chap)
    return im

if not PART: fetch_videos()
def plan_of(c): return [(c['s'], c['n'])] if c.get('free_video') else [(a_, round((b_ - a_) * FPS)) for a_, b_ in c['segs']]
def prepass():
    """不畫圖只走時間軸：先決定每個場景的起點和所有音效事件（平行渲染時各段才一致）。"""
    ev = []; prev_ch = None; last_key = last_kind = last_ch = None
    for ci, c in enumerate(clips):
        if c['chapter'] != prev_ch:
            prev_ch = c['chapter']
            if ci: ev.append(('chapter', c['t0']))
        i = 0
        for a_, m_ in plan_of(c):
            for k_ in range(m_):
                st = a_ + k_ / FPS; t = c['t0'] + i / FPS; i += 1; sc = scene_at(st, c)
                if sc and 'o0' not in sc:
                    sc['o0'] = st; sc['ot0'] = t; ev.append(('scene', t))
                    for nt, _ in sc.get('nodes', []): ev.append(('node', t + (nt - st) / 1.0))
                kind = sc['kind'] if sc else None; key = id(sc) if sc else ('chart', c['chapter'])
                if last_key is not None and key != last_key:
                    tk_ = sc.get('tr') if sc and sc.get('tr') else ('dip' if c['chapter'] != last_ch else 'wipe' if kind == 'photo' else
                           'push' if last_kind == 'photo' else 'zoom' if kind in ('zoom', 'data') else 'iris' if kind in ('name', 'zone') else 'fade')
                    ev.append(('trans', t, tk_))
                if sc and sc.get('flash_at') and 0 <= st - sc['flash_at'] < .5 and '_fpre' not in sc: sc['_fpre'] = 1; ev.append(('trans', t, 'flash'))
                last_key, last_kind, last_ch = key, kind, c['chapter']
    return ev
EVENTS = prepass(); EVENTS.append(('chapter', MAIN))
JOBS = int(os.environ.get('CR_JOBS', os.cpu_count() or 1))
if PART: A_, B_, PJ, PN = map(int, PART.split(':'))
else: A_, B_, PJ, PN = 0, len(clips), 0, 1
LAST_PART = PJ == PN - 1
SKIP_RENDER = False
if not PART and JOBS > 1 and len(clips) > 1:     # 平行渲染：依格數切成 JOBS 段，各開一個子程序，最後無損接起來
    tot = sum(c['n'] for c in clips); bounds = [0]; acc = 0
    for ci, c in enumerate(clips[:-1]):
        acc += c['n']
        if acc >= tot * len(bounds) / JOBS and len(bounds) < JOBS: bounds.append(ci + 1)
    bounds.append(len(clips)); nparts = len(bounds) - 1
    print(f'平行渲染：{nparts} 段同時算', flush=True)
    procs = [subprocess.Popen([sys.executable, os.path.abspath(__file__), sys.argv[1]], env=dict(os.environ, CR_PART=f'{bounds[j]}:{bounds[j + 1]}:{j}:{nparts}'))
             for j in range(nparts)]
    if any(p.wait() for p in procs): sys.exit('子程序渲染失敗')
    lst = os.path.join(OUT, 'parts.txt'); open(lst, 'w').write(''.join(f"file 'part_{j}.mp4'\n" for j in range(nparts)))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', os.path.join(OUT, 'video.mp4')], check=True)
    for j in range(nparts): os.remove(os.path.join(OUT, f'part_{j}.mp4'))
    os.remove(lst); SKIP_RENDER = True
if not SKIP_RENDER:
    enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{VW}x{VH}' if VERT else f'{W}x{H}', '-r', FPS_RATE, '-i', '-',
                            '-c:v', 'libx264', '-preset', 'medium', '-crf', '14', '-pix_fmt', 'yuv420p', os.path.join(OUT, f'part_{PJ}.mp4' if PART else 'video.mp4')], stdin=subprocess.PIPE)
    _ev = []; prev_ch, ch_t = None, 0; last_im = None; last_key = None; tr = None; last_kind = None; last_ch = None; prev_draw = None; last_fr = None
    for ci, c in enumerate(clips):
        if c['chapter'] != prev_ch:
            prev_ch, ch_t = c['chapter'], c['t0']
            if ci: _ev.append(('chapter', c['t0']))
        if ci < A_ - 1 or ci >= B_: continue
        warm = PART is not None and ci == A_ - 1          # 預熱：只畫上一段最後 2 格，讓交界的轉場接得上
        plan = plan_of(c); i0 = 0
        if warm:
            a_, m_ = plan[-1]; k2 = min(2, m_); i0 = c['n'] - k2; plan = [(a_ + (m_ - k2) / FPS, k2)]
        def frames():
            for a_, m_ in plan:
                dd = subprocess.Popen(['ffmpeg', '-v', 'error', '-ss', f'{a_:.3f}', '-i', SRC, '-t', f'{m_ / FPS + .2:.3f}', '-r', FPS_RATE, '-frames:v', str(m_),
                                       '-vf', f'crop={CW_}:{CH_}:{CX_}:{CY_}', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
                for k_ in range(m_): yield dd.stdout.read(CW_ * CH_ * 3), a_ + k_ / FPS
                dd.stdout.close(); dd.wait()
        fr = None
        for i, (buf, st) in enumerate(frames()):
            if len(buf) == CW_ * CH_ * 3: fr = clean(np.frombuffer(buf, np.uint8).reshape(CH_, CW_, 3))
            t = c['t0'] + (i + i0) / FPS; sc = scene_at(st, c)
            if sc and 'o0' not in sc:
                sc['o0'] = st; sc['ot0'] = t; _ev.append(('scene', t))
                for nt, _ in sc.get('nodes', []): _ev.append(('node', t + (nt - st) / 1.0))
            kind = sc['kind'] if sc else None
            lt = (t - sc['ot0']) if sc else 0          # 場景內的「成片時間」：連續動態都用它，去掉停頓的剪接點不會讓推鏡跳格
            if sc: sc['_lt'] = lt
            im = draw(sc, kind, fr, st, t, lt, c['chapter'], ch_t)
            # 轉場不再全部交叉淡化：依情境輪替 擦出 / 推移 / 穿越推進 / 光圈 / 暗場 / 單次閃白
            key = id(sc) if sc else ('chart', c['chapter'])
            if last_key is not None and key != last_key:
                tk_ = sc.get('tr') if sc and sc.get('tr') else ('dip' if c['chapter'] != last_ch else 'wipe' if kind == 'photo' else
                       'push' if last_kind == 'photo' else 'zoom' if kind in ('zoom', 'data') else 'iris' if kind in ('name', 'zone') else 'fade')
                tr = (last_im, t, tk_, prev_draw); _ev.append(('trans', t, tk_))
            elif last_key is not None and i == 0 and ci:      # 同一場景內的剪接點：0.2 秒微溶接，背景 K 線不硬跳
                tr = (last_im, t, 'cut', None)
            if tr and t - tr[1] < TDUR.get(tr[2], .45):
                old = tr[0]
                if tr[3] is not None:      # 舊畫面在轉場期間繼續動（不凍結成靜止圖）
                    psc, pkind, pchap, pch_t, pst, pt = tr[3]; ost = pst + (t - pt)     # 舊場景用自己的時間往前推
                    if psc is not None: psc['_lt'] = t - psc['ot0']
                    old = draw(psc, pkind, last_fr, ost, t, psc['_lt'] if psc else 0, pchap, pch_t)
                im = transition(tr[2], old, im, (t - tr[1]) / TDUR.get(tr[2], .45))
            if sc and sc.get('flash_at') and 0 <= st - sc['flash_at'] < .5:     # 單次閃光（香檳金），落在關鍵句
                if 'flashed' not in sc: sc['flashed'] = 1; _ev.append(('trans', t, 'flash'))
                q_ = (st - sc['flash_at']) / .5; im.alpha_composite(Image.new('RGBA', (W, H), (255, 240, 214, int(255 * .36 * ease_io(min(1, q_ / .3)) * (1 - max(0, q_ - .3) / .7) ** 2))))
            last_key, last_kind, last_ch = key, kind, c['chapter']; last_im = im.copy(); prev_draw = (sc, kind, c['chapter'], ch_t, st, t); last_fr = fr
            im.alpha_composite(low_gradient()); _prog[0] = t / MAIN
            if not VERT: ImageDraw.Draw(im).rectangle((0, 0, round(W * t / MAIN), 3), fill=GOLD + (170,))   # 頂部進度條
            if kind not in ('quote', 'card'):
                for s_, e_, img in caps:
                    if s_ <= t < e_:   # 淡入；後面沒有緊接的字幕就在段落結束前淡出（不突然消失）
                        nxt = any(abs(a2 - e_) < .05 for a2, _, _ in caps)
                        fout = 1 if nxt else ease((e_ - t) / .18)
                        draw_caption(im, sweep(img, (t - s_) / max(e_ - s_ - .25, .35)) if P.get('CAPTION_SWEEP') else img, min(ease((t - s_) / .15), fout))   # 逐字亮起預設關（使用者：不要卡拉 OK 感）
            footer(im)
            if not warm: enc.stdin.write(emit(im))
            else: _vcap.clear()
        if warm: continue
        print(f"  {c['t0']:6.1f}s  {c['caps'][0][1] if c.get('caps') else ''}", flush=True)

    # ---------- 片尾（短）----------
    E = P.get('END', {}); _ev.append(('chapter', MAIN)); bg = CN.depth_bg(fr, 0, darkness=.7)
    OUTRO = P.get('OUTRO')
    if LAST_PART:
        if OUTRO:   # 動態品牌片尾：盤面縮小淡出成背景 → LOGO 浮現 → 主標 → 三項內容 → 加入社群
            logo = Image.open(os.path.join(ROOT, OUTRO['logo'])).convert('RGBA'); lh = OUTRO.get('logo_h', 210)
            logo = logo.resize((round(logo.width * lh / logo.height), lh), Image.LANCZOS)
            glow = logo.copy(); glow.putalpha(logo.split()[3].filter(ImageFilter.GaussianBlur(18)))
            base_im, _ = fullbleed(fr, zoom=1.0, cx=.5, cy=.45); base_im = base_im.convert('RGBA'); blur_im = base_im.filter(ImageFilter.GaussianBlur(10))
            def ctext(im, img, y, q, dy=14):
                if q > 0: put(im, fade(img, q), int(W / 2 - img.width / 2), int(y + dy * (1 - q)), sh=True)
            T_label = text(OUTRO.get('brand', '纏道漫長'), 34, 700, GOLD_HI, track=6)
            T_title = text(OUTRO['title'], 84, 900, TEXT)
            T_feat = text(OUTRO['features'], 34, 500, TEXT)
            T_cta = text(OUTRO['cta'], 42, 700, GOLD_HI, track=4)
        for i in range(round(END * FPS)):
            t = i / FPS
            if OUTRO:
                im = Image.new('RGBA', (W, H), INK + (255,))
                e = ease_io(t / 1.2); sc_ = 1 - .16 * e
                src = Image.blend(base_im, blur_im, e)
                sw, sh_ = int(W * sc_), int(H * sc_); s2 = src.resize((sw, sh_), Image.BILINEAR)
                s2.putalpha(int(255 * (1 - .8 * e))); im.alpha_composite(s2, ((W - sw) // 2, (H - sh_) // 2))
                im.alpha_composite(vignette(.5))
                q = ease((t - .25) / .75)
                if q > 0:
                    z = .94 + .06 * q; L_ = logo.resize((int(logo.width * z), int(logo.height * z)), Image.LANCZOS); G_ = glow.resize(L_.size, Image.LANCZOS)
                    x_, y_ = W // 2 - L_.width // 2, 250 - L_.height // 2 + int(16 * (1 - q))
                    im.alpha_composite(fade(G_, q * .55), (x_, y_)); im.alpha_composite(fade(L_, q), (x_, y_))
                ctext(im, T_label, 392, ease((t - .6) / .6))
                ctext(im, T_title, 448, ease((t - 1.2) / .6), 20)
                lq = ease_io((t - 1.6) / .7)
                if lq > 0: ImageDraw.Draw(im).line((W / 2 - 520 * lq, 590, W / 2 + 520 * lq, 590), fill=GOLD + (200,), width=2)
                ctext(im, T_feat, 622, ease((t - 2.3) / .6))
                ctext(im, T_cta, 712, ease((t - 3.1) / .6))
                footer(im)
                if t < .5 and last_im is not None: im = Image.blend(last_im, im, ease_io(t / .5))
                enc.stdin.write(emit(im, t / .8)); continue
            im = bg.copy()
            put(im, mask_up(text('纏道漫長', 130, 900, TEXT, grad=True, track=8), t / .6), 150, 360, sh=True)
            y = 560
            for j, (ln, sz, col) in enumerate(E.get('lines', [])):
                put(im, mask_up(text(ln, sz + 18, 700, TEXT), (t - .4 - j * .25) / .5), 154, y, sh=True); y += 80
            footer(im)
            a = min(1, max(0, (END - t) / .9))
            if a < 1: dark(im, 255 * (1 - a))
            if t < .5 and last_im is not None: im = Image.blend(last_im, im, ease_io(t / .5))   # 柔和溶接進片尾，不硬切
            enc.stdin.write(emit(im, t / .8))
    enc.stdin.close(); enc.wait()
if PART: sys.exit(0)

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
MF = P.get('MUSIC_FILE') and os.path.join(ROOT, P['MUSIC_FILE'])
if MF and os.path.exists(MF):   # 真實配樂（Mixkit 免費授權）；先降速 1/SPEED，成片加速後回到原曲速度
    raw_m = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(P.get('MUSIC_START', 0)), '-i', MF, '-af', f'atempo={1 / SPEED:.5f}',
                            '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
    m_ = np.frombuffer(raw_m, np.float32)[:N]; music[:len(m_)] = m_
    music /= (np.sqrt(np.mean(music ** 2)) + 1e-9) / .1
    music *= np.minimum(1, t / 1.5) * np.minimum(1, (TOTAL - t) / 3.0)
elif P.get('MUSIC', True):
    prog = [[45, 52, 57, 60], [41, 48, 53, 57], [48, 55, 60, 64], [43, 50, 55, 59]]   # Am F C G，低音域、長音
    bar = 6.0; idx = (t // bar).astype(int) % len(prog); pos = t % bar
    env = np.minimum(1, pos / 1.2) * np.minimum(1, (bar - pos) / 1.2)
    for v_ in range(4):
        fq = 440 * 2 ** ((np.array([ch[v_] for ch in prog])[idx] - 69) / 12)
        ph = np.cumsum(2 * np.pi * fq / SR)
        music += (np.sin(ph) + .25 * np.sin(2 * ph + .3)) * env * (.05 if v_ else .07)
    music = np.convolve(music, np.ones(24) / 24, 'same')
    music *= np.minimum(1, t / 2.5) * np.minimum(1, (TOTAL - t) / 2.5)
if MF or P.get('MUSIC', True):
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
wn = np.random.default_rng(7).standard_normal(int(.5 * SR)); wn = np.convolve(wn, np.ones(40) / 40, 'same')
wt = np.arange(len(wn)) / SR; whoosh = wn * np.sin(np.pi * wt / .5) ** 3 * .05
for ev in EVENTS:
    kind_, at = ev[0], ev[1]
    if kind_ == 'chapter': add(swell, at - .3)
    elif kind_ == 'node': add(tick, at)
    elif kind_ == 'trans' and ev[2] in ('push', 'zoom', 'wipe'): add(whoosh, at - .15)
    elif kind_ == 'trans' and ev[2] == 'flash': add(swell * 1.4, at - .25)
def fx_out(st):
    for c in clips:
        if c['segs'][0][0] - .05 <= st <= c['segs'][-1][1] + .05: return c['t0'] + src2out(c, st)
    return None
def tone(fs, dur, dec, amp):
    tt_ = np.arange(int(dur * SR)) / SR; y = sum(np.sin(2 * np.pi * f_ * tt_) * g_ for f_, g_ in fs)
    return (y * np.exp(-tt_ * dec) * np.minimum(1, tt_ / .004) * amp).astype(np.float32)
ping = tone([(1568, 1), (2352, .45), (3136, .2)], .9, 6, .022)                     # 光圈：清脆的鈴聲
tt_ = np.arange(int(.45 * SR)) / SR
thump = (np.sin(2 * np.pi * np.cumsum(70 * np.exp(-tt_ * 6) + 38) / SR) * np.exp(-tt_ * 9) * .16).astype(np.float32)   # 推近：低頻重擊
air = np.random.default_rng(3).standard_normal(int(.7 * SR)); air = air - np.convolve(air, np.ones(12) / 12, 'same')
shimmer = (air * np.sin(np.pi * np.arange(len(air)) / len(air)) ** 2 * .012).astype(np.float32)   # 金框：細微的空氣聲
rl = np.arange(int(1.3 * SR)) / SR; rn = np.random.default_rng(5).standard_normal(len(rl)); rn = rn - np.convolve(rn, np.ones(30) / 30, 'same')
riser = (rn * (rl / rl[-1]) ** 2.5 * .035 + np.sin(2 * np.pi * np.cumsum(180 + 500 * (rl / rl[-1]) ** 2) / SR) * (rl / rl[-1]) ** 3 * .02).astype(np.float32)
used = []
for f in FX:
    at = fx_out(f['t0'])
    if at is None or any(abs(at - u) < .25 for u in used): continue
    used.append(at)
    if f['kind'] == 'pulse': add(ping, at)
    elif f['kind'] == 'arrow': add(whoosh * .9, at - .08)
    elif f['kind'] == 'glow': add(shimmer, at - .1)
    elif f['kind'] == 'punch': add(thump, at)
add(thump * .8, .02); add(shimmer * 1.5, .0)                                        # 開場大標題落下
if P.get('OUTRO'):
    add(riser, MAIN - 1.25); add(thump, MAIN + .95); add(ping * .8, MAIN + 1.0)     # 片尾：上升 → logo 落地
mix = voice + music + sfx
write_wav(os.path.join(OUT, 'audio.wav'), np.tanh(mix * 1.05) * .92)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(OUT, 'video.mp4'), '-i', os.path.join(OUT, 'audio.wav'),
                '-filter_complex', f'[0:v]setpts=PTS/{SPEED}[v];[1:a]atempo={SPEED},loudnorm=I=-14:TP=-1.5[a]', '-map', '[v]', '-map', '[a]',
                '-c:v', 'libx264', '-crf', '16', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-r', str(FPS_OUT), '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', '-fps_mode', 'cfr',
                '-movflags', '+faststart', os.path.join(OUT, 'final.mp4')], check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(P.get('COVER_AT', 2.0)), '-i', os.path.join(OUT, 'final.mp4'), '-frames:v', '1',
                os.path.join(OUT, 'cover.png')], check=True)
open(os.path.join(OUT, 'caption.txt'), 'w').write(P.get('CAPTION', '').strip() + '\n')
for f in ('video.mp4', 'audio.wav', 'raw.wav', 'den.wav', 'voice.npy'):
    if os.path.exists(os.path.join(OUT, f)): os.remove(os.path.join(OUT, f))
print('完成 →', os.path.join(OUT, 'final.mp4'))
