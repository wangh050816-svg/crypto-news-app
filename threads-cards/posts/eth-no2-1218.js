// CoinGecko 12/18 17:40：ETH 1,432.76，市值 1,752.4 億；USDT 市值 1,715.5 億；BTC 44,637。Cointelegraph 12/18：ETH 1,431、1,750 億 vs USDT 1,715 億
const card=require('./lib-barcard.js');
POST({caption:'以太坊拿回第二。',theme:'ink',width:1600,height:900,
  title:'以太坊市值重新超過 USDT，拿回第二名',titleSize:52,titleY:100,footer:['',''],
  draw:card({bars:[['以太坊',1752,'1,752 億',true],['USDT',1715,'1,715 億',false]],range:[1600,1780],ticks:[1600,1650,1700,1750],fmt:v=>v+' 億',
  stats:[['ETH','1,433 美元','今天傍晚'],['差距','約 37 億美元','市值'],['比特幣','44,637 美元','跌回 4.5 萬下']]}),
});
