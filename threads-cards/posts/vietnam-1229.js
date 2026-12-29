const card=require('./lib-textcard.js');
POST({caption:"越南第一張加密交易所牌照",theme:'ink',width:1600,height:900,
  title:"越南第一張加密交易所牌照",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["SCEX 拿下首張牌照", 42, true], ["財政部 12/24 核發", 38, false], ["六個月後無照交易可能受罰", 38, false], ["開放日期未定", 38, false]],
  stats:[["牌照", "第 1 張", "越南"], ["資本", "約 3.85 億", "美元"], ["緩衝期", "6 個月", "無照交易受罰"]]}),
});