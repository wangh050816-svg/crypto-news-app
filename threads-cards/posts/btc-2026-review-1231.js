const card=require('./lib-textcard.js');
POST({caption:"比特幣 2026：高點到低點跌 58%",theme:'ink',width:1600,height:900,
  title:"比特幣 2026：高點到低點跌 58%",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["今年跌約 42%",42,true],["1/14 高點約 9.8 萬",38,false],["12/5 低點約 4.1 萬",38,false],["11 月跌 23% 最重",38,false]],
  stats:[["全年高低差","58%","1/14 到 12/5"],["離歷史高點","約 -68%","12.6 萬，2025/10"],["2025 年","-6%","連兩年收黑在即"]]}),
});
