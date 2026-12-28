const card=require('./lib-textcard.js');
POST({caption:"Etherscan 收掉 MegaETH 瀏覽器",theme:'ink',width:1600,height:900,
  title:"Etherscan 收掉 MegaETH 瀏覽器",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["12/31 23:59 UTC 停用", 42, true], ["台灣 1/1 早上 7:59", 38, false], ["主網、測試網 API 同日結束", 38, false], ["私人標籤要先下載", 38, false]],
  stats:[["停用時間", "1/1 7:59", "台灣時間"], ["API", "同日結束", "主網與測試網"], ["用戶要做", "先備份", "標籤與合約驗證"]]}),
});
