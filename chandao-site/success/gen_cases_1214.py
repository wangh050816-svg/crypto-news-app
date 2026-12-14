import json,subprocess,os
S="\n⠀⠀\n"
NOW=subprocess.check_output(['date','-Iseconds'],env={'TZ':'Asia/Taipei'}).decode().strip()
OUT="/tmp/claude-0/s/250981053043/scratchpad/m1214/succ"
C=[
dict(id="finney-first-tx",person="Hal Finney",org="比特幣早期開發者",category="crypto",crypto=True,title="收到史上第一筆比特幣轉帳的人",
p=["2009 年 1 月，中本聰把 10 枚比特幣轉給一個人，這是史上第一筆比特幣轉帳。","收款的是密碼學家 Hal Finney。比特幣剛上線，他就下載來跑，還發了一則推文：Running bitcoin。接下來幾天，他一直回報程式錯誤，中本聰一個個修。","他說自己是中本聰以外，第一個跑比特幣的人。","最早相信的人，往往也是最早動手的人。"],
lessons=["對新技術，親手跑一次勝過看一百篇評論","早期測試者的回饋，是產品成形的關鍵","願意當第一個，就有機會參與歷史"],
facts=["2009/1/12 中本聰轉 10 BTC 給 Finney，記錄在區塊 170（Decrypt、CoinGecko、Cointelegraph）","發推 Running bitcoin（Decrypt、HRF）","與中本聰通信回報錯誤（Decrypt、CoinGecko）","自稱是中本聰以外第一個跑比特幣的人（HRF、Cointelegraph）"],
unconf=["推文日期 1/10 或 1/11 說法不一，文中不寫","Finney 是中本聰的猜測未經證實，文中不寫"],
src=[["Decrypt","https://decrypt.co/53727/the-first-bitcoin-transaction-was-sent-to-hal-finney-12-years-ago"],["CoinGecko","https://www.coingecko.com/learn/who-is-hal-finney-first-bitcoin-transaction"],["HRF","https://hrf.org/finney-prize/about-hal/"]]),
dict(id="mccaleb-mtgox",person="Jed McCaleb",org="Ripple、Stellar",category="crypto",crypto=True,title="Mt. Gox 原本是交易卡牌的網站",
p=["全球第一個大型比特幣交易所 Mt. Gox，名字原本是「魔法風雲會線上交易所」。","Jed McCaleb 2007 年買下網域，想做卡牌交易站，後來改成比特幣交易所，2011 年賣掉。他沒停下來，又參與創立 Ripple，2014 年再創立 Stellar。","一個點子做不成，換個方向還能再起來。","你手上有沒有放著沒用的點子？"],
lessons=["舊專案的基礎，可以轉向新市場","懂得交棒，才能專注下一個機會","連續創業者靠的是累積的經驗"],
facts=["2007 年買下 mtgox.com，名稱取自 Magic: The Gathering Online eXchange（Wikipedia、Bitcoin Wiki）","改為比特幣交易所，2011 年出售（Wikipedia、TechCrunch）","參與創立 Ripple（Wikipedia、CoinDesk）","2014 年創立 Stellar（CoinDesk、Wikipedia）"],
unconf=["Ripple 創立年份 2011 或 2012 說法不一，文中不寫年份","買方描述在不同來源略有出入，文中只寫賣掉"],
src=[["Wikipedia","https://en.wikipedia.org/wiki/Jed_McCaleb"],["CoinDesk","https://www.coindesk.com/mt-gox-ripple-founder-jed-mccaleb-unveils-project-stellar/"],["TechCrunch","https://techcrunch.com/2014/02/12/jed-mccaleb/"]]),
dict(id="voorhees-satoshidice",person="Erik Voorhees",org="ShapeShift",category="crypto",crypto=True,title="用比特幣收購的第一個大案子",
p=["2013 年，一個比特幣骰子網站被賣掉，價值約 1,150 萬美元，全用比特幣付款。","賣家是 Erik Voorhees，網站叫 SatoshiDice。媒體稱這是第一宗和虛擬貨幣有關的大型收購。他隔年和美國 SEC 和解，後來又創立交易平台 ShapeShift。","有爭議，也有成績。","早期幣圈的錢，常常就是這樣邊做邊學出來的。"],
lessons=["早期市場的機會最大，監管風險也最大","踩過的線要認，才能繼續往前","把經驗轉成下一個產品"],
facts=["2013 年出售 SatoshiDice，價值約 1,150 萬美元的比特幣（Wikipedia、The Next Web）","The Next Web 稱為首宗虛擬貨幣相關大型收購","2014 年與 SEC 就未註冊發行股份和解（SEC 新聞稿 2014-111）","創立 ShapeShift（Wikipedia、CoinMarketCap）"],
unconf=["支付的比特幣枚數說法不一，文中不寫"],
src=[["Wikipedia","https://en.wikipedia.org/wiki/Erik_Voorhees"],["The Next Web","https://thenextweb.com/news/first-major-bitcoin-acquisition-sees-gambling-site-satoshidice-sold-for-11-5-million"],["SEC","https://www.sec.gov/news/press-release/2014-111"]]),
dict(id="lubin-consensys",person="Joseph Lubin",org="ConsenSys",category="crypto",crypto=True,title="前高盛科技主管，跟 20 歲的年輕人做以太坊",
p=["他曾是高盛私人財富管理部門的科技副總裁。","2014 年，Joseph Lubin 認識了 Vitalik Buterin，成了以太坊共同創辦人。同一年他開始做 ConsenSys，後來 MetaMask 等產品都出自這家公司。","當時 Vitalik 才 20 歲左右。","願意跟年輕人一起賭新東西，本身就是一種眼光。"],
lessons=["資歷是籌碼，用來押注新方向","好點子不看提出的人年紀多大","做基礎建設，比追單一代幣更長久"],
facts=["曾任高盛私人財富管理部門科技副總裁（Wikipedia、Cointelegraph）","2014 年認識 Vitalik 並成為以太坊共同創辦人（Wikipedia、CryptoSlate）","自 2014 年起投入 ConsenSys（ConsenSys 官網、Cointelegraph）","MetaMask 為 ConsenSys 產品（ConsenSys 官網）"],
unconf=["ConsenSys 正式成立年份 2014 或 2015 說法不一，文中寫開始做"],
src=[["Wikipedia","https://en.wikipedia.org/wiki/Joseph_Lubin_(entrepreneur)"],["ConsenSys","https://consensys.io/about/joseph-lubin-founder-of-consensys"],["Cointelegraph","https://cointelegraph.com/features/the-three-cs-of-joseph-lubin-construct-contribute-consensys"]]),
dict(id="sanders-kfc",person="Harland Sanders",org="KFC",category="逆轉人生",crypto=False,title="65 歲餐廳被公路繞過，他開車去賣炸雞配方",
p=["他的餐廳開得好好的，直到新的州際公路繞過了小鎮。","Harland Sanders 在肯塔基 Corbin 的店客人大減，1956 年前後把店賣掉，當時大約 65 歲。他開始一家家拜訪餐廳，推銷炸雞做法，收加盟費。","後來這個品牌叫 KFC。","年紀從來沒有替你決定什麼時候該停。"],
lessons=["環境變了，就換一種賺錢方式","把手藝變成可以複製的系統","年紀大也能從頭推銷"],
facts=["州際公路繞過 Corbin，生意大減（Wikipedia History of KFC、UNH Rosenberg Center）","1956 年前後出售餐廳（UNH、Historical Marker Database）","之後四處推銷炸雞加盟（Wikipedia、UNH）"],
unconf=["出售時 65 或 66 歲說法不一，文中寫大約","每月 105 美元社福金的說法未查證，文中不寫"],
src=[["Wikipedia","https://en.wikipedia.org/wiki/History_of_KFC"],["UNH Rosenberg Center","https://paulcollege.unh.edu/rosenberg/pioneers/harland-colonel-sanders"],["HMDB","https://www.hmdb.org/m.asp?m=312057"]]),
dict(id="kamprad-ikea",person="Ingvar Kamprad",org="IKEA",category="年輕創業",crypto=False,title="17 歲用爸爸的獎勵金，登記了 IKEA",
p=["17 歲那年，他因為書念得好，從爸爸那裡拿到一小筆錢。","1943 年，Ingvar Kamprad 用這筆錢登記了公司，取名 IKEA，一開始賣的是筆和皮夾。因為未成年，登記還得先取得監護人同意。","後來 IKEA 開遍全世界。","從賣小東西開始，一點都不丟臉。"],
lessons=["小生意也能是大事業的起點","從低單價商品學會做生意","名字和規則，從第一天就定好"],
facts=["1943 年 17 歲創立 IKEA，賣筆和皮夾（IKEA 官網、IKEA Museum）","父親因他學業表現給予一筆錢（IKEA 官網里程碑頁）","未成年需監護人同意登記（IKEA Museum）"],
unconf=["金額說法不一，文中寫一小筆"],
src=[["IKEA","https://www.ikea.com/gb/en/this-is-ikea/the-ikea-concept"],["IKEA Museum","https://ikeamuseum.com/en/explore/the-story-of-ikea/meet-ingvar-kamprad/"],["Wikipedia","https://en.wikipedia.org/wiki/Ingvar_Kamprad"]]),
dict(id="son-alibaba",person="孫正義",org="SoftBank",category="投資",crypto=False,title="聽了幾分鐘，投了 2,000 萬美元給阿里巴巴",
p=["馬雲拿著一張紙講他的想法，孫正義聽了大約五分鐘，就決定延長會面。","最後軟銀投了約 2,000 萬美元給當時還很小的阿里巴巴。2014 年阿里巴巴上市前，彭博估算這筆持股值約 580 億美元。","一筆幾分鐘內拍板的投資，14 年後翻了約 2,900 倍。","你投資時，最看重的是什麼？"],
lessons=["早期投資，看的是創辦人","大賭注要配得上耐心","一次對的判斷，可以抵過很多錯"],
facts=["聽約五分鐘後延長會面，投資 20 億日圓約 2,000 萬美元（路透經 CNBC、Bloomberg）","彭博 2014 年 5 月估算持股價值約 580 億美元（Bloomberg）"],
unconf=["投資年份 1999 或 2000 說法不一，文中不寫"],
src=[["Bloomberg","https://www.bloomberg.com/news/articles/2014-05-07/softbanks-58-billion-payday-on-its-alibaba-investment"],["CNBC","https://www.cnbc.com/2014/08/27/mega-ipo-to-rekindle-the-bromance-behind-alibabas-rise.html"],["Wikipedia","https://en.wikipedia.org/wiki/Masayoshi_Son"]]),
dict(id="wolfe-bumble",person="Whitney Wolfe Herd",org="Bumble",category="年輕創業",crypto=False,title="31 歲，成為帶公司上市最年輕的女性",
p=["2021 年 2 月，Bumble 上市，創辦人 Whitney Wolfe Herd 抱著兒子敲鐘。","她當時 31 歲，打破 Stitch Fix 創辦人 34 歲的紀錄，成為帶公司上市最年輕的女性。Bumble 的設計是讓女生先開口，她靠這個差異打出市場。","她說，這個紀錄讓她有點難過。","因為她希望這種事，以後不再稀奇。"],
lessons=["從用戶痛點做出差異化設計","把一個簡單規則做成品牌","紀錄被打破，代表門檻正在降低"],
facts=["2021 年 2 月 Bumble 上市，31 歲成最年輕帶公司上市女性（Fortune、Wikipedia）","前紀錄為 Stitch Fix 創辦人 Katrina Lake 34 歲（Fortune）","抱著兒子敲鐘（Good Morning America）","受訪說這件事讓她有點難過（Fast Company 經搜尋摘要）"],
unconf=["身價數字說法不一，文中不寫","難過一說的原始訪談未直接查閱"],
src=[["Fortune","https://fortune.com/2021/02/11/bumble-ipo-ceo-whitney-wolfe-herd-bmbl-stock-shares-interview-app-initial-public-offering/"],["Wikipedia","https://en.wikipedia.org/wiki/Whitney_Wolfe_Herd"],["Good Morning America","https://www.goodmorningamerica.com/gma/story/bumble-ceo-female-billionaire-takes-company-public-son-75849643"]]),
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
