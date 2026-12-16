// Coinbase 12/15 於美國受監管衍生品平台上線 55 檔個股＋2 檔 ETF 永續期貨，含 JPMorgan、Visa、Tesla、Apple、SpaceX、SPY、QQQ；CFTC 審查期 11/2 結束未反對；12/11 再自我認證 50 檔（The Block、動區）。COIN 12/15 收 90.30（Yahoo）
const card=require('./lib-textcard.js');
POST({caption:'Coinbase 在美國賣美股永續合約。',theme:'ink',width:1600,height:900,
  title:'Coinbase 在美國上線美股永續合約，一次 57 檔',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['美國用戶可以用永續合約交易美股了',40,false],
    ['55 檔個股加 2 檔 ETF',46,true],
    ['包括摩根大通、Visa、特斯拉、蘋果',40,false],
    ['還有 SPY 和 QQQ',40,false],
    ['沒有到期日，可以做多也可以做空',44,true],
  ],
  stats:[['CFTC 審查','11/2 期滿','沒有提出反對'],['已經送件','再加 50 檔','含貝萊德、高盛'],['COIN 週二收盤','90.30 美元','Yahoo 收盤價']]}),
});
