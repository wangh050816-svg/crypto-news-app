// Strategy 8-K 2026-12-07（SEC EDGAR 0001193125-26-488929）：11/30～12/6 賣 MSTR 淨得 3.197 億；2.927 億用於回購 STRC 優先股、0.241 億買 BTC、0.029 億列現金；買 500 BTC 均價 48,270；持有 853,000 BTC，均價 75,409；Cointelegraph 12/7：未實現虧損約 240 億美元
const card=require('./lib-barcard.js');
POST({
  caption:'Strategy 籌了 3.2 億，買幣只用 2,410 萬。',
  theme:'ink',width:1600,height:900,
  title:'Strategy 籌了 3.2 億，買幣只用 2,410 萬',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({
    bars:[['回購優先股','292.7','2.93 億',false],['買比特幣','24.1','0.24 億',true],['留作現金','2.9','0.03 億',false]],
    range:[0,300],ticks:[0,100,200,300],fmt:v=>v+'',
    stats:[['持有比特幣','85.3 萬顆','12/6 為止'],['平均成本','75,409','美元'],['這次買價','48,270','美元，500 顆']]}),
});
