const card=require('./lib-textcard.js');
POST({caption:"比特幣回 5 萬，底部確認了嗎？",theme:'ink',width:1600,height:900,
  title:"比特幣回 5 萬，底部確認了嗎？",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["Glassnode：底可能還沒到", 42, true], ["三個月內恐再破 12 月低點", 38, false], ["崩跌後一直橫盤", 38, false], ["節日期間交易清淡", 38, false]],
  stats:[["橫盤區間", "41K～51K", "美元"], ["風險", "再破低", "三個月內"], ["短期", "區間守住", "Glassnode 預期"]]}),
});
