// DefiLlama（Coin Turk、Crypto Briefing 引述）：RLUSD 約 27.3 億枚、USD1 約 24.4 億枚，RLUSD 領先約 2.87 億；主因 USD1 流通量縮減約 4.04 億枚（14%），RLUSD 減約 1.44 億（5%）（CoinDesk 報導領先約 2.8 億美元）
const card=require('./lib-barcard.js');
POST({
  caption:'川普家的穩定幣被瑞波超車。',
  theme:'ink',width:1600,height:900,
  title:'瑞波穩定幣 RLUSD 超車川普家族的 USD1',titleSize:52,titleY:100,
  footer:['',''],
  draw:card({
    bars:[['RLUSD',27.3,'約 27.3 億',true],['USD1',24.4,'約 24.4 億',false]],
    range:[0,30],ticks:[0,5,10,15,20,25,30],fmt:v=>v+' 億',
    stats:[['領先差距','約 2.8 億','美元'],['USD1 縮水','約 14%','近期流通量'],['RLUSD','約 5%','同期也在縮']],
  }),
});
