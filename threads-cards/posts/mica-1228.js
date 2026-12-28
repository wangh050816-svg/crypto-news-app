const card=require('./lib-textcard.js');
POST({caption:"MiCA 上路兩年，名冊還在出包",theme:'ink',width:1600,height:900,
  title:"MiCA 上路兩年，名冊還在出包",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["歐盟 MiCA 公開名冊", 42, true], ["近一成白皮書連結失效", 38, false], ["服務商重複登記", 38, false], ["ESMA 2027 年換新系統", 38, false]],
  stats:[["連結失效", "近一成", "白皮書登記"], ["重複登記", "有", "服務商名冊"], ["新系統", "2027", "ESMA 計畫"]]}),
});
