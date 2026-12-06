// Lookonchain（X、官網）、TokenPost、KuCoin 12/6：4 個同資金來源錢包（其一與 UXLINK 駭客相關，分析機構歸屬）2～3 天前在 Hyperliquid 開 86,000 ETH 多單（約 1.2 億美元）；已平 18,000 ETH 實現虧損 343 萬；剩 68,000 ETH 未實現虧損 1,421 萬；合計逾 1,760 萬
const card=require('./lib-barcard.js');
POST({
  caption:'駭來的錢，三天賠掉 1,760 萬。',
  theme:'ink',width:1600,height:900,
  title:'駭來的錢，三天賠掉 1,760 萬',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({
    bars:[['開多單','8.6','8.6 萬顆',false],['已平倉','1.8','1.8 萬顆',false],['還抱著','6.8','6.8 萬顆',true]],
    range:[0,10],ticks:[0,2,4,6,8,10],fmt:v=>v+' 萬',
    stats:[['已實現虧損','343 萬','美元'],['帳面虧損','1,421 萬','美元，仍持有中'],['合計','逾 1,760 萬','美元，約三天']]}),
});
