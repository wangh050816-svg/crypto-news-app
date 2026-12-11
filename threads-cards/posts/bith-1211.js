// 動區、Yahoo Finance 12/10：Volatility Shares BITH 3 倍比特幣 ETF Cboe 掛牌，開盤 45.75 跌至 41.84，約 -8.5%（Balchunas）；追蹤比特幣期貨單日報酬 3 倍；費用 1.85%；同日 3 倍以太幣 ETHK；Coinbase 08:31 BTC 46,775
const card=require('./lib-barcard.js');
POST({caption:'3 倍比特幣 ETF 半小時跌 8.5%。',theme:'ink',width:1600,height:900,
  title:'3 倍比特幣 ETF，半小時跌 8.5%',titleSize:56,titleY:100,footer:['',''],
  draw:card({bars:[['開盤價',45.75,'45.75',false],['30 分鐘後',41.84,'41.84',true]],range:[0,50],ticks:[0,10,20,30,40,50],fmt:v=>v+' 美元',
  stats:[['槓桿倍數','3 倍','單日報酬'],['管理費','1.85%','每年'],['比特幣 08:31','約 4.68 萬','美元']]}),
});
