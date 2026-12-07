// FXBrokerTrust、HeyGoTrade、OilPrice 12/7：富查伊拉外海油輪遭攻擊，該處是波斯灣出口的重要繞道轉運點；Brent 期貨盤中漲 1.67% 至 93.03、WTI 漲 1.77% 至 84.37；IEA 仍預測明年供給過剩，漲幅有限；12/4 Brent 收 91.63（EnergyNow）
const card=require('./lib-barcard.js');
POST({
  caption:'週五還在怕供給太多，今天油價又漲回來。',
  theme:'ink',width:1600,height:900,
  title:'油輪遇襲，油價又漲回來',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({
    bars:[['布蘭特 週五','91.63','91.63',false],['布蘭特 今天','93.03','93.03',true],['西德州 週五','83.15','83.15',false],['西德州 今天','84.37','84.37',true]],
    range:[0,100],ticks:[0,20,40,60,80,100],fmt:v=>v+'',
    stats:[['布蘭特盤中','+1.67%','12/7 亞洲時段'],['西德州盤中','+1.77%','12/7 亞洲時段'],['遇襲地點','富查伊拉','阿聯酋東岸']]}),
});
