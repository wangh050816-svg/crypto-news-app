const card=require('./lib-textcard.js');
POST({caption:"Coinbase 被偷約 8,755 萬，65% 在警示後付出",theme:'ink',width:1600,height:900,
  title:"Coinbase 被偷約 8,755 萬，65% 在警示後付出",titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["台灣奧果區塊顧問逐筆核對", 42, true], ["12/25 下午 3:53 監控系統示警", 38, false], ["示警 23 分鐘後才暫停 Solana", 38, false], ["駭客改走其他四條鏈提領", 38, false]],
  stats:[["示警後付出", "5,722 萬", "美元，約 65%"], ["假入金", "460 次", "本金約 41 萬美元"], ["贓款地址", "44 個", "尚未轉出"]]}),
});
