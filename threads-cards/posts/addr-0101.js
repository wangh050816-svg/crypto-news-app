const card=require('./lib-textcard.js');
POST({caption:"比特幣站回 5 萬，活躍地址卻是 2019 年來最低",theme:'ink',width:1600,height:900,
  title:"比特幣站回 5 萬，活躍地址卻是 2019 年來最低",titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["CryptoQuant：7 日平均一週跌 10.8%", 42, true], ["交易筆數反而多 37%", 38, false], ["Glassnode：一週手續費 10.94 萬美元", 38, false], ["手續費為 2020 年 1 月以來最低", 38, false]],
  stats:[["活躍地址", "57.35 萬", "7 日平均"], ["一週變化", "-10.8%", "2019 年 1 月來最低"], ["交易筆數", "+37%", "同一週"]]}),
});
