const card=require('./lib-textcard.js');
POST({caption:"Manta Pacific 恢復，官方疑 AI 輔助攻擊",theme:'ink',width:1600,height:900,
  title:"Manta Pacific 恢復，官方疑 AI 輔助攻擊",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["Manta 官方宣布全面恢復", 42, true], ["出塊和 RPC 都已恢復", 38, false], ["用戶資金安全", 38, false], ["Bithumb 轉帳仍暫停", 38, false]],
  stats:[["網路狀態", "已恢復", "Manta Pacific"], ["官方判斷", "AI 輔助", "阻斷服務攻擊"], ["用戶資金", "安全", "官方說法"]]}),
});
