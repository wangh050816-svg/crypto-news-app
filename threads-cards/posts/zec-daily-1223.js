// 資料：Coinbase ZEC-USD 日 K 收盤（UTC 日界）逐日漲跌，12/17 到 12/22
const card=require('./lib-barcard.js');
const wrap=f=>T=>f(T)+'<style>.vl{font-size:32px!important}</style>';
POST({caption:'ZEC 每日漲跌',theme:'ink',width:1600,height:900,
  title:'ZEC 每日漲跌：12/22 單日 +28.3%',titleSize:50,titleY:100,footer:['',''],
  draw:wrap(card({bars:[["12/17", 0.7, "+0.7%", false], ["12/18", 2.8, "+2.8%", false], ["12/19", 0.9, "+0.9%", false], ["12/20", -1.9, "-1.9%", false], ["12/21", -8.7, "-8.7%", false], ["12/22", 28.3, "+28.3%", true]],range:[-20,30],ticks:[-20,-10,0,10,20,30],fmt:v=>v+'%',
  stats:[['12/22 單日','+28.3%','609 到 782 美元'],['前一天 12/21','-8.7%','三個月最低收盤'],['12/22 盤中最高','844','美元']]})),
});
