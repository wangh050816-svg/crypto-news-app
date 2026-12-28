const card=require('./lib-textcard.js');
POST({caption:"Hayes 再加碼 VVV",theme:'ink',width:1600,height:900,
  title:"Hayes 再加碼 VVV",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["再提出 15,625 枚 VVV", 42, true], ["累計約 40,430 枚", 38, false], ["均價 31.08 美元", 38, false], ["累計金額兩種說法", 38, false]],
  stats:[["累計持有", "約 4 萬", "枚 VVV"], ["均價", "31.08", "美元"], ["浮盈", "約 9.1 萬", "美元"]]}),
});
