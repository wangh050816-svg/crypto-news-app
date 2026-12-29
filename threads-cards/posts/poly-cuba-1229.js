const card=require('./lib-textcard.js');
POST({caption:"空襲前兩小時開戶，押中美軍打古巴",theme:'ink',width:1600,height:900,
  title:"空襲前兩小時開戶，押中美軍打古巴",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["61 個新帳戶押約 1.7 萬美元", 42, true], ["可領約 14.3 萬美元", 38, false], ["沒有大戶掃單", 38, false], ["新帳戶小額分散", 38, false]],
  stats:[["可疑新帳戶", "61 個", "BetInt 標出"], ["5,000 美元", "變 51,670", "12/23 開戶的帳戶"], ["開戶到下注", "35 分鐘", "押 1,127 美元"]]}),
});