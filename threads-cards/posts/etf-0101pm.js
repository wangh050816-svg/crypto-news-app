const card=require('./lib-textcard.js');
POST({caption:"比特幣現貨 ETF 首次全年淨流出",theme:'ink',width:1600,height:900,
  title:"比特幣現貨 ETF 首次全年淨流出",titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["CryptoQuant 分析師 Darkfost 統計", 42, true], ["前兩年 ETF 都是淨買進", 38, false], ["已實現虧損約 2,911 億美元", 38, false], ["挖礦難度全年降 14.6%", 38, false]],
  stats:[["ETF 全年淨流出", "約 13 萬顆", "比特幣"], ["虧損供應占比", "75%", "歷史新高"], ["挖礦難度", "-14.6%", "首次年度收低"]]}),
});
