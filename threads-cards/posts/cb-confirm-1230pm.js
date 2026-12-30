const card=require('./lib-textcard.js');
POST({caption:'Coinbase 承認聖誕節損失 8,750 萬',theme:'ink',width:1600,height:900,
  title:'Coinbase 承認聖誕節損失 8,750 萬',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[['Solana 入帳驗證漏洞', 42, true], ['54 個帳戶 298 筆假入金', 38, false], ['8 分鐘發現，34 分鐘才止血', 38, false], ['客戶資產未受影響', 38, false]],
  stats:[['損失', '8,750 萬', '美元'], ['占現金', '約 1%', '9 月底'], ['止血時間', '34 分鐘', '官方報告']]}),
});
