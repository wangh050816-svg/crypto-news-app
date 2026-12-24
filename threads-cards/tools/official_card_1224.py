import base64,sys,json
import os
O=os.environ.get('ACC','#F8AC35');BG=os.environ.get('BG','#0f0f11');BX=os.environ.get('BX','#1b1b1e');BD=os.environ.get('BD','#2c2c30')
CSS=f"""body{{margin:0;width:1600px;height:900px;background:{BG};font-family:'Noto Sans CJK TC','Noto Sans TC',sans-serif;color:#fff;overflow:hidden;position:relative}}
h1{{position:absolute;left:72px;top:34px;margin:0;font-size:58px;font-weight:900;letter-spacing:1px;white-space:nowrap}}h1 b{{color:{O}}}
.ul{{position:absolute;left:74px;top:128px;width:130px;height:7px;border-radius:4px;background:{O}}}
.doc{{position:absolute;left:72px;top:170px;width:980px;height:470px;background:#fff;border-radius:16px;overflow:hidden;display:flex;align-items:center;justify-content:center}}
.doc img{{max-width:944px;max-height:440px}}
.note{{position:absolute;left:74px;top:684px;width:990px;font-size:38px;line-height:1.5;font-weight:900}}.note b{{color:{O}}}
.st{{position:absolute;left:1086px;width:450px;height:200px;background:{BX};border-radius:18px;border:1px solid {BD};border-left:6px solid {O};padding:20px 34px;box-sizing:border-box}}
.st .s{{font-size:32px;font-weight:900}}.st .b{{font-size:64px;font-weight:900;line-height:1.15;margin:4px 0}}.st .d{{font-size:30px;color:#ddd;font-weight:700}}
.bars{{width:900px;color:#111}}.row{{margin:6px 0}}.lab{{font-size:27px;font-weight:800;margin-bottom:4px}}.bar{{height:38px;border-radius:8px;display:flex;align-items:center;padding-left:14px;font-size:30px;font-weight:900;color:#fff;box-sizing:border-box}}
.grp{{font-size:24px;color:#666;font-weight:700;margin-top:10px}}"""
def card(out,title,doc,note,stats):
  st=''.join(f'<div class="st" style="top:{170+i*235}px"><div class="s">{s}</div><div class="b"{" style=color:"+O if i==0 else ""}>{b}</div><div class="d">{d}</div></div>' for i,(s,b,d) in enumerate(stats))
  open(out,'w').write(f'<html><head><meta charset="utf-8"><style>{CSS}</style></head><body><h1>{title}</h1><div class="ul"></div><div class="doc">{doc}</div><div class="note">{note}</div>{st}</body></html>')
img=lambda p:f'<img src="data:image/png;base64,{base64.b64encode(open(p,"rb").read()).decode()}">'
card('sg.html','新加坡警方 <b>6 小時</b>追回被盜加密貨幣',img('spf-crop.png'),
 '贓款被換成 <b>USDT</b> 集中在同一個錢包，<br>警方和 Tether 合作凍結，保住約 96% 損失。',
 [('追回時間','6 小時','接獲報案後'),('追回金額','384 萬','美元，3,837,149 USDT'),('Tether 一年凍結','37 億','美元，封鎖逾 3,800 錢包')])
def bar(l,v,c): return f'<div class="row"><div class="lab">{l}</div><div class="bar" style="width:{max(v,9)*8.6}px;background:{c}">{v}%</div></div>'
kb='<div class="bars"><div class="grp">韓國 18 家銀行＋13 家券商問卷</div>'+bar('未來想做穩定幣',71,O)+bar('目前已經在做',16.1,'#555')+'<div class="grp">風險控管</div>'+bar('駭客、系統故障是重大威脅',69.6,O)+bar('已寫進緊急應變計畫',14.3,'#555')+'</div>'
card('kr.html','韓國金融業 <b>71%</b> 想做穩定幣',kb,
 '法規草案只讓<b>銀行持股過半</b>的聯盟發韓元穩定幣，<br>多數機構只能靠合作或入股進場。',
 [('受訪機構','31 家','18 家銀行、13 家券商'),('交易所股權投資','2.1 兆','韓元，6 月估計'),('新增股權流向','96.3%','Upbit 營運商 Dunamu')])
card('bm.html','以太幣大跌，BitMine 董事長 <b>1.88 億</b>薪酬惹議',img('bmnr-crop.png'),
 'Tom Lee：<b>75% 綁績效</b>、分五年發放；<br>但 3,300 萬美元現金和股價沒有直接掛鉤。',
 [('薪酬方案','1.88 億','美元，現金 3,300 萬＋股票'),('部分股票解鎖','125','美元股價門檻'),('持有以太幣','611.6 萬','枚，約占總供應 5%')])
