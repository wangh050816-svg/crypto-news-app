// Coinbase 日 K：週 K 12/13 收 47,568.40；12/14 收 45,702.56；12/15 低 43,628.88（14:00 台北時段）；17:36 現價 44,688；12/5 低 40,787.96。ETF：12/14 淨流出 2.89 億美元，連 3 天（The Block 引 Farside、Coinpaper/FXStreet 引 SoSoValue），ETH ETF 流出 4,650 萬
const card=require('./lib-barcard.js');
POST({caption:'比特幣跌破 4.5 萬。',theme:'ink',width:1600,height:900,
  title:'比特幣跌破 4.5 萬，ETF 連三天被贖回',titleSize:54,titleY:100,footer:['',''],
  draw:card({bars:[['週日收盤',47568,'47,568',false],['週一收盤',45703,'45,703',false],['今天最低',43629,'43,629',true],['17:36',44689,'44,689',true]],range:[40000,48000],ticks:[40000,42000,44000,46000,48000],fmt:v=>(v/10000)+' 萬',
  stats:[['現貨 BTC ETF','淨流出 2.89 億','週一，連續第三天'],['以太幣','跌到 1,370','美元附近'],['再往下看','12/5 低點','約 40,788']]}),
});
