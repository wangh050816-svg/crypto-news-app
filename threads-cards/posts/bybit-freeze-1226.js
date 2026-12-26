const card=require('./lib-textcard.js');
POST({caption:'Coinbase 被盜資金遭凍結',theme:'ink',width:1600,height:900,
  title:'Coinbase 被盜資金，Bybit 凍結約 60 萬 USDC',titleSize:48,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Salus 追蹤攻擊者關聯地址',42,true],
    ['17 筆交易轉進 Bybit 6 個充值地址',38,false],
    ['分布在 Ethereum、Base、Arbitrum、Optimism',38,false],
    ['攻擊準備可能早在兩個月前',38,false],
  ],
  stats:[['凍結','604,095','枚 USDC'],['交易筆數','17','筆'],['充值地址','6','個']]}),
});
