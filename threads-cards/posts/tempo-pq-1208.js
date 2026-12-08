// Tempo 官方部落格 post-quantum-readiness-group ＋ Cointelegraph、動區 12/8：Tempo 與 27 家業者組後量子就緒小組（共 28 家創始成員），含 Stripe、Coinbase、Uniswap、Chainlink、Aave、Fireblocks；目標 2027 Q1 或盡早完成遷移
const card=require('./lib-textcard.js');
POST({
  caption:'穩定幣支付，28 家公司一起換鎖。',
  theme:'ink',width:1600,height:900,
  title:'穩定幣支付，28 家公司一起換鎖',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Stripe 系公鏈 Tempo 成立後量子就緒小組',40,false],
    ['錢包、託管、跨鏈橋一起升級',48,true],
    ['Coinbase、Uniswap、Chainlink 都在名單上',40,false],
    ['Aave、Fireblocks 也加入',40,false],
    ['目標 2027 年第一季',40,true],
  ],
  stats:[['創始成員','28 家','含 Tempo'],['完成目標','2027 Q1','或盡早完成'],['觸發點','NSA','12/2 遷移公告']]}),
});
