const card=require('./lib-textcard.js');
POST({caption:"美以重炸伊朗，比特幣跌破 4.7 萬",theme:'ink',width:1600,height:900,
  title:"美以重炸伊朗，比特幣跌破 4.7 萬",titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["川普宣布對伊朗飛彈、空中、無人機攻擊", 42, true], ["以色列軍方：目標是削弱核計畫", 38, false], ["伊朗向以色列發射飛彈反擊", 38, false], ["原油期貨週日晚間重開", 38, false]],
  stats:[["1/1 收盤", "47,320", "Coinbase，單日約 -4%"], ["1/2 盤中低點", "46,346", "Coinbase"], ["12/31 收盤", "49,316", "Coinbase"]]}),
});
