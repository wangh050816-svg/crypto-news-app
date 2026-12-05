// Decrypt 12/4、The Block 12/4（ARK Trade Timing）：買 Coinbase 約 1,309 萬、Circle 約 1,304 萬、ARKB 約 1,065 萬；賣 Cloudflare 2,170 萬、Palantir 720 萬、CrowdStrike 440 萬；11 月 ETF 淨流出 62 億創紀錄
const card=require('./lib-barcard.js');
POST({
  caption:'所有人在逃，木頭姐在接。',
  theme:'ink',width:1600,height:900,
  title:'大家在逃，木頭姐反手買進',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({
    bars:[['買 Coinbase','1309','1,309 萬',true],['買 Circle','1304','1,304 萬',true],['買 ETF','1065','1,065 萬',true],['賣 Cloudflare','2170','2,170 萬',false]],
    range:[0,2500],ticks:[0,500,1000,1500,2000,2500],fmt:v=>v+' 萬',
    stats:[['加密相關買進','約 3,700 萬','美元'],['11 月 ETF','流出 62 億','美元，創紀錄'],['比特幣今早','約 4.5 萬','美元']]}),
});
