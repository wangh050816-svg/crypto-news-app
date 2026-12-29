const card=require('./lib-textcard.js');
POST({caption:"Aave 提議加速拆 4.77 億槓桿部位",theme:'ink',width:1600,height:900,
  title:"Aave 提議加速拆 4.77 億槓桿部位",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["LlamaRisk 治理提案", 42, true], ["約 3.14 億押 rsETH", 38, false], ["rsETH 曾遭 2.92 億漏洞", 38, false], ["目前只有一家報導", 38, false]],
  stats:[["待拆借款", "4.77 億", "美元"], ["rsETH 抵押", "約 3.14 億", "美元"], ["4 月漏洞", "2.92 億", "美元"]]}),
});