const card=require('./lib-textcard.js');
POST({caption:'跨年這天，空頭先付了 3.5 億美元',theme:'ink',width:1600,height:900,
  title:'跨年這天，空頭先付了 3.5 億美元',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[['比特幣爆倉約 4.25 億美元', 42, true], ['空單占 82.4%', 38, false], ['全市場爆倉約 7.77 億', 38, false], ['六成集中在 4 小時內', 38, false]],
  stats:[['比特幣空單爆倉', '約 3.5 億', '美元，24 小時'], ['盤中高點', '約 51,700', '近四週新高'], ['上次站上 51,000', '12/9', '一週內跌破 45,000']]}),
});
