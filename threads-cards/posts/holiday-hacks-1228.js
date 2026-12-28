const card=require('./lib-textcard.js');
POST({caption:"聖誕三天，13 個加密專案被駭",theme:'ink',width:1600,height:900,
  title:"聖誕三天，13 個加密專案被駭",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["12/24～12/26", 42, true], ["損失超過 800 萬美元", 38, false], ["有紀錄以來最忙的聖誕", 38, false], ["次數密集、單筆不大", 38, false]],
  stats:[["被駭專案", "至少 13 個", "三天內"], ["估計損失", "超過 800 萬", "美元"], ["期間", "12/24～26", "聖誕假期"]]}),
});