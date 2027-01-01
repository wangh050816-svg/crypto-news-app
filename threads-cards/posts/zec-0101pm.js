const card=require('./lib-textcard.js');
POST({caption:"爆倉賠 257 萬，ZEC 巨鯨隔天空得更大",theme:'ink',width:1600,height:900,
  title:"爆倉賠 257 萬，ZEC 巨鯨隔天空得更大",titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["Ember 監測：12/31 空單遭清算", 42, true], ["清算後立刻重新開空", 38, false], ["1/1 再轉入 339 萬 USDC 加碼", 38, false], ["ZEC 一週漲約 27%", 38, false]],
  stats:[["空單數量", "19,310 顆", "ZEC"], ["開倉均價", "1,027", "美元"], ["部位價值", "約 1,983 萬", "美元"]]}),
});
