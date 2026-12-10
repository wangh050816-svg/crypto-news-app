// Texas Tribune 12/9、動區 12/10：德州 2025 撥 1,000 萬美元設比特幣儲備，全買 IBIT；帳面約剩一半；州眾議員 Brian Harrison 批評
const card=require('./lib-textcard.js');
POST({caption:'德州的比特幣儲備剩一半。',theme:'ink',width:1600,height:900,
  title:'德州拿公帑買比特幣，一年剩一半',titleSize:56,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['全美第一個真的出錢的州級比特幣儲備',40,false],
    ['1,000 萬美元全買比特幣 ETF',40,false],
    ['帳面只剩大約一半',50,true],
    ['州議員：把納稅人的錢拿去賭城',40,false],
    ['而且輸了',48,true],
  ],
  stats:[['投入公帑','1,000 萬','美元'],['第一筆買價','91,336','美元／枚'],['今晚比特幣','約 4.79 萬','美元']]}),
});
