// 查證：KuCoin 快訊、Coinpaper（引 Deribit）；Coinbase 日線；The Block
const card=require('./lib-textcard.js');
POST({caption:'以太幣期權結算',theme:'ink',width:1600,height:900,
  title:'以太幣期權今天結算，最大痛點 1,770',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Deribit 12/25 以太幣期權到期',42,true],
    ['名目約 13 億美元，賣買權比 0.41',38,false],
    ['12/24 收 1,560 美元',38,false],
    ['以太幣 ETF 今年淨流出約 18 億',38,false],
  ],
  stats:[['最大痛點','1,770','美元'],['到期名目','約 13 億','美元'],['12/24 收盤','1,560','美元']]}),
});
