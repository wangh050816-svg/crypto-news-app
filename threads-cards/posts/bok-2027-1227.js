const card=require('./lib-textcard.js');
POST({caption:"韓國央行 2027 報告，不再提升息",theme:'ink',width:1600,height:900,
  title:"韓國央行 2027 報告，不再提升息",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["首次把 AI 網路攻擊列為重點", 42, true], ["強化支付結算系統防護", 38, false], ["改談存款代幣", 38, false], ["用「漢江專案」做實測", 38, false]],
  stats:[["升息字眼", "消失", "5 月以來首次"], ["穩定幣", "沒直接提", "改談存款代幣"], ["新風險", "AI 攻擊", "金融穩定重點"]]}),
});
