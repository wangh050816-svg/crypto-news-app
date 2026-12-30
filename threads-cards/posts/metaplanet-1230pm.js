const card=require('./lib-textcard.js');
POST({caption:'Metaplanet 資本金減到 1 日圓',theme:'ink',width:1600,height:900,
  title:'Metaplanet 資本金減到 1 日圓',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[['12/30 股東會通過', 42, true], ['約 556 億日圓轉為剩餘', 38, false], ['用來發股息、買回股票', 38, false], ['12/18 出席不足流會', 38, false]],
  stats:[['轉入金額', '約 556 億', '日圓'], ['收盤', '-6.88%', '149 日圓'], ['投票禮券', '1,000', '日圓']]}),
});
