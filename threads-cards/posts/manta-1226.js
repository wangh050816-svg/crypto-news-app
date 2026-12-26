const card=require('./lib-textcard.js');
POST({caption:'Manta Pacific 停止出塊',theme:'ink',width:1600,height:900,
  title:'Manta Pacific 一度停止出塊',titleSize:52,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['原因：區塊建構異常，團隊調查中',42,true],
    ['目前沒有跡象顯示用戶資金遭攻擊',38,false],
    ['Bithumb 暫停 MANTA 充提，交易照常',38,false],
    ['官方尚未宣布完全恢復',38,false],
  ],
  stats:[['發生日','12/26','台灣時間'],['Bithumb','暫停充提','交易照常'],['用戶資金','未見攻擊','官方初步檢查']]}),
});
