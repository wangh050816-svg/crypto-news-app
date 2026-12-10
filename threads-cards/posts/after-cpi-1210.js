// BLS 11 月 CPI（經 CBS、動區、Unusual Whales、StockAnalysis 引述）：整體月減 0.1%（6 月來首度）、年增 3.7% 符合預期；核心年增 2.9%（9 月 2.6%）、核心月增 0.2%（預期 0.3%）；Coinbase 21:51 BTC 47,936
const card=require('./lib-barcard.js');
POST({caption:'通膨竟然月減了。',theme:'ink',width:1600,height:900,
  title:'11 月 CPI 月減，核心反而更高',titleSize:56,titleY:100,footer:['',''],
  draw:card({bars:[['整體年增',3.7,'3.7%',false],['核心年增 9 月',2.6,'2.6%',false],['核心年增 11 月',2.9,'2.9%',true]],range:[0,4],ticks:[0,1,2,3,4],fmt:v=>v+'%',
  stats:[['整體月增','-0.1%','6 月以來首度轉負'],['核心月增','0.2%','預期 0.3%'],['比特幣 21:51','約 4.79 萬','美元']]}),
});
