const card=require('./lib-textcard.js');
POST({caption:"Citadel 告贏，Coinbase 個股永續被喊停",theme:'ink',width:1600,height:900,
  title:"Citadel 告贏，Coinbase 個股永續被喊停",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["紐約聯邦法官 12/29 裁定", 42, true], ["暫停 CFTC 給平台的核准", 38, false], ["認定 CFTC 越權違法", 38, false], ["聯盟主張該歸 SEC 管", 38, false]],
  stats:[["受影響平台", "3 家", "Kalshi、Coinbase、Bitnomial"], ["提告方", "券商聯盟", "Cboe、Citadel 支持"], ["爭點", "誰來管", "CFTC 或 SEC"]]}),
});