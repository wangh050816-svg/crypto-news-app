const card=require('./lib-textcard.js');
POST({caption:'2026 加密駭客損失創紀錄',theme:'ink',width:1600,height:900,
  title:'2026 加密駭客損失創紀錄',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[['約 90 億美元', 42, true], ['全年 466 起', 38, false], ['Binance 一案占七成', 38, false], ['單件中位數反而變小', 38, false]],
  stats:[['Binance 一案', '63.6 億', '10 月'], ['對比 2025', '3 倍多', 'DefiLlama'], ['中位數', '12.5 萬', 'TRM Labs']]}),
});
