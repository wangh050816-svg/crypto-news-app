// Decrypt 12/10、Crypto Briefing（TradingView）、KuCoin：Clifton Collins 關聯錢包 12/9 轉 500 BTC 約 2,430 萬美元到 Coinbase，今年第六個；共約 6,000 BTC 分 12 個錢包；釣竿盒藏私鑰；愛爾蘭刑事資產局 3 月在 Europol 協助下打開第一個
const card=require('./lib-textcard.js');
POST({caption:'釣竿盒裡的比特幣又動了。',theme:'ink',width:1600,height:900,
  title:'藏在釣竿盒的比特幣，又動了',titleSize:56,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['愛爾蘭毒販說私鑰藏在釣竿盒弄丟了',40,false],
    ['約 6,000 枚，被標成遺失錢包',40,false],
    ['今年第六個錢包又轉出 500 枚',48,true],
    ['轉進 Coinbase 存款地址',40,false],
    ['愛爾蘭刑事資產局 3 月已打開第一個',40,true],
  ],
  stats:[['總共','約 6,000','枚比特幣'],['這次轉出','500 枚','約 2,400 萬美元'],['今年已動','6／12','個錢包']]}),
});
