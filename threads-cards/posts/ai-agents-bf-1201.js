// Accertify：黑五期間 AI 代理在 55% 的零售商下過單，但占訂單不到 1%；Bain 估 AI 代理占全球黑五電商交易 0.4%；Forter：11/26～29 代理訂單約為去年 113 倍（CoinDesk、FinScans、Coinotag）
const card=require('./lib-barcard.js');
POST({
  caption:'AI 代理到處逛，但很少結帳。',
  theme:'ink',width:1600,height:900,
  title:'黑五 AI 購物代理：一半商家看得到，訂單不到 1%',titleSize:50,titleY:100,
  footer:['',''],
  draw:card({
    bars:[['有 AI 代理下單的商家',55,'55%',true],['AI 代理占訂單',1,'不到 1%',false]],
    range:[0,60],ticks:[0,10,20,30,40,50,60],fmt:v=>v+'%',
    stats:[['商家覆蓋','55%','Accertify 樣本'],['全球交易占比','0.4%','Bain 估計'],['訂單成長','約 113 倍','Forter，比去年']],
  }),
});
