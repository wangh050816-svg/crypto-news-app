// The Block、Cointelegraph 12/11：華盛頓州行政法官 Terry Schuh 裁定 Coinbase 質押不構成證券，撤銷 400 萬美元罰款，2023/6 起 3.5 年
const card=require('./lib-textcard.js');
POST({caption:'Coinbase 質押在華盛頓州勝訴。',theme:'ink',width:1600,height:900,
  title:'Coinbase 質押，打贏 3 年半官司',titleSize:56,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['華盛頓州行政法官裁定',40,false],
    ['Coinbase 質押服務不算發行證券',48,true],
    ['州政府的禁制令和罰款一起駁回',40,false],
    ['案子從 2023 年 6 月打到現在',40,false],
  ],
  stats:[['被撤銷罰款','400 萬','美元'],['官司時間','3.5 年','2023/6 起'],['裁決方式','簡易判決','免開庭']]}),
});
