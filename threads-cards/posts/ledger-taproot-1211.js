// The Block、Decrypt、動區 12/11：Ledger 證實舊版比特幣 App Taproot 漏洞，要受影響用戶今天搬幣；Cointelegraph：另 7 個 App 受影響已修補；Galaxy：22 個地址被掏空
const card=require('./lib-textcard.js');
POST({caption:'Ledger 證實漏洞。',theme:'ink',width:1600,height:900,
  title:'Ledger 證實漏洞，要你今天就搬幣',titleSize:56,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['舊版 Ledger 比特幣 App',40,false],
    ['Taproot 地址（bc1p 開頭）簽名有漏洞',40,true],
    ['Ledger 已證實，另有 7 個 App 也修補',40,false],
    ['先更新 App',48,true],
    ['再把 bc1p 地址的幣轉到新錢包',40,false],
  ],
  stats:[['受影響地址','bc1p','Taproot'],['修正版本','2.6.0','比特幣 App'],['Galaxy 統計','22 個','地址被掏空']]}),
});
