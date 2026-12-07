// EnergyNow、Aktualita 12/4～5：WTI 1 月合約收 83.15、Brent 2 月合約收 91.63，單日約 -1.4%；美國 11 月非農減少 6,000 人（Cointelegraph 12/4）、庫存增加，供給過剩憂慮
const card=require('./lib-textcard.js');
POST({
  caption:'中東還在緊張，油價卻在跌。',
  theme:'ink',width:1600,height:900,
  title:'中東還在緊張，油價卻在跌',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['美國 11 月就業減少 6,000 人',40,false],
    ['原油庫存又在增加',40,false],
    ['市場擔心的已經從斷供變成供給太多',48,true],
    ['週五布蘭特收 91.63 美元，西德州收 83.15 美元',40,false],
    ['油價變便宜，FOMC 前的通膨壓力少一點',40,true],
  ],
  stats:[['布蘭特','91.63','美元，週五收盤'],['西德州','83.15','美元，週五收盤'],['單日','約 -1.4%','12/4']]}),
});
