const card=require('./lib-textcard.js');
POST({caption:'幣安錢包跨鏈橋保護',theme:'ink',width:1600,height:900,
  title:'幣安錢包 100 萬美元跨鏈橋保護計畫',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['官方合作跨鏈橋遭駭可申請協助',42,true],
    ['前一天 Butter Network 被利用',38,false],
    ['幣安：目前沒發現錢包用戶受損',38,false],
    ['不保證全額賠付',38,false],
  ],
  stats:[['首期預算','100 萬','美元'],['Butter 損失','300 萬+','美元'],['排除情形','5 類','含誤簽授權']]}),
});
