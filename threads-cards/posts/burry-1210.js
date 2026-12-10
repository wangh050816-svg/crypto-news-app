// Burry Substack 12/8 Trading Post：Charlie Munger was right. In the end, Bitcoin is rat poison；動區、PrimeXBT；Coinbase 17:5x BTC 47,913
const card=require('./lib-textcard.js');
POST({caption:'Burry：比特幣是老鼠藥。',theme:'ink',width:1600,height:900,
  title:'大賣空 Burry：比特幣是老鼠藥',titleSize:56,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['請教過專家，也讀了資料',40,false],
    ['Charlie Munger 說得對',44,false],
    ['比特幣到頭來就是老鼠藥',50,true],
    ['量子恐慌讓比特幣被拋售',40,false],
    ['資安股反而被炒高',40,true],
  ],
  stats:[['Munger 說老鼠藥','2013','當時約 100 多美元'],['Buffett','老鼠藥的平方','2018 股東會'],['今晚比特幣','約 4.79 萬','美元']]}),
});
