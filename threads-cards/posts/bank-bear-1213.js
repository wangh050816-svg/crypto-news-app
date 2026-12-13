// 動區 12/12（引 Nasdaq、彭博）、unbiasedheadlines、leprivatebanker：KBW 銀行指數 12/10 收盤較 8 月高點跌逾 21% 入熊，2025/4 以來首次；12/11 收 150.98 再跌 1.26%；KRX 12/11 收 119.90，較 52 週高點約 -20.9%
const card=require('./lib-textcard.js');
POST({caption:'美國銀行股進入熊市。',theme:'ink',width:1600,height:900,
  title:'美國銀行股，大小雙雙跌進熊市',titleSize:56,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Fed 12 月 9 日再升息一碼',40,false],
    ['24 檔大型銀行股組成的 KBW 銀行指數',40,false],
    ['12 月 10 日收盤比 8 月高點跌逾 21%',48,true],
    ['隔天區域銀行指數也跌破兩成',40,false],
    ['2025 年 4 月關稅風暴後首見',40,true],
  ],
  stats:[['大型銀行指數','跌逾 21%','較 8 月高點'],['區域銀行指數','約 -20.9%','較 52 週高點'],['熊市門檻','-20%','市場慣例']]}),
});
