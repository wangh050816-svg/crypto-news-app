const card=require('./lib-textcard.js');
POST({caption:"繞過禁令，Kalshi 每天被罰 12 萬美元",theme:'ink',width:1600,height:900,
  title:"繞過禁令，Kalshi 每天被罰 12 萬美元",titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["華盛頓州法院裁定藐視法庭", 42, true], ["全美首宗預測市場藐視法庭案", 38, false], ["14 家經紀商持續轉送當地訂單", 38, false], ["1/19 前改正，累計罰款可減半", 38, false]],
  stats:[["一次性罰款", "12.5 萬", "美元，法定上限"], ["每日罰款", "12 萬", "美元，11/5 起算"], ["改正期限", "1/19", "可減半"]]}),
});
