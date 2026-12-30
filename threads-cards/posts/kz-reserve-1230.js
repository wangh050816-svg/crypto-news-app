const card=require('./lib-textcard.js');
POST({caption:"哈薩克用電換比特幣，存進國庫",theme:'ink',width:1600,height:900,
  title:"哈薩克用電換比特幣，存進國庫",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["首個國家戰略挖礦上線", 42, true], ["礦工可直購電力 10 年", 38, false], ["扣電費後 10% 交國家", 38, false], ["不用花政府預算", 38, false]],
  stats:[["交給國家", "10%", "扣掉電費後的產出"], ["電力合約", "最長 10 年", "向電廠直購"], ["宣布", "12/29", "副總理 Madiyev"]]}),
});