// 12/17：ECB 存款利率 +25bp 至 2.75%；BoE 5-4 維持 4%（Cointelegraph、CNBC、Reuters、Bloomberg）。那斯達克收 24,420.18（+4.1%），標普 7,196.60（+3.2%）（Yahoo）。BTC Coinbase 12/18 02 時高點 46,444；12/17 前一日低點約 42,450。BoJ 12/18 預期升息至 31 年高（Reuters）。美光盤後跌約 5-6%（Seeking Alpha、Investing.com）
const card=require('./lib-textcard.js');
POST({caption:'升息週的反彈。',theme:'ink',width:1600,height:900,
  title:'歐洲升息、英國按兵不動，比特幣反彈到 4.6 萬',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['週四央行雙會議',44,true],
    ['歐洲央行升息 1 碼，存款利率 2.75%',40,false],
    ['英國央行 5 比 4 維持 4%，市場原本預期升息',40,false],
    ['今天輪到日本央行',48,true],
    ['市場預期升到 31 年來最高',36,false],
  ],
  stats:[['那斯達克','+4.1%','週四收盤'],['比特幣高點','46,444','今晨 Coinbase'],['前低','42,450','週三']]}),
});
