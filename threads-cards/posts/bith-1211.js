// 動區、Yahoo Finance（Balchunas 30 分鐘 -8.5%）；Cointelegraph、TokenPost：美東 16:25 跌 16.5% 至 41.77；費用率 1.85%
const card=require('./lib-barcard.js');
POST({caption:'3 倍比特幣 ETF 首日跌 16.5%。',theme:'ink',width:1600,height:900,
  title:'3 倍比特幣 ETF，上市首日跌 16.5%',titleSize:56,titleY:100,footer:['',''],
  draw:card({bars:[['開盤價',45.75,'45.75',false],['30 分鐘後',41.84,'41.84',false],['美東 16:25',41.77,'41.77',true]],range:[0,50],ticks:[0,10,20,30,40,50],fmt:v=>v+' 美元',
  stats:[['槓桿倍數','3 倍','單日報酬'],['首日跌幅','16.5%','美東 16:25'],['管理費','1.85%','每年']]}),
});
