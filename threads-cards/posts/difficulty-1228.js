const card=require('./lib-textcard.js');
POST({caption:"比特幣挖礦難度，史上首度整年下跌",theme:'ink',width:1600,height:900,
  title:"比特幣挖礦難度，史上首度整年下跌",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["12/27 難度下修 5.94%", 42, true], ["降到 126.67T", 38, false], ["比去年底少約 14.6%", 38, false], ["礦企紛紛轉做 AI", 38, false]],
  stats:[["12/27 調整", "-5.94%", "126.67T"], ["全年變化", "約 -14.6%", "148.26T 起算"], ["hashprice", "歷史新低", "Luxor，本月"]]}),
});
