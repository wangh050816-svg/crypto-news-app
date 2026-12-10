import json,subprocess,os
D=os.path.dirname(os.path.abspath(__file__)); S="\n⠀⠀\n"
NOW=subprocess.check_output(['date','-Iseconds'],env={'TZ':'Asia/Taipei'}).decode().strip()
C=[
dict(id="vitalik-ethereum",person="Vitalik Buterin",org="以太坊",category="年輕創業",crypto=True,title="19 歲寫白皮書，拿 10 萬美元休學做以太坊",
p=["19 歲的大學生，寫出一份改變整個幣圈的白皮書。","Vitalik 在 2013 年寫下以太坊白皮書。隔年拿到 Thiel Fellowship 的 10 萬美元，條件是離開學校專心創業，他就從滑鐵盧大學休學了。","當時很多人覺得區塊鏈只能拿來轉帳。","你 19 歲的時候，敢為一個想法放棄文憑嗎？"],
lessons=["年紀輕可以是優勢，沒有包袱才敢重新想問題","把想法寫成文件公開出去，比悶頭做更快找到夥伴","機會出現時要願意承擔放棄穩定路徑的代價"],
facts=["2013 年 11 月以太坊白皮書，時年 19 歲（Wikipedia、Yahoo Finance）","2014 年獲 Thiel Fellowship 10 萬美元後離開滑鐵盧大學（滑鐵盧大學官網、Wikipedia）"],
unconf=["以太坊官網白皮書頁有寫 2014 年發表，推測為正式發表或修訂日期，文中用 2013"],
src=[["滑鐵盧大學官網","https://uwaterloo.ca/news/math-innovation/ethereum-co-founder-vitalik-buterin-visits-waterloo"],["Wikipedia","https://en.wikipedia.org/wiki/Vitalik_Buterin"],["以太坊白皮書","https://ethereum.org/en/whitepaper"]]),
dict(id="armstrong-coinbase",person="Brian Armstrong",org="Coinbase",category="crypto",crypto=True,title="被說是爛點子的交易所，後來上了 Nasdaq",
p=["當年投資人聽完他的點子，回了一句「這是個爛主意」。","Brian Armstrong 原本是 Airbnb 的工程師，2012 年帶著 Coinbase 進了 Y Combinator，那時比特幣大約 6 美元。","2021 年 4 月 Coinbase 在 Nasdaq 直接掛牌，首日收盤市值約 850 億美元以上。","被看衰的時候，你會繼續做下去嗎？"],
lessons=["在大公司看到的痛點，可能就是下一個創業題目","早期被否定很正常，重點是持續做出產品","趕在市場還小的時候進場，時間會放大成果"],
facts=["2012 年夏季 Y Combinator（YC 官方）","申請時強調在 Airbnb 做防詐系統（YC 部落格）","創立時比特幣約 6 美元（CNBC）","2021/4/14 Nasdaq 直接掛牌（CNBC、Decrypt）","首日收盤市值約 870 億美元（Decrypt），Wikipedia 約 850 億"],
unconf=["開盤估值各家說法 870 億到 996 億美元，文中寫 850 億以上"],
src=[["Y Combinator","https://www.ycombinator.com/blog/coinbase-from-yc-to-ipo/"],["CNBC","https://www.cnbc.com/2021/04/14/coinbase-co-founders-launched-when-a-bitcoin-btc-was-worth-6.html"],["Decrypt","https://decrypt.co/66599/bad-idea-the-response-brian-armstrong-got-when-he-first-pitched-coinbase"]]),
dict(id="yakovenko-solana",person="Anatoly Yakovenko",org="Solana",category="crypto",crypto=True,title="高通工程師的一個深夜靈感，變成 Solana",
p=["一個在高通寫程式的工程師，某天深夜想到一個解法。","Anatoly Yakovenko 原本做的是分散式系統，他想讓互不信任的電腦也能對時間有共識，這個想法叫做「歷史證明」。","2017 年 11 月，他發表了 Solana 白皮書，後來找來高通的老同事一起做。","你的專業，有沒有可能換個地方用？"],
lessons=["本業累積的專業，換個場景可能就是突破口","把一個技術問題想透，就能長成一條公鏈","找信得過的老同事一起創業，速度更快"],
facts=["曾任職高通（Fortune、Cointelegraph）","2017 年 11 月 Solana 白皮書提出 Proof of History（Blockworks、Solana 白皮書）","與高通前同事 Greg Fitzgerald 合作（Blockworks、Wikipedia）"],
unconf=["「兩杯咖啡加一杯啤酒熬到凌晨 4 點」的故事只見於 Fortune，文中只寫深夜"],
src=[["Fortune","https://fortune.com/2022/04/14/who-is-anatoly-yakovenko-solana-labs-building-web3/"],["Blockworks","https://blockworks.co/news/solana-network-origins"],["Wikipedia","https://en.wikipedia.org/wiki/Anatoly_Yakovenko"]]),
dict(id="kulechov-aave",person="Stani Kulechov",org="Aave",category="年輕創業",crypto=True,title="法律系學生，做出 DeFi 借貸龍頭 Aave",
p=["一個念法律的大學生，做出了 DeFi 最大的借貸平台之一。","Stani Kulechov 在赫爾辛基大學讀法律時，想找方法自動執行合約，因此接觸到以太坊的智能合約。","2017 年他推出 ETHLend，2018 年改名 Aave，也就是芬蘭語的「幽靈」。","你現在念的科系，限制了你能做的事嗎？"],
lessons=["跨領域的人更容易看到別人沒看到的應用","產品方向錯了就改，ETHLend 轉型才有 Aave","名字和品牌要能讓人記住"],
facts=["赫爾辛基大學法律系學生（Cointelegraph、City AM）","2017 年推出 ETHLend，2018 年改名 Aave（CoinMarketCap、Cryptoslate）"],
unconf=["碩士畢業年份各家說法不一，文中不寫","Aave 在芬蘭語意為幽靈，屬普遍說法"],
src=[["Cointelegraph","https://cointelegraph.com/top-people-in-crypto-and-blockchain/stani-kulechov"],["City AM","https://www.cityam.com/finance-but-make-it-decentralised/"],["CoinMarketCap","https://coinmarketcap.com/academy/people/stani-kulechov"]]),
dict(id="powell-kraken",person="Jesse Powell",org="Kraken",category="crypto",crypto=True,title="飛去東京救火，回來決定自己做交易所",
p=["2011 年，一個美國人臨時飛到東京，幫當時最大的比特幣交易所 Mt. Gox 救火。","Jesse Powell 看到 Mt. Gox 被駭後的混亂，回來就決定自己做一間交易所。他說：「如果 Mt. Gox 倒了，我希望有另一間能接手。」","後來 Mt. Gox 真的倒了，Kraken 活到現在。","看到別人的問題，你會選擇抱怨還是動手？"],
lessons=["最好的創業點子常常來自親眼看到的失敗","把安全和穩定當成產品本身","做準備的人，在對手倒下時接住市場"],
facts=["2011 年 6 月臨時飛往東京協助被駭的 Mt. Gox（Bloomberg、Kraken 官方部落格）","引述：I wanted there to be another one to take its place, if Mt. Gox failed（Bloomberg）","Mt. Gox 2014 年破產（Bloomberg、Japan Times）"],
unconf=["Kraken 網站上線日 2011/7/28 與 2013 年正式開放交易的說法不同，文中不寫"],
src=[["Kraken 官方部落格","https://blog.kraken.com/news/kraken-is-born"],["Bloomberg","https://www.bloomberg.com/news/articles/2014-08-17/mt-gox-insider-s-kraken-exchange-to-open-in-japan-next-month"],["Japan Times","https://japantimes.co.jp/news/2014/08/18/business/mt-gox-insiders-kraken-exchange-open-japan-next-month"]]),
dict(id="blakely-spanx",person="Sara Blakely",org="Spanx",category="平凡人翻身",crypto=False,title="挨家挨戶賣傳真機 7 年，用 5,000 美元變億萬富翁",
p=["挨家挨戶推銷傳真機 7 年，被拒絕到麻痺。","Sara Blakely 用僅有的 5,000 美元存款創立 Spanx，沒有拿任何外部投資。","2012 年，《富比士》把她列為全球最年輕的白手起家女性億萬富豪。","被拒絕的次數，有時就是你的護城河。幣圈熊市也是一樣，撐得住的人才看得到下一輪。"],
lessons=["業務被拒絕的經驗，是創業最好的訓練","小資本也能開始，關鍵是保住股權","撐過低潮期的人，才有機會等到爆發"],
facts=["推銷傳真機約 7 年（Fortune、CNBC）","5,000 美元存款創業，未拿外部投資（Fortune、Entrepreneur）","2012 年富比士最年輕白手起家女性億萬富豪（Stanford GSB、Fortune）"],
unconf=["創立年份 1998 或 2000 說法不一，文中不寫","目前身價富比士約 12 億美元，時間不同數字不同"],
src=[["Fortune","https://fortune.com/2024/02/27/sara-blakely-spanx-billion-dollar-idea-oprah-5000-savings-billionaire/"],["Stanford GSB","https://gsb.stanford.edu/insights/sara-blakely-start-small-think-big-scale-fast"],["CNBC","https://www.cnbc.com/2020/10/21/spanx-ceo-sara-blakely-on-fear-and-success.html"]]),
dict(id="jackma-alibaba",person="馬雲",org="阿里巴巴",category="平凡人翻身",crypto=False,title="考三次才上大學、肯德基 24 人只刷掉他",
p=["大學考了三次才考上，去肯德基應徵，24 個人錄取 23 個，唯一被刷掉的就是他。","馬雲後來當英文老師，1999 年和夥伴創辦阿里巴巴，頭幾年都沒賺錢。","被拒絕很多次的人，最後做出中國最大的電商之一。","幣圈也一樣，被市場打臉很多次，重點是你還在不在場上。"],
lessons=["失敗次數只是過程，留在場上才有下一次","不被看好時，先把能做的事做好","賺錢前的那幾年，最考驗信念"],
facts=["大學聯考失敗兩次，第三次考上（馬雲本人說法，Entrepreneur、Wikipedia）","肯德基 24 人應徵唯一被拒（Entrepreneur、Business Insider）","1999 年創辦阿里巴巴，前三年未獲利（Entrepreneur、Wikipedia）"],
unconf=["Business Insider 引 Charlie Rose 訪談稱失敗三次，多數來源為兩次，文中寫考三次才上"],
src=[["Entrepreneur","https://entrepreneur.com/leadership/how-jack-ma-overcame-his-7-biggest-failures/275969"],["Business Insider India","https://businessinsider.in/alibaba-founder-jack-ma-was-rejected-from-30-jobs-including-kfc-before-becoming-the-richest-man-in-china/articleshow/46277787.cms"],["Wikipedia","https://en.wikipedia.org/wiki/Jack_Ma"]]),
dict(id="schultz-starbucks",person="Howard Schultz",org="星巴克",category="平凡人翻身",crypto=False,title="公共住宅長大的業務員，籌錢買下星巴克",
p=["在布魯克林公共住宅長大的孩子，後來把一間咖啡豆小店變成全球品牌。","Howard Schultz 原本是星巴克的行銷主管，想賣義式咖啡被老闆否決，他就自己出去開店。","1987 年他籌到 380 萬美元，反過來買下當時只有 6 家店的星巴克。","老闆不做的事，有時就是你該自己做的事。"],
lessons=["被否決的提案，可以變成自己的創業題目","籌資能力和說服力一樣重要","看懂消費習慣的改變，比產品本身更關鍵"],
facts=["在布魯克林 Canarsie 公共住宅長大（Wikipedia、Bisnow、Inc.）","1987 年以 380 萬美元買下星巴克（星巴克官網、CNBC）","當時星巴克有 6 家店（CNBC）"],
unconf=["童年是否貧困有爭議，部分兒時鄰居稱屬中產，文中只寫公共住宅","「想賣義式咖啡被否決」為普遍說法，星巴克官網 Il Giornale 歷史頁有描述"],
src=[["星巴克官網","https://about.starbucks.com/history/il-giornale/"],["CNBC","https://www.cnbc.com/2017/10/04/bill-gates-sr-helped-howard-schultz-buy-starbucks.html"],["Inc.","https://inc.com/will-yakowicz/howard-schultz-canarsie-projects-to-successful-ceo.html"]]),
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
