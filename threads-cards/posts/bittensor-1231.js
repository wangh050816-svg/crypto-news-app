const card=require('./lib-textcard.js');
POST({caption:'Bittensor 被盜約 3,900 萬美元',theme:'ink',width:1600,height:900,
  title:'Bittensor 被盜約 3,900 萬美元',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[['共同創辦人承諾賠償', 42, true], ['漏洞在 RISC Zero', 38, false], ['已追回約 1,430 萬', 38, false], ['2024 年以來第三次', 38, false]],
  stats:[['被盜', '3,900 萬', '美元 TAO'], ['已追回', '1,430 萬', '美元'], ['TAO', '-13.7%', '事後']]}),
});
