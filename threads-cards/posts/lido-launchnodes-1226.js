const card=require('./lib-textcard.js');
POST({caption:'Lido 營運商出事',theme:'ink',width:1600,height:900,
  title:'Lido 營運商 Launchnodes 撤出所有驗證者',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Launchnodes 發生資安事件',42,true],
    ['驗證者移轉給其他營運商，約 20 天',38,false],
    ['Lido：沒有金鑰外洩跡象',38,false],
    ['stETH 持有人不用動作',38,false],
  ],
  stats:[['受影響 ETH','約 18.5 萬','枚（鏈上估計）'],['已損失','約 48 ETH','罰款與少領獎勵'],['每天再增','約 19 ETH','驗證者停擺期間']]}),
});
