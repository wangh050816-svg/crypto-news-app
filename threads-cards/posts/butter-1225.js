// 查證：Cointelegraph、Yahoo Finance、The Defiant（引 Blockaid）
const card=require('./lib-textcard.js');
POST({caption:'Butter Network 被駭',theme:'ink',width:1600,height:900,
  title:'Butter Network 被駭，損失約 320 萬美元',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['攻擊者利用舊版 Router V3 合約授權',42,true],
    ['以太坊、BNB Chain、Arbitrum、Base 受害',38,false],
    ['Tron 上另有約 37 萬美元',38,false],
    ['幣安錢包已封鎖這個合約',38,false],
  ],
  stats:[['估計損失','約 320 萬','美元'],['受害錢包','約 179','個（四條鏈）'],['Tron 損失','約 37 萬','美元，多為 USDT']]}),
});
