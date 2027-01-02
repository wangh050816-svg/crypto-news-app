const card=require('./lib-textcard.js');
POST({caption:"強平兩萬多次，Bithumb 借幣遭警方調查",theme:'ink',width:1600,height:900,
  title:"強平兩萬多次，Bithumb 借幣遭警方調查",titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["首爾警方：涉嫌未登記經營借貸", 42, true], ["Bithumb：出借方是合作公司", 38, false], ["最高借到擔保品 4 倍", 38, false], ["2025 年 7 月上線", 38, false]],
  stats:[["強制平倉", "21,301 次", "至 2025/9 底"], ["三十多歲以下", "45.6%", "9,709 次"], ["借幣上限", "4 倍", "擔保品價值"]]}),
});
