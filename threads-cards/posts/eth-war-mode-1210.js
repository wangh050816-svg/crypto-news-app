// Decrypt、Cointelegraph、The Block 12/9：以太坊基金會「在主網完成抗量子前都是戰爭模式」；Hegotá 目標 2027Q1；Blockchain Association 與 83 家公司聯名承諾公布抗量子路線圖
const card=require('./lib-textcard.js');
POST({caption:'以太坊基金會宣布進入戰爭模式。',theme:'ink',width:1600,height:900,
  title:'以太坊基金會進入戰爭模式',titleSize:56,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['主網完成抗量子之前',40,false],
    ['我們都處於戰爭模式',52,true],
    ['抗量子列為全組織第一優先',40,false],
    ['Hegotá 升級拚 2027 年第一季',40,false],
    ['83 家公司聯名承諾公布路線圖',40,true],
  ],
  stats:[['Hegotá 目標','2027 Q1','執行層抗量子'],['聯名公司','83 家','Coinbase、Ripple、a16z'],['全面抗量子','2029/12','三層目標期限']]}),
});
