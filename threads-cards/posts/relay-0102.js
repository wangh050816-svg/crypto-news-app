const card=require('./lib-textcard.js');
POST({caption:"元旦停擺，Relay 疑遭駭約 1,090 萬美元",theme:'ink',width:1600,height:900,
  title:"元旦停擺，Relay 疑遭駭約 1,090 萬美元",titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["ZachXBT：以太坊相容鏈損失約 1,090 萬", 42, true], ["假存款事件搭配有效簽名", 38, false], ["Relay：用戶資金無風險", 38, false], ["恢復時間未定", 38, false]],
  stats:[["估計損失", "約 1,090 萬", "美元"], ["兩地址合計", "約 6,662", "顆 ETH"], ["停擺範圍", "全部鏈", "恢復時間未定"]]}),
});
