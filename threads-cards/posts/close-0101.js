const card=require('./lib-textcard.js');
POST({caption:"比特幣 2026 年收 49,316，全年跌 43.6%",theme:'ink',width:1600,height:900,
  title:"比特幣 2026 年收 49,316，全年跌 43.6%",titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["連續兩年收黑", 42, true], ["2025 年跌約 6%", 38, false], ["全年高點約 97,860、低點約 40,863", 38, false], ["跨年這天盤中衝到 51,657", 38, false]],
  stats:[["年收盤", "49,316", "Coinbase 日線"], ["全年跌幅", "-43.6%", "CoinGlass -43.64%"], ["前一年收盤", "87,498", "2025/12/31"]]}),
});
