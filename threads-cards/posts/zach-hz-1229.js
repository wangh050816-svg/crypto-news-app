const card=require('./lib-textcard.js');
POST({caption:"未成年就被 FBI 查封，如今涉 1 億勒索",theme:'ink',width:1600,height:900,
  title:"未成年就被 FBI 查封，如今涉 1 億勒索",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["38 筆贖金，1,604 顆 BTC", 42, true], ["Redact 與 Falcon 兩集團", 38, false], ["12/6～12/9 三家付 307 顆", 38, false], ["凍結只有約 100 萬美元", 38, false]],
  stats:[["贖金總額", "1,604 顆", "比特幣，38 筆"], ["四天內", "307 顆", "三家公司"], ["已凍結", "約 100 萬", "美元"]]}),
});