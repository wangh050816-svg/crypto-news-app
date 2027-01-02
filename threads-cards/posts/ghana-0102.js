const card=require('./lib-textcard.js');
POST({caption:"迦納新規：動用客戶資產須本人同意",theme:'ink',width:1600,height:900,
  title:"迦納新規：動用客戶資產須本人同意",titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["證交會與央行聯合發布三份指引", 42, true], ["業者須全額持有客戶資產", 38, false], ["借貸、質押、抵押都要明確同意", 38, false], ["差異 48 小時內報告主管機關", 38, false]],
  stats:[["生效日", "12/31", "2026 年"], ["冷儲存", "至少 70%", "客戶虛擬資產"], ["審核期限", "90 天", "完整申請後"]]}),
});
