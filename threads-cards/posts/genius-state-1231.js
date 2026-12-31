const card=require('./lib-textcard.js');
POST({caption:'GENIUS 州級規則定案',theme:'ink',width:1600,height:900,
  title:'GENIUS 州級規則定案',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[['100 億美元以下可選州管', 42, true], ['州制度要和聯邦實質相似', 38, false], ['過渡期最長 12 個月', 38, false], ['新發行上限 200%', 38, false]],
  stats:[['州級門檻', '100 億', '美元發行量'], ['過渡期', '12 個月', '最長'], ['法案上路', '1/18', '2027']]}),
});
