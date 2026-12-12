// 動區（引 Hylo 官方初步報告）、Bitbase、POPA Recon 12/12：11 筆閃電貸、約 12 秒；Earn Pool 9,863,670 hyUSD 被銷毀；攻擊者淨得約 519 萬美元；10% 賞金、48 小時
const card=require('./lib-textcard.js');
POST({caption:'Hylo 被駭 986 萬美元。',theme:'ink',width:1600,height:900,
  title:'12 秒、11 筆閃電貸，掏走 986 萬',titleSize:56,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Solana 上的穩定幣協議 Hylo',40,false],
    ['兩套匯率之間有落差',40,false],
    ['攻擊者 12 秒內打出 11 筆閃電貸',44,true],
    ['Earn Pool 約 986 萬 hyUSD 被銷毀',40,false],
    ['官方開出 10% 白帽賞金',40,true],
  ],
  stats:[['損失','約 986 萬','hyUSD'],['攻擊者淨得','約 519 萬','美元'],['歸還期限','48 小時','還 90% 拿 10%']]}),
});
