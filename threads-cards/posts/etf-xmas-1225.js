// 查證：Cointelegraph 12/25（SoSoValue）、NewsBTC 12/25
const card=require('./lib-textcard.js');
POST({caption:'比特幣 ETF 平安夜淨流入',theme:'ink',width:1600,height:900,
  title:'比特幣 ETF 平安夜淨流入 2.82 億美元',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['兩週多來最大單日淨流入',42,true],
    ['Fidelity FBTC 1.408 億、BlackRock IBIT 1.357 億',38,false],
    ['週一、週二淨流出約 2.94 億',38,false],
    ['整週僅淨流入 760 萬美元',38,false],
  ],
  stats:[['12/24 淨流入','2.82 億','美元'],['FBTC','1.408 億','美元'],['整週淨流入','760 萬','美元，四個交易日']]}),
});
