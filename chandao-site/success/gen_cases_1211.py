import json,subprocess,os
D=os.path.dirname(os.path.abspath(__file__)); S="\n⠀⠀\n"
NOW=subprocess.check_output(['date','-Iseconds'],env={'TZ':'Asia/Taipei'}).decode().strip()
C=[
dict(id="perkins-canva",person="Melanie Perkins",org="Canva",category="年輕創業",crypto=False,title="被 100 多個投資人拒絕，每次被拒就改簡報",
p=["被 100 多個投資人拒絕，她每次被拒就回去改簡報。","Melanie Perkins 19 歲從大學休學，先和 Cliff Obrecht 在澳洲伯斯做線上畢業紀念冊 Fusion Books。","她想把設計工具做大，花了三年才拿到第一筆投資，2013 年 Canva 正式上線。","你被拒絕幾次就會放棄？"],
lessons=["被拒絕是修正簡報的機會","先用小產品驗證需求，再擴大題目","遠離科技重鎮也能做出全球產品"],
facts=["被超過 100 個投資人拒絕（Inc.、Wikipedia）","19 歲離開大學創業（Wikipedia）","2007 年創辦 Fusion Books（Wikipedia）","三年才拿到第一筆投資（Inc.）","Canva 2013 年上線（Wikipedia、Surface）"],
unconf=["拒絕次數各家說法約 100 次或 100 多次，文中寫 100 多個"],
src=[["Inc.","https://www.inc.com/carmine-gallo/how-canvas-melanie-perkins-learned-to-pitch-persuasively-after-more-than-100-rejections.html"],["Wikipedia","https://en.wikipedia.org/wiki/Melanie_Perkins"],["Business Insider","https://businessinsider.in/this-28-year-old-startup-founder-learned-to-kiteboard-to-impress-investors-and-it-paid-off-big-time/amp_articleshow/53619090.cms"]]),
dict(id="systrom-instagram",person="Kevin Systrom",org="Instagram",category="轉型",crypto=False,title="砍掉九成功能，13 個人賣了 10 億美元",
p=["第一版 App 功能太多，沒人想用。","Kevin Systrom 和 Mike Krieger 原本做打卡 App Burbn，數據發現大家最常用的是拍照分享，於是把其他功能全砍掉。","2010 年 Instagram 上線，2012 年 4 月 Facebook 用 10 億美元收購，當時公司只有 13 個人。","你的產品裡，有沒有一個功能比整個產品更值錢？"],
lessons=["看數據找出用戶真正在用的功能","敢砍掉自己花時間做的東西","小團隊專注一件事也能做出大價值"],
facts=["Burbn 功能過多後轉型（Wikipedia、TechCrunch、Inc.）","2010 年創辦 Instagram（Wikipedia）","2012 年 4 月 Facebook 以 10 億美元現金加股票收購，13 名員工（Wikipedia、TechCrunch、Business Insider）"],
unconf=["標題「九成功能」為形容，原始來源只說砍掉其他功能"],
src=[["TechCrunch","https://techcrunch.com/2012/04/09/instagram-story-facebook-acquisition/"],["Wikipedia","https://en.wikipedia.org/wiki/Kevin_Systrom"],["Inc.","https://inc.com/eric-markowitz/life-and-times-of-instagram-the-complete-original-story.html"]]),
dict(id="hastings-netflix",person="Reed Hastings",org="Netflix",category="逆轉",crypto=False,title="想用 5,000 萬美元賣給百視達，被拒絕",
p=["2000 年，Netflix 想用 5,000 萬美元把公司賣給百視達。","百視達拒絕了。那時 Netflix 還在虧錢，靠郵寄 DVD 出租撐著。","Reed Hastings 只好繼續做下去，後來轉型做串流，百視達則在 2010 年申請破產。","被收購方拒絕，有時反而是最好的結局。"],
lessons=["被拒絕的交易可能保住了更大的未來","趨勢轉向時，要敢砍掉原本的商業模式","巨頭看不起的小公司，最危險"],
facts=["2000 年向百視達提議 5,000 萬美元出售遭拒（Fortune、共同創辦人 Marc Randolph 說法）","當時 Netflix 尚未獲利（Fortune、AOL）","百視達 2010 年申請破產（Motley Fool）"],
unconf=["Apollo 13 遲還罰款 40 美元的創業故事有爭議，共同創辦人 Randolph 說大多是虛構，文中不寫"],
src=[["Fortune","https://fortune.com/2023/04/14/netflix-cofounder-marc-randolph-recalls-blockbuster-rejecting-chance-to-buy-it/"],["Motley Fool","https://www.fool.com/investing/general/2010/09/10/capital-punishment-the-death-of-blockbuster.aspx"],["NZ Herald","https://nzherald.co.nz/entertainment/true-story-behind-netflixs-rise-and-the-downfall-of-blockbuster/HLRQWBNIF7ZFSXHF4L5RZ3JAEQ"]]),
dict(id="winklevoss-gemini",person="Winklevoss 兄弟",org="Gemini",category="crypto",crypto=True,title="和祖克柏打完官司，把和解金拿去買比特幣",
p=["和祖克柏打完官司的雙胞胎，後來在比特幣找到翻身機會。","Winklevoss 兄弟拿到 Facebook 和解金後，2013 年買進約 1,100 萬美元的比特幣，據說約占當時流通量的 1%。","2017 年比特幣大漲，多家媒體稱他們是首批比特幣億萬富翁，他們也創辦了交易所 Gemini。","別人眼中的輸家，可能只是還沒等到他的時代。"],
lessons=["一次挫敗的資源，可以投進下一個機會","早期押注需要長時間抱得住","自己相信的產業，就親自下場建設"],
facts=["2008 年與 Facebook 和解（CNBC 轉載 NYT）","2013 年買進約 1,100 萬美元比特幣，約占流通量 1%（Money、CBS）","2017 年 12 月被報導為首批比特幣億萬富翁（CBS、Cointelegraph）","創辦 Gemini（CNBC、Money）"],
unconf=["持幣數量 10 萬或 12 萬枚說法不一，文中不寫","Cointelegraph 後來更正其持幣估算，億萬富翁稱號隨幣價變動"],
src=[["CBS News","https://www.cbsnews.com/news/winklevoss-twins-become-first-bitcoin-billionaires"],["CNBC","https://www.cnbc.com/2017/12/19/new-york-times-digital-how-the-winklevoss-twins-found-vindication-in-a-bitcoin-fortune.html"],["Money","https://money.com/winklevoss-twins-bitcoin-billionaires"]]),
dict(id="mckelvey-square",person="Jim McKelvey",org="Square（Block）",category="平凡人翻身",crypto=True,title="收不了一張信用卡，玻璃藝術家做出 Square",
p=["一個吹玻璃的藝術家，因為少做一筆生意，做出了 Square。","Jim McKelvey 在聖路易開玻璃工作室，有客人想刷美國運通卡買他的玻璃水龍頭，他收不了，生意就這樣飛了。","他找來老朋友 Jack Dorsey，2009 年一起創辦 Square，做出插在手機上的刷卡器。","你每天抱怨的麻煩，可能就是下一門生意。"],
lessons=["自己遇到的痛點，往往也是別人的痛點","找到互補的夥伴一起解決","硬體和軟體一起想，才能做出新體驗"],
facts=["玻璃藝術家，無法收美國運通卡而失去玻璃水龍頭訂單（MIT Technology Review、St. Louis Public Radio）","2009 年與 Jack Dorsey 創辦 Square（Wikipedia、Stanford STVP）","自製讀卡器接上手機（MIT Technology Review）"],
unconf=["那筆訂單金額 2,000、2,500、3,000 美元說法不一，文中不寫金額"],
src=[["MIT Technology Review","https://www.technologyreview.com/2011/02/18/260197/the-new-money/"],["St. Louis Public Radio","https://www.stlpr.org/economy-business/2012-06-21/for-jim-mckelvey-the-path-to-success-is-clear-as-glass"],["Stanford STVP","https://stvp.stanford.edu/wp-content/uploads/sites/3/2024/09/the-idea-for-square-transcript.pdf"]]),
dict(id="knight-nike",person="Phil Knight",org="Nike",category="平凡人翻身",crypto=False,title="從後車廂一雙一雙賣鞋，賣出 Nike",
p=["Nike 的起點，是一台車的後車廂。","Phil Knight 從日本進口 Tiger 跑鞋，下班後開車到美國西北部的田徑比賽現場，從後車廂一雙一雙賣。","他和田徑教練 Bill Bowerman 合開 Blue Ribbon Sports，後來改名 Nike。","很多大品牌，一開始都只是有人願意自己扛著貨去賣。"],
lessons=["先動手賣，比等完美產品重要","找到懂產品的夥伴，教練變合夥人","從最懂用戶的現場開始"],
facts=["在田徑比賽從 Plymouth Valiant 車上賣鞋（Wikipedia、Entrepreneur）","與 Bill Bowerman 創立 Blue Ribbon Sports 進口 Tiger 鞋（Entrepreneur、Nike 官網）","後改名 Nike（Britannica、Nike 官網）"],
unconf=["向父親借 50 美元或兩人各出 500 美元說法不同，文中不寫金額"],
src=[["Nike 官網","https://about.nike.com/en/magazine/the-handshake-that-started-it-all"],["Entrepreneur","https://www.entrepreneur.com/article/197534"],["Britannica","https://www.britannica.com/biography/Phil-Knight"]]),
dict(id="saylor-strategy",person="Michael Saylor",org="Strategy",category="crypto",crypto=True,title="一天少 60 億美元，20 年後押注比特幣",
p=["2000 年網路泡沫，他一天之內帳面少了約 60 億美元。","Michael Saylor 的 MicroStrategy 宣布重編財報，股價暴跌，他還和美國證交會和解。","2020 年他讓公司開始買比特幣當儲備，公司後來改名 Strategy，成了持有最多比特幣的上市公司。","跌過最慘的人，有時最敢押注下一個時代。"],
lessons=["重大失敗後仍然可以重來","找到自己相信的長期資產","押注要有承受波動的準備"],
facts=["2000 年 3 月重編財報，帳面財富單日少約 60 億美元（Fortune、Wikipedia、Blockworks）","2000 年 12 月與 SEC 和解，未承認或否認（Wikipedia、Cointelegraph）","2020 年開始買比特幣作為儲備資產（Fortune、Blockworks）"],
unconf=["60 億美元為帳面財富，部分報導寫法較寬鬆"],
src=[["Fortune","https://fortune.com/crypto/2024/04/20/michael-saylor-net-worth-microstrategy-stock-bitcoin-holdings-btc-mstr/"],["Blockworks","https://blockworks.com/news/michael-saylor-bitcoin-microstrategy"],["Cointelegraph","https://cointelegraph.com/magazine/from-dot-com-bust-to-bitcoin-king-has-michael-saylor-rewritten-his-legacy"]]),
dict(id="ek-spotify",person="Daniel Ek",org="Spotify",category="年輕創業",crypto=False,title="23 歲財富自由，反而陷入憂鬱",
p=["23 歲賣掉公司、買了法拉利準備退休，結果陷入憂鬱。","Daniel Ek 發現錢沒讓他更快樂，幾個月後又想做新東西。","2006 年他和 Martin Lorentzon 在瑞典創辦 Spotify。他後來說，當初連自己都覺得串流音樂是個爛點子。","財富自由之後，你最想做的是什麼？"],
lessons=["錢解決不了目標感的問題","覺得是爛點子，也值得試一次","找到有資源的共同創辦人"],
facts=["賣掉 Advertigo 後約 23 歲退休、陷入憂鬱（Wikipedia、Business Insider）","2006 年與 Martin Lorentzon 創辦 Spotify（Wikipedia、Music Business Worldwide）","Diary of a CEO 訪談說當時覺得是爛點子（Fortune）"],
unconf=["退休年齡 22 或 23 歲說法不一","法拉利細節出自 Business Insider 引述訪談"],
src=[["Fortune","https://fortune.com/2023/09/28/spotify-ceo-daniel-ek-platform-terrible-idea-lost-hair-gained-30lbs-success/"],["Business Insider","https://www.businessinsider.in/how-women-booze-and-money-made-spotifys-ceo-completely-depressed/articleshow/45265228.cms"],["Wikipedia","https://en.wikipedia.org/wiki/Daniel_Ek"]]),
]
w=[]
for c in C:
    n=len(''.join(c['p']));assert 100<=n<=180,(c['id'],n)
    for t in c['p']+[c['title']]+c['lessons']: assert '不是' not in t and not any(x in t for x in '—–'),c['id']
    d=dict(person=c['person'],org=c['org'],category=c['category'],crypto=c['crypto'],title=c['title'],body=S.join(c['p']),length=n,lessons=c['lessons'],
      facts=c['facts'],unconfirmed=c['unconf'],verifyLevel="兩個以上獨立來源",sources=[{"name":a,"url":b} for a,b in c['src']],status="待審",createdAt=NOW,checkedAt=NOW,updatedAt=NOW)
    fp=f"{D}/{c['id']}.json";json.dump(d,open(fp,'w'),ensure_ascii=False);w.append(dict(op="set",collection="success",doc_id=c['id'],file_path=fp))
    print(c['id'],n)
json.dump(w,open(f"{D}/writes.json",'w'),ensure_ascii=False)
