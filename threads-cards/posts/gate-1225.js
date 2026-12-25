// 查證：動區 12/25（引 Gate 官方公告）
const card=require('./lib-textcard.js');
POST({caption:'Gate 儲備證明',theme:'ink',width:1600,height:900,
  title:'Gate 儲備證明：整體覆蓋率 114%',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['快照日 12/22，12/25 公告',42,true],
    ['BTC 儲備 29,572 枚，儲備率 116.03%',38,false],
    ['ETH 儲備率 117.29%',38,false],
    ['四種穩定幣綜合儲備率 109.61%',38,false],
  ],
  stats:[['整體覆蓋率','114%','12/22 快照'],['BTC 儲備率','116.03%','29,572 枚'],['涵蓋幣種','499','種']]}),
});
