// GameStop 10-Q（2026-12-08，季度至 10/31）：fiscal 2025 Q2 買進 4,710 BTC，現金流量表 Purchase of digital assets 500.0；本年度出售及結算數位資產收入 328.7；Q3 結清 covered call，9 個月 covered call 淨損 53.6；Cointelegraph：賣出約 3,858 顆、863.6 顆交割買權、10/31 已無數位資產
const card=require('./lib-textcard.js');
POST({
  caption:'GameStop 把比特幣全賣光了。',
  theme:'ink',width:1600,height:900,
  title:'GameStop 把比特幣全賣光了',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['2025 年 5 月宣布買進，花了約 5 億美元',40,false],
    ['不到 18 個月，全部出清',48,true],
    ['賣出約 3,858 顆，拿回 3.29 億美元',40,false],
    ['剩下的拿去交割賣出的買權',40,false],
    ['10 月底，帳上已無比特幣',40,true],
  ],
  stats:[['買進','4,710 顆','約 5 億美元'],['賣出拿回','3.29 億','美元'],['目前持有','0 顆','10/31 季報']]}),
});
