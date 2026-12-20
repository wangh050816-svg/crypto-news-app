import json,subprocess,os
S="\n⠀⠀\n"
NOW=subprocess.check_output(['date','-Iseconds'],env={'TZ':'Asia/Taipei'}).decode().strip()
OUT="/tmp/claude-0/s/250981053043/scratchpad/m1220/succ/out"
F="https://www.forbes.com/profile/"
C=[
dict(id="huang-pdd",person="黃崢 Colin Huang",org="拼多多、Temu",category="年輕創業",crypto=False,title="從 Google 工程師到拼多多，他創業好幾次才做大",
p=["黃崢 2004 年在美國 Google 總部當工程師，後來回中國參與成立 Google 中國。","離開 Google 後，他先做電商網站歐酷網，2010 年賣掉；2011 年又做遊戲公司。之後他創辦拼多多，2022 年推出 Temu。","他在招股書裡寫，拼多多要像 Costco 加迪士尼，便宜又好玩。","前面幾次創業，都是在為最後一次練功。"],
lessons=["大公司的工程經驗是創業底子","前幾次創業的經驗會累積下來","把便宜和好玩放在一起想"],
facts=["2004 年 Google 總部工程師、參與成立 Google 中國（Pinduoduo F-1/A）","創辦歐酷網並於 2010 年出售、2011 年創辦遊戲公司（Pinduoduo F-1/A、Forbes）","2022 年推出 Temu（Forbes）","Costco 加 Disneyland 比喻（Pinduoduo F-1/A）"],
unconf=["身價依 Forbes 即時估值變動，文中不寫"],
src=[["SEC（Pinduoduo F-1/A）","https://www.sec.gov/Archives/edgar/data/1737806/000104746918005130/a2236295zf-1a.htm"],["Forbes",F+"colin-huang/"]]),
dict(id="acton-whatsapp",person="Brian Acton",org="WhatsApp、Signal 基金會",category="平凡人翻身",crypto=False,title="從 Yahoo 員工到 WhatsApp 共同創辦人，再把錢投進 Signal",
p=["Brian Acton 和 Jan Koum 是在 Yahoo 上班時認識的。","2007 年兩人創辦 WhatsApp。2014 年 Facebook 宣布以約 160 億美元收購，另給創辦人和員工 30 億美元限制型股票。他 2017 年離開，隔年拿出 5,000 萬美元成立 Signal 基金會。","賺到錢後，他投回自己在意的事。","你賺到第一桶金，會拿去做什麼？"],
lessons=["在上一份工作遇到對的夥伴","把產品做簡單，用戶自己會長","賺到錢後清楚知道要支持什麼"],
facts=["在 Yahoo 認識 Jan Koum、2007 年共同創辦 WhatsApp（Forbes）","Facebook 2014/2/19 宣布約 160 億美元收購，另 30 億美元 RSU（Facebook 8-K 新聞稿）","2017 年底離開 WhatsApp（Forbes；Signal 官方部落格稱去年離開）","5,000 萬美元成立 Signal 基金會（Signal 官方部落格、Forbes）"],
unconf=["Forbes 稱交易以 220 億美元完成，文中只寫宣布時金額"],
src=[["Forbes",F+"brian-acton/"],["SEC（Facebook 8-K 新聞稿）","https://www.sec.gov/Archives/edgar/data/1326801/000132680114000010/exhibit991_pressrelease219.htm"],["Signal","https://signal.org/blog/signal-foundation/"]]),
]
w=[]
for c in C:
    n=len(''.join(c['p']));assert 100<=n<=180,(c['id'],n)
    for t in c['p']+[c['title']]+c['lessons']: assert '不是' not in t and not any(x in t for x in '—–'),c['id']
    d=dict(person=c['person'],org=c['org'],category=c['category'],crypto=c['crypto'],title=c['title'],body=S.join(c['p']),length=n,lessons=c['lessons'],
      facts=c['facts'],unconfirmed=c['unconf'],verifyLevel="兩個以上獨立來源",sources=[{"name":a,"url":b} for a,b in c['src']],status="待審",createdAt=NOW,checkedAt=NOW,updatedAt=NOW)
    fp=f"{OUT}/{c['id']}.json";json.dump(d,open(fp,'w'),ensure_ascii=False);w.append(dict(op="set",collection="success",doc_id=c['id'],file_path=fp))
json.dump(w,open(f"{OUT}/writes.json",'w'),ensure_ascii=False)
print([(c['id'],len(''.join(c['p']))) for c in C])
