const card=require('./lib-textcard.js');
POST({caption:"eCash 網頁錢包被駭，助記詞恐外洩",theme:'ink',width:1600,height:900,
  title:"eCash 網頁錢包被駭，助記詞恐外洩",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["惡意版本上線近五小時", 42, true], ["台灣 12/27 深夜到 12/28 清晨", 38, false], ["網站已下線", 38, false], ["手機 App 初步沒受影響", 38, false]],
  stats:[["受影響", "網頁版", "Cashtab"], ["曝險時間", "近 5 小時", "12/27"], ["建議", "換新錢包", "轉移資金"]]}),
});