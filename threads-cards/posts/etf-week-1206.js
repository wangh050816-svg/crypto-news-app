// SoSoValue（經 KuCoin、TokenPost、crypto.news 等）：12/1 -3.14 億、12/2 +1.90 億、12/3 -7.16 億、12/4 -5.36 億（IBIT -5.28 億）；crypto.news（Farside）：當週淨流出約 18 億，IBIT 約 15.4 億
const card=require('./lib-barcard.js');
POST({
  caption:'貝萊德的回流，只撐了一天。',
  theme:'ink',width:1600,height:900,
  title:'貝萊德的回流，只撐了一天',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({
    bars:[['12/1 流出','3.1','3.1 億',false],['12/2 流入','1.9','1.9 億',true],['12/3 流出','7.2','7.2 億',false],['12/4 流出','5.4','5.4 億',false]],
    range:[0,8],ticks:[0,2,4,6,8],fmt:v=>v+' 億',
    stats:[['一週淨流出','約 18 億','美元，比特幣現貨 ETF'],['IBIT 一週','約 15.4 億','美元，流出最多'],['比特幣今早','約 4.3 萬','美元']]}),
});
