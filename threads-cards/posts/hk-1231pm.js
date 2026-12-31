const card=require('./lib-textcard.js');
POST({caption:'香港元旦起，幣圈交易紀錄要申報稅務局',theme:'ink',width:1600,height:900,
  title:'香港元旦起，幣圈交易紀錄要申報稅務局',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[['1/1 實施 CARF', 42, true], ['平台收集客戶交易資料', 38, false], ['每年申報稅務局', 38, false], ['不開新稅，資本利得照樣免稅', 38, false]],
  stats:[['承諾交換資料', '79 個', '司法管轄區'], ['中國大陸', '未加入', 'OECD 框架'], ['上路日', '1/1', '與歐盟 DAC8 同天']]}),
});
