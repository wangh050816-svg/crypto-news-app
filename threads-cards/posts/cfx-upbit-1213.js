// 動區、TokenPost、crypto.news、The Defiant 12/13：Conflux 主網約 06:30 出塊異常；Upbit、Bithumb 暫停 CFX 充提、交易照常；Upbit CFX 一度約幣安 5 倍；官方稱無異常增發、無惡意攻擊，將推緊急硬分叉
const card=require('./lib-textcard.js');
POST({caption:'Conflux 停擺，Upbit 價格衝到幣安 5 倍。',theme:'ink',width:1600,height:900,
  title:'公鏈停擺，韓國幣價衝到幣安 5 倍',titleSize:56,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Conflux 主網今天清晨出塊異常',40,false],
    ['Upbit 暫停 CFX 充提，交易卻照常',40,false],
    ['幣搬不進來，價差收不回來',44,true],
    ['Upbit 上的 CFX 一度約幣安的 5 倍',40,false],
    ['官方：沒有異常增發，會推緊急硬分叉',40,true],
  ],
  stats:[['Upbit 價格','約 5 倍','一度是幣安的'],['暫停充提','Upbit、Bithumb','交易照常'],['恢復時間','未定','等硬分叉']]}),
});
