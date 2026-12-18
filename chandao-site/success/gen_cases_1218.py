import json,subprocess,os
S="\n⠀⠀\n"
NOW=subprocess.check_output(['date','-Iseconds'],env={'TZ':'Asia/Taipei'}).decode().strip()
OUT="/tmp/claude-0/s/250981053043/scratchpad/m1218/succ/out"
F="https://www.forbes.com/profile/";W="https://en.wikipedia.org/wiki/"
C=[
dict(id="larsen-ripple",person="Chris Larsen",org="Ripple",category="crypto",crypto=True,title="創業三次，第三次做出 Ripple",
p=["Chris Larsen 做 Ripple 之前，已經在金融科技創業兩次。","1996 年他共同創辦網路房貸公司 E-Loan，2005 年再創 P2P 借貸平台 Prosper。2012 年，他共同創辦 Ripple，用區塊鏈處理跨國付款。","他 2016 年卸下執行長，現在仍是執行董事長。","每一次創業，都在替下一次鋪路。"],
lessons=["同一個領域反覆深耕，經驗會疊加","從借貸到付款，找到傳統金融的痛點","交棒後仍能留在董事會掌舵"],
facts=["1996 年共同創辦 E-Loan（Prosper S-1/A、Forbes）","2005 年共同創辦 Prosper 並任執行長（Prosper S-1/A、Forbes）","2012 年共同創辦 Ripple，2016 年 12 月卸任執行長，現任執行董事長（Forbes、Ripple 官網）"],
unconf=["身價依 Forbes 即時估值變動，文中不寫"],
src=[["Forbes",F+"chris-larsen/"],["SEC（Prosper S-1/A）","https://www.sec.gov/Archives/edgar/data/1416265/000110465908074769/a08-29602_1s1a.htm"],["Ripple 官網","https://ripple.com/company/leadership/"]]),
dict(id="devasini-tether",person="Giancarlo Devasini",org="Tether、Bitfinex",category="crypto",crypto=True,title="當過整形外科醫生，後來成為 Tether 最大股東",
p=["Giancarlo Devasini 1990 年從米蘭大學醫學系畢業，當過整形外科醫生。","兩年後他離開醫界，改做電腦零件生意，好幾家公司後來倒閉。2012 年他參與創辦交易所 Bitfinex，再成為穩定幣 Tether 的董事長。","Forbes 估他持有 Tether 約 45%。","轉行很多次，最後一次賭對了。"],
lessons=["職涯可以大轉彎","失敗的公司也是經驗","找到會持續賺錢的商業模式"],
facts=["1990 年米蘭大學醫學系畢業，曾任整形外科醫生兩年（Wikipedia）","轉做電腦零件，數家公司倒閉（Wikipedia）","2012 年參與創辦 Bitfinex（Wikipedia）","Tether 董事長、估持股約 45%（Forbes、Wikipedia）"],
unconf=["醫生與早期事業僅 Wikipedia","身價依 Forbes 即時估值變動，文中不寫"],
src=[["Forbes",F+"giancarlo-devasini/"],["Wikipedia",W+"Giancarlo_Devasini"]]),
dict(id="ardoino-tether",person="Paolo Ardoino",org="Tether",category="crypto",crypto=True,title="從工程師做到 Tether 執行長",
p=["Paolo Ardoino 8 歲開始寫程式，熱那亞大學資工系畢業。","2014 年他以軟體工程師身分加入交易所 Bitfinex，2016 年升技術長，2017 年兼任 Tether 技術長。2023 年 12 月，他接任 Tether 執行長。","Forbes 估他持有 Tether 約 20%。","從寫程式開始，一路做到公司最高位置。"],
lessons=["技術底子可以帶你走進經營層","在一家公司長期累積信任","早一步進入新產業"],
facts=["熱那亞大學資工系、8 歲寫程式（Wikipedia）","2014 年加入 Bitfinex 任軟體工程師（Forbes、Wikipedia）","2016 年 Bitfinex 技術長、2017 年 Tether 技術長、2023 年 12 月任 Tether 執行長（Wikipedia）","估持股約 20%（Forbes）"],
unconf=["8 歲寫程式僅 Wikipedia","20% 為 Forbes 估計"],
src=[["Forbes",F+"paolo-ardoino/"],["Wikipedia",W+"Paolo_Ardoino"]]),
dict(id="wang-scale",person="Alexandr Wang",org="Scale AI、Meta",category="年輕創業",crypto=False,title="19 歲從 MIT 休學，創辦 Scale AI",
p=["Alexandr Wang 十幾歲就在矽谷當全職工程師。","19 歲，他從 MIT 休學，參加 Y Combinator，2016 年共同創辦 Scale AI，幫企業整理 AI 需要的資料。2025 年 Meta 買下 Scale 49% 股份，他轉任 Meta 首席 AI 長。","AI 熱潮裡，最缺的是資料。","他選了大家覺得最無聊的那一塊。"],
lessons=["從不起眼但必要的環節切入","年輕時先累積實戰經驗","抓準產業最缺的東西"],
facts=["十幾歲任 Addepar、Quora 工程師（Forbes、Wikipedia）","MIT 休學、2016 年共同創辦 Scale AI（Forbes、Wikipedia）","2025 年 Meta 取得 49%，轉任 Meta 首席 AI 長（Forbes、Wikipedia）"],
unconf=["290 億美元估值僅 Forbes，文中不寫"],
src=[["Forbes",F+"alexandr-wang/"],["Wikipedia",W+"Alexandr_Wang"]]),
dict(id="lauren-ties",person="Ralph Lauren",org="Ralph Lauren",category="平凡人翻身",crypto=False,title="移民之子賣領帶起家，做出時裝帝國",
p=["Ralph Lauren 在紐約布朗克斯長大，父母是移民，父親是油漆工。","他讀大學兩年就休學，當過兵，做過領帶業務。28 歲，他說服老闆讓他推出自己的領帶系列。1967 年，他在帝國大廈的小辦公室起家，第一筆大單是 Neiman Marcus 訂的 1,200 條領帶。","一條領帶，撐起了整個品牌。"],
lessons=["從一個小品項做到極致","先在業務第一線學會市場","主動爭取機會"],
facts=["布朗克斯出生，移民家庭，父親為油漆工（Wikipedia、Forbes）","大學休學、服役、領帶業務（Wikipedia）","1967 年帝國大廈小辦公室起家，Neiman Marcus 訂 1,200 條領帶（Forbes）","28 歲說服 Beau Brummell 老闆推出自有系列（Wikipedia）"],
unconf=["1,200 條領帶僅 Forbes"],
src=[["Forbes",F+"ralph-lauren/"],["Wikipedia",W+"Ralph_Lauren"]]),
dict(id="spiegel-snap",person="Evan Spiegel",org="Snap",category="年輕創業",crypto=False,title="大學休學做 Snapchat，24 歲成全球最年輕億萬富翁",
p=["2011 年，Evan Spiegel 還在史丹佛讀書，就和兄弟會學長 Bobby Murphy 做出 Snapchat。","他休學專心經營，2015 年 24 歲時，成為全球最年輕的億萬富翁。2017 年 Snap 在紐約證交所上市，2018 年他回史丹佛把學位拿完。","休學和畢業，他兩個都做到了。"],
lessons=["抓住同年齡層的使用習慣","找到能長期合作的共同創辦人","休學後也能回頭補完學業"],
facts=["2011 年與 Bobby Murphy 創辦 Snapchat（Forbes、Snap S-1）","2015 年 24 歲成為最年輕億萬富翁（Forbes）","2017 年於 NYSE 上市（Forbes、Snap S-1）","2018 年取得史丹佛學位（Forbes）"],
unconf=["最年輕億萬富翁與 2018 年學位僅 Forbes"],
src=[["Forbes",F+"evan-spiegel/"],["SEC（Snap S-1）","https://www.sec.gov/Archives/edgar/data/1564408/000119312517029199/d270216ds1.htm"]]),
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
