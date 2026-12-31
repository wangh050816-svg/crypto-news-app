const card=require('./lib-textcard.js');
POST({caption:'川普簽署 DEATH BETS 法案',theme:'ink',width:1600,height:900,
  title:'川普簽署 DEATH BETS 法案',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[['禁押戰爭、暗殺、死亡', 42, true], ['CFTC 註冊平台適用', 38, false], ['參眾兩院無異議通過', 38, false], ['境外 Polymarket 管不到', 38, false]],
  stats:[['適用範圍', 'CFTC', '註冊平台'], ['國會表決', '無異議', '參眾兩院'], ['古巴押中帳戶', '4.5 萬+', '美元，境外站']]}),
});
