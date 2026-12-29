const card=require('./lib-textcard.js');
POST({caption:"俄羅斯沒登記挖礦，最重關 5 年",theme:'ink',width:1600,height:900,
  title:"俄羅斯沒登記挖礦，最重關 5 年",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["普丁簽署新法", 42, true], ["未登記挖礦寫進刑法", 38, false], ["法院可沒收挖礦所得", 38, false], ["初犯情節輕可免罪", 38, false]],
  stats:[["最重刑期", "5 年", "集團犯案或金額過高"], ["門檻", "1,350 萬", "盧布，損失或獲利"], ["瞄準對象", "地下礦場", "偷電、不繳稅"]]}),
});