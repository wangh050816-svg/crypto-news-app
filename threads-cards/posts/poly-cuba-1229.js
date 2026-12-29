const card=require('./lib-textcard.js');
POST({caption:"61 個新帳戶，搶在空襲前押中古巴",theme:'ink',width:1600,height:900,
  title:"61 個新帳戶，搶在空襲前押中古巴",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["全站 8 個新帳戶押千元冷門單", 42, true], ["5 個都在賭美軍打古巴", 38, false], ["61 個新帳戶合計押約 1.7 萬美元", 38, false], ["發文前一分鐘，市場只給 13%", 38, false]],
  stats:[["開戶一小時內下注", "43 個", "共 61 個新帳戶"], ["5,000 美元", "變 51,670", "開戶 13 分鐘就下注"], ["發文前一分鐘", "13%", "市場給的空襲機率"]]}),
});