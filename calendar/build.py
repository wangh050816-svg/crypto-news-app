banks = [
 ("🇬🇧","英國央行 BoE","Bank Rate","#3b6fd8",[
  (2,"2/5","20:00","3.75%","hold"),(3,"3/19","20:00","3.75%","hold"),(4,"4/30","19:00","3.75%","hold"),
  (6,"6/18","19:00","3.75%","hold"),(7,"7/30","19:00","3.75%","hold"),(9,"9/17","19:00","3.75%","hold"),
  (11,"11/5","20:00","4.00%","up"),(12,"12/17","20:00","4.25%","fc")]),
 ("🇪🇺","歐洲央行 ECB","主要再融資利率","#e0a020",[
  (2,"2/5","21:15","2.15%","hold"),(3,"3/19","21:15","2.15%","hold"),(4,"4/30","20:15","2.15%","hold"),
  (6,"6/11","20:15","2.40%","up"),(7,"7/23","20:15","2.40%","hold"),(9,"9/10","20:15","2.65%","up"),
  (10,"10/29","21:15","2.65%","hold"),(12,"12/17","21:15","2.90%","fc")]),
 ("🇯🇵","日本央行 BoJ","政策利率","#d64545",[
  (1,"1/23","11:00","0.75%","hold"),(3,"3/19","10:30","0.75%","hold"),(4,"4/28","11:00","0.75%","hold"),
  (6,"6/16","11:00","1.00%","up"),(7,"7/31","11:00","1.00%","hold"),(9,"9/18","11:00","1.25%","up"),
  (10,"10/30","11:00","1.25%","hold"),(12,"12/18","11:00","1.50%","fc")]),
]
lab={"hold":"維持","up":"升息 +25bp","fc":"預期 +25bp"}
rows=""
for flag,name,sub,col,ms in banks:
    cells={m:(d,t,r,k) for m,d,t,r,k in ms}
    row=f'<div class="bank" style="border-left:6px solid {col}"><div class="bn">{flag} {name}</div><div class="bs">{sub}</div></div>'
    for m in range(1,13):
        if m in cells:
            d,t,r,k=cells[m]
            row+=f'<div class="cell {k}"><div class="d">{d}<span>{t}</span></div><div class="r">{r}</div><div class="tag">{lab[k]}</div></div>'
        else:
            row+='<div class="cell empty">—</div>'
    rows+=row
months="".join(f'<div class="mh{" cur" if m==12 else ""}">{m}月</div>' for m in range(1,13))
html=f'''<!DOCTYPE html><html><head><meta charset="utf-8"><style>
*{{box-sizing:border-box;margin:0;padding:0}}
body{{font-family:"WenQuanYi Zen Hei",sans-serif;background:#0f1420;color:#e8ecf4;width:1800px;padding:44px}}
h1{{font-size:44px;letter-spacing:2px}}
.sub{{color:#8a94a8;font-size:20px;margin-top:8px}}
.focus{{display:flex;gap:18px;margin:28px 0 30px}}
.fc-card{{flex:1;background:#1a2133;border-radius:14px;padding:20px 24px;border-top:5px solid}}
.fc-card .t{{font-size:18px;color:#8a94a8}} .fc-card .n{{font-size:26px;margin:6px 0}}
.fc-card .v{{font-size:22px}} .fc-card b{{color:#ffb547;font-size:30px}}
.grid{{display:grid;grid-template-columns:230px repeat(12,1fr);gap:6px}}
.mh{{text-align:center;font-size:20px;color:#8a94a8;padding:8px 0}}
.mh.cur{{color:#ffb547;font-weight:bold;border-bottom:3px solid #ffb547}}
.bank{{background:#1a2133;border-radius:10px;padding:16px 14px;display:flex;flex-direction:column;justify-content:center}}
.bn{{font-size:22px;font-weight:bold}} .bs{{font-size:15px;color:#8a94a8;margin-top:4px}}
.cell{{background:#161c2b;border-radius:10px;padding:12px 6px;text-align:center;min-height:130px;display:flex;flex-direction:column;justify-content:center;gap:6px}}
.cell.empty{{color:#2e3850;font-size:22px}}
.d{{font-size:22px;font-weight:bold}} .d span{{display:block;font-size:14px;color:#8a94a8;font-weight:normal}}
.r{{font-size:22px}}
.tag{{font-size:14px;border-radius:20px;padding:3px 0;margin:0 8px}}
.hold .tag{{background:#2a3247;color:#aab3c5}}
.up{{background:#1f2a22}} .up .tag{{background:#2f8a4a;color:#fff}} .up .r{{color:#5fd68a}}
.fc{{background:#2d2614;outline:2px dashed #ffb547}} .fc .tag{{background:#ffb547;color:#1a1300;font-weight:bold}} .fc .r{{color:#ffb547}}
.legend{{display:flex;gap:28px;margin-top:26px;font-size:17px;color:#8a94a8;align-items:center}}
.lg{{display:inline-block;width:18px;height:18px;border-radius:4px;vertical-align:middle;margin-right:8px}}
</style></head><body>
<h1>2026 三大央行利率決議行事曆</h1>
<div class="sub">英國 BoE ・ 歐元區 ECB ・ 日本 BoJ　｜　時間皆為台灣時間 (UTC+8)　｜　資料來源：Investing.com，截至 2026/12/15</div>
<div class="focus">
 <div class="fc-card" style="border-color:#3b6fd8"><div class="t">12/17（四）20:00</div><div class="n">🇬🇧 英國央行 BoE</div><div class="v">現值 4.00% → 預期 <b>4.25%</b></div></div>
 <div class="fc-card" style="border-color:#e0a020"><div class="t">12/17（四）21:15</div><div class="n">🇪🇺 歐洲央行 ECB</div><div class="v">現值 2.65% → 預期 <b>2.90%</b></div></div>
 <div class="fc-card" style="border-color:#d64545"><div class="t">12/18（五）約 11:00</div><div class="n">🇯🇵 日本央行 BoJ</div><div class="v">現值 1.25% → 預期 <b>1.50%</b></div></div>
</div>
<div class="grid"><div></div>{months}{rows}</div>
<div class="legend"><span><i class="lg" style="background:#2a3247"></i>維持利率</span><span><i class="lg" style="background:#2f8a4a"></i>升息</span><span><i class="lg" style="background:#ffb547"></i>即將公布（市場預期值）</span><span>※ 預期值僅供參考，以實際公布為準；BoJ 無固定公布時間。</span></div>
</body></html>'''
open("calendar.html","w").write(html)
