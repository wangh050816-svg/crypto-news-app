const card=require('./lib-textcard.js');
POST({caption:"反彈 25%，資金卻在加速撤離",theme:'ink',width:1600,height:900,
  title:"反彈 25%，資金卻在加速撤離",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["已實現市值一個月 -6.6%", 42, true], ["至少 2020 年以來最快", 38, false], ["高價買的人在認賠", 38, false], ["ETF 12 月淨流出", 38, false]],
  stats:[["已實現市值", "-6.6%", "一個月，Glassnode"], ["目前規模", "9,947 億", "美元"], ["ETF 12 月", "-15.5 億", "美元淨流出"]]}),
});