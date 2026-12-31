const card=require('./lib-textcard.js');
POST({caption:'Crypto.com 交易資料可能從第三方外洩',theme:'ink',width:1600,height:900,
  title:'Crypto.com 交易資料可能從第三方外洩',titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[['供應商 ScyllaDB 遭入侵', 42, true], ['只有交易所用戶交易資料受影響', 38, false], ['已聯繫可能受影響用戶', 38, false], ['官方：資金沒有風險', 38, false]],
  stats:[['入侵期間', '12/16～19', 'ScyllaDB 揭露'], ['被存取企業客戶', '11 家', 'ScyllaDB 說法'], ['受影響人數', '未公布', 'Crypto.com 沒說明']]}),
});
