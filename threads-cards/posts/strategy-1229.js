const card=require('./lib-textcard.js');
POST({caption:"Saylor 一顆幣都沒買，3 億美元去哪了",theme:'ink',width:1600,height:900,
  title:"Saylor 一顆幣都沒買，3 億美元去哪了",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["賣 MSTR 募得 3 億美元", 42, true], ["2.426 億回購 STRC", 38, false], ["5,740 萬放進現金", 38, false], ["12 月累計回購近 12 億", 38, false]],
  stats:[["本週買幣", "0 顆", "12/21～12/27"], ["持幣", "855,000 顆", "均價 75,340 美元"], ["回購 STRC", "2.426 億", "美元"]]}),
});