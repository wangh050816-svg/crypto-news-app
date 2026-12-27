const card=require('./lib-textcard.js');
POST({caption:"a16z 贖回 51 萬枚 HYPE，今天到帳",theme:'ink',width:1600,height:900,
  title:"a16z 贖回 51 萬枚 HYPE，今天到帳",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["a16z Frontier 解除質押", 42, true], ["7 天前申請，今早到帳", 38, false], ["目前還在原錢包", 38, false], ["當初質押時 HYPE 約 28 美元", 38, false]],
  stats:[["到帳數量", "510,227", "枚 HYPE"], ["價值", "約 3,544 萬", "美元"], ["累計質押", "約 189.7 萬", "枚，10～12 個月前"]]}),
});
