const card=require('./lib-textcard.js');
POST({caption:"被盜 8,600 萬，比 Coinbase 一季本業還多",theme:'ink',width:1600,height:900,
  title:"被盜 8,600 萬，比 Coinbase 一季本業還多",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["聖誕節存款漏洞被盜", 42, true], ["鏈上分析估約 8,600 萬美元", 38, false], ["官方：少量公司現金，未證實金額", 38, false], ["客戶資金未受影響", 38, false]],
  stats:[["估計被盜", "8,600 萬", "美元，鏈上估算"], ["第三季營業利益", "6,000 多萬", "美元"], ["營業利益率", "約 5%", "第三季"]]}),
});
