// Vitalik X 12/13（第一手，動區、BeInCrypto、U.Today、Coinpaper 轉引）：若以太坊因 AI 資安末日崩壞，個人淨資產掉約 90%，而且不會賣；同週反對 STOP CSAM 強制後門、談使用者自選反悔期
const card=require('./lib-textcard.js');
POST({caption:'V 神：身家掉九成也不賣。',theme:'ink',width:1600,height:900,
  title:'V 神：以太坊被 AI 擊垮，我身家掉九成',titleSize:54,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['貼文只有三句',40,false],
    ['以太坊若因 AI 資安末日崩壞',40,false],
    ['我的淨資產會掉大約 90%',44,true],
    ['而且我不會賣',44,true],
    ['我們會挺過 AI 資安末日',40,false],
  ],
  stats:[['身家押在 ETH','約九成','他自己的估算'],['發文 10 分鐘','瀏覽破 3 萬','留言追問持幣量'],['同一週','反對強制後門','也談轉帳反悔期']]}),
});
