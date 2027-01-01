const card=require('./lib-textcard.js');
POST({caption:"2026 幣圈股一路跌，Riot 逆勢漲 20%",theme:'ink',width:1600,height:900,
  title:"2026 幣圈股一路跌，Riot 逆勢漲 20%",titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["The Block 整理全年表現", 42, true], ["Coinbase 約跌 60%，Bitmine 跌 59%", 38, false], ["MARA 跌 55%，Bitdeer 跌 72%", 38, false], ["Gemini 跌超過九成墊底", 38, false]],
  stats:[["Riot", "+20%", "全年"], ["Strategy", "-60%+", "全年"], ["Gemini", "-90%+", "全年"]]}),
});
