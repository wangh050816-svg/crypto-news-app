const card=require('./lib-textcard.js');
POST({caption:'XRP 託管銷毀提案',theme:'ink',width:1600,height:900,
  title:'有人提案，燒掉 Ripple 託管的 XRP',titleSize:52,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['EscrowBurn 修正案，12/24 提出',42,true],
    ['託管到期的 XRP 直接銷毀',38,false],
    ['不再釋放給 Ripple',38,false],
    ['David Schwartz：驗證節點逼不了 Ripple',38,false],
  ],
  stats:[['託管中','300 多億','枚 XRP'],['啟用門檻','80%','受信任驗證節點'],['持續支持','2 週','連續']]}),
});
