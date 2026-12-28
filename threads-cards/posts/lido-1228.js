const card=require('./lib-textcard.js');
POST({caption:"Lido 營運商被駭，1,144 個驗證者退出",theme:'ink',width:1600,height:900,
  title:"Lido 營運商被駭，1,144 個驗證者退出",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["Launchnodes 基礎設施遭入侵", 42, true], ["約 259,596 枚 ETH 轉給別家", 38, false], ["Lido 向 Launchnodes 求償", 38, false], ["鏈上估算與官方不同", 38, false]],
  stats:[["退出驗證者", "1,144", "個"], ["涉及 ETH", "259,596", "枚"], ["預估損失", "約 421", "ETH 罰款與少領獎勵"]]}),
});
