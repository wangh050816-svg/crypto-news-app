// 查證：CoinDesk 12/24（引年報）
const card=require('./lib-textcard.js');
POST({caption:'SOL Strategies 賣幣',theme:'ink',width:1600,height:900,
  title:'SOL Strategies 九月以來賣掉 35% SOL',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['為了還債持續賣出 SOL',42,true],
    ['剩約 30.2 萬枚',38,false],
    ['約 20.8 萬枚 SOL 抵押 740 萬美元借款',38,false],
    ['營運資金缺口近 2,300 萬美元',38,false],
  ],
  stats:[['已賣出','35%','九月底以來'],['剩餘 SOL','約 30.2 萬','枚'],['年度虧損','約 7,100 萬','美元']]}),
});
