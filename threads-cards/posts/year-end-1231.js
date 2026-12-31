const card=require('./lib-textcard.js');
POST({caption:'2026 加密總市值蒸發 58%',theme:'ink',width:1600,height:900,
  title:'2026 加密總市值蒸發 58%',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[['剩 1.8 兆美元', 42, true], ['現貨量少 47%', 38, false], ['期現比 3.2 升到 3.8 倍', 38, false], ['Q4 穩定幣淨贖回近 240 億', 38, false]],
  stats:[['總市值', '1.8 兆', '美元'], ['高點', '4.3 兆', '2025'], ['現貨量', '-47%', '2026']]}),
});
