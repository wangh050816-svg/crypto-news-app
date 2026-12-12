import json,subprocess,os
D=os.path.dirname(os.path.abspath(__file__)); S="\n⠀⠀\n"
NOW=subprocess.check_output(['date','-Iseconds'],env={'TZ':'Asia/Taipei'}).decode().strip()
C=[
dict(id="draper-silkroad",person="Tim Draper",org="Draper Associates",category="crypto",crypto=True,title="把黑市被沒收的比特幣，一次全部買下",
p=["2014 年，美國法警拍賣從暗網絲路沒收的比特幣，一個人把約 3 萬枚全部標走。","他是創投家 Tim Draper。當時很多人覺得比特幣只是黑市工具，他卻說要拿這批幣支持新創，幫新興市場用比特幣。","同年 12 月的第二場拍賣，他又買了 2,000 枚。","別人避之唯恐不及的資產，你敢不敢一口吃下？"],
lessons=["市場標籤負面時，往往是逆向布局的機會","敢在公開場合押注，代表對判斷有信心","資產要搭配實際用途，才有長期故事"],
facts=["2014 年 6 月美國法警拍賣約 29,656 枚絲路比特幣，Draper 全數得標（Fortune、CoinDesk、NBC）","表示將與 Vaurum 合作，為新興市場提供比特幣流動性（Fortune、CS Monitor）","2014 年 12 月第二場拍賣買進 2,000 枚（CoinDesk、Bloomberg）"],
unconf=["得標價格從未公開，文中不寫"],
src=[["Fortune","https://fortune.com/2014/07/02/venture-capitalist-draper-wins-bitcoin-auction/"],["CoinDesk","https://www.coindesk.com/tim-draper-revealed-silk-road-bitcoin-auction-winner"],["CS Monitor","https://www.csmonitor.com/Business/2014/0702/Why-Tim-Draper-bought-an-auction's-entire-bitcoin-cache"]]),
dict(id="finman-bitcoin",person="Erik Finman",org="個人投資",category="年輕創業",crypto=True,title="12 歲拿奶奶的 1,000 美元買比特幣",
p=["12 歲那年，他拿奶奶給的 1,000 美元買了比特幣。","Erik Finman 和爸媽打賭：如果 18 歲前變成百萬富翁，就不用上大學。2011 年比特幣一枚才 10 美元左右。","2017 年他 18 歲，比特幣漲破 2,700 美元，他贏了這個賭。","你 12 歲的時候，敢把壓歲錢拿去賭一個沒人懂的東西嗎？"],
lessons=["越早接觸新技術，時間越站在你這邊","給自己一個具體目標和期限","長期持有需要比別人更耐得住波動"],
facts=["2011 年 5 月 12 歲用奶奶給的 1,000 美元買比特幣（NBC、SiliconANGLE、Business Insider）","與父母打賭 18 歲前成為百萬富翁就不讀大學（SiliconANGLE、IBTimes）","2017 年 6 月 18 歲時比特幣突破 2,700 美元達成（SiliconANGLE、IBTimes）"],
unconf=["當初買進數量 83、100、103 枚說法不一，文中不寫","目前身價無可靠來源"],
src=[["SiliconANGLE","https://siliconangle.com/2017/06/25/idaho-teen-becomes-bitcoin-millionaire-following-1000-initial-investment/"],["NBC News","https://www.nbcnews.com/news/amp/wbna55383867"],["IBTimes","https://www.ibtimes.co.uk/teenager-who-invested-bitcoin-aged-12-now-millionaire-1627178"]]),
dict(id="wood-polkadot",person="Gavin Wood",org="Polkadot",category="crypto",crypto=True,title="寫出以太坊的技術規格，再自己做一條鏈",
p=["以太坊的白皮書是 Vitalik 寫的，但把它變成能跑的程式規格的，是另一個人。","Gavin Wood 在 2014 年寫出以太坊黃皮書，也是以太坊基金會第一任技術長，還提出了寫智能合約用的 Solidity。","2016 年離開以太坊後，他成立 Web3 基金會，做出 Polkadot。","幕後的工程師，也能走到台前開自己的路。"],
lessons=["把想法變成可執行的規格，價值不輸想法本身","累積完技術實力再出來創業","公開自己的願景，找志同道合的人"],
facts=["2014 年發表以太坊黃皮書（Wikipedia、本人官網 gavwood.com）","以太坊第一任 CTO，2016 年 1 月離開（Wikipedia）","Solidity 的提出者（Wikipedia、CoinMarketCap）","成立 Web3 基金會、推出 Polkadot（Wikipedia、gavwood.com）"],
unconf=["Solidity 後續由多人擴充，文中寫提出","目前職位各家說法不一，未寫入"],
src=[["Wikipedia","https://en.wikipedia.org/wiki/Gavin_Wood"],["gavwood.com","https://gavwood.com/"],["CoinMarketCap","https://coinmarketcap.com/academy/glossary/gavin-wood"]]),
dict(id="nazarov-chainlink",person="Sergey Nazarov",org="Chainlink",category="crypto",crypto=True,title="解決區塊鏈看不到外面世界的問題",
p=["區塊鏈有個大問題：鏈上的程式，看不到鏈外的價格和資料。","Sergey Nazarov 和 Steve Ellis 找來康乃爾大學教授 Ari Juels，2017 年一起發表 Chainlink 白皮書，做去中心化的預言機網路。","現在很多 DeFi 協議都靠預言機抓價格。","解決一個大家都卡住的基礎問題，就是最大的生意。"],
lessons=["做別人都需要的基礎設施","找學界專家合作，技術更有說服力","耐心做冷門題目，等市場長大"],
facts=["Chainlink 由 Nazarov 與 Steve Ellis 創立，與 Ari Juels 合著白皮書（Wikipedia、Chainlink 白皮書）","白皮書 v1.0 日期 2017 年 9 月 4 日（Chainlink 白皮書、Academia）"],
unconf=["2017 年代幣銷售募得 3,200 萬美元只見於 CoinDCX 部落格，未寫入","Wikipedia 稱該代幣銷售具爭議，文中不寫"],
src=[["Wikipedia","https://en.wikipedia.org/wiki/Sergey_Nazarov_(businessman)"],["Chainlink 白皮書（Academia）","https://www.academia.edu/41100629/ChainLink_A_Decentralized_Oracle_Network"],["Wikipedia（Chainlink）","https://en.wikipedia.org/wiki/Chainlink_(blockchain)"]]),
dict(id="bezos-amazon",person="Jeff Bezos",org="Amazon",category="平凡人翻身",crypto=False,title="辭掉華爾街高薪，在車庫賣書",
p=["30 歲在華爾街避險基金做得好好的，他決定辭職去網路上賣書。","Jeff Bezos 在 D. E. Shaw 工作時發現網路用量成長飛快。他用「最小化遺憾」思考：老了不會後悔失敗，只會後悔沒試。","他搬到西雅圖附近，從車庫開始做 Amazon。","2026 年的幣圈，會不會也是你的 1994 年？"],
lessons=["看到成長曲線就要行動","用「老了會不會後悔」來做大決定","從小品類切入，再慢慢擴張"],
facts=["1994 年在 D. E. Shaw 研究網路商機後離職（CNBC、Fortune）","以 regret minimization framework 做決定，出自本人訪談（CNBC、Fortune）","在西雅圖附近 Bellevue 車庫創業（Fortune）"],
unconf=["創立日期 1994/7/5 與上線 1995/7/16 說法不同，文中不寫日期","Central Park 散步細節未寫入"],
src=[["CNBC","https://www.cnbc.com/2020/01/17/at-age-30-jeff-bezos-thought-this-would-be-his-one-big-regret-in-life.html"],["Fortune","https://fortune.com/2025/07/16/jeff-bezos-amazon-history-rented-garage-barnes-noble-team-meetings"],["Fortune","https://fortune.com/2026/11/03/jeff-bezos-regret-framework-career-guidance-quit-wall-street-found-amazon-now-billionaire/"]]),
dict(id="rowling-harrypotter",person="J.K. Rowling",org="哈利波特",category="平凡人翻身",crypto=False,title="被 12 家出版社拒絕的魔法故事",
p=["《哈利波特》第一集的書稿，被 12 家出版社拒絕。","最後是 Bloomsbury 接下，據說還是因為老闆 8 歲的女兒看完第一章，吵著要看下一章。","後來 Rowling 把當年的退稿信公開，說是「為了激勵，而非報復」。","被市場拒絕 12 次，你還會投第 13 次嗎？"],
lessons=["被拒絕不代表東西不好，只是還沒遇到對的人","真實用戶的反應，比專家意見更準","把失敗紀錄留著，未來會是最好的故事"],
facts=["書稿被 12 家出版社拒絕後由 Bloomsbury 出版（CBC、Biography.com）","老闆 Nigel Newton 8 歲女兒的故事（NZ Herald、CBC）","2016 年公開退稿信，for inspiration, not revenge（Business Insider、CBC）"],
unconf=["靠救濟金生活的說法缺乏主流來源，文中不寫","也有來源說被 8 家拒絕"],
src=[["CBC","https://www.cbc.ca/1.4093971"],["Biography.com","https://www.biography.com/authors-writers/a99894286/jk-rowling-harry-potter-facts"],["Business Insider","https://www.businessinsider.in/j-k-rowling-shares-photos-of-her-rejection-letters-for-inspiration/articleshow/51557108.cms"]]),
dict(id="dyson-vacuum",person="James Dyson",org="Dyson",category="平凡人翻身",crypto=False,title="做了 5,127 個原型，失敗 5,126 次",
p=["一台吸塵器，他做了 5,127 個原型。","James Dyson 在 1978 年發現吸塵器集塵袋一塞住，吸力就變差，於是開始做無集塵袋的吸塵器。","他自己說，5,127 個原型裡有 5,126 個是失敗的。","在幣圈，你願意為一個想法失敗幾次？"],
lessons=["失敗是逼近答案的過程","從日常的小麻煩找到大題目","堅持比天分更稀有"],
facts=["5,127 個原型（Dyson 官網、Wikipedia、London Business School）","1978 年因集塵袋堵塞開始研究（Dyson 官網）","5,126 次失敗出自本人受訪（Wikipedia 引 Fast Company、Gizmodo）"],
unconf=["耗時 5 年或 15 年說法不一，文中不寫"],
src=[["Dyson 官網","https://www.dyson.com/discover/innovation/behind-the-invention/only-a-dyson-works-like-a-dyson"],["Wikipedia","https://en.wikipedia.org/wiki/James_Dyson"],["London Business School","https://www.london.edu/faculty-and-research/lbsr/diie-innovation-icons-dyson"]]),
dict(id="tenev-robinhood",person="Vlad Tenev、Baiju Bhatt",org="Robinhood",category="年輕創業",crypto=False,title="被 75 個投資人拒絕，做出散戶交易 App",
p=["兩個移民家庭長大的史丹佛同學，為了募第一筆錢，敲了大約 75 扇門。","Vlad Tenev 從保加利亞移民到美國，和 Baiju Bhatt 一起做零手續費交易 App Robinhood。當時產品還沒上線，也還沒拿到監管許可。","後來 Robinhood 成了很多散戶第一次買股票和加密貨幣的地方。","你被拒絕到第幾次會停下來？"],
lessons=["早期被拒絕是常態，重點是持續敲門","降低門檻就能打開新市場","產品還沒做出來時，故事和團隊最重要"],
facts=["約 75 個投資人後募到第一筆 300 萬美元（Business Insider、Inc.）","Tenev 從保加利亞移民（Business Insider）","兩人是移民家庭子女、史丹佛同學（Business Insider podcast）"],
unconf=["創立年份未查到兩個來源，文中不寫"],
src=[["Business Insider","https://www.businessinsider.in/the-founders-of-robinhood-a-no-fee-stock-trading-app-were-initially-rejected-by-75-venture-capitalists-now-their-startup-is-worth-1-3-billion/articleshow/59478449.cms"],["Inc.","https://www.inc.com/business-insider/robinhood-unicorn-56-billion-valuation-no-fee-stock-trading-company-bitcoin-vlad-tenev.html"]]),
]
w=[]
for c in C:
    n=len(''.join(c['p']));assert 100<=n<=180,(c['id'],n)
    for t in c['p']+[c['title']]+c['lessons']: assert '不是' not in t and not any(x in t for x in '—–'),c['id']
    d=dict(person=c['person'],org=c['org'],category=c['category'],crypto=c['crypto'],title=c['title'],body=S.join(c['p']),length=n,lessons=c['lessons'],
      facts=c['facts'],unconfirmed=c['unconf'],verifyLevel="兩個以上獨立來源",sources=[{"name":a,"url":b} for a,b in c['src']],status="待審",createdAt=NOW,checkedAt=NOW,updatedAt=NOW)
    fp=f"/tmp/claude-0/s/250981053043/scratchpad/m1212/succ/{c['id']}.json";json.dump(d,open(fp,'w'),ensure_ascii=False);w.append(dict(op="set",collection="success",doc_id=c['id'],file_path=fp))
    print(c['id'],n)
json.dump(w,open("/tmp/claude-0/s/250981053043/scratchpad/m1212/succ/writes.json",'w'),ensure_ascii=False)
