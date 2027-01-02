const card=require('./lib-textcard.js');
POST({caption:"空襲後第二天，戰火燒到航運和油價",theme:'ink',width:1600,height:900,
  title:"空襲後第二天，戰火燒到航運和油價",titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["美軍暫停荷姆茲海峽護航支援", 42, true], ["建議船隻不要通行", 38, false], ["駐利雅德大使館遭無人機擊中", 38, false], ["原油期貨 1/4（一）早上重開", 38, false]],
  stats:[["IG 週末盤", "近 8%", "美國原油漲幅"], ["12/31 結算", "80.87", "WTI 美元"], ["12/31 結算", "90.33", "布蘭特 美元"]]}),
});