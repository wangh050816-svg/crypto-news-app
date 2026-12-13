// BLS CPI 2026/11 表 2：Computers, peripherals, and smart home assistants 年增 10.5%；整體 CPI 年增約 3.7%；動區、FourWeekMBA 引 FT：四地電腦漲幅約 10 年最快、與 AI 搶記憶體有關
const card=require('./lib-barcard.js');
POST({caption:'美國電腦價格年漲 10.5%。',theme:'ink',width:1600,height:900,
  title:'AI 搶記憶體，美國電腦一年貴了 10.5%',titleSize:54,titleY:100,footer:['',''],
  draw:card({bars:[['電腦與周邊',10.5,'+10.5%',true],['整體 CPI',3.7,'+3.7%',false]],range:[0,12],ticks:[0,4,8,12],fmt:v=>v+'%',
  stats:[['電腦類年漲幅','10.5%','11 月，創紀錄'],['整體 CPI','約 3.7%','11 月年增'],['過去','幾乎只跌不漲','這次被 AI 打破']]}),
});
