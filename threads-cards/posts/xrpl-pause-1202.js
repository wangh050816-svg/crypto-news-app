// XRP Ledger Operations 12/1：最終形式化驗證發現程式問題，延後借貸修正案 XLS-66 啟用；驗證者撤回 XLS-66 與 XLS-65 的支持票；無新啟用日期；未上主網，用戶資金無風險；之後重大功能投票前都會先做這類檢查（crypto.news、The Currency Analytics、BigGo Finance）
const card=require('./lib-textcard.js');
POST({
  caption:'12/11 的上線取消了。',
  theme:'ink',width:1600,height:900,
  title:'XRP Ledger 借貸功能喊停，原定 12/11 不上線了',titleSize:50,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['上週：驗證者投票過關',44,false],
    ['原定 12/11 啟用',32,false],
    ['最後一輪檢查發現程式問題',44,true],
    ['驗證者把票撤回來了',44,false],
    ['還沒上主網，用戶資金沒有風險',32,false],
  ],
  stats:[['原定上線','12/11','已取消'],['新日期','未公布','等程式修好'],['用戶資金','無風險','尚未上主網']]}),
});
