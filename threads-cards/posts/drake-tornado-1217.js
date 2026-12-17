// Cointelegraph、動區 12/17：Justin Drake 於 Ethereum Institutional 線上說明會，促 Tornado Cash 用戶「未來幾天」撤資（12/6 EF 稱未來幾週），BN254 可能遭非常糟的攻擊；協議內仍超過 3.62 億美元（ETHBEAT）；EF 七人團隊發現更具破壞力攻擊未公開；建議持有 10 億美元以上、公鑰曝光的機構搬家
const card=require('./lib-textcard.js');
POST({caption:'Drake：幾天內撤出。',theme:'ink',width:1600,height:900,
  title:'以太坊研究員 Drake：Tornado Cash 用戶，幾天內撤出',titleSize:48,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['12 月 6 日以太坊基金會說：幾週內撤',40,false],
    ['Drake 週三改口：幾天內撤',48,true],
    ['BN254 曲線可能遭到非常糟的攻擊',40,false],
    ['基金會七人團隊找到更嚴重的攻擊',40,true],
    ['還沒公開',40,false],
  ],
  stats:[['協議內資金','超過 3.62 億美元','ETHBEAT'],['攻擊成本','可能遠低於此','Drake 說法'],['大型託管','建議搬地址','公鑰已曝光者']]}),
});
