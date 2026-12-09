// The Block、Crypto Briefing、TokenPost 12/8：第一巡迴上訴法院一致維持駁回 CelaCare 對 Circle 的訴訟；約 100 萬 USDC 因地址輸入錯誤轉到 CelaCare 稱無人控制的地址；一審麻州聯邦地院 2025/2/12 駁回
const card=require('./lib-textcard.js');
POST({
  caption:'打錯一個字元，100 萬 USDC 拿不回來。',
  theme:'ink',width:1600,height:900,
  title:'打錯一個字元，100 萬 USDC 拿不回來',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['醫療科技公司 CelaCare 轉帳打錯地址',40,false],
    ['錢轉進打錯的地址，領不回來',48,true],
    ['他們告 Circle，要求補發',40,false],
    ['上訴法院一致駁回',40,false],
    ['Circle 不用賠',40,true],
  ],
  stats:[['金額','100 萬','USDC'],['一審','駁回','2025 年 2 月'],['上訴','駁回','法官一致']]}),
});
