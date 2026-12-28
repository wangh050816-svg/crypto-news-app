const card=require('./lib-textcard.js');
POST({caption:"川普：聯準會是最危險的敵人",theme:'ink',width:1600,height:900,
  title:"川普：聯準會是最危險的敵人",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["12/27 再度要求降息", 42, true], ["說比中國、俄羅斯更危險", 38, false], ["市場已計入明年升息", 38, false], ["紀要 12/31 凌晨公布", 38, false]],
  stats:[["發言", "12/27", "川普"], ["要求", "降息", "再度施壓"], ["12 月紀要", "12/31 03:00", "台灣時間"]]}),
});