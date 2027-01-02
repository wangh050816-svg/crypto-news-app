const card=require('./lib-textcard.js');
POST({caption:"新國會上任，華倫與華特斯同時掌權",theme:'ink',width:1600,height:900,
  title:"新國會上任，華倫與華特斯同時掌權",titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["民主黨拿下參眾兩院", 42, true], ["華倫主掌參議院銀行委員會", 38, false], ["華特斯回鍋眾院金融服務委員會", 38, false], ["第一部加密法案針對川普", 38, false]],
  stats:[["黨團投票", "153：107", "華特斯勝出"], ["華特斯", "88 歲", "承諾最後一任"], ["新國會", "1/3", "週日上任"]]}),
});
