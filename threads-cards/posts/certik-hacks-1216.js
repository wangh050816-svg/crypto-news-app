// CertiK Hack3D 年報（Decrypt、Cointelegraph）：2026/1/1 至 12/14 共 850 起、損失 96.2 億美元，2025 年 799 起 38.6 億，+149.3%；10 月幣安被駭 63.9 億占 66.4%，FBI 歸咎北韓 TraderTraitor；凍結或追回 34.1 億（35.5%），調整後 62 億；超過前三年總和
const card=require('./lib-barcard.js');
POST({caption:'今年幣圈被駭 96 億美元。',theme:'ink',width:1600,height:900,
  title:'今年幣圈被駭 96 億美元，三分之二來自同一起',titleSize:50,titleY:100,footer:['',''],
  draw:card({bars:[['2025 年',38.6,'38.6 億美元',false],['2026 年',96.2,'96.2 億美元',true]],range:[0,110],ticks:[0,25,50,75,100],fmt:v=>v+' 億',
  stats:[['幣安被駭','63.9 億美元','占全年 66.4%'],['凍結或追回','34.1 億美元','占 35.5%'],['事件數','850 起','比去年多 51 起']]}),
});
