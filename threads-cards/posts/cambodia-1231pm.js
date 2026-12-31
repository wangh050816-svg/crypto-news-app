const card=require('./lib-textcard.js');
POST({caption:'25 歲北韓男子，19 個月經手 1.2 萬顆比特幣',theme:'ink',width:1600,height:900,
  title:'25 歲北韓男子，19 個月經手 1.2 萬顆比特幣',titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[['柬埔寨金邊法院羈押', 42, true], ['罪名：詐騙、洗錢、偽造文件', 38, false], ['組織五個詐騙集團', 38, false], ['專騙美加民眾遠端投資', 38, false]],
  stats:[['交易筆數', '1,154', '19 個月'], ['經手比特幣', '12,888 顆', '約 12.1 億美元'], ['警方扣押現金', '約 76.8 萬', '美元，另有兩台車']]}),
});
