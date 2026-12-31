const card=require('./lib-textcard.js');
POST({caption:'佛州元旦起，加密 ATM 新客戶一天上限 2,000 美元',theme:'ink',width:1600,height:900,
  title:'佛州元旦起，加密 ATM 新客戶一天上限 2,000 美元',titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[['加密 ATM 業者要登記', 42, true], ['要發收據、顯示防詐警語', 38, false], ['符合條件要全額退款', 38, false], ['起因：長者被騙投現金', 38, false]],
  stats:[['新客戶', '2,000', '美元，每天'], ['老客戶', '1 萬', '美元，每天'], ['生效', '1/1', '元旦起']]}),
});
