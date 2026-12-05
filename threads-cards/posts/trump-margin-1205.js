// Cointelegraph 12/3（SEC 申報）：Blockchain.com 2 億美元貸款，初始 LTV 74%、87% 可清算、年息 8.15%、無避險；11/30 BTC 約 57,8xx～60,5xx；估算清算價約 49,200～51,500（CNBC 引述）
// Decrypt 12/4：BTC 低點 47,560，BRTI 20:30 GMT 47,832；實際清算未獲證實；CoinGecko 12/5 早上約 45,1xx
const card=require('./lib-barcard.js');
POST({
  caption:'川普媒體的比特幣抵押，已經跌破估算清算線。',
  theme:'ink',width:1600,height:900,
  title:'川普媒體的抵押品，跌破估算清算線',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({
    bars:[['借款當天','5.9','5.9 萬',false],['估算清算線','5.0','約 5 萬',true],['週五低點','4.76','4.76 萬',false],['今早','4.5','4.5 萬',true]],
    range:[0,7],ticks:[0,1,2,3,4,5,6,7],fmt:v=>v+' 萬',
    stats:[['貸款金額','2 億','美元，Blockchain.com'],['初始成數','74%','到 87% 可清算'],['年利率','8.15%','沒有價格避險']]}),
});
