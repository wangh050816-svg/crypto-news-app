const card=require('./lib-textcard.js');
POST({caption:"跨年第一天，比特幣跌回 5 萬以下",theme:'ink',width:1600,height:900,
  title:"跨年第一天，比特幣跌回 5 萬以下",titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["川普考慮再空襲伊朗的報導", 42, true], ["油價跟著跳漲", 38, false], ["多單清算占比特幣清算 88%", 38, false], ["元旦美股休市", 38, false]],
  stats:[["1/1 盤中低點", "約 49,020", "Coinbase"], ["12/31 盤中高點", "51,657", "Coinbase"], ["多單清算", "約 9,010 萬", "美元"]]}),
});
