const card=require('./lib-textcard.js');
POST({caption:'伊朗把加密交易所管理權，全交給央行',theme:'ink',width:1600,height:900,
  title:'伊朗把加密交易所管理權，全交給央行',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[['內閣決議 12/30 公布', 42, true], ['央行取得專屬監管權', 38, false], ['新舊交易所都要申請執照', 38, false], ['現有平台暫可照常營運', 38, false]],
  stats:[['央行管', '加密幣', '穩定幣、黃金代幣'], ['證券型代幣', '證交機構', '另外監管'], ['申請期限', '未設定', '央行沒說明']]}),
});
