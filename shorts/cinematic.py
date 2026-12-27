# 「纏道漫長」cinematic 視覺模組：現代財經 Motion Graphics ＋ 金融紀錄片質感
#   - K 線滿版或大比例，經過調色（提亮、加對比、高光偏香檳銅金）
#   - 背景層次：放大模糊的實盤 K 線＋低對比網格＋價格數字紋理＋銅金光暈，建立景深
#   - 大字動態標題（Noto Sans TC Black、銅金漸層字），遮罩揭露、鏡頭推進、數據動畫
#   - 日常字幕：畫面下方中央、大字、柔和投影（不用粗描邊）
# 用法（代表畫面）：python3 shorts/cinematic.py frames shorts/projects/ed-intro.py
import os, sys, math, csv, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
W, H = 1920, 1080
INK, PANEL, TEXT, GOLD = (21, 23, 27), (38, 42, 48), (245, 245, 245), (197, 165, 117)
GOLD_HI, GOLD_LO = (236, 208, 150), (170, 132, 78)
MUTED = (170, 175, 184)

# ---------- 字型 ----------
FD = os.path.join(HERE, 'out', '_fonts'); _fc = {}; _nd = {}
def _font(kind, w, size):
    k = (kind, w, size)
    if k not in _fc:
        f = '/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc' if kind == 'wqy' else os.path.join(FD, f'{kind}-{w}.woff2')
        _fc[k] = ImageFont.truetype(f, size)
    return _fc[k]
def _has(f, ch):
    if f not in _nd: _nd[f] = bytes(f.getmask('\uffff'))
    return bytes(f.getmask(ch)) != _nd[f]
def _pick(ch, w, size):
    if ord(ch) < 0x2000: return _font('inter', {900: 700, 700: 700, 600: 600}.get(w, 500), size)
    f = _font('tc', 900 if w >= 900 else (700 if w >= 600 else 500), size)
    return f if _has(f, ch) else _font('wqy', 0, size)

def text(t, size, w=500, color=TEXT, hl=None, track=0, grad=False):
    """[括號] 內的字用 hl 色（預設銅金漸層）。grad=True 整行用銅金漸層。"""
    runs, on = [], False
    for part in t.replace(']', '[').split('['):
        for ch in part:
            f = _pick(ch, w, size)
            if runs and runs[-1][1] is f and runs[-1][2] == on: runs[-1][0] += ch
            else: runs.append([ch, f, on])
        on = not on
    asc = max(f.getmetrics()[0] for _, f, _ in runs); desc = max(f.getmetrics()[1] for _, f, _ in runs)
    wd = int(sum(sum(f.getlength(c) + track for c in r) for r, f, _ in runs)) + 6
    hh = asc + desc + 6
    m_main = Image.new('L', (wd, hh)); m_hl = Image.new('L', (wd, hh))
    dm, dh = ImageDraw.Draw(m_main), ImageDraw.Draw(m_hl); x = 3
    for r, f, h_ in runs:
        for c in r:
            (dh if (h_ or grad) else dm).text((x, 3 + asc), c, font=f, fill=255, anchor='ls'); x += f.getlength(c) + track
    out = Image.new('RGBA', (wd, hh), color + (0,)); out.putalpha(m_main)
    if hl is not None or grad or any(h_ for *_, h_ in runs):
        g = gold_fill((wd, hh)) if hl is None else Image.new('RGBA', (wd, hh), hl + (255,))
        g.putalpha(m_hl); out.alpha_composite(g)
    return out

def gold_fill(size):
    w, h = size; y = np.linspace(0, 1, h)[:, None]
    col = np.array(GOLD_HI) * (1 - y) + np.array(GOLD_LO) * y
    a = np.dstack([np.repeat(col[:, None, :], w, 1), np.full((h, w, 1), 255)]).astype(np.uint8)
    return Image.fromarray(a, 'RGBA')

def shadow(img, r=14, alpha=.55, off=(0, 4)):
    """柔和投影：讓字在亮背景上也讀得清楚（不是粗描邊）。"""
    a = img.split()[3].filter(ImageFilter.GaussianBlur(r)).point(lambda v: int(v * alpha))
    out = Image.new('RGBA', (img.width + r * 4, img.height + r * 4)); sh = Image.new('RGBA', out.size, (0, 0, 0, 0))
    sh.paste((0, 0, 0, 255), (r * 2 + off[0], r * 2 + off[1]), a); out.alpha_composite(sh); out.alpha_composite(img, (r * 2, r * 2))
    return out, r * 2

def ease(x): x = min(max(x, 0), 1); return 1 - (1 - x) ** 3
def ease_io(x): x = min(max(x, 0), 1); return x * x * (3 - 2 * x)
def fade(img, a):
    if a >= .999: return img
    c = img.copy(); c.putalpha(c.split()[3].point(lambda v: int(v * max(a, 0)))); return c
def mask_up(img, p):
    """遮罩揭露：文字從下方升起，超出遮罩的部分看不到。"""
    p = ease(p)
    if p <= 0: return None
    out = Image.new('RGBA', img.size); off = int((1 - p) * img.height * .9)
    out.alpha_composite(img.crop((0, 0, img.width, img.height - off)), (0, off)); return fade(out, min(1, p * 1.6))
def wipe(img, p, soft=40):
    p = ease(p)
    if p <= 0: return None
    if p >= 1: return img
    c = img.copy(); a = np.array(c.split()[3]).astype(float); w = img.width * p
    ramp = np.clip((w - np.arange(img.width)) / soft, 0, 1); c.putalpha(Image.fromarray((a * ramp[None, :]).astype(np.uint8))); return c
def put(im, img, x, y, a=1, sh=False):
    if img is None or a <= .002: return
    if sh: img, o = shadow(img); x, y = x - o, y - o
    im.alpha_composite(fade(img, a), (int(x), int(y)))

# ---------- 調色、背景層 ----------
def grade(rgb, lift=.06, contrast=1.14, warm=.10):
    """提亮、加對比，高光往香檳銅金偏。"""
    x = rgb.astype(np.float32) / 255
    x = np.clip((x - .5) * contrast + .5 + lift, 0, 1)
    lum = x.mean(2, keepdims=True); g = np.array(GOLD, np.float32) / 255
    x = x * (1 - warm * lum) + g * warm * lum
    return (np.clip(x, 0, 1) * 255).astype(np.uint8)

_vig = {}
def vignette(strength=.38):
    if strength not in _vig:
        yy, xx = np.mgrid[0:H, 0:W]; r = np.sqrt(((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2)
        a = (np.clip((r - .65) / .75, 0, 1) ** 1.6 * 255 * strength).astype(np.uint8)
        v = Image.new('RGBA', (W, H), (8, 9, 11, 0)); v.putalpha(Image.fromarray(a)); _vig[strength] = v
    return _vig[strength]

SAFE = (60, 105, 1253, 705)      # 原片 K 線區裡乾淨的部分（不含工具列、買賣按鈕），16:9
def fullbleed(fr, zoom=1.0, cx=.5, cy=.5, region=None):
    """K 線滿版：裁切區域放大到 1920×1080，調色＋銳化。"""
    h, w = fr.shape[:2]; zoom = max(zoom, 1.0)
    if region is None and SAFE: region0 = SAFE
    else: region0 = None
    if region0 and zoom == 1.0: region = region0
    if region0 and region is None:
        sx, sy, sw, sh = region0; rw, rh = sw / zoom, sh / zoom
        x0 = sx + min(max(cx * sw - rw / 2, 0), sw - rw); y0 = sy + min(max(cy * sh - rh / 2, 0), sh - rh); region = (x0, y0, rw, rh)
    if region: x0, y0, rw, rh = region
    else:
        rw, rh = w / zoom, h / zoom; x0 = min(max(cx * w - rw / 2, 0), w - rw); y0 = min(max(cy * h - rh / 2, 0), h - rh)
    x0, y0 = max(x0, 0), max(y0, 0); rw, rh = min(rw, w - x0), min(rh, h - y0)
    im = Image.fromarray(grade(fr)).resize((W, H), Image.LANCZOS, box=(x0, y0, x0 + rw, y0 + rh))   # 次像素裁切，推鏡不抖
    return im.filter(ImageFilter.UnsharpMask(radius=1.4, percent=60, threshold=2)).convert('RGBA'), (x0, y0, rw, rh)

def depth_bg(fr, t=0.0, darkness=.55, seed=3):
    """景深背景：放大模糊的實盤 K 線（緩慢推移）＋網格＋價格數字紋理＋銅金光暈。"""
    h, w = fr.shape[:2]; z = 1.35 + .02 * t
    rw, rh = w / z, h / z; x0 = (w - rw) * (.35 + .01 * t % .3); y0 = (h - rh) * .45
    im = Image.fromarray(grade(fr, lift=0)).resize((W, H), Image.BILINEAR, box=(x0, y0, x0 + rw, y0 + rh))
    im = im.filter(ImageFilter.GaussianBlur(7)).convert('RGBA')
    im.alpha_composite(Image.new('RGBA', (W, H), INK + (int(255 * darkness),)))
    lay = Image.new('RGBA', (W, H)); d = ImageDraw.Draw(lay)
    for gx in range(0, W, 96): d.line((gx, 0, gx, H), fill=GOLD + (12,))
    for gy in range(0, H, 96): d.line((0, gy, W, gy), fill=GOLD + (12,))
    rng = np.random.default_rng(seed); f = _font('inter', 500, 18)
    for col in range(0, W, 240):
        yo = (t * 22 + rng.uniform(0, 400)) % 120
        for row in range(-1, 11):
            v = 62000 + rng.normal(0, 9000)
            d.text((col + 20, row * 120 + yo), f'{v:,.1f}', font=f, fill=TEXT + (16,))
    im.alpha_composite(lay)
    glow = Image.new('L', (W, H)); ImageDraw.Draw(glow).ellipse((W * .55, -H * .3, W * 1.25, H * .7), fill=90)
    gl = Image.new('RGBA', (W, H), GOLD + (0,)); gl.putalpha(glow.filter(ImageFilter.GaussianBlur(160)).point(lambda v: int(v * .55)))
    im.alpha_composite(gl)
    return im

# ---------- 字幕（下方中央、大字、最多兩行）----------
CAP_SIZE = 54
def caption_img(t):
    """[括號] 內的重點詞上金色（text 的 hl）。"""
    plain = t.replace('[', '').replace(']', '')
    lines = [t]
    if text(plain, CAP_SIZE).width > 1500:
        best, bi, depth = 1e9, len(t) // 2, 0
        for i, ch in enumerate(t):
            depth += (ch == '[') - (ch == ']')
            if depth == 0 and ch in '，、；：' and abs(i - len(t) / 2) < best: best, bi = abs(i - len(t) / 2), i + 1
        lines = [t[:bi].rstrip('，'), t[bi:]]
    ls = [text(l, CAP_SIZE, 700, TEXT) for l in lines]
    img = Image.new('RGBA', (max(l.width for l in ls), sum(l.height for l in ls) + 6 * (len(ls) - 1))); y = 0
    for l in ls: img.alpha_composite(l, ((img.width - l.width) // 2, y)); y += l.height + 6
    return img
def draw_caption(im, cap, a=1):
    if cap is None: return
    sh, o = shadow(cap, r=12, alpha=.75, off=(0, 3))
    put(im, sh, (W - cap.width) // 2 - o, 1000 - cap.height - o, a)

_lowgrad = None
def low_gradient():
    """下方很淡的暗部（只為了字幕可讀，不是厚重黑漸層）。"""
    global _lowgrad
    if _lowgrad is None:
        a = (np.clip((np.arange(H) - (H - 260)) / 260, 0, 1) ** 1.4 * 120).astype(np.uint8)
        g = Image.new('RGBA', (W, H), (10, 11, 13, 0)); g.putalpha(Image.fromarray(np.repeat(a[:, None], W, 1))); _lowgrad = g
    return _lowgrad

def footer(im):
    f = text('教學分享 · 非投資建議', 20, 500, MUTED); put(im, f, W - 96 - f.width, 46)

# ---------- 場景 ----------
def sc_hook(fr, k, lines):
    """鉤子：滿版 K 線慢慢推近＋暗化，巨大標題遮罩升起，重點詞銅金漸層。"""
    im, _ = fullbleed(fr, zoom=1.08 + .04 * min(k / 6, 1), cx=.55, cy=.4)
    im.alpha_composite(Image.new('RGBA', (W, H), INK + (150,))); im.alpha_composite(vignette(.5))
    put(im, text(lines[0], 46, 700, GOLD_HI), 150, 300, ease(k / .5), sh=True)
    put(im, mask_up(text(lines[1], 104, 900, TEXT), (k - .5) / .7), 150, 380, sh=True)
    put(im, mask_up(text(lines[2], 132, 900, TEXT, hl=None), (k - 1.4) / .7), 150, 530, sh=True)
    d = ImageDraw.Draw(im); d.line((150, 720, 150 + 560 * ease((k - 1.8) / .8), 720), fill=GOLD + (255,), width=4)
    return im

def sc_name(fr, k, focus=None, define=None, mini=None):
    """名字拆解：景深背景上四個巨大字；focus 的字銅金漸層、其他字退成淡色；定義大字＋小圖解前景疊加。"""
    im = depth_bg(fr, k)
    chars = '纏中說禪'; x0, y0, step = 150, 210, 330
    for j, ch in enumerate(chars):
        a = ease((k - j * .12) / .5)
        hot = focus == j
        img = text(ch, 280, 900, TEXT if not hot else TEXT, grad=hot)
        if focus is not None and not hot: img = fade(img, .22)
        put(im, mask_up(img, (k - j * .12) / .55), x0 + j * step, y0, a, sh=hot)
    if focus is not None and define:
        xs = x0 + focus * step
        d = ImageDraw.Draw(im); d.line((xs + 10, y0 + 330, xs + 10 + 260 * ease((k - .6) / .6), y0 + 330), fill=GOLD + (255,), width=5)
        put(im, mask_up(text(define, 76, 900, TEXT, hl=None), (k - .8) / .6), x0, y0 + 380, sh=True)
    if mini: mini(im, k)
    im.alpha_composite(vignette(.35))
    return im

def zone_mini(im, k, box=(1180, 600, 560, 230)):
    """前景小圖解：價格在中樞區間裡來回。"""
    x0, y0, w, h = box; top, bot = y0 + h * .3, y0 + h * .7
    lay = Image.new('RGBA', (W, H)); d = ImageDraw.Draw(lay)
    d.rectangle((x0, top, x0 + w, bot), fill=GOLD + (40,)); d.line((x0, top, x0 + w, top), fill=GOLD + (220,), width=2); d.line((x0, bot, x0 + w, bot), fill=GOLD + (220,), width=2)
    n = 120; p = ease(k / 2.2); pts = []
    for i in range(int(n * p) + 1):
        u = i / n; yy = .05 + u / .12 * .45 if u < .12 else .5 + .17 * math.sin((u - .12) / .88 * 2 * math.pi * 2.5)
        pts.append((x0 + w * u, y0 + h * yy))
    if len(pts) > 1: d.line(pts, fill=TEXT + (240,), width=3, joint='curve')
    im.alpha_composite(lay)
    put(im, text('中樞', 34, 900, GOLD_HI), x0 + w + 18, top - 4, ease(k / .6))

def sc_zoom(frz, k, box, region_to, label, sub):
    """K 線局部放大：滿版實盤畫面推近到中樞，中樞內銅金染色、四角框線，大字標籤前景疊加。"""
    p = ease_io(k / 1.4); h, w = frz.shape[:2]
    sx0, sy0, sw0, sh0 = SAFE if SAFE else (0, 0, w, h)        # 從安全區（不含 TradingView 工具列）開始推近
    x0 = sx0 + (region_to[0] - sx0) * p; y0 = sy0 + (region_to[1] - sy0) * p; rw = sw0 + (region_to[2] - sw0) * p; rh = sh0 + (region_to[3] - sh0) * p
    im, reg = fullbleed(frz, region=(x0, y0, rw, rh))
    def m(xx, yy): return (xx - reg[0]) / reg[2] * W, (yy - reg[1]) / reg[3] * H
    (a0, b0), (a1, b1) = m(box[0], box[1]), m(box[2], box[3]); a1 = min(a1, W - 4)
    q = ease((k - .9) / .7)
    dark = np.full((H, W), int(130 * q), np.uint8); dark[int(max(b0, 0)):int(min(b1, H)), int(max(a0, 0)):int(min(a1, W))] = 0
    lay = Image.new('RGBA', (W, H), INK + (0,)); lay.putalpha(Image.fromarray(dark))
    lay2 = Image.new('RGBA', (W, H)); d2 = ImageDraw.Draw(lay2)
    d2.rectangle((a0, b0, a1, b1), fill=GOLD + (int(16 * q),))
    L = 46
    for (cx_, cy_, sx, sy) in ((a0, b0, 1, 1), (a1, b0, -1, 1), (a0, b1, 1, -1), (a1, b1, -1, -1)):
        d2.line((cx_, cy_, cx_ + sx * L * q, cy_), fill=GOLD_HI + (int(255 * q),), width=5); d2.line((cx_, cy_, cx_, cy_ + sy * L * q), fill=GOLD_HI + (int(255 * q),), width=5)
    im = Image.alpha_composite(im, lay); im.alpha_composite(lay2)
    if label: put(im, mask_up(text(label, 120, 900, TEXT, grad=True), (k - 1.1) / .6), a0 + 20, b0 - 170, sh=True)
    if sub: put(im, mask_up(text(sub, 44, 700, TEXT), (k - 1.5) / .6), a0 + 26, b1 + 24, sh=True)
    im.alpha_composite(vignette(.3))
    return im

def sc_data(fr, k, csvp, title, source):
    """數據動畫：景深背景上滿寬的上證指數月線，面積銅金漸層、峰值數字計數、標題大字。"""
    im = depth_bg(fr, k, darkness=.62)
    rows = [(r['month'], float(r['close'])) for r in csv.DictReader(open(os.path.join(ROOT, csvp)))]
    vals = np.array([v for _, v in rows]); x0, x1, y0, y1 = 150, 1770, 330, 860; hi = 6500
    p = ease((k - .2) / 2.0); n = max(2, int(len(rows) * p))
    pts = [(x0 + (x1 - x0) * i / (len(rows) - 1), y1 - (y1 - y0) * v / hi) for i, v in enumerate(vals[:n])]
    lay = Image.new('RGBA', (W, H)); d = ImageDraw.Draw(lay)
    for g in range(0, 6001, 2000):
        yy = y1 - (y1 - y0) * g / hi; d.line((x0, yy, x1, yy), fill=TEXT + (26,)); d.text((x1 + 12, yy - 12), f'{g:,}', font=_font('inter', 500, 20), fill=MUTED + (200,))
    poly = pts + [(pts[-1][0], y1), (x0, y1)]
    m = Image.new('L', (W, H)); ImageDraw.Draw(m).polygon(poly, fill=255)
    area = Image.new('RGBA', (W, H)); yy = np.linspace(0, 1, H)[:, None]
    a = (np.clip((yy * H - y0) / (y1 - y0), 0, 1)); al = ((1 - a) * 110 + 10).astype(np.uint8)
    area_np = np.zeros((H, W, 4), np.uint8); area_np[..., :3] = GOLD; area_np[..., 3] = np.repeat(al, W, 1)
    area = Image.fromarray(area_np, 'RGBA'); area.putalpha(Image.fromarray(np.minimum(np.array(area.split()[3]), np.array(m))))
    lay.alpha_composite(area); d.line(pts, fill=GOLD_HI + (255,), width=4, joint='curve')
    for yr in range(2000, 2030, 5):
        i = next((i for i, (mo, _) in enumerate(rows) if mo.startswith(str(yr))), None)
        if i is not None: d.text((x0 + (x1 - x0) * i / (len(rows) - 1) - 22, y1 + 14), str(yr), font=_font('inter', 500, 20), fill=MUTED + (220,))
    im.alpha_composite(lay)
    imax = int(vals.argmax())
    if n > imax:
        mx, my = x0 + (x1 - x0) * imax / (len(rows) - 1), y1 - (y1 - y0) * vals[imax] / hi
        q = ease((k - .2 - 2.0 * imax / len(rows)) / .5); cnt = vals[imax] * ease((k - .2 - 2.0 * imax / len(rows)) / .9)
        dd = ImageDraw.Draw(im); dd.ellipse((mx - 9, my - 9, mx + 9, my + 9), fill=GOLD_HI + (int(255 * q),))
        put(im, text(f'{cnt:,.0f}', 64, 700, TEXT, grad=True), mx + 26, my - 60, q, sh=True)
        put(im, text(rows[imax][0].replace('-', ' / '), 24, 600, MUTED), mx + 30, my + 14, q)
    put(im, mask_up(text(title, 96, 900, TEXT), k / .6), 150, 120, sh=True)
    put(im, text(source, 20, 500, MUTED), 154, 238, ease((k - .8) / .6))
    im.alpha_composite(vignette(.3))
    return im

def sc_breakout(fr, k, labels):
    """禪＝破解之道：滿版 K 線暗化，前景畫出中樞與突破線（銅金），巨大標題與關鍵詞分層。"""
    im, _ = fullbleed(fr, zoom=1.12 + .03 * min(k / 8, 1), cx=.5, cy=.45)
    im.alpha_composite(Image.new('RGBA', (W, H), INK + (140,)))
    x0, x1, y0, y1 = 140, 1500, 430, 900; top, bot = y0 + (y1 - y0) * .35, y0 + (y1 - y0) * .7
    lay = Image.new('RGBA', (W, H)); d = ImageDraw.Draw(lay)
    d.rectangle((x0, top, x1, bot), fill=GOLD + (34,)); d.line((x0, top, x1, top), fill=GOLD + (200,), width=2); d.line((x0, bot, x1, bot), fill=GOLD + (200,), width=2)
    pts = []
    for i in range(161):
        u = i / 160; yy = .05 + u / .1 * .45 if u < .1 else .52 + .14 * math.sin((u - .1) / .9 * 2 * math.pi * 3) * (1 - .2 * u)
        pts.append((x0 + (x1 - x0) * u * .92, y0 + (y1 - y0) * yy))
    d.line(pts, fill=TEXT + (220,), width=3, joint='curve')
    bt = ease((k - .4) / 1.2); ex, ey = pts[-1][0] + (1780 - pts[-1][0]) * bt, pts[-1][1] + (180 - pts[-1][1]) * bt
    d.line((pts[-1][0], pts[-1][1], ex, ey), fill=GOLD_HI + (255,), width=7)
    im.alpha_composite(lay)
    glow = Image.new('L', (W, H)); ImageDraw.Draw(glow).ellipse((ex - 90, ey - 90, ex + 90, ey + 90), fill=140)
    gl = Image.new('RGBA', (W, H), GOLD_HI + (0,)); gl.putalpha(glow.filter(ImageFilter.GaussianBlur(50))); im.alpha_composite(gl)
    put(im, mask_up(text(labels[0], 150, 900, TEXT, grad=True), (k - .3) / .6), 140, 110, sh=True)
    xx = 150
    for j, lb in enumerate(labels[1:]):
        img = text(lb, 56, 700, TEXT); put(im, mask_up(img, (k - 1.0 - j * .5) / .5), xx, 330, sh=True); xx += img.width + 60
    put(im, text('中樞', 34, 900, GOLD_HI), x1 + 20, top - 6)
    im.alpha_composite(vignette(.35))
    return im

def sc_map(fr, k, nodes, active, title):
    """學習地圖：滿版 K 線暗化當背景，橫向大字節點，講到的節點放大點亮，其他退淡；最後一站銅金。"""
    im, _ = fullbleed(fr, zoom=1.1, cx=.5, cy=.5)
    im.alpha_composite(Image.new('RGBA', (W, H), INK + (180,))); im.alpha_composite(vignette(.4))
    put(im, mask_up(text(title, 92, 900, TEXT), k / .6), 140, 150, sh=True)
    d = ImageDraw.Draw(im); x0, x1, y = 170, 1750, 560; step = (x1 - x0) / (len(nodes) - 1)
    d.line((x0, y, x0 + (x1 - x0) * min(1, (active + .5) / (len(nodes) - 1)), y), fill=GOLD + (200,), width=3)
    d.line((x0, y, x1, y), fill=TEXT + (40,), width=2)
    for i, lb in enumerate(nodes):
        xx = x0 + step * i; on = i <= active; cur = i == active; fin = i == len(nodes) - 1
        r = 14 if cur else 8
        d.ellipse((xx - r, y - r, xx + r, y + r), fill=(GOLD_HI if on else (90, 94, 102)) + (255,))
        img = text(lb, 64 if cur else 40, 900 if cur else 700, TEXT, grad=(cur or (fin and on)))
        if not on: img = fade(img, .35)
        put(im, img, xx - img.width // 2, y + (40 if i % 2 == 0 else -40 - img.height), 1, sh=cur)
    return im

# ---------- 代表畫面 ----------
def grab(src, t, crop):
    cx, cy, cw, ch = crop
    r = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{t:.3f}', '-i', src, '-frames:v', '1', '-vf', f'crop={cw}:{ch}:{cx}:{cy}',
                        '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
    return np.frombuffer(r, np.uint8).reshape(ch, cw, 3)

if __name__ == '__main__' and sys.argv[1] == 'frames':
    P = {}; exec(open(sys.argv[2], encoding='utf-8').read(), P)
    src = os.path.join(ROOT, P['SRC']); crop = P['CHART']; out = os.path.join(HERE, 'out', 'styleframes'); os.makedirs(out, exist_ok=True)
    def finish(im, cap, name):
        im.alpha_composite(low_gradient()); draw_caption(im, caption_img(cap) if cap else None); footer(im)
        im.convert('RGB').save(os.path.join(out, name), quality=95); print(name)
    f40 = grab(src, 40.0, crop)
    finish(sc_hook(grab(src, 158.0, crop), 3.0, ['纏中說禪的最終境界', '將糾纏的行情與人心', '轉變成[不糾纏]的狀態']), None, '1-hook.png')
    finish(sc_name(grab(src, 103.0, crop), 2.4, focus=0, define='價格的[重疊區間]', mini=zone_mini), '第一個字「纏」，代表價格的重疊區間', '2-name.png')
    finish(sc_zoom(f40, 2.4, (251, 345, 1353, 541), (150, 200, 900, 506), '中樞', '買賣雙方的陣地戰 · 多空博弈'), '代表買賣雙方的陣地戰', '3-zoom.png')
    finish(sc_data(grab(src, 184.0, crop), 3.2, 'shorts/assets/sse-composite-monthly.csv', 'A 股 · [上證指數]',
                   '資料：Yahoo Finance（000001.SS，月線收盤）'), '早期就被發現，非常適合 A 股的市場環境', '4-data.png')
    finish(sc_breakout(grab(src, 146.0, crop), 2.6, ['破解之道', '開竅', '領悟', '平靜']), '在困境中慢慢找到平靜', '5-breakout.png')
    finish(sc_map(grab(src, 221.0, crop), 1.5, ['K 線', '分型', '筆', '線段', '中樞', '走勢類型', '買賣點'], 4, '從 K 線到[買賣點]'),
           'K 線、分型、筆、線段、中樞、走勢類型', '6-map.png')
