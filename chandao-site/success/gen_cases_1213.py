import json,subprocess,os
S="\n⠀⠀\n"
NOW=subprocess.check_output(['date','-Iseconds'],env={'TZ':'Asia/Taipei'}).decode().strip()
OUT="/tmp/claude-0/s/250981053043/scratchpad/m1213/succ"
C=[
dict(id="hanyecz-pizza",person="Laszlo Hanyecz",org="比特幣早期用戶",category="crypto",crypto=True,title="用 1 萬枚比特幣買兩個披薩的人",
p=["2010 年 5 月 22 日，有人用 1 萬枚比特幣換了兩個披薩。","他是程式設計師 Laszlo Hanyecz。他在 BitcoinTalk 論壇發文徵求有人幫他訂披薩，最後一位網友接單，這是比特幣最早被拿來買實體東西的紀錄之一。","當時兩個披薩大約 41 美元。","每年 5 月 22 日，幣圈都把這天叫做比特幣披薩節。你會後悔，還是覺得這是必要的一步？"],
lessons=["新技術需要有人先拿來用，價值才會被看見","早期參與者的貢獻，不只看賺了多少","回頭看的價格，當下沒有人知道"],
facts=["2010/5/22 以 10,000 BTC 換兩個披薩（Bitcoin Wiki、Fortune、Bloomberg）","在 BitcoinTalk 發文，由網友 jercos 接單（Bitcoin Wiki）","兩個披薩當時約 41 美元（Fortune）"],
unconf=["披薩品牌 Papa John's 或 Domino's 說法不一，文中不寫","後來價值依日期不同，文中不寫"],
src=[["Bitcoin Wiki","https://en.bitcoin.it/wiki/Pizza"],["Fortune","https://fortune.com/article/pizza-bitcoin-day-story-laszlo-hanyecz-papa-johns-pizzas-value/"],["Bloomberg","https://www.bloomberg.com/news/articles/2018-02-26/crypto-legend-who-bought-pizza-with-10-000-bitcoin-is-back-at-it"]]),
dict(id="koch-norway-btc",person="Kristoffer Koch",org="個人投資",category="平凡人翻身",crypto=True,title="寫論文時花 27 美元買比特幣，忘了 4 年",
p=["2009 年，一個挪威學生花了 150 挪威克朗，約 27 美元，買了 5,000 枚比特幣。","Kristoffer Koch 當時在寫加密技術的論文，買完就忘了。2013 年看到比特幣新聞，他才想起來，錢包已經值 80 多萬美元。","他用其中五分之一，在奧斯陸買了一間公寓。","你的錢包裡，有沒有忘記的幣？"],
lessons=["因為研究而接觸新技術，常常比追熱度早","小額試水，風險可控","長期放著不動，有時是最強的策略"],
facts=["2009 年以 150 挪威克朗（約 27 美元）買 5,000 BTC（PBS、CoinDesk、Gizmodo）","寫加密相關論文時買進（PBS、IBTimes）","2013 年想起，價值約 88.6 萬美元（PBS、Gizmodo）","用五分之一買奧斯陸 Toyen 公寓（PBS、Gizmodo）"],
unconf=["價值 86.6 萬至 98 萬美元說法不一，文中寫 80 多萬"],
src=[["PBS","https://www.pbs.org/newshour/nation/mans-forgotten-27-bitcoin-investment-yields-886000"],["CoinDesk","https://www.coindesk.com/bought-bitcoin-2009-now-worth-983000/"],["Gizmodo","https://gizmodo.com/man-forgets-about-buying-27-of-bitcoin-is-now-worth-a-1454150399"]]),
dict(id="lee-litecoin",person="Charlie Lee",org="Litecoin",category="crypto",crypto=True,title="萊特幣創辦人，在最高點前後賣光自己的幣",
p=["2017 年 12 月，萊特幣大漲之後，創辦人 Charlie Lee 宣布：他把自己的萊特幣全部賣掉或捐掉了。","他曾是 Google 工程師，2011 年做出萊特幣。他說，自己發文會影響幣價，持有就有利益衝突。","他沒說賣了多少、賣在什麼價。","創辦人賣光自己的幣，你會覺得是誠實，還是警訊？"],
lessons=["避免利益衝突，比賺最後一段更重要","公開說明動機，市場才會信任","做出產品後，持續投入比持幣更有說服力"],
facts=["2017/12/20 宣布已賣出或捐出全部 LTC，原因為利益衝突（CoinDesk、Bloomberg、Fortune）","2011 年創立萊特幣（TechCrunch、Yahoo）","前 Google 軟體工程師（IBTimes、Wikipedia）","未透露數量與價格（CoinDesk、Bloomberg）"],
unconf=["Fortune 寫 2013 年創立，與多數來源不同，採 2011","「最高點」為事後回看，標題用前後"],
src=[["CoinDesk","https://www.coindesk.com/markets/2017/12/20/litecoin-creator-sells-stake-citing-conflict-of-interest/"],["Bloomberg","https://www.bloomberg.com/news/articles/2017-12-20/after-7-500-rally-cryptocurrency-founder-sells-all-his-coins"],["Wikipedia","https://en.wikipedia.org/wiki/Charlie_Lee_(computer_scientist)"]]),
dict(id="cronje-yearn",person="Andre Cronje",org="Yearn Finance",category="crypto",crypto=True,title="不給自己留一顆幣的代幣發行",
p=["2020 年 7 月，一個 DeFi 開發者發行代幣，卻沒給自己留任何預挖。","Andre Cronje 推出 Yearn 的 YFI，總量 3 萬枚，全部發給提供流動性的用戶。他自己想要，也得和大家一樣去挖。","這種做法後來被叫做公平發行，帶起一波 DeFi 熱潮。","你買的幣，團隊自己留了多少？"],
lessons=["把好處分給用戶，社群會自己長大","規則透明，比行銷更有說服力","發行方式本身就是產品的一部分"],
facts=["YFI 總量 30,000 枚，分配給流動性提供者（Yearn 官方文件、DefiLlama Wiki、Gemini）","無預挖、無團隊分配，Cronje 與他人同條件取得（Axios、Gemini）","2020 年 7 月推出（Gemini、Deribit Insights）"],
unconf=["Axios 指出設計公平、實際分配仍有爭議，文中不寫已完全公平","後續曾增發，文中不寫"],
src=[["Yearn 官方文件","https://docs.yearn.fi/contributing/governance/yfi"],["Axios","https://www.axios.com/2022/09/29/bitcoin-yfi-myth-fair-launch"],["Gemini Cryptopedia","https://www.gemini.com/cryptopedia/what-is-yearn-finance-yfi-coin-yearnfinance"]]),
dict(id="gardner-pursuit",person="Chris Gardner",org="Gardner Rich & Co",category="平凡人翻身",crypto=False,title="帶著兒子露宿街頭，考進券商受訓",
p=["他白天在券商受訓，晚上帶著兒子找地方睡。","1982 年 Chris Gardner 考進 Dean Witter 的營業員訓練班，受訓薪水付不起房租，父子在舊金山無家可歸將近一年，同事都不知道。","1987 年，他在芝加哥創立自己的券商 Gardner Rich。","電影《當幸福來敲門》就是他的故事。你最低潮的時候，靠什麼撐住？"],
lessons=["一次只專注撐過眼前這一步","學歷背景不夠，就用努力和證照補","低潮不必讓所有人知道，結果會說話"],
facts=["1982 年進入 Dean Witter Reynolds 訓練計畫（Wikipedia、NBC News）","與兒子在舊金山無家可歸近一年，同事不知情（Wikipedia、BBC）","1987 年在芝加哥創立 Gardner Rich & Co（Wikipedia、Fortune）","電影《當幸福來敲門》改編自其經歷（NBC News、BBC）"],
unconf=["目前身價無可靠來源，未寫入"],
src=[["Wikipedia","https://en.wikipedia.org/wiki/Chris_Gardner"],["NBC News","https://www.nbcnews.com/id/wbna12978802"],["BBC","https://www.bbc.com/news/business-38144980"]]),
dict(id="francis-gymshark",person="Ben Francis",org="Gymshark",category="年輕創業",crypto=False,title="送披薩的 19 歲少年，在爸媽車庫做出運動品牌",
p=["19 歲時，他一邊在 Pizza Hut 送披薩，一邊在爸媽家的車庫縫健身衣。","Ben Francis 和同學 Lewis Morgan 在 2012 年創立 Gymshark，靠網紅和社群打開市場。","後來公司估值超過 10 億英鎊，他成了英國最年輕的億萬富翁之一。","社群就是通路，這件事幣圈人應該最懂。"],
lessons=["從自己的需求出發做產品","早期就把社群當成最重要的通路","邊打工邊創業，降低失敗成本"],
facts=["2012 年與 Lewis Morgan 在父母家車庫創立 Gymshark（Wikipedia、Gymshark 官網）","創業時 19 歲（Yahoo、Gymshark 官網）","曾任 Pizza Hut 外送員（Wikipedia 引 BBC、Gulf News）","估值超過 10 億英鎊（Esquire、SCMP）"],
unconf=["2020 年出售 21% 股權的買方未在結果中確認，未寫入"],
src=[["Wikipedia","https://en.wikipedia.org/wiki/Ben_Francis"],["Gymshark 官網","https://www.gymshark.com/blog/article/the-official-gymshark-story"],["SCMP","https://scmp.com/magazines/style/entertainment/article/3310009/meet-ben-francis-britains-youngest-billionaire-he-co-founded-fitness-apparel-brand-gymshark-his"]]),
dict(id="butterfield-slack",person="Stewart Butterfield",org="Slack",category="年輕創業",crypto=False,title="兩款遊戲都失敗，卻做出 Flickr 和 Slack",
p=["他做了兩款遊戲，兩款都失敗了。","Stewart Butterfield 第一款遊戲沒上線，團隊用剩下的技術做出相簿網站 Flickr。第二款遊戲 Glitch 在 2012 年關閉，他發現團隊自己內部用的溝通工具更好用。","那個工具就是 Slack。","專案失敗時，先看看手上還剩下什麼。"],
lessons=["失敗的專案裡，常藏著真正的產品","團隊自己天天在用的工具，最值得注意","轉向要快，別死守原本的計畫"],
facts=["Game Neverending 未上線，技術轉做 Flickr（Wikipedia、TechCrunch、NPR）","Glitch 2012/12/9 關閉（Wikipedia、TechCrunch）","Slack 源自 Tiny Speck 內部溝通工具（TechCrunch、Stanford GSB）"],
unconf=["估值與出售金額未寫入"],
src=[["TechCrunch","https://techcrunch.com/2019/05/30/the-slack-origin-story"],["Wikipedia","https://en.wikipedia.org/wiki/Stewart_Butterfield"],["NPR","https://www.npr.org/2014/06/17/322603410/after-flickr-startup-guru-smells-the-sweet-success-of-failure"]]),
dict(id="cuban-broadcast",person="Mark Cuban",org="Broadcast.com",category="平凡人翻身",crypto=False,title="當過酒保，後來把公司賣了 57 億美元",
p=["大學畢業後，他在達拉斯當酒保。","Mark Cuban 後來開了電腦顧問公司，又做網路串流公司 Broadcast.com。1999 年 Yahoo 用股票買下這家公司，價值約 57 億美元。","他沒有一直抱著 Yahoo 股票，同年就賣掉大部分，躲過網路泡沫破裂。","賺到之後懂得落袋，在幣圈一樣重要。"],
lessons=["從低門檻工作起步，也能看見機會","拿到股票後要懂得分散風險","時機好時賣，比賣在最高點更實際"],
facts=["畢業後在達拉斯當酒保（Wikipedia、Entrepreneur）","1999 年 Yahoo 以約 57 億美元股票收購 Broadcast.com（Wikipedia、CNBC）","同年賣出大部分 Yahoo 股票（Wikipedia、Celebrity Net Worth）"],
unconf=["59 億、60 億說法為少數，採 57 億","目前身價未寫入"],
src=[["Wikipedia","https://en.wikipedia.org/wiki/Mark_Cuban"],["CNBC","https://www.cnbc.com/2023/01/15/mark-cuban-on-broadcastcom-streaming-people-thought-i-was-an-idiot.html"],["Entrepreneur","https://www.entrepreneur.com/article/239334"]]),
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
