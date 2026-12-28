const card=require('./lib-textcard.js');
POST({caption:"美軍空襲古巴，比特幣一度跌近 3%",theme:'ink',width:1600,height:900,
  title:"美軍空襲古巴，比特幣一度跌近 3%",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["川普宣布精準打擊", 42, true], ["目標是無人機與飛彈計畫", 38, false], ["金價同步走低", 38, false], ["傍晚回到 4.8 萬上方", 38, false]],
  stats:[["盤中最低", "47,646", "美元，Coinbase"], ["跌幅", "近 3%", "一度"], ["金價", "同步走低", "同一時段"]]}),
});