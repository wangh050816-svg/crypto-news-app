// 馬斯克 11/28 在 X 表示 Google 有意向 SpaceX 再多租算力，未說明規模與價格（Reuters 經 Investing.com、The Hill、TNW）；原合約依 SpaceX 6 月申報：每月 9.2 億美元、2026/10～2029/6、約 11 萬顆 Nvidia GPU（TechCrunch、Tom's Hardware）
const card=require('./lib-textcard.js');
POST({
  caption:'火箭公司當起 AI 房東。',
  theme:'ink',width:1600,height:900,
  title:'Google 每月付 SpaceX 9.2 億美元租算力，還想再加',titleSize:50,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['原合約：每月 9.2 億美元',44,true],
    ['租約從 2026 年 10 月到 2029 年 6 月',32,false],
    ['約 11 萬顆 Nvidia GPU',44,false],
    ['馬斯克：Google 想再多租',44,false],
    ['規模和價格都沒說',32,false],
  ],
  stats:[['每月租金','9.2 億美元','SpaceX 申報'],['GPU','約 11 萬顆','含記憶體等'],['加租','尚未公布','馬斯克個人說法']]}),
});
