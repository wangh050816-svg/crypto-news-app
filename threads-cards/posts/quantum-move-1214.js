// Chainalysis 12/11 官方部落格（第一手）、CoinMarketCap、Forklog：約一週逾 300 億美元 BTC 移出量子脆弱地址，610,000+ 筆交易，占比 35.9%→33%，近 10 億美元「遺失幣」重現。The Block、動區（引 Lookonchain/Arkham）12/13：2020/5 起未動錢包轉出 3,901 BTC 約 1.86 億美元至新地址
const card=require('./lib-textcard.js');
POST({caption:'比特幣大搬家。',theme:'ink',width:1600,height:900,
  title:'一週 300 億美元，比特幣在大搬家',titleSize:54,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['AI 破密警告後，老地址的幣開始動了',40,false],
    ['一週逾 300 億美元，移出量子脆弱地址',44,true],
    ['超過 61 萬筆交易',40,false],
    ['今天清晨，又一個 2020 年的老錢包醒來',40,false],
    ['一次搬走 3,901 枚，約 1.86 億美元',44,true],
  ],
  stats:[['脆弱地址占比','35.9% → 33%','Chainalysis 統計'],['找回的遺失幣','近 10 億美元','10 年以上沒動'],['3,901 枚','全進新地址','目前沒有再轉出']]}),
});
