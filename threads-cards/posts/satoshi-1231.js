const card=require('./lib-textcard.js');
POST({caption:'中本聰可能多了約 2 萬顆 BTC',theme:'ink',width:1600,height:900,
  title:'中本聰可能多了約 2 萬顆 BTC',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[['約 111.7 萬顆未動用', 42, true], ['比 Arkham 統計多近 10 億美元', 38, false], ['新增 572 區塊、剔除 157', 38, false], ['Galaxy 大致認同', 38, false]],
  stats:[['新估計', '111.7 萬', '顆 BTC'], ['多出', '近 10 億', '美元'], ['可能再加', '2,200', '顆，Galaxy']]}),
});
