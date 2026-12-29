const card=require('./lib-textcard.js');
POST({caption:"Strategy 帳上約虧 226 億，Saylor 停買",theme:'ink',width:1600,height:900,
  title:"Strategy 帳上約虧 226 億，Saylor 停買",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["賣普通股募 3 億美元", 42, true], ["2.426 億買回 STRC 優先股", 38, false], ["稀釋普通股去撐優先股", 38, false], ["融資飛輪開始倒著轉", 38, false]],
  stats:[["帳面虧損", "約 226 億", "美元，按 4.89 萬計"], ["總成本", "644.2 億", "855,000 顆"], ["本週買幣", "0 顆", "12/21～12/27"]]}),
});