const card=require('./lib-textcard.js');
POST({caption:"以色列少校拿機密押 Polymarket",theme:'ink',width:1600,height:900,
  title:"以色列少校拿機密押 Polymarket",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["檢方 12/27 起訴", 42, true], ["押 2025/6 伊朗空襲", 38, false], ["兩次獲利超過 4.5 萬美元", 38, false], ["也押過空襲葉門", 38, false]],
  stats:[["起訴", "12/27", "以色列檢方"], ["伊朗押注獲利", "超過 4.5 萬", "美元，兩次"], ["葉門押注", "示警前 23 分", "最後一筆"]]}),
});