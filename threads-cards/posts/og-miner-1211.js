// Decrypt、The Block 12/10：沉睡逾 15 年的錢包轉出約 568 BTC（約 2,700～2,800 萬美元）；2010/12～2011/8 挖礦收入；Kairos：看似轉入富達託管
const card=require('./lib-textcard.js');
POST({caption:'沉睡 15 年的錢包醒了。',theme:'ink',width:1600,height:900,
  title:'沉睡 15 年的礦工錢包醒了',titleSize:56,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['2010 到 2011 年挖到的比特幣',40,false],
    ['超過 15 年沒動過',40,false],
    ['一次轉出 568 枚',52,true],
    ['看起來轉進富達託管帳戶',40,false],
    ['老錢包最近一個接一個醒來',40,true],
  ],
  stats:[['轉出數量','568 枚','比特幣'],['現值','約 2,700 萬','美元'],['沉睡時間','15 年+','2011 年後沒動']]}),
});
