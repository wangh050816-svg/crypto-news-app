// The Block、Bitcoin.com、Crypto Economy 12/11：三個沉睡 10 年以上的以太坊地址轉出約 90,293 ETH（約 1.33 億美元）；其中兩個 2016/1 從 Poloniex 熱錢包收到，當時 ETH 約 1.5 美元
const card=require('./lib-textcard.js');
POST({caption:'沉睡 10 年的以太坊錢包醒了。',theme:'ink',width:1600,height:900,
  title:'沉睡 10 年的以太坊，一次搬 1.33 億',titleSize:56,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['三個超過 10 年沒動的地址',40,false],
    ['合計轉出約 9 萬枚以太幣',48,true],
    ['其中兩個在 2016 年 1 月收到幣',40,false],
    ['當時以太幣大約 1.5 美元',40,true],
    ['目前轉到新地址，還沒進交易所',40,false],
  ],
  stats:[['轉出數量','約 9 萬','枚 ETH'],['現值','約 1.33 億','美元'],['當年買價','約 1.5','美元']]}),
});
