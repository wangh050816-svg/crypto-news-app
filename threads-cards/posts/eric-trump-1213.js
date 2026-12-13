// 富比士 12/12（經動區、Raw Story、World Today News、TradingView 轉述）：Eric Trump 身家 2025/9 約 13 億 → 約 2.7 億，15 個月縮水約 8 成；American Bitcoin 股價較高點跌 98%；持股首日約 9.9 億 → 約 2,000 萬
const card=require('./lib-barcard.js');
POST({caption:'川普次子身家蒸發 8 成。',theme:'ink',width:1600,height:900,
  title:'川普次子身家，15 個月蒸發 8 成',titleSize:56,titleY:100,footer:['',''],
  draw:card({bars:[['2025 年 9 月身家',13,'約 13 億',false],['現在身家',2.7,'約 2.7 億',true],['礦企持股首日',9.9,'約 9.9 億',false],['礦企持股現在',0.2,'約 0.2 億',true]],range:[0,15],ticks:[0,5,10,15],fmt:v=>v+' 億',
  stats:[['身家縮水','約 8 成','富比士估算，美元'],['American Bitcoin','-98%','股價較高點'],['他的角色','策略長','礦企共同創辦人']]}),
});
