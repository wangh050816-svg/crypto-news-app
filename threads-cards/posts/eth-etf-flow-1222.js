// 查證：Cointelegraph 12/22（SoSoValue）、crypto.news 12/21、KuCoin/PANews：12/21 美國以太坊現貨 ETF 淨流入 2,660 萬美元（連 3 日），ETHA 1,462 萬；比特幣現貨 ETF 淨流出 2.166 億美元，8 個交易日 7 日流出，IBIT -1.02 億、FBTC -1.008 億
const card=require('./lib-barcard.js');
POST({caption:'ETF 資金 12/21',theme:'ink',width:1600,height:900,
  title:'12/21 美國現貨 ETF 淨流量（百萬美元）',titleSize:48,titleY:100,footer:['',''],
  draw:card({bars:[['以太坊 ETF',26.6,'+2,660 萬',true],['比特幣 ETF',-216.6,'-2.17 億',false]],range:[-250,50],ticks:[-250,-200,-150,-100,-50,0,50],fmt:v=>v,
  stats:[['以太坊 ETF','連 3 天','淨流入'],['ETHA','1,462 萬','當天最多'],['比特幣 ETF','8 天 7 天','淨流出']]}),
});
