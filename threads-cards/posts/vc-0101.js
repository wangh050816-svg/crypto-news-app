const card=require('./lib-textcard.js');
POST({caption:"幣圈創投 2026 年只投約 120 億美元",theme:'ink',width:1600,height:900,
  title:"幣圈創投 2026 年只投約 120 億美元",titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["The Block Pro 全年統計", 42, true], ["2025 年約 200 億美元、1,264 筆", 38, false], ["中位數從 500 萬升到 800 萬美元", 38, false], ["預測市場拿走約 27%", 38, false]],
  stats:[["投資金額", "-40%", "約 120 億美元"], ["交易筆數", "-62%", "逾 480 筆"], ["預測市場", "約 27%", "占創投資金"]]}),
});
