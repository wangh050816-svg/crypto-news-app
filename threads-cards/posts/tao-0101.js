const card=require('./lib-textcard.js');
POST({caption:"Bittensor 被盜 3,900 萬，錢包連到 19 起駭案",theme:'ink',width:1600,height:900,
  title:"Bittensor 被盜 3,900 萬，錢包連到 19 起駭案",titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["Arisk 追蹤：9 月起至少 12 條鏈", 42, true], ["前一次贓款資助下一次攻擊", 38, false], ["Chainalysis：疑誤轉 178 萬美元", 38, false], ["修補程式 15 天前已釋出", 38, false]],
  stats:[["被盜", "3,900 萬", "美元"], ["相關事件", "19 起", "9 月至今"], ["跨鏈", "12 條+", "Arisk 統計"]]}),
});
