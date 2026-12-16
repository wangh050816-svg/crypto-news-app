// Cointelegraph、動區：EIP-8061 於 Hoodi 測試網，退出上限改與總質押量連動；現行每日 57,600 ETH，依目前質押量約 305,000 ETH（Kaiko Andrew Yang）；退出佇列約 137 萬枚、等 26 天，進場約 32.7 萬枚（Beaconcha.in）；CryptoQuant Moreno：約多一天交易所流入
const card=require('./lib-barcard.js');
POST({caption:'以太坊想讓退出質押快 5 倍。',theme:'ink',width:1600,height:900,
  title:'以太坊想讓退出質押快 5 倍，137 萬枚 ETH 在排隊',titleSize:50,titleY:100,footer:['',''],
  draw:card({bars:[['現在',5.76,'每日 5.76 萬枚',false],['EIP-8061',30.5,'每日約 30.5 萬枚',true]],range:[0,35],ticks:[0,10,20,30],fmt:v=>v+' 萬',
  stats:[['排隊退出','約 137 萬枚','要等 26 天'],['排隊進場','約 32.7 萬枚','不到退出的四分之一'],['CryptoQuant','約多一天','交易所流入偏高']]}),
});
