// 動區 12/7、The Currency Analytics（引 Galaxy Research）、TokenPost：2020/5 有 145 個早期地址簽名稱 Craig Wright 是騙子；Galaxy 12/6：早期礦工已動用 200 筆 2009～2010 區塊獎勵約 1 萬枚 BTC，其中 73 筆屬於 145 把金鑰；Galaxy 判斷與中本聰無關；轉入新格式地址，未見轉往交易所
const card=require('./lib-textcard.js');
POST({
  caption:'罵 Craig Wright 的那批金鑰，開始搬幣了。',
  theme:'ink',width:1600,height:900,
  title:'罵 Craig Wright 的那批金鑰，開始搬幣了',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['2020 年，145 個早期地址聯名簽了一句話',40,false],
    ['「Craig Wright 是騙子」',48,true],
    ['這週，同一批金鑰開始把 2009 年的幣搬走',40,false],
    ['Galaxy 判斷搬幣的是早期礦工，跟中本聰無關',40,false],
    ['幣轉進新格式地址，還沒看到進交易所',40,true],
  ],
  stats:[['簽名金鑰','145 把','2020 年 5 月'],['已動用','73 把','Galaxy 12/6 統計'],['礦工搬動','約 1 萬顆','比特幣，200 筆獎勵']]}),
});
