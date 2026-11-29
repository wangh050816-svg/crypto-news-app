// SEC Schedule 13D/A（第 14 號修正，事件日 11/25/2026）：Tether 旗下持有 Bitdeer A 類股 41,445,453 股；第 13 號修正（2026/6）為 37,729,510 股，增加約 371.6 萬股；CoinDesk、動區稱加碼約 1,000 萬美元，持股比例 17.9%
const card=require('./lib-barcard.js');
POST({
  caption:'Tether 又加碼礦企股。',
  theme:'ink',width:1600,height:900,
  title:'Tether 又花 1,000 萬美元，加碼比特幣礦企',titleSize:54,titleY:100,
  footer:['',''],
  draw:card({
    bars:[['6 月持股',3772.951,'3,773 萬股',false],['11/25 持股',4144.5453,'4,145 萬股',true]],
    range:[0,5000],ticks:[0,1000,2000,3000,4000,5000],fmt:v=>v?(v/1000)+'千萬':'0',
    stats:[['這次加碼','約 372 萬股','SEC 13D 申報'],['金額','約 1,000 萬美元','CoinDesk、動區'],['持股比例','17.9%','A 類股']],
  }),
});
