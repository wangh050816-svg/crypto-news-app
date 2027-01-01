const card=require('./lib-textcard.js');
POST({caption:"61 個新帳號押古巴遭攻擊，參議員發信追問",theme:'ink',width:1600,height:900,
  title:"61 個新帳號押古巴遭攻擊，參議員發信追問",titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["參議員 Blumenthal 致信 Polymarket", 42, true], ["收件人：執行長 Shayne Coplan", 38, false], ["一筆在美東凌晨 12:58 下注", 38, false], ["川普 2:08 才證實行動", 38, false]],
  stats:[["新帳號", "61 個", "押美國攻擊古巴"], ["合計押注", "約 1.7 萬", "美元"], ["Polymarket", "未回應", "截至報導時"]]}),
});
