// 動區（引 ICE Futures U.S. 12/6 向 CFTC 自我認證 Rule 5.03(j) 修訂）、Cointelegraph 12/7：USDC 列為客戶期貨保證金合格抵押品，12/21 生效，首階段限 ICE Clear U.S. 結算的加密貨幣期貨；以存入時美元等值打 2% 折扣計價；須放在受監理的託管機構並隔離
const card=require('./lib-textcard.js');
POST({
  caption:'紐交所的母公司，開始收 USDC 當保證金。',
  theme:'ink',width:1600,height:900,
  title:'紐交所的母公司，開始收 USDC 當保證金',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['ICE 修改期貨保證金規則',40,false],
    ['USDC 可以當客戶的保證金',48,true],
    ['先限加密貨幣期貨',40,false],
    ['要放在受監理的託管機構，和自有資產分開',40,false],
    ['週末也能追繳保證金，不用等銀行開門',40,true],
  ],
  stats:[['生效日','12/21','2026 年'],['計價折扣','2%','存入時美元價值'],['適用範圍','加密期貨','第一階段']]}),
});
