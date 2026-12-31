# 本週財經行事曆圖（使用者指定版型：深藍底、日期斜角標籤、時鐘時間，1080×1350）
# 用法：python3 weekcard.py <events.json> <out.png>
# events.json：{"period":"2027.01.04 — 01.08","items":[{"date":"1/5","wd":"二","title":"...","time":"23:00","note":"...","hot":false}]}
import json,sys,subprocess,os,html
spec=json.load(open(sys.argv[1]));out=os.path.abspath(sys.argv[2])
e=lambda s:html.escape(str(s))
tpl=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'template_1221.html')).read()
head=tpl.split('<div class="wrap">')[0]
CAL='<svg class="cal" viewBox="0 0 62 56" fill="none" stroke="#fff" stroke-width="4"><rect x="3" y="8" width="56" height="45" rx="7"/><line x1="3" y1="22" x2="59" y2="22"/><line x1="18" y1="2" x2="18" y2="13"/><line x1="44" y1="2" x2="44" y2="13"/><line x1="16" y1="37" x2="22" y2="37"/><line x1="28" y1="37" x2="34" y2="37"/><line x1="40" y1="37" x2="46" y2="37"/></svg>'
CLK='<svg viewBox="0 0 38 38" fill="none" stroke="#fff" stroke-width="4"><circle cx="19" cy="19" r="16"/><polyline points="19,9 19,20 26,20"/></svg>'
rows=''.join(f'<div class="ev{" hot" if it.get("hot") else ""}"><div class="bar">{CAL}<div class="date">{e(it["date"])}<small>（{e(it["wd"])}）</small></div><div class="title">{e(it["title"])}</div></div><div class="det"><div class="time">{CLK}<em>{e(it["time"])}</em>{e(it.get("note",""))}</div></div></div>' for it in spec['items'])
body=f'''<div class="wrap">
 <div class="kicker"><i></i>{e(spec.get("kicker1","纏道漫長"))}<b></b>{e(spec.get("kicker2","市場提醒"))}</div>
 <h1>{e(spec.get("title","本週財經行事曆"))}</h1><div class="period">{e(spec["period"])}</div>
 <div class="rule"></div>
 <span class="tz">以下皆為台灣時間</span>
 {rows}<div class="notes">※ 時間與內容以官方公告為準。</div>
</div></body></html>'''
n=len(spec['items'])
extra='' if n<=5 else '<style>.ev{margin-top:%dpx!important}.det{margin-top:8px!important}.kicker{margin-top:56px!important}h1{margin-top:20px!important}.rule{margin:20px 0 18px!important}.notes{margin-top:18px!important}</style>'%(22 if n==6 else 12)
open(out+'.html','w').write(head.replace('</head>',extra+'</head>')+body)
js=f"const {{chromium}}=require('playwright');(async()=>{{const b=await chromium.launch();const p=await b.newPage({{viewport:{{width:1080,height:1350}}}});await p.goto('file://{out}.html');await p.waitForTimeout(500);await p.screenshot({{path:'{out}'}});await b.close();}})();"
subprocess.run(['node','-e',js],check=True);print('done',out)
