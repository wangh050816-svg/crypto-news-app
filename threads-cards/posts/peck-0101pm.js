const card=require('./lib-textcard.js');
POST({caption:"12 月駭案損失約 2 億，Coinbase 占近四成",theme:'ink',width:1600,height:900,
  title:"12 月駭案損失約 2 億，Coinbase 占近四成",titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["PeckShield 12 月統計", 42, true], ["損失比 11 月少約 25%", 38, false], ["Bitpanda 約 3,700 萬美元", 38, false], ["土耳其 Paribu 超過 1,300 萬美元", 38, false]],
  stats:[["12 月損失", "約 2.061 億", "美元"], ["事件數", "86 起", "11 月 64 起"], ["Coinbase 一案", "約 8,000 萬", "PeckShield 估"]]}),
});
