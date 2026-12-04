// CoinGecko 12/4 早上：BTC 約 53,2xx（24h 約 -10%）、STRK 約 0.035（24h 約 +40%）；Cointelegraph 12/3：STRK jumps over 40% as Starknet unveils quantum-resistant L1 plans；動區 12/3：一度漲 64%；Cointelegraph：BTC 28 個月低點
const card=require('./lib-textcard.js');
POST({
  caption:'同一則量子消息，有人跌、有人噴。',
  theme:'ink',width:1600,height:900,
  title:'同一則量子消息，有人跌、有人噴',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['國安局通知後，比特幣跌到 28 個月低點',40,false],
    ['StarkWare 同時丟出抗量子 L1 計畫',40,false],
    ['STRK 盤中一度漲超過 40%',48,true],
    ['恐慌賣的是幣',40,false],
    ['被買進的是敘事',40,true],
  ],
  stats:[['比特幣','約 -12%','24 小時，CoinGecko'],['STRK','+40% 以上','盤中最多'],['STRK 價格','約 0.034','美元']]}),
});
