// 查證：Cointelegraph 12/24 專訪，單一來源
const card=require('./lib-textcard.js');
POST({caption:'銀行抗量子提前',theme:'ink',width:1600,height:900,
  title:'AI 讓銀行把抗量子升級提前到 2027',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Danny Ryan：銀行把資源轉到 2027 年',42,true],
    ['G7 原路線圖寫 2030～2032 年',38,false],
    ['時程從三到八年壓到三到 12 個月',38,false],
    ['以太坊 Hegotá 目標 2027 年第一季',38,false],
  ],
  stats:[['銀行優先期','2027','年'],['G7 原時程','2030～2032','年'],['Hegotá','2027 Q1','以太坊升級目標']]}),
});
