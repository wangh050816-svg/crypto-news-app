const card=require('./lib-textcard.js');
POST({caption:"Hyperliquid 用戶高點一年衝到 370 萬",theme:'ink',width:1600,height:900,
  title:"Hyperliquid 用戶高點一年衝到 370 萬",titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["官方 1/1 年度回顧", 42, true], ["原油、金屬、標普 500 全天候交易", 38, false], ["Trust Wallet 已接入", 38, false], ["Bloomberg 終端加入永續數據", 38, false]],
  stats:[["用戶高點", "370 萬", "前一年 140 萬"], ["未平倉高點", "180 億", "美元"], ["HIP-3 未平倉", "47 億", "前一年 2.8 億"]]}),
});
