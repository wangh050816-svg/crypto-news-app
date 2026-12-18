// 12/17：ECB 存款利率 +25bp 至 2.75%；BoE 5-4 維持 4%（Cointelegraph、CNBC、Reuters、Bloomberg）。12/18：BoJ 7-2 將無擔保隔夜拆款利率引導至約 1.5%，12/21 生效（BoJ 官方聲明 k261218a；Kyodo、Nikkei）
const card=require('./lib-textcard.js');
POST({caption:'三大央行週。',theme:'ink',width:1600,height:900,
  title:'三大央行週：歐洲升息、英國按兵不動、日本升到 1.5%',titleSize:48,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['這週三大央行，兩個升息',44,true],
    ['歐洲央行升息 1 碼，存款利率 2.75%',40,false],
    ['英國央行 5 比 4 維持 4%，市場原本預期升息',40,false],
    ['日本央行 7 比 2 升息到 1.5%',48,true],
    ['12 月 21 日生效',36,false],
  ],
  stats:[['歐洲央行','2.75%','升 1 碼'],['英國央行','4%','5 比 4 維持'],['日本央行','1.5%','7 比 2 升息']]}),
});
