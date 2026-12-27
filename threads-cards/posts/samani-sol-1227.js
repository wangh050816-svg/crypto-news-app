const card=require('./lib-textcard.js');
POST({caption:"Samani 一個月搬了 191 萬枚 SOL",theme:'ink',width:1600,height:900,
  title:"Samani 一個月搬了 191 萬枚 SOL",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["Kyle Samani 持續轉 SOL 到 FalconX", 42, true], ["12/26 又轉約 18 萬枚", 38, false], ["跟 Arthur Hayes 對賭 HYPE 和 SOL", 38, false], ["Hayes：HYPE 只是交易部位", 38, false]],
  stats:[["本月累計", "約 191 萬", "枚 SOL"], ["12/26 單日", "約 18 萬", "枚，兩個錢包"], ["SOL 收盤", "59.92", "美元，12/26"]]}),
});
