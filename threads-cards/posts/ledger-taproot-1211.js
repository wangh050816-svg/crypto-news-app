// The Block、Cointelegraph、Foundation、Crypto Times（引 Galaxy）：舊版 Ledger 比特幣 App Taproot 簽名漏洞；Galaxy：12/1～12/10 22 個地址共約 1.1 BTC 被掏空；修正版 Bitcoin app 2.6.0；Ledger 尚未公開證實
const card=require('./lib-textcard.js');
POST({caption:'Ledger 使用者先檢查比特幣 App 版本。',theme:'ink',width:1600,height:900,
  title:'Ledger 使用者，先檢查這件事',titleSize:56,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['舊版 Ledger 比特幣 App',40,false],
    ['Taproot 地址（bc1p 開頭）簽名有漏洞',40,true],
    ['助記詞本身沒有外洩',40,false],
    ['先更新到 2.6.0 以上',48,true],
    ['再把 bc1p 地址的幣轉到新錢包',40,false],
  ],
  stats:[['受影響地址','bc1p','Taproot'],['修正版本','2.6.0','比特幣 App'],['Galaxy 統計','22 個','地址被掏空']]}),
});
