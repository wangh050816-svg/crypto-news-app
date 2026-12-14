// Bamboo 61 管理人 FTI Consulting 12/11 公告（getbamboo.io/assets/media-release-2026-12-11.pdf）中文翻譯，非官方版本
const card=require('./lib-textcard.js');
POST({caption:'Bamboo 公告中文翻譯。',theme:'ink',width:1600,height:900,
  title:'Bamboo 管理人公告（中文翻譯）',titleSize:54,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['管理人已接手 Bamboo 61，正在評估財務狀況',40,false],
    ['評估期間，以下全部暫停：',40,false],
    ['入金、自動扣款、促銷、獎勵',44,false],
    ['提領、買賣指令',48,true],
    ['用戶現為無擔保債權人，能拿回多少目前無法確定',36,false],
  ],
  stats:[['公告日期','2026/12/11','FTI Consulting 發布'],['用戶','約 10,579 人','平均約 2,677 澳元'],['債權人會議','12/22 前','屆時公布下一步']]}),
});
