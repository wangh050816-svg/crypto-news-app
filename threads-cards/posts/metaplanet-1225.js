// 查證：動區 12/25（引 EDINET 大量保有報告）
const card=require('./lib-textcard.js');
POST({caption:'Metaplanet 股權變動',theme:'ink',width:1600,height:900,
  title:'Metaplanet 最大股東減持跌破 10%',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Capital Group 旗下 CRMC 持股降到 9.82%',42,true],
    ['美銀證券集團持股升到 6.02%',38,false],
    ['12/23 股價收 162 日圓，六連紅',38,false],
    ['12/30 延期臨時股東會審減資案',38,false],
  ],
  stats:[['CRMC 持股','9.82%','原本 10.90%'],['美銀證券','6.02%','原本 5.65%'],['股東會','12/30','延期臨時會']]}),
});
