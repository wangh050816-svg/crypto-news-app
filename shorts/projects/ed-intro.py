# 纏道漫長｜認識纏論：纏中說禪（原片：4:05 直播開場，TradingView 螢幕錄影 1920×1080 30fps）
# 渲染：python3 shorts/editorial.py shorts/projects/ed-intro.py → shorts/out/ed-intro/final.mp4（1920×1080、30fps）
# 這個檔就是剪輯專案：CLIPS（段落與字幕）、SCENES（圖解出現的時間，用原片秒數）改了重跑即可。
# 精華版：控制在 60 秒內（約 53 秒），語速 1.18 倍（atempo，不變音高）。
# 字幕校正：禪論→纏論、禪宗縮禪／慘中縮慘→纏中說禪、陣地站→陣地戰、慘→纏（第一字）／禪（第四字）。
# 拿掉：開場寒暄、聊天室互動、「從零開始／直播的意義」、重複的 A 股解釋、「意境很濃厚」等過場句。
# 順序調整：鉤子用原片 154s「最終境界」；A 股背景（原片 182s）接在「中國人發明」後面。分析觀點本身不改。
# 111–118s 的逐字時間戳原本擠在一起，已單獨重轉校正：那句是「代表的是買賣雙方的陣地戰，也是多空力量博弈的區域」。
SRC = 'shorts/src/ed1.mp4'
CHART = (70, 128, 1440, 810)      # 原片裡 K 線圖的區域
SQUEEZE = .25
SPEED = 1.18
MUSIC_VOL = .24
MUSIC_FILE = 'shorts/out/_music/598-we-will-get-it.mp3'   # Mixkit 免費授權；mp3 不進 git（fetch：assets.mixkit.co/music/598/598.mp3）
MUSIC_START = 4.0
FOOTER = '教學分享 · 非投資建議'
CHAPTERS = {'c1': ('01', '認識纏論'), 'c2': ('02', '纏｜中樞'), 'c3': ('03', '禪｜破解之道'), 'c4': ('04', '學習地圖')}

CLIPS = [
    # 鉤子（0 秒直接進入）
    dict(s=154.7, e=161.95, chapter='hook', squeeze=.2,
         caps=[(154.74, '纏中說禪的最終境界'), (156.84, '就是將糾纏的行情與人心'), (159.9, '轉變成不糾纏的狀態')]),
    # 01 認識纏論
    dict(s=73.58, e=75.6, chapter='c1', caps=[(73.58, '纏論又稱為「纏中說禪」')]),
    dict(s=63.45, e=68.3, chapter='c1', caps=[(63.5, '由中國人所發明的'), (65.86, '一套技術分析交易理論')]),
    dict(s=182.7, e=186.5, chapter='c1', caps=[(182.7, '早期就被發現'), (184.0, '非常適合 A 股的市場環境')]),
    # 02 纏：價格重疊區間＝中樞
    dict(s=101.96, e=105.6, chapter='c2', caps=[(101.96, '第一個字「纏」'), (102.94, '代表價格的重疊區間')]),
    dict(s=109.95, e=110.95, chapter='c2', caps=[(110.06, '也就是「中樞」')]),
    dict(s=112.3, e=117.15, chapter='c2', caps=[(112.34, '代表買賣雙方的陣地戰'), (115.24, '也是多空力量博弈的區域')]),
    dict(s=117.48, e=121.2, chapter='c2', caps=[(117.48, '這個「纏」也映射出'), (119.42, '人性的貪婪與糾結')]),
    # 03 禪：在中樞裡找到破解之道
    dict(s=138.9, e=141.0, chapter='c3', caps=[(138.94, '第四個字「禪」')]),
    dict(s=141.06, e=147.4, chapter='c3', caps=[(141.06, '是在這個陣地戰，也就是中樞裡'), (145.08, '找到一個破解之道')]),
    dict(s=147.5, e=153.65, chapter='c3', caps=[(147.5, '你會開竅、會領悟'), (149.8, '在困境中慢慢找到平靜')]),
    # 04 學習地圖
    dict(s=198.5, e=206.2, chapter='c4', caps=[(198.5, '纏論是一套全新的交易體系'), (202.82, '內部的邏輯關係與規則比較複雜')]),
    dict(s=216.5, e=223.4, chapter='c4', caps=[(216.56, '接下來會講解'), (218.16, 'K 線、分型、筆、線段、中樞、走勢類型')]),
    dict(s=233.5, e=240.6, chapter='c4', caps=[(233.52, '以及如何運用纏論'), (236.14, '在市場中找到'), (237.84, '最理想的買點與賣點')]),
]

# 圖解（時間用原片秒數）。全螢幕只給短的鉤子金句和名字拆解（K 線變暗留在背景）；長段一律用分割畫面，K 線繼續播。
SCENES = [
    dict(kind='quote', t0=154.0, t1=162.5, label='纏中說禪的最終境界',
         lines=[(156.84, '將糾纏的行情與人心，'), (159.9, '轉變成[不糾纏]的狀態。')]),
    dict(kind='name', t0=73.3, t1=75.7),
    # Unsplash 真實照片（shorts/assets/unsplash，credits.json 有攝影師與連結）
    dict(kind='photo', img='shanghai', mode='full', t0=63.3, t1=68.4, kb=(1.02, 1.1, .45, .55), ty=470,
         lines=[(63.5, '中國原創', 128), (65.86, '技術分析交易理論', 52)]),
    dict(kind='data', t0=182.5, t1=186.6, label='A 股 · 上證指數', big='A 股 · [上證指數]', title='[月收盤] 1997 – 2026', draw=2.4,
         csv='shorts/assets/sse-composite-monthly.csv', source='資料：Yahoo Finance（000001.SS，月線收盤）'),
    dict(kind='name', t0=101.7, t1=105.7, focus=[(102.0, 0)], defs={0: [(102.94, '價格的重疊區間', 44)]}),
    # K 線局部放大：用原片 40s 那一格（講者畫的中樞框），講到「中樞／陣地戰」時推近並描出中樞
    dict(kind='zoom', t0=109.8, t1=114.6, freeze=40.0, to=(150, 200, 900, 506), box=(251, 345, 1353, 541),
         zdur=1.2, odelay=.7, label='中樞', sub='多空博弈的區域'),
    dict(kind='photo', img='chess', video=dict(id=5339, url='https://assets.mixkit.co/videos/5339/5339-1080.mp4', at=0), mode='inset', side='right', t0=114.6, t1=117.25, ty=380,
         lines=[(115.24, '多空博弈', 128)]),
    dict(kind='photo', img='stress', video=dict(id=4701, url='https://assets.mixkit.co/videos/4701/4701-1080.mp4', at=0), mode='full', t0=117.3, t1=121.3, kb=(1.06, 1.14, .5, .35), ty=430,
         lines=[(119.42, '人性的', 52), (119.92, '貪婪', 128), (120.8, '與糾結', 128)]),
    dict(kind='name', t0=138.6, t1=141.05, focus=[(139.0, 3)], defs={3: [(139.9, '破解之道', 44)]}),
    dict(kind='zone', t0=141.05, t1=149.75, flash_at=145.08,   # 全片唯一一次閃光：突破中樞那一刻
         breakout=dict(t=145.08, labels=[(145.08, '破解之道'), (148.24, '開竅'), (149.5, '領悟')])),
    dict(kind='photo', img='zen', video=dict(id=4420, url='https://assets.mixkit.co/videos/4420/4420-1080.mp4', at=6), mode='full', t0=149.75, t1=153.8, kb=(1.03, 1.1, .55, .45), ty=430,
         lines=[(150.3, '困境中', 52), (152.88, '找到平靜', 128)]),
    dict(kind='photo', img='rope', mode='inset', side='left', t0=198.4, t1=202.75, ty=380,
         lines=[(198.5, '全新的', 52), (200.3, '交易體系', 128)]),
    dict(kind='rail', t0=202.75, t1=206.3, lines=[(202.82, '邏輯與規則', 128), (203.9, '比較複雜', 52)]),
    dict(kind='map', t0=216.3, t1=240.8, label='ROADMAP', title='從 K 線到[買賣點]',
         nodes=[(218.46, 'K 線'), (219.38, '分型'), (220.24, '筆'), (220.66, '線段'), (221.76, '中樞'), (222.56, '走勢類型'), (239.68, '買賣點')]),
]

END_DUR = 4.2   # 動態品牌片尾（1.18 倍速後約 3.6 秒）
OUTRO = dict(logo='shorts/assets/brand/logo-b.png', logo_h=240, brand='纏道漫長', title='想深入學習纏論?',
             features='每週直播教學 · 每日盤勢分析 · 實戰交易規劃', cta='加入社群 · 主頁連結')
KEYWORDS = ['纏中說禪', '纏論', '中樞', '技術分析', 'A 股', '陣地戰', '多空力量', '貪婪', '破解之道', '平靜', '交易體系', '買點與賣點', '不糾纏']
END = dict(lines=[('完整內容　[分析區直播回放]', 26, (245, 245, 245))])
COVER_AT = 2.5

CAPTION = '''
纏論，又稱「纏中說禪」。
「纏」是價格的重疊區間，也就是中樞：多空博弈、人性糾結的地方；
「禪」是在中樞裡找到破解之道。
最終境界：把糾纏的行情與人心，變成不糾纏的狀態。

教學分享 · 非投資建議
圖片：Unsplash（Freeman Zhou、Felix Mittermeier、Vitaly Gariev、Cezar Sampaio、Robert Zunikoff）
數據：Yahoo Finance 上證指數（000001.SS）月線
#纏論 #纏中說禪 #中樞 #技術分析 #比特幣
'''
