const card=require('./lib-textcard.js');
POST({caption:'XRP 帳本抗量子',theme:'ink',width:1600,height:900,
  title:'XRP 帳本抗量子升級，提前一年',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['2027 Q1 底前提交程式碼給驗證者投票',42,true],
    ['原本目標 2028 年',38,false],
    ['測試網試過四種演算法',38,false],
    ['持幣人目前不用動作',38,false],
  ],
  stats:[['提交投票','2027 Q1','底前'],['原定時程','2028','年'],['候選演算法','4 種','含 ML-DSA-44']]}),
});
