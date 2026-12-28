const card=require('./lib-textcard.js');
POST({caption:"美軍空襲古巴，比特幣一度跌破 4.8 萬",theme:'ink',width:1600,height:900,
  title:"美軍空襲古巴，比特幣一度跌破 4.8 萬",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["川普宣布精準打擊", 42, true], ["目標是無人機與飛彈計畫", 38, false], ["凌晨就從 5 萬滑落", 38, false], ["傍晚回到 4.8 萬上方", 38, false]],
  stats:[["盤中最低", "47,646", "美元，Coinbase"], ["傍晚", "4.8 萬上方", "美元，回穩"], ["消息時段", "15 點多", "台灣時間"]]}),
});