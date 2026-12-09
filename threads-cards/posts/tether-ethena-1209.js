// Cointelegraph、The Block 12/8：Tether 計畫策略投資 Ethena Labs，金額未公開；Ethena 2027Q1 推 USDT 機構借貸，抵押 BTC/ETH/XAUT/固收 RWA；USDT 1,718 億、USDe 45.8 億（DefiLlama）；USDe 2025/9 超過 140 億（Blockworks、Yahoo）
const card=require('./lib-textcard.js');
POST({caption:'Tether 要投資對手 Ethena。',theme:'ink',width:1600,height:900,
  title:'Tether 要投資自己的對手',titleSize:56,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Tether 宣布策略投資 Ethena',40,false],
    ['投資金額沒有公開',48,true],
    ['明年第一季借 USDT 給機構',40,false],
    ['抵押品含比特幣、以太幣、黃金代幣',40,false],
    ['USDe 一年多縮水超過六成',40,true],
  ],
  stats:[['USDT 市值','1,718 億','美元'],['USDe 去年 9 月','140 億+','美元'],['USDe 現在','45.8 億','美元']]}),
});
