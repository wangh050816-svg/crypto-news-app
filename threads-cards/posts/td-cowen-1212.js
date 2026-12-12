// The Block、Bitcoin Magazine、Yahoo Finance 12/11：TD Cowen 2027 年底 BTC 目標 159,159 → 104,038（-34.6%），ETH 3,163 → 2,579（-18.5%）；Coinbase 08:31 BTC 47,234
const card=require('./lib-barcard.js');
POST({caption:'TD Cowen 下修比特幣目標價。',theme:'ink',width:1600,height:900,
  title:'TD Cowen 把比特幣目標砍了三成多',titleSize:56,titleY:100,footer:['',''],
  draw:card({bars:[['原本目標',159159,'15.9 萬',false],['新目標',104038,'10.4 萬',true],['現在價格',47234,'4.72 萬',false]],range:[0,180000],ticks:[0,60000,120000,180000],fmt:v=>(v/10000)+' 萬',
  stats:[['比特幣目標','-34.6%','2027 年底'],['以太幣目標','2,579','原 3,163'],['比特幣 08:31','約 4.72 萬','美元']]}),
});
