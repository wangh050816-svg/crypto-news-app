// Chainalysis 2027 Crypto Crime Report（12/17）：2026 加密竊案創紀錄 100 億美元，比 2025 多一倍以上；針對服務的攻擊超過 350 起，約 2025 年三倍；疑似北韓約 80 億、占 86%、只占 11% 事件；10 月幣安 64 億約占 65%（Chainalysis、Cointelegraph、Reuters）
const card=require('./lib-textcard.js');
POST({caption:'2026 竊案破紀錄。',theme:'ink',width:1600,height:900,
  title:'2026 年加密貨幣被偷 100 億美元，創歷史新高',titleSize:52,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Chainalysis 年度竊案報告',44,true],
    ['損失比 2025 年多一倍以上',40,false],
    ['針對平台的攻擊超過 350 起，約去年三倍',40,false],
    ['疑似北韓駭客偷走近 80 億',48,true],
    ['事件只占 11%，金額占 86%',36,false],
  ],
  stats:[['全年竊案','100 億美元','歷史新高'],['北韓相關','近 80 億','占 86%'],['幣安單一事件','64 億','約占 65%']]}),
});
