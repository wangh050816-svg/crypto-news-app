const card=require('./lib-textcard.js');
POST({caption:'Zcash 逼近 1,000 美元',theme:'ink',width:1600,height:900,
  title:'Zcash 逼近 1,000 美元',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[['今年漲超過八成', 42, true], ['去年漲超過 812%', 38, false], ['ETF 累計流入 2.613 億', 38, false], ['1 月再升級隱私', 38, false]],
  stats:[['今年漲幅', '八成以上', '2026'], ['ETF 單日', '1,790 萬', '美元，12/29'], ['ETF 累計', '2.613 億', '美元，8 月以來']]}),
});
