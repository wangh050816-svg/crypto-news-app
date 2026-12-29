const card=require('./lib-textcard.js');
POST({caption:"南韓把量子風險納入上幣審查",theme:'ink',width:1600,height:900,
  title:"南韓把量子風險納入上幣審查",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["2027 下半年起實施", 42, true], ["審查私鑰保護方式", 38, false], ["看有無抗量子加密計畫", 38, false], ["業者 2027 Q4 開始導入", 38, false]],
  stats:[["主管機關", "金融委員會", "南韓"], ["上幣審查", "2027 下半年", "納入量子風險"], ["導入抗量子", "2027 Q4", "加密服務業者"]]}),
});