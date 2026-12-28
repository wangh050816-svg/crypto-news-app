const card=require('./lib-textcard.js');
POST({caption:"Solana 創辦人 2027 預測",theme:'ink',width:1600,height:900,
  title:"Solana 創辦人 2027 預測",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["Anatoly Yakovenko 年度預測", 42, true], ["聯準會 2027 年不轉向", 38, false], ["穩定幣 1 兆美元預測不變", 38, false], ["人形機器人出貨大砍", 38, false]],
  stats:[["Fed", "不轉向", "2027 年"], ["穩定幣", "1 兆", "美元，預測不變"], ["人形機器人", "1 萬台", "先前估 10 萬"]]}),
});
