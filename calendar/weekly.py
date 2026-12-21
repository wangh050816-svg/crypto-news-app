import random
random.seed(7)
# background candlesticks, rising left->right
c=[];p=1150;x=20
for i in range(30):
    o=p; cl=o-random.uniform(-30,55); hi=min(o,cl)-random.uniform(5,30); lo=max(o,cl)+random.uniform(5,30)
    col="#2fbf71" if cl<o else "#e04a4a"
    c.append(f'<line x1="{x+9}" y1="{hi:.0f}" x2="{x+9}" y2="{lo:.0f}" stroke="{col}"/><rect x="{x}" y="{min(o,cl):.0f}" width="18" height="{max(abs(cl-o),3):.0f}" fill="{col}"/>')
    p=cl; x+=36
candles="".join(c)
days=[
("12/21","週一",[("開盤前","Anthropic 正式納入那斯達克 100",3)]),
("12/22","週二",[("23:00","美國 12 月消費者信心指數",3)]),
("12/23","週三",[("21:30","美國第三季 GDP 終值",4),("21:30","美國 11 月 PCE、核心 PCE 物價指數",5),("21:30","美國 11 月耐久財訂單",3),("23:00","美國 11 月新屋銷售",2)]),
("12/24","週四",[("21:30","美國初領失業救濟金人數",3)]),
("12/25","週五",[("00:00","CME 比特幣年底期貨及月度選擇權結算",4),("02:00","美股平安夜提前收盤",3),("07:30","日本東京 CPI、失業率",3),("16:00","Deribit 比特幣年底季度選擇權到期",5),("全天","美股聖誕節休市（美東交易日）",4)]),
]
cards=""
for d,w,rows in days:
    hot=any(r[2]==5 for r in rows)
    rs="".join(f'<div class="row{" top" if n==5 else ""}"><span class="tm">{tm}</span><span class="ev">{e}</span><span class="st">{"★"*n}<i>{"★"*(5-n)}</i></span></div>' for tm,e,n in rows)
    cards+=f'<div class="card{" hot" if hot else ""}"><div class="dt"><div class="d">{d}</div><div class="w">{w}</div></div><div class="rows">{rs}</div></div>'
html=f'''<!DOCTYPE html><html><head><meta charset="utf-8"><style>
*{{box-sizing:border-box;margin:0;padding:0}}
body{{width:1080px;height:1350px;overflow:hidden;position:relative;font-family:"Noto Sans CJK TC",sans-serif;color:#f2f2f2;
background:radial-gradient(ellipse at 95% 0%,rgba(150,115,40,.45) 0%,rgba(40,34,20,.2) 35%,transparent 60%),#0e1013}}
.grid{{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);background-size:54px 54px}}
svg.k{{position:absolute;left:0;top:0;width:1080px;height:1350px;opacity:.45}}
.wrap{{position:relative;padding:62px 60px 0}}
.kick{{color:#f5b335;font-size:24px;font-weight:700;letter-spacing:5px}}
h1{{font-size:88px;font-weight:900;margin-top:10px;letter-spacing:2px;line-height:1.15}}
.sub{{color:#9aa0a8;font-size:23px;margin-top:6px}}
.list{{margin-top:30px;display:flex;flex-direction:column;gap:16px}}
.card{{display:flex;background:rgba(24,27,32,.93);border-radius:18px;padding:16px 28px;align-items:center}}
.card.hot{{background:rgba(38,30,14,.95);border:2px solid #f5b335}}
.dt{{width:140px;flex:none}}
.d{{font-size:40px;font-weight:900;line-height:1.1}}
.hot .d{{color:#f5b335}}
.w{{font-size:21px;color:#9aa0a8;margin-top:2px}}
.rows{{flex:1}}
.row{{display:flex;align-items:center;height:56px;border-top:1px solid rgba(255,255,255,.07)}}
.row:first-child{{border-top:none}}
.tm{{width:100px;font-size:24px;color:#c9ced5;font-weight:700;flex:none}}
.ev{{flex:1;font-size:26px;font-weight:700}}
.row.top .ev{{color:#ffd27a}}
.st{{width:130px;text-align:right;font-size:22px;color:#f5b335;letter-spacing:1px;flex:none}}
.st i{{font-style:normal;color:#3a3e45}}
.foot{{margin-top:26px;font-size:20px;color:#8a9098}}
</style></head><body><div class="grid"></div>
<svg class="k" viewBox="0 0 1080 1350" stroke-width="2">{candles}</svg>
<div class="wrap"><div class="kick">MACRO CALENDAR · 12/21 – 12/25</div><h1>本週財經行事曆</h1>
<div class="sub">時間皆為台灣時間（UTC+8）</div><div class="list">{cards}</div><div class="foot">★ 越多代表關注程度越高；時間與內容以官方公告為準。</div></div></body></html>'''
open("weekly.html","w").write(html)
