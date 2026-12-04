// 情報台 events/2026-12-04-nfp：預期約 +9 萬（FactSet、Investing.com），前值 +16.5 萬，失業率預期 4.1%；10 年期美債 12/2 收約 5.08%；BLS 12/4 08:30 ET
const card=require('./lib-barcard.js');
POST({
  caption:'比特幣都跌成這樣了，今晚還有非農。',
  theme:'ink',width:1600,height:900,
  title:'比特幣都跌成這樣了，今晚還有非農',titleSize:54,titleY:100,
  footer:['',''],
  draw:card({
    bars:[['10 月','16.5','16.5 萬',false],['11 月預期','9','約 9 萬',true]],
    range:[0,20],ticks:[0,5,10,15,20],fmt:v=>v+' 萬',
    stats:[['公布時間','今晚 9:30','台灣時間'],['失業率預期','4.1%','前值 4.1%'],['10 年期美債','約 5.08%','12/2 收盤']]}),
});
