// WSJ（經 mlq.ai、24/7 Wall St. 引述）：OpenAI 年化營收比內部預期低近 20%；AP 收盤：那斯達克 -2.4%、Nvidia -7.8%、S&P -1.5%；The Block：BTC 跌破 4.9 萬，2024 年 2 月以來首次；CoinGecko 12/5 早：BTC 約 45,1xx（24h -15%）
const card=require('./lib-barcard.js');
POST({
  caption:'OpenAI 少賺兩成，整個市場一起買單。',
  theme:'ink',width:1600,height:900,
  title:'OpenAI 少賺兩成，市場一起買單',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({
    bars:[['S&P 500','1.5','-1.5%',false],['那斯達克','2.4','-2.4%',false],['Nvidia','7.8','-7.8%',true],['比特幣 24h','15','約 -15%',true]],
    range:[0,16],ticks:[0,4,8,12,16],fmt:v=>v?'-'+v+'%':'0%',
    stats:[['OpenAI 營收','低近兩成','比內部預期'],['比特幣','兩年多新低','2024 年 2 月以來'],['美股數字','週五收盤','比特幣為今早']]}),
});
