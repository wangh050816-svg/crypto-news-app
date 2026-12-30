const card=require('./lib-textcard.js');
POST({caption:"BitMart 停止提領 4 個月，錢卻被轉走",theme:'ink',width:1600,height:900,
  title:"BitMart 停止提領 4 個月，錢卻被轉走",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["清算人：創辦人不交私鑰", 42, true], ["12 月出現未授權轉出", 38, false], ["創辦人反指清算人拖延", 38, false], ["1 月開清算聽證", 38, false]],
  stats:[["停止提領", "8 月起", "用戶至今領不出"], ["清算人指派", "12/8", "開曼法院"], ["清算聽證", "1 月", "法院"]]}),
});