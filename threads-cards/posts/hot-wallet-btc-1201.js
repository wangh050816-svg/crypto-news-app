// CryptoQuant（96 家交易所）：11 月初約 23 萬 BTC（約 139 億美元）不在冷錢包，其中熱錢包約 21.3 萬；Upbit、Bitbank、Crypto.com 占 67%；熱錢包占比由 2020/1 的 28% 降到 2026/11 的 6.8%（Cointelegraph、Digital Today、FinScans）
const card=require('./lib-barcard.js');
POST({
  caption:'交易所的熱錢包變少了，但金額還是很大。',
  theme:'ink',width:1600,height:900,
  title:'交易所還有 23 萬顆比特幣不在冷錢包',titleSize:52,titleY:100,
  footer:['',''],
  draw:card({
    bars:[['2020 年 1 月',28,'28%',false],['2026 年 11 月',6.8,'6.8%',true]],
    range:[0,30],ticks:[0,5,10,15,20,25,30],fmt:v=>v+'%',
    stats:[['不在冷錢包','約 23 萬顆','約 139 億美元'],['前三家占','67%','Upbit 等'],['統計範圍','96 家交易所','CryptoQuant']],
  }),
});
