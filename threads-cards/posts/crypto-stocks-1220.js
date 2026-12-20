// 彭博 12/19（crypto-stocks-cap-brutal-year-of-hacks-ai-fears-and-politics）、動區轉述：美國前 20 大加密股中位數今年跌近 45%，Global X 區塊鏈 ETF 跌 41%，標普 +6.7%。Yahoo 收盤自算：2025/12/31 → 2026/12/18：MSTR -61.1%、COIN -58.6%、CRCL -42.5%、BKCH -41.0%、HOOD -35.3%、標普 +6.7%
const card=require('./lib-barcard.js');
POST({caption:'加密股這一年。',theme:'ink',width:1600,height:900,
  title:'今年美股漲 6.7%，加密股中位數跌近 45%',titleSize:52,titleY:100,footer:['',''],
  draw:card({bars:[['MSTR',-61.1,'-61.1',true],['COIN',-58.6,'-58.6',false],['CRCL',-42.5,'-42.5',false],['BKCH',-41.0,'-41.0',false],['HOOD',-35.3,'-35.3',false],['標普',6.7,'+6.7',true]],range:[-70,10],ticks:[-60,-40,-20,0],fmt:v=>v+'%',
  stats:[['前 20 大加密股','跌近 45%','今年中位數'],['區塊鏈 ETF','-41%','2022 年後首度年跌'],['標普 500','+6.7%','同期']]}),
});
