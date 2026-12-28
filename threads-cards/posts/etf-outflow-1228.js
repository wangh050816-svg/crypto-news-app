const card=require('./lib-textcard.js');
POST({caption:"比特幣現貨 ETF，2026 年恐首度淨流出",theme:'ink',width:1600,height:900,
  title:"比特幣現貨 ETF，2026 年恐首度淨流出",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["今年淨流出超過 74 億美元", 42, true], ["10 月底時還是淨流入", 38, false], ["聖誕週勉強轉正", 38, false], ["只剩四個交易日", 38, false]],
  stats:[["今年淨流出", "超過 74 億", "美元"], ["12/24 單日", "+2.8 億", "美元"], ["剩餘交易日", "4 天", "2026 年"]]}),
});
