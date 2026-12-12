// The Block、Atlantic Council 逐字稿 12/11：Waller：DeFi crypto bros, good luck, that world is long gone
const card=require('./lib-textcard.js');
POST({caption:'Fed 理事 Waller 談 DeFi。',theme:'ink',width:1600,height:900,
  title:'Fed 理事嗆 DeFi：那個世界早就沒了',titleSize:54,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Fed 理事 Waller 在大西洋理事會受訪',40,false],
    ['加密貨幣一進入主流金融',40,false],
    ['信任就會重新出現',44,true],
    ['「DeFi 幣圈兄弟們，祝好運，',40,false],
    ['那個世界早就沒了。」',44,true],
  ],
  stats:[['說話的人','Waller','Fed 理事'],['場合','大西洋理事會','12/11'],['主張','需要信任','代幣化資產']]}),
});
