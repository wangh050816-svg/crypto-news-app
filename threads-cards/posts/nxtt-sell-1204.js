// SEC 8-K（Next Technology Holding）：11/21 賣約 500 BTC、11/29 賣約 800 BTC，合計約 1,300 BTC，淨得約 7,658 萬 USDT（均價約 58,900）；CoinDesk 12/3 同報；BTC 12/3 低點約 50,7xx～50,855（Cointelegraph、動區）
const card=require('./lib-barcard.js');
POST({
  caption:'把比特幣換成 AI，剛好躲過大跌。',
  theme:'ink',width:1600,height:900,
  title:'賣幣做 AI，剛好賣在大跌前',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({
    bars:[['平均賣出價','58900','約 5.89 萬',true],['12/3 盤中低點','50800','約 5.1 萬',false]],
    range:[0,70000],ticks:[0,20000,40000,60000],fmt:v=>(v/10000)+' 萬',
    stats:[['賣出','約 1,300 顆','11/21、11/29 兩次'],['換回','約 7,658 萬','美元 USDT'],['用途','AI 研發','公司 8-K']]}),
});
