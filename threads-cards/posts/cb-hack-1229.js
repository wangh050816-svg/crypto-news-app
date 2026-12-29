const card=require('./lib-textcard.js');
POST({caption:"偷 8,756 萬之前，駭客練了 19 個月",theme:'ink',width:1600,height:900,
  title:"偷 8,756 萬之前，駭客練了 19 個月",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["2025 年 5 月開始測試", 42, true], ["340 次測試，多家平台", 38, false], ["Kraken、KuCoin 都被試過", 38, false], ["耶誕節在 Coinbase 得手", 38, false]],
  stats:[["被盜金額", "8,756 萬", "美元，BitOK 估計"], ["準備時間", "19 個月", "2025 年 5 月起"], ["測試次數", "340 次", "多家交易平台"]]}),
});