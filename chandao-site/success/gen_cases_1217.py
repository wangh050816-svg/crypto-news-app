import json,subprocess,os
S="\n⠀⠀\n"
NOW=subprocess.check_output(['date','-Iseconds'],env={'TZ':'Asia/Taipei'}).decode().strip()
OUT="/tmp/claude-0/s/250981053043/scratchpad/m1217/succ"
C=[
dict(id="ehrsam-coinbase",person="Fred Ehrsam",org="Coinbase、Paradigm",category="crypto",crypto=True,title="打魔獸世界學會經濟學，後來共同創辦 Coinbase",
p=["高中時，Fred Ehrsam 在《魔獸世界》裡花了幾千小時，研究遊戲裡的金幣經濟。","大學畢業後，他在高盛做了兩年外匯交易。2012 年他和 Brian Armstrong 一起創辦 Coinbase，2018 年又共同創辦加密創投 Paradigm。","遊戲裡的虛擬金幣，成了他理解數位貨幣的起點。","你花最多時間的興趣，正在教你什麼？"],
lessons=["長時間投入的興趣，可能是專業的起點","先在傳統金融練基本功，再進新市場","找到互補的共同創辦人"],
facts=["高中玩《魔獸世界》數千小時，接觸遊戲內貨幣（Wikipedia、Forbes）","高盛外匯交易員兩年（Wikipedia：2010 至 2012；Forbes）","2012 年與 Brian Armstrong 創辦 Coinbase（Wikipedia、Forbes）","2018 年共同創辦 Paradigm（Wikipedia、Forbes）"],
unconf=["2011 年買第一顆比特幣僅 Wikipedia","身價依 Forbes 即時估值變動，文中不寫"],
src=[["Wikipedia","https://en.wikipedia.org/wiki/Fred_Ehrsam"],["Forbes","https://www.forbes.com/profile/fred-ehrsam/"]]),
dict(id="allaire-circle",person="Jeremy Allaire",org="Circle",category="crypto",crypto=True,title="連續創業三次，第三次做出 USDC 的發行商",
p=["Jeremy Allaire 創辦 Circle 之前，已經創業兩次。","1995 年他和兄弟創辦 Allaire 公司，後來被 Macromedia 收購；2004 年他再創影音平台 Brightcove，2012 年上市。2013 年，他創辦了 Circle。","2025 年，Circle 在美國掛牌上市。","前兩次創業累積的經驗，全用在了第三次。"],
lessons=["每次創業的經驗都會累積成下一次的本錢","早一步看懂新技術，才有時間把它做成產品","上市只是里程碑，產品要先站穩"],
facts=["1995 年與兄弟 JJ Allaire 創辦 Allaire Corporation，2001 年被 Macromedia 收購（Wikipedia、Brightcove S-1）","2004 年創辦 Brightcove，2012 年 IPO（Wikipedia、Brightcove S-1）","2013 年 10 月推出 Circle（Wikipedia、Circle S-1）","Circle 2025 年於美國上市（Circle S-1 系列申報、Wikipedia）"],
unconf=["USDC 市占排名未查兩個來源，文中不寫"],
src=[["Wikipedia","https://en.wikipedia.org/wiki/Jeremy_Allaire"],["SEC（Brightcove S-1/A）","https://www.sec.gov/Archives/edgar/data/1313275/000119312512040155/d200370ds1a.htm"],["SEC（Circle S-1）","https://www.sec.gov/Archives/edgar/data/1876042/000119312525070481/d737521ds1.htm"]]),
dict(id="dejoria-paulmitchell",person="John Paul DeJoria",org="John Paul Mitchell Systems、Patrón",category="平凡人翻身",crypto=False,title="住在車裡，拿 700 美元創辦美髮品牌",
p=["1980 年，John Paul DeJoria 住在車裡。","他和美髮師 Paul Mitchell 拿 700 美元，創辦了美髮品牌 John Paul Mitchell Systems。1989 年，他又共同創辦龍舌蘭品牌 Patrón。","兩家公司，都是從他沒什麼錢的時候開始的。","資本少的時候，能賣出東西的能力最值錢。"],
lessons=["資金少的時候，先找能互補的合夥人","從最小的本錢開始，邊賣邊長大","一次成功之後，可以把經驗複製到新產業"],
facts=["1980 年以 700 美元與 Paul Mitchell 創辦 John Paul Mitchell Systems（Wikipedia、Forbes）","創業時住在車裡（Wikipedia、Forbes）","1989 年共同創辦 Patrón（Wikipedia、Forbes）"],
unconf=["2018 年以 51 億美元賣給百加得僅 Forbes 本頁，文中不寫","做過工友、賣百科全書、被 Redken 開除僅 Wikipedia"],
src=[["Wikipedia","https://en.wikipedia.org/wiki/John_Paul_DeJoria"],["Forbes","https://www.forbes.com/profile/john-paul-dejoria/"]]),
dict(id="luckey-oculus",person="Palmer Luckey",org="Oculus VR、Anduril",category="年輕創業",crypto=False,title="在家自學的少年，做出 Oculus 賣給 Facebook",
p=["Palmer Luckey 從小在家自學，十幾歲就開始改裝舊遊戲機，還收集各種笨重的 VR 頭盔來拆。","2012 年他創辦 Oculus VR，2014 年 Facebook 以 20 億美元收購。2017 年他又創辦國防科技公司 Anduril。","沒有名校背景，他靠的是比別人更早動手。","把一個興趣玩到最深，就是最好的履歷。"],
lessons=["從動手改造開始，比等待機會更快","小眾興趣可能是下一個大市場","第一次成功後，可以挑戰更難的產業"],
facts=["母親在家教育，改裝舊遊戲機、收集 VR 頭盔（Wikipedia、Forbes）","2012 年創辦 Oculus VR（Wikipedia、Forbes）","2014 年 Facebook 以 20 億美元收購（Facebook 官方新聞稿、Forbes）","2017 年創辦 Anduril（Wikipedia、Forbes）"],
unconf=["16 歲做出 Rift 原型僅 Forbes","Anduril 估值與身價數字隨時間變動，文中不寫"],
src=[["Wikipedia","https://en.wikipedia.org/wiki/Palmer_Luckey"],["Forbes","https://www.forbes.com/profile/palmer-luckey/"],["Meta 官方新聞稿","https://about.fb.com/news/2014/03/facebook-to-acquire-oculus/"]]),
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
