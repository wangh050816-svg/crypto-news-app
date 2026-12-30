const card=require('./lib-textcard.js');
POST({caption:'Polygon 一年轉 1 兆美元穩定幣',theme:'ink',width:1600,height:900,
  title:'Polygon 一年轉 1 兆美元穩定幣',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[['9 成轉帳不到 100 美元', 42, true], ['64 億筆穩定幣轉帳', 38, false], ['PYUSD 原生上鏈', 38, false], ['每天約 41.7 萬人在轉', 38, false]],
  stats:[['穩定幣轉帳', '1 兆+', '美元'], ['筆數成長', '4.6 倍', '對 2025'], ['全年交易', '24 億', '筆']]}),
});
