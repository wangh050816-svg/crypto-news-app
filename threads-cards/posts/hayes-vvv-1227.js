const card=require('./lib-textcard.js');
POST({caption:"Hayes 這個月買了約 975 萬美元山寨幣",theme:'ink',width:1600,height:900,
  title:"Hayes 這個月買了約 975 萬美元山寨幣",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["12/27 又買約 50 萬美元 VVV", 42, true], ["12/8 以來累計約 975 萬美元", 38, false], ["HYPE、UNI、ENA、VVV", 38, false], ["VVV 是 Venice 的代幣", 38, false]],
  stats:[["累計買進", "約 975 萬", "美元，12/8 起"], ["12/27 加碼", "約 50 萬", "美元 VVV"], ["標的", "4 種", "山寨幣"]]}),
});
