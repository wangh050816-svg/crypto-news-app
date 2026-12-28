const card=require('./lib-textcard.js');
POST({caption:"年底四天，紀要加美債拍賣",theme:'ink',width:1600,height:900,
  title:"年底四天，紀要加美債拍賣",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["1,830 億美元美債拍賣", 42, true], ["2、5、7 年期", 38, false], ["12/31 凌晨公布紀要", 38, false], ["假期量縮易放大波動", 38, false]],
  stats:[["美債拍賣", "1,830 億", "美元"], ["拍賣日", "12/28～29", "2、5、7 年期"], ["12 月紀要", "12/31 03:00", "台灣時間"]]}),
});