// Strategy 8-K 2026-12-14（SEC 第一手）：12/7–12/13 賣 5,548,373 股 MSTR 得 3.649 億美元；3,341,810 股 STRC 回購 3.072 億、買 500 BTC 2,380 萬（均價 47,590）、USD 現金 3,390 萬；持有 853,500 BTC 成本 643.5 億 均價 75,392；回購授權 40 億→50 億。The Block、Decrypt、Cointelegraph 同報。Coinbase 12/15 08:34 BTC 約 45,753
const card=require('./lib-barcard.js');
POST({caption:'Strategy 的錢去哪了。',theme:'ink',width:1600,height:900,
  title:'Strategy 賣股 3.6 億美元，只拿 2,380 萬買比特幣',titleSize:50,titleY:100,footer:['',''],
  draw:card({bars:[['回購自家特別股',307.2,'3.07 億美元',true],['留作美元現金',33.9,'3,390 萬',false],['買比特幣 500 枚',23.8,'2,380 萬',false]],range:[0,350],ticks:[0,100,200,300],fmt:v=>(v/100)+' 億',
  stats:[['上週賣出 MSTR','554 萬股','換到約 3.65 億美元'],['比特幣持倉','853,500 枚','平均成本 75,392 美元'],['以今早約 4.58 萬計','帳面虧約 253 億','美元']]}),
});
