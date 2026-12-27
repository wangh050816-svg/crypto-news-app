const card=require('./lib-textcard.js');
POST({caption:"BitMart 創辦人：被駭要怪清算人",theme:'ink',width:1600,height:900,
  title:"BitMart 創辦人：被駭要怪清算人",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["Sheldon Xia 發文", 42, true], ["12/8 就公告要轉移資產保全", 38, false], ["原本上週該完成，遭延誤", 38, false], ["指責開曼法院指派的清算人", 38, false]],
  stats:[["公告日", "12/8", "資產轉移保全"], ["清算人", "聯合臨時", "開曼法院指派"], ["清算人回應", "尚無", "截至 12/27"]]}),
});
