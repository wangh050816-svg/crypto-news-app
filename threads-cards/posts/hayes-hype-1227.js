const card=require('./lib-textcard.js');
POST({caption:"Arthur Hayes：HYPE 不長抱",theme:'ink',width:1600,height:900,
  title:"Arthur Hayes：HYPE 不長抱",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["《When Shift Happens》第 200 集", 42, true], ["HYPE 只當交易部位", 38, false], ["賺穩定幣付開支，再買比特幣", 38, false], ["除了比特幣都不長期持有", 38, false]],
  stats:[["看好理由", "手續費", "收益創新高"], ["估值目標", "沒設", "等流動性轉向"], ["長期持有", "只有", "比特幣"]]}),
});
