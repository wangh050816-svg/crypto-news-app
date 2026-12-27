const card=require('./lib-textcard.js');
POST({caption:"中本聰白皮書的隱藏指紋，被破解了",theme:'ink',width:1600,height:900,
  title:"中本聰白皮書的隱藏指紋，被破解了",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["Coinbase 主管 Conor Grogan 發文", 42, true], ["還原三份原始白皮書 PDF 識別碼", 38, false], ["暫存路徑全指向 d:\\tmp", 38, false], ["沒有 Windows 使用者名稱", 38, false]],
  stats:[["白皮書版本", "3 份", "2008～2009 年"], ["暫存路徑", "d:\\tmp", "三份相同"], ["使用者名稱", "沒有", "零個資外洩"]]}),
});
