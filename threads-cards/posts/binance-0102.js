const card=require('./lib-textcard.js');
POST({caption:"幣安部分用戶，1/1 起轉到不丹公司",theme:'ink',width:1600,height:900,
  title:"幣安部分用戶，1/1 起轉到不丹公司",titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["Crypto Times：12/26 通知用戶", 42, true], ["改由 Binance Asia 提供服務", 38, false], ["帳戶與資金不受影響", 38, false], ["不丹正式牌照尚未取得", 38, false]],
  stats:[["生效日", "1/1", "新條款同日生效"], ["通知日", "12/26", "部分用戶"], ["不丹核准", "原則性", "11 月取得"]]}),
});
