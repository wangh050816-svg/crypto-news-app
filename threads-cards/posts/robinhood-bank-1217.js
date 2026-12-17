// The Block、Cointelegraph 12/16：Robinhood 本月向 OCC 申請 Robinhood National Trust Bank，提供加密資產託管；2019 年曾申請後撤回；OCC 2025 年起收到 56 件新設銀行申請、核准 28、駁回 2（截至 11/23，OCC 網站）；公眾意見期至 2027/1/7
const card=require('./lib-textcard.js');
POST({caption:'Robinhood 申請信託銀行。',theme:'ink',width:1600,height:900,
  title:'Robinhood 也要當銀行，申請 OCC 信託銀行執照',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['本月向 OCC 送件',40,false],
    ['Robinhood National Trust Bank',48,true],
    ['用途：替客戶託管加密資產',40,false],
    ['2019 年申請過一次，後來撤回',40,false],
    ['公眾意見收到 1 月 7 日',36,false],
  ],
  stats:[['OCC 新銀行申請','56 件','2025 年起'],['已核准','28 件','截至 11/23'],['駁回','2 件','OCC 網站']]}),
});
