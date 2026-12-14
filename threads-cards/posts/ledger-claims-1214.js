// Ledger X 12/13 傍晚（第一手，動區、crypto.news、TradingView 轉引）：承認有用戶回報丟幣，請受害者向客服提交案件逐案審查，未提賠償；技術調查已完成、修補已推出；余弦批應開 War Room、訂賞金與賠付計畫
const card=require('./lib-textcard.js');
POST({caption:'Ledger 收丟幣申報，沒提賠償。',theme:'ink',width:1600,height:900,
  title:'Ledger 承認有人丟幣，但沒說要賠',titleSize:54,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['12/11 證實舊版比特幣 App 簽章有缺口',40,false],
    ['12/12 公布根因在 SDK 亂數，7 款 App 也中',40,false],
    ['12/13 承認有用戶回報丟幣',44,true],
    ['處理方式只有一條：找客服逐案審查',40,false],
    ['賠不賠，一個字都沒寫',44,true],
  ],
  stats:[['官方說','調查已完成','修補已推出'],['慢霧余弦','該開作戰室','也該訂賠付計畫'],['舊地址','更新後要搬幣','更新只保護之後']]}),
});
