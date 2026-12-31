# 金十週曆截圖版型：左邊放金十週曆壁紙的裁切（只裁切不改字），右邊三格數據卡，陶土配色 1600×900
# 用法：python3 jin10_card.py <壁紙.jpg> <x0,y0,x1,y1> <out.png> <card.json>
import sys,json,base64,io,subprocess
from PIL import Image
src,box,out,spec=sys.argv[1],tuple(map(int,sys.argv[2].split(','))),sys.argv[3],json.load(open(sys.argv[4]))
buf=io.BytesIO();Image.open(src).crop(box).save(buf,'PNG');b64=base64.b64encode(buf.getvalue()).decode()
BG,BX,BD,ACC='#141210','#1f1b18','#302a25','#E3A07A'
st=''.join(f'<div class="st" style="top:{190+i*225}px"><div class="s">{s}</div><div class="b"{" style=color:"+ACC if i==0 else ""}>{b}</div><div class="d">{d}</div></div>' for i,(s,b,d) in enumerate(spec['stats']))
html=f'''<html><head><meta charset="utf-8"><style>
body{{margin:0;width:1600px;height:900px;background:{BG};font-family:"Noto Sans TC","Noto Sans CJK TC","WenQuanYi Zen Hei",sans-serif;color:#f2ebe4;overflow:hidden;position:relative}}
h1{{position:absolute;left:72px;top:40px;margin:0;font-size:56px;font-weight:900;white-space:nowrap}}h1 b{{color:{ACC}}}
.ul{{position:absolute;left:74px;top:130px;width:130px;height:7px;border-radius:4px;background:{ACC}}}
.doc{{position:absolute;left:72px;top:190px;width:{spec.get("docw",560)}px;height:660px;background:{BX};border:2px solid {BD};border-radius:18px;overflow:hidden;display:flex;align-items:center;justify-content:center}}
.doc img{{max-width:{spec.get("docw",560)-30}px;max-height:630px}}
.note{{position:absolute;left:{72+spec.get("docw",560)+44}px;top:190px;width:{1600-72-450-44-44-72-spec.get("docw",560)}px;font-size:32px;line-height:1.7;font-weight:700}}.note b{{color:{ACC}}}
.st{{position:absolute;right:72px;width:450px;height:205px;background:{BX};border-radius:18px;border:1px solid {BD};border-left:6px solid {ACC};padding:22px 34px;box-sizing:border-box}}
.st .s{{font-size:30px;font-weight:700;color:#cfc4ba}}.st .b{{font-size:62px;font-weight:900;line-height:1.2;margin:4px 0}}.st .d{{font-size:28px;color:#a89a8e;font-weight:700}}
</style></head><body><h1>{spec["title"]}</h1><div class="ul"></div><div class="doc"><img src="data:image/png;base64,{b64}"></div><div class="note">{spec["note"]}</div>{st}</body></html>'''
open(out+'.html','w').write(html)
js=f"const {{chromium}}=require('playwright');(async()=>{{const b=await chromium.launch();const p=await b.newPage({{viewport:{{width:1600,height:900}}}});await p.goto('file://{out}.html');await p.waitForTimeout(800);await p.screenshot({{path:'{out}'}});await b.close();}})();"
subprocess.run(['node','-e',js],check=True);print('done',out)
