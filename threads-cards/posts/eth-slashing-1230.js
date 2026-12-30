const card=require('./lib-textcard.js');
POST({caption:"以太坊要暫停懲罰機制，理由是怕 AI",theme:'ink',width:1600,height:900,
  title:"以太坊要暫停懲罰機制，理由是怕 AI",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["1/7 主網升級", 42, true], ["暫停自動 attester slashing", 38, false], ["怕偽造簽名大量罰款", 38, false], ["換抗量子簽名後恢復", 38, false]],
  stats:[["暫停日期", "1/7", "06:27 UTC 前更新"], ["暫停對象", "attester", "slashing 懲罰"], ["預計恢復", "明年第一季", "換上抗量子簽名"]]}),
});