// SBS（韓國交易所）、MoneyToday、Seoul Economic Daily 12/11：Kospi 收 5,064.32，-5.36%，AI 融資疑慮；Cointelegraph：BTC 跌破 47,000；Coinbase 17:45 BTC 46,592
const card=require('./lib-textcard.js');
POST({caption:'韓股收跌 5.36%。',theme:'ink',width:1600,height:900,
  title:'韓股重挫 5.36%，比特幣跟著跌',titleSize:56,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['市場擔心 AI 資料中心的錢從哪來',40,false],
    ['美國有資料中心案暫停施工找資金',40,false],
    ['賣壓一路傳到韓國記憶體股',40,false],
    ['Kospi 收跌 5.36%',52,true],
    ['比特幣跌破 4.7 萬美元',44,true],
  ],
  stats:[['Kospi 收盤','5,064','點'],['單日','-5.36%','12/11'],['比特幣 17:45','約 4.66 萬','美元']]}),
});
