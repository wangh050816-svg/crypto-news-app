// 查證：The Block 12/21、CoinDesk 12/21：眾議院 12/21（美東）通過 DEATH BETS Act，參議院 11 月已通過，送川普簽署；Schiff 提案；禁止 CFTC 註冊平台上架恐怖攻擊、暗殺、戰爭、美軍行動或個人死亡相關合約；不含體育
const card=require('./lib-textcard.js');
POST({caption:'DEATH BETS Act',theme:'ink',width:1600,height:900,
  title:'押戰爭、押死亡的合約，美國要立法禁止',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['眾議院 12/21 通過 DEATH BETS Act',44,true],
    ['參議院 11 月已先通過，送川普簽署',40,false],
    ['禁止 CFTC 註冊平台上架這類合約',40,false],
    ['恐攻、暗殺、戰爭、美軍行動、個人死亡',44,true],
    ['體育賽事不在範圍內',36,false],
  ],
  stats:[['提案人','Schiff','加州民主黨參議員'],['法案長度','4 頁','The Block'],['下一步','川普簽署','新國會 1/3 開議']]}),
});
