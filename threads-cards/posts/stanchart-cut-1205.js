// Decrypt、The Block 12/4：渣打 Kendrick 下修 BTC 目標，2026 年底 10 萬→6 萬、2027 20 萬→10 萬、2030 50 萬→25 萬；約 200 萬顆 BTC 公鑰外露；ETH/BTC 0.0280→0.0304
const card=require('./lib-barcard.js');
POST({
  caption:'渣打把比特幣目標價直接砍半。',
  theme:'ink',width:1600,height:900,
  title:'渣打把比特幣目標價，直接砍一半',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({
    bars:[['2026 舊','10','10 萬',false],['2026 新','6','6 萬',true],['2030 舊','50','50 萬',false],['2030 新','25','25 萬',true]],
    range:[0,50],ticks:[0,10,20,30,40,50],fmt:v=>v+' 萬',
    stats:[['2027 年','20 萬→10 萬','2027 到 2030 每年砍半'],['公鑰外露','約 200 萬顆','含中本聰的幣'],['今早價格','約 4.5 萬','美元']]}),
});
