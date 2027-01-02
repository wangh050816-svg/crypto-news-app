const card=require('./lib-textcard.js');
POST({caption:"1 月幣圈要圈起來的四個日子",theme:'ink',width:1600,height:900,
  title:"1 月幣圈要圈起來的四個日子",titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["1/13 美國 12 月 CPI", 42, true], ["1/18 GENIUS 穩定幣法生效", 38, false], ["1/26 以太坊 Glamsterdam 升級", 38, false], ["1/27 Fed 利率決議", 38, false]],
  stats:[["11 月 CPI 年增", "3.7%", "美國"], ["Fed 利率", "4%～4.25%", "12 月升息後"], ["GENIUS 生效", "1/18", "穩定幣法"]]}),
});
