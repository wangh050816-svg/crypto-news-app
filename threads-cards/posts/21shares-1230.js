const card=require('./lib-textcard.js');
POST({caption:"21Shares 一個月要關 9 檔加密 ETF",theme:'ink',width:1600,height:900,
  title:"21Shares 一個月要關 9 檔加密 ETF",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["ETH、SOL 質押與狗狗幣 ETF", 42, true], ["1/28 停止交易", 38, false], ["加上週 6 檔共 9 檔", 38, false], ["SOL 質押 ETF 累計淨流出", 38, false]],
  stats:[["1 月關閉", "9 檔", "美國加密 ETF"], ["最新一批", "3 檔", "1/28 停止交易"], ["SOL 質押 ETF", "淨流出", "7 檔中唯一"]]}),
});