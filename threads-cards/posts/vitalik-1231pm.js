const card=require('./lib-textcard.js');
POST({caption:'以太坊抗量子升級，Lido 直說「糟透了」',theme:'ink',width:1600,height:900,
  title:'以太坊抗量子升級，Lido 直說「糟透了」',titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[['EIP-8141 新版', 42, true], ['一筆交易同時用新舊金鑰簽名', 38, false], ['換成抗量子錢包，地址不變', 38, false], ['驗證者先升級', 38, false]],
  stats:[['新簽名', 'leanSPHINCS', '取代 ECDSA'], ['Lido 擔心', '最少一週', '登記新金鑰的時間'], ['錢包升級', '第一季末', '到第二季初']]}),
});
