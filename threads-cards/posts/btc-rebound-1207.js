// CoinGecko market_chart 每日 00:00 UTC：12/1 59,552、12/3 58,890、12/5 45,365、12/6 43,042、12/7 00:31 UTC 46,464；Motley Fool、CryptoTimes 12/6：OpenAI、Anthropic 稱密碼學弱點無立即威脅後加密市場反彈
const card=require('./lib-barcard.js');
POST({
  caption:'一句「沒有立即威脅」，比特幣拉回 4.6 萬。',
  theme:'ink',width:1600,height:900,
  title:'一句沒有立即威脅，比特幣拉回 4.6 萬',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({
    bars:[['12/1','5.96','5.96 萬',false],['12/3','5.89','5.89 萬',false],['12/5','4.54','4.54 萬',false],['12/6','4.30','4.30 萬',false],['12/7','4.65','4.65 萬',true]],
    range:[0,7],ticks:[0,1,2,3,4,5,6,7],fmt:v=>v+' 萬',
    stats:[['一週跌幅','約 28%','12/1 到 12/6'],['24 小時','+7.5%','12/7 早上 8 點半'],['比特幣','約 4.65 萬','美元']]}),
});
