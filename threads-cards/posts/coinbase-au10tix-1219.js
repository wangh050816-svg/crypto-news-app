// Decrypt 12/18：Coinbase 因身分驗證商 AU10TIX 資安事件通知受影響客戶並終止合作；AU10TIX 11/25 發現未授權存取、數小時內修補；無資金、登入憑證、社安號、銀行資料外洩。動區 12/19 同報。Coinbase Support X 12/18
const card=require('./lib-textcard.js');
POST({caption:'Coinbase 換掉驗證商。',theme:'ink',width:1600,height:900,
  title:'Coinbase 身分驗證商出事，部分客戶資料受影響',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['身分驗證商 AU10TIX 遭未授權存取',44,true],
    ['部分 Coinbase 客戶資料受影響',40,false],
    ['資金、登入憑證、社安號、銀行資料沒外洩',40,false],
    ['Coinbase 已終止合作，改用其他驗證商',48,true],
    ['受影響人數與資料種類沒公布',36,false],
  ],
  stats:[['發現入侵','11 月 25 日','AU10TIX'],['Coinbase 公告','12 月 18 日','直接通知客戶'],['客戶資金','安全','Coinbase 說法']]}),
});
