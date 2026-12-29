const card=require('./lib-textcard.js');
POST({caption:"野村賣掉加密子公司 Laser Digital",theme:'ink',width:1600,height:900,
  title:"野村賣掉加密子公司 Laser Digital",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["買家是英國 Marex", 42, true], ["預計 2027 上半年完成", 38, false], ["需監管核准", 38, false], ["2025 年底出現交易虧損", 38, false]],
  stats:[["賣方", "野村", "日本金融集團"], ["買方", "Marex", "英國券商"], ["完成時間", "2027 上半年", "金額未公開"]]}),
});