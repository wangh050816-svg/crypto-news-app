const card=require('./lib-textcard.js');
POST({caption:'韓國公平會擋下 Naver 收購 Upbit',theme:'ink',width:1600,height:900,
  title:'韓國公平會擋下 Naver 收購 Upbit',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[['15.1 兆韓元併購被否決', 42, true], ['Upbit 占韓國市場約 7 成', 38, false], ['擔心韓元穩定幣一條龍', 38, false], ['首度以跨市場整合為由', 38, false]],
  stats:[['交易金額', '約 113 億', '美元'], ['Upbit 市占', '約 70%', '公平會'], ['否決次數', '第 10 次', '2000 年以來']]}),
});
