const card=require('./lib-textcard.js');
POST({caption:'歐盟 DAC8：1/1 稅籍資料期限',theme:'ink',width:1600,height:900,
  title:'歐盟 DAC8：1/1 稅籍資料期限',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[['老用戶要補稅號', 42, true], ['沒補可能限制提領', 38, false], ['兩次提醒、60 天後', 38, false], ['稅局將互換交易資料', 38, false]],
  stats:[['期限', '1/1', '2027'], ['限制前', '60 天', '兩次提醒'], ['資料互換', '9/30', '2027']]}),
});
