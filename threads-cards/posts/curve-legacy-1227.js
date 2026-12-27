const card=require('./lib-textcard.js');
POST({caption:"Curve 舊池又被提走 5.5 萬美元",theme:'ink',width:1600,height:900,
  title:"Curve 舊池又被提走 5.5 萬美元",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["Curve 處理多個舊池安全問題", 42, true], ["CRV/ETH 舊池剩餘 ETH 轉進金庫", 38, false], ["2023 年前舊程式碼資金池有風險", 38, false], ["防護上線前 FPI/FRAX 池遭提領", 38, false]],
  stats:[["FPI/FRAX 損失", "約 5.5 萬", "美元"], ["轉進 DAO 金庫", "約 33", "ETH"], ["問題來源", "2023 年前", "舊版程式碼"]]}),
});
