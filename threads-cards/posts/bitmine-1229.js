const card=require('./lib-textcard.js');
POST({caption:"BitMine 一週沒加幣，改回購股票",theme:'ink',width:1600,height:900,
  title:"BitMine 一週沒加幣，改回購股票",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["回購 200 萬股自家股", 42, true], ["ETH 持倉幾乎沒變", 38, false], ["仍占總供給 5%", 38, false], ["總資產約 101 億美元", 38, false]],
  stats:[["回購股票", "200 萬股", "約 2,696 萬美元"], ["ETH 持倉", "611.7 萬顆", "12/21 為 611.6 萬"], ["占總供給", "5%", "1.223 億顆"]]}),
});