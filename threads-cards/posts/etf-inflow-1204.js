// crypto.news、Crypto Briefing（SoSoValue）：12/2 比特幣現貨 ETF 淨流入約 1.9024 億，結束 10 日連續流出（共流出 41.8 億）；IBIT +2.215 億，其他合計流出約 3,130 萬；crypto.news：12/3 BTC 跌至 50,855
const card=require('./lib-barcard.js');
POST({
  caption:'ETF 回流了，比特幣卻跌更深。',
  theme:'ink',width:1600,height:900,
  title:'ETF 回流了，比特幣卻跌更深',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({
    bars:[['前 10 天流出','41.8','41.8 億',false],['12/2 流入','1.9','1.9 億',true],['IBIT 單日','2.2','2.2 億',true]],
    range:[0,50],ticks:[0,10,20,30,40,50],fmt:v=>v+' 億',
    stats:[['12/2 淨流入','約 1.9 億','美元，結束連 10 天流出'],['回來的比例','不到 5%','相對前 10 天流出'],['12/3 低點','約 5.1 萬','美元']]}),
});
