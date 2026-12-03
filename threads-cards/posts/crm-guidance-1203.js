// Salesforce 12/2 公布 FY27 Q3：營收 116 億美元（+13%）、調整後 EPS 4.14 皆優於預期；Q4 營收指引 121.4～122.9 億低於預估 123.4 億；盤後 192.37 → 171.37（-10.9%）；今年跌逾 25%（Yahoo Finance、Investing.com、NBC）
const card=require('./lib-barcard.js');
POST({
  caption:'財報贏了，股價還是崩。',
  theme:'ink',width:1600,height:900,
  title:'Salesforce 財報打敗預期，股價盤後跌 11%',titleSize:52,titleY:100,
  footer:['',''],
  draw:card({
    bars:[['正常盤收盤',192.37,'192 美元',false],['盤後',171.37,'171 美元',true]],
    range:[0,200],ticks:[0,50,100,150,200],fmt:v=>'$'+v,
    stats:[['上季','打敗預期','營收、獲利都是'],['下季指引','低於預估','營收'],['今年以來','跌超過 25%','怕被 AI 取代']],
  }),
});
