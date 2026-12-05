# 12/4 實盤分析 AMA 精華：量子議題 → BTC 週線 4萬6～4萬9 支撐 → 跌破可能看 3萬3
# 原片是兩段螢幕錄影接起來的（shorts/src/ama.mp4）：
#   0–172.6s   ama-a.mp4（10:37 錄，BTC 週線支撐）
#   172.6s 起  ama-b.mp4（10:43 錄，量子議題；只有約 20 秒有講話）
# 合併指令：ffmpeg -i ama-a.mp4 -i ama-b.mp4 -filter_complex "...concat=n=2:v=1:a=1" ama.mp4（兩段都轉成 30fps）
# 實盤分析片，畫面本來就是真實 K 線。
SRC = 'shorts/src/ama.mp4'
B = 172.6               # 第二段（量子）在合併檔裡的起點
SPEED = 1.15            # 濃縮重點、加速
GAP = 0
TIGHT = True
SQUEEZE = .25
SMOOTH_CUTS = True
DENOISE = True
DECLICK = True
HATS = 0
MUSIC_VOL = 0
SHAKE, FLASH = 6, 60
BOOM_VOL, WHOOSH_VOL = .45, 0
LAYOUT = 'landscape'
CROP_LANDSCAPE = (70, 130, 1440, 810)  # K 線圖區（去掉分頁列、工具列、右邊報價欄、價格軸、下方時間列）
CROP = CROP_LANDSCAPE
CAPTION_STYLE = 'plain'
ICONS = {'discord': 'shorts/assets/discord.png'}
BADGE = dict(path='shorts/assets/xiaoyi-badge.png', width=170, opacity=.92, skip=['hook'])
FOOTER = '教學分享・非投資建議'

CHAPTERS = {
    'hook': ('實盤分析', '比特幣會到 [3萬3]？'),
    'c1': ('① 量子議題', '[不是]新話題'),
    'c2': ('② 週線支撐', '[4萬6～4萬9]'),
    'c3': ('③ 如果跌破', '[第一次測試]不能破'),
    'finale': ('實盤分析', '先別預設立場'),
}

Z = (1.0, 1.0, .5, .5)
CLIPS = [
    # 開頭鉤子：約 3 秒，一口氣講完，畫面照原片播
    dict(s=109.65, e=113.35, chapter='hook', zoom=Z, squeeze=.15, free_video=True, boom=[112.5],
         caps=[(109.65, '接下來可能要看到'), (112.4, '[3萬3]的比特幣')]),
    # ① 量子議題（第二段）
    dict(s=B + 30.85, e=B + 38.65, chapter='c1', zoom=Z,
         caps=[(B + 30.85, '量子這類議題'), (B + 32.7, '早在很久以前'), (B + 35.3, '就被很多人討論過了')]),
    dict(s=B + 39.15, e=B + 42.25, chapter='c1', zoom=Z,
         caps=[(B + 39.15, '這[不是最近]才發生的事')]),
    dict(s=B + 43.35, e=B + 50.95, chapter='c1', zoom=Z,
         caps=[(B + 43.35, '只是因為近期的時事'), (B + 47.2, '[AI] 的部分'), (B + 49.4, '這個話題被[重新炒作]了')]),
    # ② 週線支撐（第一段）
    dict(s=42.05, e=49.15, chapter='c2', zoom=Z,
         caps=[(42.05, '前一個波段的低點'), (43.9, '就是[支撐]'), (45.3, '連續出現多次的低點'), (48.3, '就是[更強大的支撐]')]),
    dict(s=55.8, e=65.4, chapter='c2', zoom=Z,
         caps=[(55.8, '當前走勢下來測試'), (59.5, '會遇到[比較強大的支撐]'), (62.0, '就在 [4萬9～4萬6] 這個區間')]),
    dict(s=81.85, e=85.4, chapter='c2', zoom=Z,
         caps=[(81.85, '也是[高機率反彈]的位置')]),
    # ③ 如果跌破
    dict(s=102.35, e=105.05, chapter='c3', zoom=Z,
         caps=[(102.35, '這裡[絕對不能]被跌破'), (103.8, '第一次測試不能破')]),
    dict(s=105.15, e=108.7, chapter='c3', zoom=Z,
         caps=[(105.15, '如果第一次測試'), (106.5, '4萬6～4萬9 [直接失效]')]),
    dict(s=150.95, e=158.95, chapter='c3', zoom=Z,
         caps=[(150.95, '跌破之後'), (151.8, '回來踩原本的支撐'), (156.1, '[支撐轉壓力]'), (158.4, '繼續往下')]),
    dict(s=159.95, e=161.15, chapter='c3', zoom=Z, boom=[160.8],
         caps=[(159.95, '可能就會來 [3萬3]')]),
    # 收尾：風險講完，回到「不用預設立場」
    dict(s=162.45, e=166.05, chapter='finale', zoom=Z,
         caps=[(162.45, '但真的[不用太擔憂]'), (164.4, '我相信第一次[會彈]')]),
    dict(s=166.25, e=170.8, chapter='finale', zoom=Z,
         caps=[(166.25, '週線級別的支撐'), (168.2, '可[不是開玩笑]的')]),
]

# ---------- 重點感（實盤畫面會平移，用重點卡不畫線）----------
CHAPTER_INTRO = True
KEYS = [
    dict(t0=42.05, t1=85.4, lines=[(43.9, '前低＝支撐'), (48.3, '多次前低＝更強支撐'), (62.0, '週線支撐：4萬6～4萬9')]),
    dict(t0=102.35, t1=161.15, lines=[(102.35, '第一次測試不能破'), (156.1, '跌破 → 支撐轉壓力'), (159.95, '下看 3萬3')]),
]

END_CARD = dict(dur=9, step=1.0, badge=270, fade=.9, out=2.2, boom=False, kwcolor=(232, 186, 110), lines=[
    ('4萬9，守得住嗎？', 84),
    ('完整分析　看 [分析區直播回放]', 66),
    ('[纏道漫長]　{discord} Discord 見', 52),
])
COVER_AT = 0.5

CAPTION = '''
比特幣會到 3萬3 嗎？
量子議題不是新話題，只是被 AI 時事重新炒作。
週線級別看 4萬6～4萬9 支撐，第一次測試不能破；
真的跌破、支撐轉壓力，才要留意 3萬3 的風險。
完整實盤分析在分析區直播回放。

#比特幣 #BTC #實盤分析 #技術分析 #纏論
'''
