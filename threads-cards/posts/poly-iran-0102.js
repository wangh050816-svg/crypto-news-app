const card=require('./lib-textcard.js');
POST({caption:"空襲前，174 個新帳號押停火破局",theme:'ink',width:1600,height:900,
  title:"空襲前，174 個新帳號押停火破局",titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["分析者 Peter Vijeh 的鏈上分析", 42, true], ["押「以伊停火撐到 1/2」的 NO", 38, false], ["新帳號進場速度達前一天 18.6 倍", 38, false], ["平台與監管機關未回應", 38, false]],
  stats:[["新帳號", "174 個", "空襲前進場"], ["合計投入", "約 15.9 萬", "美元"], ["潛在賠付", "約 41 萬", "美元"]]}),
});