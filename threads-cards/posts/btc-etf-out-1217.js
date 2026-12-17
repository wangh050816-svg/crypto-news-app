// Cointelegraph（Farside）、動區 12/17：美國現貨 BTC ETF 四個交易日淨流出 7.778 億美元，上週前三天流入 8.093 億；12/15 流出 2.508 億，IBIT 1.407 億、FBTC 1.114 億；BTC 12/16 跌破 4.3 萬。Coinbase 12/17 08:40 約 44,192
const card=require('./lib-textcard.js');
POST({caption:'ETF 連四天流出。',theme:'ink',width:1600,height:900,
  title:'比特幣跌破 4.3 萬，ETF 連四天在流出',titleSize:52,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['美國現貨比特幣 ETF',40,false],
    ['連四個交易日淨流出 7.78 億美元',48,true],
    ['上週前三天才流入 8.09 億美元',40,false],
    ['週二單日流出 2.51 億美元',44,true],
    ['貝萊德 IBIT、富達 FBTC 流出最多',36,false],
  ],
  stats:[['IBIT','流出 1.41 億','週二單日'],['FBTC','流出 1.11 億','週二單日'],['今早報價','約 4.42 萬美元','Coinbase 08:40']]}),
});
