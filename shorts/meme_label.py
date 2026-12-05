# 用法：python3 shorts/meme_label.py shorts/projects/<名稱>.py
# 迷因影片：只在指定的鏡頭裡，在人物旁邊浮現一個標籤（例如把病床上的男生標成「BTC」），鏡頭一切走標籤就消失。
# 設定檔：SRC、OUT、LABELS = [dict(t0, t1, text, at=(x, y) 標籤中心, arrow=(x, y) 箭頭指向的位置, size)]
import sys, os, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

P = {}
exec(open(sys.argv[1], encoding='utf-8').read(), P)
SRC = P['SRC']
out = os.path.join(os.path.dirname(__file__), 'out', os.path.splitext(os.path.basename(sys.argv[1]))[0])
os.makedirs(out, exist_ok=True)
info = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width,height,r_frame_rate',
                       '-of', 'csv=p=0', SRC], capture_output=True, text=True).stdout.strip().split(',')
W, H = int(info[0]), int(info[1]); a_, b_ = info[2].split('/'); FPS = int(a_) / int(b_)
FONT = os.path.join(os.path.dirname(__file__), 'out', '_fonts', 'tc-900.woff2')
COLOR = tuple(P.get('COLOR', (247, 147, 26)))   # 比特幣橘

def label_img(text, size):
    f = ImageFont.truetype(FONT, size); st = max(size // 9, 6)
    w = int(f.getlength(text)) + st * 2 + 20; h = int(size * 1.4) + st * 2
    im = Image.new('RGBA', (w, h)); d = ImageDraw.Draw(im)
    d.text((st + 10, h // 2), text, font=f, fill=COLOR + (255,), stroke_width=st, stroke_fill=(0, 0, 0), anchor='lm')
    sh = im.split()[3].filter(ImageFilter.GaussianBlur(8)).point(lambda v: v * .55)
    o = Image.new('RGBA', im.size); o.paste((0, 0, 0, 255), (0, 6), sh); o.alpha_composite(im)
    return o

for L in P['LABELS']: L['img'] = label_img(L['text'], L.get('size', 110))

def arrow(d, p0, p1, a):
    # 黑邊＋橘色的箭頭，從標籤指向頭
    v = np.array(p1, float) - np.array(p0, float); n = v / (np.linalg.norm(v) + 1e-9); q = np.array([-n[1], n[0]])
    tip = np.array(p1, float); base = tip - n * 34
    tri = [tuple(tip), tuple(base + q * 20), tuple(base - q * 20)]
    for wd, col in ((16, (0, 0, 0)), (8, COLOR)):
        d.line([tuple(p0), tuple(base)], fill=col + (int(255 * a),), width=wd)
    d.polygon(tri, fill=COLOR + (int(255 * a),), outline=(0, 0, 0, int(255 * a)), width=4)

dec = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', SRC, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', info[2], '-i', '-',
                        '-i', SRC, '-map', '0:v', '-map', '1:a?', '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p',
                        '-c:a', 'copy', '-movflags', '+faststart', os.path.join(out, 'final.mp4')], stdin=subprocess.PIPE)
i = 0
while True:
    buf = dec.stdout.read(W * H * 3)
    if len(buf) < W * H * 3: break
    t = i / FPS; im = Image.frombuffer('RGB', (W, H), buf).convert('RGBA')
    for L in P['LABELS']:
        if L['t0'] <= t < L['t1']:
            k = (t - L['t0']) / .22                       # 0.22 秒彈出：放大再縮回
            s = 1 + .35 * max(0, 1 - k) * (1 if k < 1 else 0) - .08 * np.sin(min(k, 1) * np.pi)
            a = min(1, k * 1.8)
            img = L['img']
            if abs(s - 1) > .01: img = img.resize((max(1, int(img.width * s)), max(1, int(img.height * s))), Image.BILINEAR)
            lay = Image.new('RGBA', (W, H)); d = ImageDraw.Draw(lay)
            if L.get('arrow'):
                cx, cy = L['at']; tx, ty = L['arrow']
                arrow(d, (cx + L['img'].width // 2 - 10, cy), (cx + (tx - cx) * min(1, k), cy + (ty - cy) * min(1, k)), a)
            cp = img.copy(); cp.putalpha(cp.split()[3].point(lambda v: int(v * a)))
            lay.alpha_composite(cp, (int(L['at'][0] - cp.width / 2), int(L['at'][1] - cp.height / 2)))
            im.alpha_composite(lay)
    enc.stdin.write(im.convert('RGB').tobytes()); i += 1
enc.stdin.close(); enc.wait(); dec.wait()
print('完成 →', os.path.join(out, 'final.mp4'), f'({i} 格)')
