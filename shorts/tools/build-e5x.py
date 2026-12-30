#!/usr/bin/env python3
"""ed-123：左邊 TradingView 回放（無聲）＋右邊手機講解的聲音 → shorts/src/e5x.mp4
盤面跟著講解走：講到哪一段，回放就推進到那根 K 線（右邊手機畫面完全不用，只取聲音）。
用法：python3 shorts/tools/build-e5x.py <TV 回放.mp4> <講解.mp4> [開場配音.wav]
開場配音（講者聲音複製講的「為什麼它能精準回踩？」）會接在 137.0s 之後，畫面停在最後一格。"""
import subprocess, sys, numpy as np
TV, VO = sys.argv[1], sys.argv[2]
INTRO = sys.argv[3] if len(sys.argv) > 3 else None
OUT = 'shorts/src/e5x.mp4'
# 回放右緣 x（原片像素）對應回放秒數（乾淨版錄影：指標說明收起來；4.25s 起每秒約推進 15.6px）
RE = [(4.25, 437), (5, 448), (10, 526), (15, 604), (20, 683), (25, 759), (30, 837), (35, 914), (40, 992), (43.0, 1037)]
tv_at = lambda x: float(np.interp(x, [r for _, r in RE], [t for t, _ in RE]))
# （講解秒數, 盤面畫到的 x）：講到該點時，K 線剛好走到那裡
KEYS = [(0, 445), (3.4, 445), (8.2, 530), (8.7, 530), (17.0, 565), (17.6, 565), (28.1, 596), (34.1, 596), (39.7, 668),
        (40.7, 668), (47.0, 705), (47.6, 705), (54.9, 717), (64.0, 717), (66.0, 754), (73.6, 754), (79.3, 781),
        (80.0, 781), (84.6, 787), (89.2, 787), (95.4, 852), (137.0, 852)]
parts, fc = [], []
for i, ((n0, x0), (n1, x1)) in enumerate(zip(KEYS, KEYS[1:])):
    d = n1 - n0; t0, t1 = tv_at(x0), tv_at(x1)
    if x1 > x0:
        fc.append(f"[0:v]trim={t0:.3f}:{t1:.3f},setpts=(PTS-STARTPTS)*{d / (t1 - t0):.5f},fps=30,trim=duration={d:.3f}[v{i}]")
    else:
        fc.append(f"[0:v]trim={t0:.3f}:{t0 + .1:.3f},setpts=PTS-STARTPTS,fps=30,tpad=stop_mode=clone:stop_duration={d:.3f},trim=duration={d:.3f}[v{i}]")
    parts.append(f"[v{i}]")
ins = ['-i', TV, '-i', VO]
if INTRO:   # 講解 0–137s，接著 0.3s 靜音＋開場配音＋0.5s；畫面最後一格延長
    fc.append(''.join(parts) + f"concat=n={len(parts)}:v=1:a=0,setsar=1,trim=duration=137,tpad=stop_mode=clone:stop_duration=4[v]")
    fc.append("[1:a]aresample=48000,aformat=channel_layouts=mono,apad,atrim=duration=137.3[a0];[2:a]aresample=48000,aformat=channel_layouts=mono,apad=pad_dur=1.5[a1];[a0][a1]concat=n=2:v=0:a=1[a]")
    ins += ['-i', INTRO]; amap = '[a]'; dur = '140.5'
else:
    fc.append(''.join(parts) + f"concat=n={len(parts)}:v=1:a=0,setsar=1[v]"); amap = '1:a'; dur = '136.6'
subprocess.run(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', ';'.join(fc), '-map', '[v]', '-map', amap,
                '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
                '-t', dur, OUT], check=True)
print('ok', OUT)
