// 麻州參議員 John Cronin 提案全州禁止加密 ATM，需在 2027/1/5 前通過並簽署；FBI IC3：2025 年加密 ATM 相關投訴 13,460 件、損失 3.89 億美元，損失年增 58%（2024 年約 2.47 億）；麻州已有 20 多個城鎮自行禁止（FinanceFeeds、Cointelegraph、IC3 PSA、BleepingComputer）
const card=require('./lib-barcard.js');
POST({
  caption:'美國一個州想禁掉比特幣 ATM。',
  theme:'ink',width:1600,height:900,
  title:'加密 ATM 詐騙損失一年多 58%，麻州想全面禁止',titleSize:50,titleY:100,
  footer:['',''],
  draw:card({
    bars:[['2024 年',2.47,'2.47 億美元',false],['2025 年',3.89,'3.89 億美元',true]],
    range:[0,5],ticks:[0,1,2,3,4,5],fmt:v=>v+' 億',
    stats:[['2025 投訴','13,460 件','FBI 統計'],['損失年增','58%','全美'],['表決期限','2027/1/5','錯過要重來']],
  }),
});
