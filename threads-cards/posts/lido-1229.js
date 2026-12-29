const card=require('./lib-textcard.js');
POST({caption:"節點商被駭，Lido 搬走 4 億美元 ETH",theme:'ink',width:1600,height:900,
  title:"節點商被駭，Lido 搬走 4 億美元 ETH",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["移出英國節點商 Launchnodes", 42, true], ["約占 Lido 質押量 3%", 38, false], ["預估罰款約 421 顆 ETH", 38, false], ["損失攤給 stETH 持有人", 38, false]],
  stats:[["搬走", "259,596 顆", "ETH，約 4 億美元"], ["占質押量", "約 3%", "Lido 協議"], ["預估罰款", "約 421 顆", "ETH"]]}),
});