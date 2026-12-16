// 麻州最高法院 12/14 一致維持對 Kalshi 的初步禁令，無博彩執照不得在州內提供體育合約，駁回其屬 CEA 交換合約之主張（Cointelegraph、Reuters、NBC）；密西根博彩委員會與州檢察長 Nessel 12/15 聲明，Kalshi 付 15 萬美元和解違反初步禁令廣告體育合約的藐視動議，協議 12/11 生效，訴訟與禁令續存（The Block、ForkLog、Bloomberg Law）
const card=require('./lib-textcard.js');
POST({caption:'Kalshi 這週兩州連敗。',theme:'ink',width:1600,height:900,
  title:'預測市場 Kalshi，這週在兩個州連吃兩記',titleSize:52,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['麻州最高法院：一致維持禁令',44,true],
    ['沒有博彩執照，不能在州內賣體育合約',36,false],
    ['法官不認同這些合約是金融衍生品',36,false],
    ['密西根：Kalshi 付 15 萬美元和解',44,true],
    ['違反禁令打廣告，禁令和訴訟都還在',36,false],
  ],
  stats:[['麻州','一致裁定','最高法院'],['密西根','15 萬美元','和解藐視動議'],['Kalshi 主張','聯邦管轄','州法院不買單']]}),
});
