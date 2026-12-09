// Cointelegraph（SoSoValue）：12/8 淨流入 4.18 億、12/7 2.14 億，兩天 6.32 億；FBTC 兩天約 6.39 億；前六週流出 78 億。The Block：4.18 億為一個多月最大單日流入
const card=require('./lib-textcard.js');
POST({caption:'比特幣 ETF 連兩天回流。',theme:'ink',width:1600,height:900,
  title:'比特幣 ETF 連兩天回流',titleSize:56,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['前六週累計流出約 78 億美元',40,false],
    ['這兩天反手流入 6.32 億',48,true],
    ['週二 4.18 億，一個多月來最大',40,false],
    ['富達 FBTC 兩天吸進約 6.39 億',40,false],
    ['明天凌晨 FOMC 公布',40,true],
  ],
  stats:[['週一','2.14 億','美元淨流入'],['週二','4.18 億','美元淨流入'],['前六週','-78 億','美元']]}),
});
