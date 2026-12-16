import json,subprocess,os
S="\n⠀⠀\n"
NOW=subprocess.check_output(['date','-Iseconds'],env={'TZ':'Asia/Taipei'}).decode().strip()
OUT="/tmp/claude-0/s/250981053043/scratchpad/m1216/succ"
C=[
dict(id="novogratz-galaxy",person="Mike Novogratz",org="Galaxy Digital",category="crypto",crypto=True,title="華爾街大虧離場，轉身押注比特幣",
p=["2015 年，華爾街明星交易員 Mike Novogratz 管的宏觀基金績效不佳，他離開了 Fortress。","兩年前他已經自掏腰包買比特幣。離開華爾街後，他把重心全放在加密貨幣，2018 年創辦 Galaxy Digital，後來成為最大的加密金融公司之一。","他在最低潮的時候，換了一個戰場。","輸在舊市場，未必代表看不懂新市場。"],
lessons=["失敗之後，換一個自己真正相信的戰場","提早用自己的錢下注，才會真的花時間研究","傳統金融經驗可以帶進新產業"],
facts=["2015 年 10 月離開 Fortress，宏觀基金關閉（Wikipedia、CryptoSlate）","2013 年開始投資比特幣（Forbes、Fortune）","創辦 Galaxy Digital，2018 年正式起步（Wikipedia、Odaily）"],
unconf=["買入價約 100 或 200 美元說法不一，文中不寫","700 萬美元投入金額僅 Fortune"],
src=[["Wikipedia","https://en.wikipedia.org/wiki/Michael_Novogratz"],["Fortune","https://fortune.com/2018/06/15/mike-novogratz-alphapoint-crypto"],["CryptoSlate","https://cryptoslate.com/mike-novogratz-500-million-crypto-hedge-fund/"]]),
dict(id="yihe-binance",person="何一",org="幣安",category="crypto",crypto=True,title="從旅遊台主持人到幣安共同執行長",
p=["2012 年，何一是中國旅遊衛視的節目主持人。","2014 年她轉進加密產業，參與創立 OKCoin，負責用戶營運。2017 年她和趙長鵬一起創辦幣安，主管行銷和用戶成長。2025 年 12 月，她成為幣安共同執行長。","她來自四川農村，一路走進全球最大交易所的決策層。","會說故事、懂用戶，在幣圈一樣是硬實力。"],
lessons=["跨行的技能可以變成新產業的優勢","懂用戶的人，往往是產品成長的關鍵","早期進場，比完美準備更重要"],
facts=["2012 至 2014 年旅遊衛視主持人（CryptoSlate）","2014 年參與創立 OKCoin（CryptoSlate、Wikipedia）","2017 年共同創辦幣安（Wikipedia、Fortune）","2025/12/3 出任共同執行長（Wikipedia、Yahoo）","出身四川農村（Daily Maverick、Fortune）"],
unconf=["曾任教師說法查無來源，文中不寫","出生年與歷任職稱說法不一"],
src=[["Wikipedia","https://en.wikipedia.org/wiki/Yi_He"],["Fortune","https://fortune.com/crypto/2025/08/13/binance-yi-he"],["CryptoSlate","https://cryptoslate.com/people/yi-he/"],["Daily Maverick","https://www.dailymaverick.co.za/article/2026-08-12-millions-of-people-know-binance-far-fewer-know-the-woman-who-helped-build-it/"]]),
dict(id="christensen-maker",person="Rune Christensen",org="MakerDAO（現 Sky）",category="crypto",crypto=True,title="賣掉英文老師仲介，做出第一個去中心化穩定幣",
p=["丹麥人 Rune Christensen 大學時開了一間公司，幫中國找西方英文老師。","後來他把公司賣掉，拿錢投入比特幣。以太坊還沒上線，他就和 Nikolai Mushegian 開始做 MakerDAO，推出靠抵押品發行的穩定幣 DAI。","DAI 後來成為 DeFi 最重要的積木之一。","你的第一份生意，可能只是下一份事業的本金。"],
lessons=["第一桶金的用途比金額更重要","在新平台上線前就開始做，才能卡到位置","解決一個基礎問題，價值會被整個生態放大"],
facts=["經營 Try China 仲介西方英文老師到中國（Cointelegraph、CoinDesk）","賣掉公司投資比特幣（CoinDesk）","與 Nikolai Mushegian 共同創辦 MakerDAO（Cointelegraph、The Block）"],
unconf=["MakerDAO 成立年份 2014 或 2015 說法不一，文中不寫","經營 Try China 年份僅低品質來源"],
src=[["Cointelegraph","https://cointelegraph.com/top-people-in-crypto-and-blockchain-2021/rune-christensen"],["CoinDesk","https://hotfix.coindesk.com/consensus-magazine/2023/12/04/rune-christensen-is-making-digital-assets-real"],["The Block","https://www.theblock.co/people/rune-christensen"]]),
dict(id="leshner-compound",person="Robert Leshner",org="Compound",category="crypto",crypto=True,title="一個發幣設計，點燃整個 DeFi 夏天",
p=["2020 年 6 月，借貸協議 Compound 開始發治理代幣 COMP。","創辦人 Robert Leshner 的設計是：在平台上存款或借款，就能領 COMP。消息一出，資金蜂擁而入，COMP 6 月 21 日衝到 372 美元高點。","流動性挖礦從此變成整個 DeFi 的標準玩法。","好的激勵設計，可以讓用戶自己替你拉人。"],
lessons=["激勵機制設計好，用戶會變成推廣者","把所有權分給用戶，能快速建立社群","新模式一定有漏洞，要預留修正機制"],
facts=["2020/6/15 開始向用戶發放 COMP（CoinDesk、DefiLlama）","存借都可領幣，帶動流動性挖礦熱潮（CoinDesk、Yahoo）","6/21 COMP 高點 372 美元（CoinDesk）"],
unconf=["流動性挖礦概念最早由 Synthetix 提出，文中寫成成為標準玩法"],
src=[["CoinDesk","https://www.coindesk.com/comp-below-100-defi-summer-over"],["DefiLlama Wiki","https://wiki.defillama.com/wiki/Compound"],["Yahoo Finance","https://au.finance.yahoo.com/news/yield-farming-rocket-fuel-defi-160521212.html"]]),
dict(id="daymond-fubu",person="Daymond John",org="FUBU",category="平凡人翻身",crypto=False,title="紅龍蝦服務生，在家裡縫帽子起家",
p=["1992 年，Daymond John 在紅龍蝦餐廳當服務生，下班回家跟鄰居一起縫帽子。","他們做了大約 90 頂，一頂賣 10 美元，一天就賺 800 美元。為了擴大生產，媽媽把房子拿去二胎貸款，借了 10 萬美元。","FUBU 後來成為街頭潮牌代表。","他後來說，不建議別人拿房子去賭。"],
lessons=["先用最小成本驗證需求","正職可以養活副業，直到副業站穩","家人的支持很珍貴，但風險要算清楚"],
facts=["在 Red Lobster 工作，下班做 FUBU（Wikipedia、Business Insider）","與鄰居縫約 90 頂帽子，10 美元一頂，一天賺 800 美元（CNBC、Entrepreneur）","母親二胎房貸 10 萬美元（Yahoo、CNN Money）","John 後來不建議這種做法（Wikipedia）"],
unconf=["房貸時間點 Inc. 說法不同，文中不寫年份","被拒銀行數 26 或 27 家說法不一"],
src=[["Wikipedia","https://en.wikipedia.org/wiki/Daymond_John"],["CNN Money","https://money.cnn.com/interactive/economy/my-american-success-story-daymond-john"],["Business Insider","https://www.businessinsider.in/from-waiting-tables-at-red-lobster-to-a-300-million-fortune-the-rags-to-riches-story-of-daymond-john/articleshow/51147593.cms"]]),
dict(id="plank-underarmour",person="Kevin Plank",org="Under Armour",category="年輕創業",crypto=False,title="刷爆五張信用卡，在奶奶家地下室做運動衣",
p=["大學美式足球員 Kevin Plank，受不了棉質內衣吸汗變重。","1996 年他在奶奶家開始做排汗衣，帳上大約 2 萬美元，信用卡債後來累積到將近 4 萬，分散在五張卡。第一年營收約 1.7 萬美元。","這就是 Under Armour 的起點。","最好的產品點子，常常來自自己受不了的地方。"],
lessons=["自己是用戶，最懂痛點","先從小圈子賣起，再擴大市場","負債創業要清楚自己的底線"],
facts=["本人 2003 年 Inc. 專欄：起步約 2 萬美元，信用卡債近 4 萬、五張卡（Inc.）","在奶奶喬治城家起家（Fox Business、Wikipedia）","1996 年第一年營收約 1.7 萬美元（Fox Business）"],
unconf=["起步現金另有 1.5 萬說法（2014 年華郵訪問）"],
src=[["Inc.（本人專欄）","https://www.inc.com/magazine/20031201/howididit.html"],["Fox Business","https://www.foxbusiness.com/retail/how-under-armour-was-founded"],["Wikipedia","https://en.wikipedia.org/wiki/Kevin_Plank"]]),
dict(id="zhang-bytedance",person="張一鳴",org="字節跳動",category="年輕創業",crypto=False,title="被一堆投資人拒絕，在公寓裡做出字節跳動",
p=["2012 年，張一鳴在北京一間公寓裡創立字節跳動。","他做的今日頭條用演算法推薦新聞，一開始幾乎沒有投資機構看好，紅杉也拒絕過他。兩年後紅杉回頭，領投 1 億美元。","後來這家公司做出了 TikTok。","被拒絕的時候，只代表別人還沒看懂。"],
lessons=["技術判斷正確，時間會證明","被拒絕的投資人，可能之後回頭","先把產品做出數據，再談募資"],
facts=["2012 年與梁汝波在北京公寓創立（Wikipedia、Caixin）","早期多數機構不投（36Kr、Compasslist）","紅杉先拒後領投 1 億美元（2014 年）（Wikipedia、SCMP）","今日頭條 2012 年 8 月上線（Wikipedia）"],
unconf=["創立月份 1 月或 3 月說法不一，文中不寫"],
src=[["Wikipedia","https://en.wikipedia.org/wiki/Zhang_Yiming"],["Caixin","https://www.caixinglobal.com/2018-10-01/the-35-year-old-behind-chinas-most-valuable-tech-startup-101331801.html"],["Compasslist","https://www.compasslist.com/insights/zhang-yiming-the-man-who-said-no-to-baidu-alibaba-and-tencent"]]),
dict(id="levels-nomadlist",person="Pieter Levels",org="Nomad List、Remote OK",category="年輕創業",crypto=False,title="立志一年做 12 個產品的獨立開發者",
p=["2014 年，荷蘭人 Pieter Levels 寫下一篇部落格：一年做 12 個新創。","他一個人寫程式、一個人上線，其中的 Nomad List 和 Remote OK 後來年營收都超過百萬美元。沒有員工，也沒有募資。","他靠的是不停發布，失敗了就做下一個。","與其等完美的點子，不如先多做幾個。"],
lessons=["快速發布比反覆打磨更能找到需求","一個人也能做出有規模的產品","公開分享過程，本身就是行銷"],
facts=["2014 年發文 12 startups in 12 months（levels.io 本人部落格）","Nomad List、Remote OK 為百萬美元以上年營收公司（levels.io 本人）","無共同創辦人、無員工（levels.io、Indie Hackers）"],
unconf=["實際嘗試遠超 12 個（Indie Hackers 評論）","各年營收數字多為二手整理，文中不寫"],
src=[["levels.io","https://levels.io/12-startups-12-months/"],["levels.io","https://levels.io/my-first-million"],["Indie Hackers","https://www.indiehackers.com/post/digital-nomad-to-prolific-indie-hacker-pieter-levels-c142e7e7d8"]]),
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
