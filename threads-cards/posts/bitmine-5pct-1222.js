// 查證：CoinDesk 12/21、Decrypt 12/21（皆依 Bitmine 週一公告）：持有 6,115,953 ETH，占供給 5%（Decrypt：以 1.223 億枚計）；質押約 523 萬枚（約 85%）；Tom Lee 向 CoinDesk 確認連續 76 週買幣結束；CoinDesk 引 DropsTab 估投入約 200 億美元、帳面虧損約 110 億美元；BMNR 由高點跌逾九成（CoinDesk）
const card=require('./lib-textcard.js');
POST({caption:'Bitmine 買滿 5%',theme:'ink',width:1600,height:900,
  title:'買到以太坊 5%，Tom Lee 喊停',titleSize:54,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Bitmine 持有 6,115,953 枚 ETH',44,true],
    ['占以太坊總供給 5%',40,false],
    ['約 523 萬枚拿去質押',40,false],
    ['連續 76 週的買幣到此結束',48,true],
    ['Tom Lee 向 CoinDesk 確認',36,false],
  ],
  stats:[['持有 ETH','611.6 萬枚','總供給 5%'],['帳面虧損','約 110 億美元','DropsTab 估算'],['BMNR 股價','跌逾九成','從高點起算']]}),
});
