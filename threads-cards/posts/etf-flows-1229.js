// Farside 比特幣現貨 ETF 每日淨流（百萬美元）
const card=require('./lib-barcard.js');
POST({caption:'比特幣 ETF 淨流',theme:'ink',width:1600,height:900,
  title:'比特幣 ETF 連 3 天淨流入，合計 4.49 億',titleSize:50,titleY:100,footer:['',''],
  draw:card({bars:[["12/21", -216.6, "-2.17 億", false], ["12/22", -77.3, "-7,730 萬", false], ["12/23", 19.8, "+1,980 萬", true], ["12/24", 281.7, "+2.82 億", true], ["12/28", 147.8, "+1.48 億", true]],range:[-300,350],ticks:[-200,0,200],fmt:v=>v+'M',
  stats:[['連 3 個交易日','4.49 億','美元淨流入'],['12/24 單日','2.82 億','三天裡最大'],['12/21 單日','-2.17 億','近一週最大流出']]})});