// 同 doge-bridge-1221.js 查證：1,353.18 ETH 約 210 萬、1,846.66 BNB 約 83.5 萬、贖回 4,000 萬 DOGE 約 200 萬（The Block）
const card=require('./lib-barcard.js');
POST({caption:'攻擊者拿走的錢從哪來',theme:'ink',width:1600,height:900,
  title:'攻擊者約 490 萬美元的來源',titleSize:56,titleY:100,footer:['',''],
  draw:card({
    bars:[['賣成 ETH',210,'約 210 萬',true],['贖回真 DOGE',200,'約 200 萬',false],['賣成 BNB',83.5,'約 83.5 萬',false]],
    range:[0,250],ticks:[0,50,100,150,200,250],fmt:v=>v+' 萬',
    stats:[['ETH','1,353.18 枚','以太坊上賣出'],['BNB','1,846.66 枚','BNB Chain 上賣出'],['DOGE','約 4,000 萬枚','從橋上贖回']],
  }),
});
