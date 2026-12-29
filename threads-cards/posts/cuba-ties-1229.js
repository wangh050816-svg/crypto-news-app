const card=require('./lib-textcard.js');
POST({caption:"美軍空襲後，古巴宣布與美國斷交",theme:'ink',width:1600,height:900,
  title:"美軍空襲後，古巴宣布與美國斷交",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["古巴外長 12/28 宣布", 42, true], ["停止遣返合作", 38, false], ["美國關閉古巴空域", 38, false], ["美國航空取消 24 航班", 38, false]],
  stats:[["斷交", "12/28", "古巴外長宣布"], ["取消航班", "24 個", "美國航空"], ["BTC 昨日低點", "47,646", "美元，Coinbase"]]}),
});