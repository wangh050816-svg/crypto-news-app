// 博通 8-K（SEC）FY2026 Q4：營收 354 億美元年增 97%；AI 半導體 223 億年增 245%；FY27 Q1 營收指引 387 億（年增 100%）、AI 260 億；動區
const card=require('./lib-barcard.js');
POST({caption:'博通營收翻倍。',theme:'ink',width:1600,height:900,
  title:'博通營收翻倍，AI 晶片年增 245%',titleSize:56,titleY:100,footer:['',''],
  draw:card({bars:[['去年同季',180,'180 億',false],['本季',354,'354 億',true],['下季預估',387,'387 億',true]],range:[0,420],ticks:[0,100,200,300,400],fmt:v=>v+' 億',
  stats:[['單季營收年增','97%','美元計'],['AI 晶片營收','223 億','年增 245%'],['下季 AI 預估','260 億','美元']]}),
});
