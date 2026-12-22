// 查證：德拉瓦衡平法院 McCormick 院長 12/21 判決（courts.delaware.gov opinions id=405340）；Cointelegraph 12/22、The Block 12/22：Galaxy 須付 BitGo 1 億美元終止費加利息，利息自 2022/8/12 起算；BitGo 求償最多 1.76 億被駁回協同效益部分
const card=require('./lib-textcard.js');
POST({caption:'Galaxy 判賠 BitGo',theme:'ink',width:1600,height:900,
  title:'取消收購四年後，Galaxy 被判賠 1 億美元',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['德拉瓦法院：Galaxy 取消收購理由不成立',42,true],
    ['2021 年宣布收購 BitGo，當時約 12 億美元',38,false],
    ['2022 年幣價大跌，Galaxy 以財報為由喊停',38,false],
    ['2023 年一審 BitGo 敗訴，2024 年上訴翻案',38,false],
    ['12/21 判決：賠 1 億美元終止費加利息',38,false],
  ],
  stats:[['判賠金額','1 億美元','另加利息'],['原收購案','約 12 億美元','2021 年宣布'],['官司時間','約 4 年','2022 年喊停']]}),
});
