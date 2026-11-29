// MoneyToday 11/28：PC 用 DDR5 32GB×2 套件一年前約 50 萬韓元、現在近 200 萬韓元；三星、SK 海力士股價自高點跌超過一半，同期 DDR5 現貨約 +32%；11/25 SK 海力士 -11.05%、三星 -9.87%（MoneyToday、36Kr、TechFlow、動區）
const card=require('./lib-barcard.js');
POST({
  caption:'早知道買記憶體條。',
  theme:'ink',width:1600,height:900,
  title:'韓國散戶：早知道不買三星，去買記憶體條',titleSize:52,titleY:100,
  footer:['',''],
  draw:card({
    bars:[['一年前',50,'約 50 萬韓元',false],['現在',200,'近 200 萬韓元',true]],
    range:[0,250],ticks:[0,50,100,150,200,250],fmt:v=>v?v+' 萬':'0',
    stats:[['DDR5 套件','漲約 4 倍','32GB×2'],['三星、海力士','從高點跌過半','同一段時間'],['11/25 單日','海力士 -11%','三星 -9.9%']],
  }),
});
