const card=require('./lib-textcard.js');
POST({caption:"韓國數位資產基本法卡關",theme:'ink',width:1600,height:900,
  title:"韓國數位資產基本法卡關",titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["The Block：兩大爭議未解", 42, true], ["交易所大股東持股上限 20%", 38, false], ["穩定幣聯盟銀行須合計過半", 38, false], ["韓國央行堅持銀行過半", 38, false]],
  stats:[["持股上限", "20%", "交易所大股東"], ["銀行持股", "過半", "穩定幣發行聯盟"], ["原目標", "2026 年底", "已延宕"]]}),
});
