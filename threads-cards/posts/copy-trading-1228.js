const card=require('./lib-textcard.js');
POST({caption:"Hyperliquid 跟單錢包，64% 在虧錢",theme:'ink',width:1600,height:900,
  title:"Hyperliquid 跟單錢包，64% 在虧錢",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["45,275 個跟單錢包", 42, true], ["合計淨虧 3,230 萬美元", 38, false], ["複製不了避險倉位", 38, false], ["插針行情先爆倉", 38, false]],
  stats:[["虧損比例", "64%", "跟單錢包"], ["合計淨虧", "3,230 萬", "美元"], ["統計截至", "11/20", "Bitquery"]]}),
});