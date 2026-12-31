const card=require('./lib-textcard.js');
POST({caption:'比特幣 ETF 年底倒數第二天，回到淨流入',theme:'ink',width:1600,height:900,
  title:'比特幣 ETF 年底倒數第二天，回到淨流入',titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[['12/30 淨流入 5,320 萬美元', 42, true], ['前一天淨流出 1,270 萬', 38, false], ['Fidelity FBTC 撐場', 38, false], ['貝萊德 IBIT 反而流出', 38, false]],
  stats:[['FBTC', '+5,670 萬', '美元，12/30'], ['IBIT', '-870 萬', '美元，12/30'], ['12/24 單日', '+2.82 億', '美元']]}),
});
