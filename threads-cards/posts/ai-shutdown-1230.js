const card=require('./lib-textcard.js');
POST({caption:"被偷 1 萬美元，5 年的借貸協議關門",theme:'ink',width:1600,height:900,
  title:"被偷 1 萬美元，5 年的借貸協議關門",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["Save（前身 Solend）結束營運", 42, true], ["Initia 同日關掉自家 L1", 38, false], ["兩家都點名 AI 找漏洞", 38, false], ["小團隊守不住", 38, false]],
  stats:[["Save 被駭", "約 1 萬", "美元，三個借貸池"], ["Initia 累計損失", "約 680 萬", "美元，兩個月三次"], ["Save 營運", "5 年多", "2021 年上線"]]}),
});