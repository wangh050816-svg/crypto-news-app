const card=require('./lib-textcard.js');
POST({caption:"McGlone：比特幣比 50 週均線低 35%",theme:'ink',width:1600,height:900,
  title:"McGlone：比特幣比 50 週均線低 35%",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["彭博分析師：跌勢在加速", 42, true], ["50 週均線向下彎", 38, false], ["美債殖利率可能創 2001 年來年底高點", 38, false], ["約 96% 的 NFT 已歸零", 38, false]],
  stats:[["12/26 比特幣", "約 4.9 萬", "美元"], ["50 週均線", "約 7 萬", "美元"], ["偏離幅度", "約 35%", "低於均線"]]}),
});
