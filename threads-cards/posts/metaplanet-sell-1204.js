// Cointelegraph、The Block、動區 12/4：Metaplanet 撤回年底 10 萬 BTC 目標，可分批出售約 15% 持幣（指引），理由波動與流動性；長期 21 萬目標保留但無期限
const card=require('./lib-textcard.js');
POST({
  caption:'日本微策略也鬆口了。',
  theme:'ink',width:1600,height:900,
  title:'「日本微策略」也鬆口了',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Metaplanet 取消年底 10 萬顆目標',42,false],
    ['可以分批賣掉約 15% 的比特幣',44,true],
    ['理由：波動太大，需要更多現金',32,false],
    ['早上有公司賣幣做 AI',40,false],
    ['晚上連最會囤幣的也改口',40,true],
  ],
  stats:[['原本目標','10 萬顆','年底前，已取消'],['可能賣出','約 15%','持幣，公司指引'],['長期目標','21 萬顆','保留，不設期限']]}),
});
