import json,subprocess,os
S="\n⠀⠀\n"
NOW=subprocess.check_output(['date','-Iseconds'],env={'TZ':'Asia/Taipei'}).decode().strip()
OUT="/tmp/claude-0/s/250981053043/scratchpad/m1215/succ"
C=[
dict(id="andresen-faucet",person="Gavin Andresen",org="比特幣早期核心開發者",category="crypto",crypto=True,title="自掏腰包送比特幣，每人 5 枚",
p=["2010 年，有人架了一個網站，免費送比特幣，每人 5 枚。","架站的是程式設計師 Gavin Andresen。他自己出幣，只要通過驗證碼就能領。那年夏天網站爆紅，他在論壇抱怨，幣快送完了。","後來他接手比特幣的核心開發，成了中本聰之後的主要維護者。","先讓人用起來，生態才長得出來。"],
lessons=["新技術要先降低第一次使用的門檻","創辦人願意自己出資源，最能說服早期用戶","社群貢獻會累積成影響力"],
facts=["2010 年 6 月架設 Bitcoin Faucet，每人 5 BTC，需過驗證碼（Wikipedia、Blockworks、Cointelegraph）","2010/7 BitcoinTalk 貼文稱幣快送完（Andresen 論壇貼文存檔）","後接手核心開發維護（Wikipedia）"],
unconf=["累計送出 19,700 BTC 缺第一手來源，文中不寫","每人或每 IP 限額說法不一，文中寫每人"],
src=[["Wikipedia","https://en.wikipedia.org/wiki/Gavin_Andresen"],["Blockworks","https://blockworks.co/news/bitcoin-faucet"],["Cointelegraph","https://cointelegraph.com/news/reddit-reminisces-defunct-bitcoin-faucet-website-that-gave-away-19-700-btc-for-free"]]),
dict(id="jihan-whitepaper",person="吳忌寒",org="比特大陸共同創辦人",category="crypto",crypto=True,title="把比特幣白皮書翻成中文的人",
p=["2011 年，一個北大畢業的年輕人，把中本聰的比特幣白皮書翻成中文。","他叫吳忌寒，當時在私募基金做分析師。他整篇照譯，沒有改寫，想讓中文讀者直接看原始想法。","兩年後他共同創辦比特大陸，做出全球最大的比特幣礦機公司之一。","讀懂原文的人，常常最早看見機會。"],
lessons=["一手資料比二手解讀更值錢","把知識翻譯出去，也替自己建立名聲","研究做深，才能看到產業鏈的位置"],
facts=["2011 年首位將白皮書譯成中文（Wikipedia、Milken Institute）","2013 年共同創辦 Bitmain（Wikipedia）","整篇翻譯未改寫（Analytics Insight）"],
unconf=["「首位」說法多源自 Wikipedia 與二手報導","翻譯動機引述僅二手來源，文中轉述"],
src=[["Wikipedia","https://en.wikipedia.org/wiki/Jihan_Wu"],["Milken Institute","https://milkeninstitute.org/events/asia-summit-2022/speakers/jihan-wu"],["Analytics Insight","https://www.analyticsinsight.net/cryptocurrency-analytics-insight/how-jihan-wus-translation-of-the-bitcoin-whitepaper-influenced-chinas-crypto-awareness"]]),
dict(id="silbert-grayscale",person="Barry Silbert",org="Digital Currency Group",category="crypto",crypto=True,title="8 美元買比特幣，後來做出 GBTC",
p=["2012 年，Barry Silbert 在 Mt. Gox 小量買進比特幣，他記得當時一枚約 8 美元。","他本來經營 SecondMarket，專做未上市股票交易。2013 年他在公司內開了一檔只買比特幣的私募基金，就是後來的 GBTC。2015 年他把主業賣給 Nasdaq，留下加密部門，成立 DCG。","把副業做成主業，他只花了三年。"],
lessons=["本業的通路可以拿來試新產品","賣掉舊業務時，要留住最有潛力的部分","讓傳統投資人用熟悉的形式買新資產"],
facts=["2012 年初開始投資比特幣，自述約 8 美元（Wikipedia、ICE 訪談）","2013 年推出 Bitcoin Investment Trust，後為 GBTC（Milken、American Banker）","2015 年 Nasdaq 收購 SecondMarket 主業，Genesis 與 Grayscale 未在出售範圍，10 月成立 DCG（Fortune、Wikipedia）"],
unconf=["SecondMarket 成立年份 2004 或 2005 說法不一，文中不寫","Genesis 2023 破產屬後續，未寫入"],
src=[["Wikipedia","https://en.wikipedia.org/wiki/Barry_Silbert"],["Fortune","https://fortune.com/2015/10/27/secondmarket-bitcoin-dcg/"],["American Banker","https://www.americanbanker.com/news/bank-technology/from-toxic-assets-to-digital-currency-barry-silberts-bold-bet-1079246-1.html"]]),
dict(id="hayes-bitmex",person="Arthur Hayes",org="BitMEX 共同創辦人",category="crypto",crypto=True,title="被花旗裁員後，做出百倍槓桿交易所",
p=["2013 年夏天，花旗香港一名交易員被裁員。","他叫 Arthur Hayes，之前在德意志銀行和花旗做 ETF 造市。丟了工作後，他開始研究比特幣，隔年和兩個夥伴創辦 BitMEX，那年他 28 歲。","BitMEX 後來成為最大的比特幣期貨交易所之一。","被裁員，也可能是轉行的起點。"],
lessons=["傳統金融的技能可以搬到新市場","失業期是重新選賽道的時機","把熟悉的產品做進新資產，最快找到需求"],
facts=["2008 至 2011 德銀股權衍生品交易員，2011 轉花旗（Wikipedia、Bloomberg）","2013 年夏天被花旗裁員（Euromoney、Wikipedia）","2014 年與 Ben Delo、Samuel Reed 創辦 BitMEX，時年 28 歲（Wikipedia、Euromoney）"],
unconf=["2022 年認罪違反銀行保密法與後續特赦屬後續，未寫入"],
src=[["Wikipedia","https://en.wikipedia.org/wiki/Arthur_Hayes_(banker)"],["Bloomberg","https://www.bloomberg.com/news/features/2018-02-01/bored-with-banking-this-former-citi-trader-went-full-crypto"],["Euromoney","https://www.euromoney.com/article/b1g2tc52h6l10q/bitmex-a-bitcoin-journey-from-bags-of-cash-to-the-cheung-kong-center"]]),
dict(id="yuan-zoom",person="袁征 Eric Yuan",org="Zoom",category="business",crypto=False,title="美國簽證被拒 8 次，後來做出 Zoom",
p=["申請美國簽證被拒 8 次，第 9 次才過。","袁征 1997 年到矽谷，進了視訊會議公司 WebEx。WebEx 被思科收購後，他當上工程副總。2011 年他想大改產品，公司不同意，他就離職自己做，這就是 Zoom。","2019 年 Zoom 上市，他成了億萬富翁。","被拒絕很多次，只要還在試就還沒輸。"],
lessons=["拒絕次數不決定結果","最懂產品痛點的人，最適合自己出來做","大公司不做的改進，就是創業機會"],
facts=["簽證被拒 8 次，1997 年第 9 次獲准（Bloomberg、Irish Times）","思科 2007 年收購 WebEx，任工程副總（CNBC、Wikipedia）","2011 年離開創辦 Zoom，2019 年上市成億萬富翁（Bloomberg、CNBC）"],
unconf=["拒簽原因未公開，文中不寫"],
src=[["Bloomberg","https://www.bloomberg.com/news/articles/2019-04-18/u-s-refused-his-visa-eight-times-now-zoom-ceo-is-a-billionaire"],["CNBC","https://www.cnbc.com/2019/08/21/zoom-founder-left-job-because-he-wasnt-happy-became-billionaire.html"],["Irish Times","https://www.irishtimes.com/business/technology/refused-a-us-visa-eight-times-zoom-boss-is-now-a-billionaire-1.3865732"]]),
dict(id="houston-dropbox",person="Drew Houston",org="Dropbox",category="business",crypto=False,title="忘了帶隨身碟，想出 Dropbox",
p=["2007 年，Drew Houston 坐上從波士頓到紐約的巴士，打開筆電準備工作，才發現隨身碟忘在家裡。","他氣自己老是犯同樣的錯，當場開始寫程式，讓檔案自動同步，這就是 Dropbox 的起點。","後來賈伯斯親自想收購，他當面拒絕。","日常的小麻煩，常常就是產品的起點。"],
lessons=["自己反覆遇到的問題，最值得解決","先動手寫出原型，比空想更快驗證","拒絕收購需要對產品有把握"],
facts=["2007 年在波士頓往紐約巴士上忘帶隨身碟，開始寫 Dropbox（Fortune、Business Insider）","賈伯斯提出收購，Houston 拒絕（Forbes 經 MacRumors、The Week）"],
unconf=["收購金額九位數或近 10 億美元說法不一，文中不寫"],
src=[["Fortune","https://fortune.com/2017/06/14/founder-dropbox-got-idea-chinatown-bus/"],["MacRumors","https://www.macrumors.com/2011/10/18/dropbox-indeed-balked-at-major-acquisition-offer-from-apple/"],["The Week","https://theweek.com/articles/480615/spotlight"]]),
dict(id="smith-fedex",person="Fred Smith",org="FedEx",category="business",crypto=False,title="公司剩 5,000 美元，他飛去拉斯維加斯",
p=["FedEx 創業初期，貸款被拒，公司帳上只剩 5,000 美元。","創辦人 Fred Smith 帶著這筆錢飛到拉斯維加斯，玩 21 點贏回約 2.7 萬美元，付掉 2.4 萬美元的燃油帳單，公司多撐了一週。","他後來說，這筆錢救不了公司，只是一個好兆頭。","真正救公司的，是之後找到的新資金。"],
lessons=["現金流斷掉比虧損更致命","創業者的冒險故事常被誇大，要看全貌","撐過最難的一週，才有機會等到資金"],
facts=["貸款被拒後帶 5,000 美元到拉斯維加斯贏約 2.7 萬，付 2.4 萬燃油帳單（Fox Business、Wikipedia）","Smith 稱 2.7 萬並非決定性，只是好兆頭（Fox Business 引 Entrepreneur）"],
unconf=["「贏錢發薪水」為 Smith 本人否認的說法，文中不寫","贏得金額另有 2.5 萬說法"],
src=[["Fox Business","https://www.foxbusiness.com/money/fred-smith-fedex-blackjack-winning-formula"],["Wikipedia","https://en.wikipedia.com/wiki/Frederick_W._Smith"],["LCB","https://lcb.org/news/editorials/blackjack-the-behemoth-carrier-savior-the-most-popular-casino-table-game-or-something-more-you-decide"]]),
dict(id="kroc-mcdonalds",person="Ray Kroc",org="麥當勞",category="business",crypto=False,title="52 歲的奶昔機業務員",
p=["1954 年，一家漢堡店一口氣訂了 8 台奶昔機，業務員好奇，親自跑去看。","他叫 Ray Kroc，那年 52 歲。看到麥當勞兄弟的快速出餐流程，他當上加盟代理。1961 年，他用 270 萬美元買下整間公司。","52 歲才找到這輩子最大的事業。","起步晚，只要看懂了就不嫌晚。"],
lessons=["異常的訂單數字背後可能藏著機會","標準化流程才能複製成規模","年紀擋不住創業"],
facts=["1954 年 52 歲，因麥當勞訂 8 台 Multi-Mixer 前往聖貝納迪諾（Wikipedia、Bloomberg）","同年成為加盟代理（Wikipedia、History）","1961 年以 270 萬美元買下公司（Wikipedia、History）"],
unconf=["他是受雇業務或自營經銷說法不一，文中寫業務員"],
src=[["Wikipedia","https://en.wikipedia.org/wiki/Ray_Kroc"],["History","https://www.history.com/articles/how-mcdonalds-became-fast-food-giant"],["Bloomberg","https://www.bloomberg.com/news/articles/2004-07-04/ray-kroc-the-creator-of-mcworld"]]),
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
