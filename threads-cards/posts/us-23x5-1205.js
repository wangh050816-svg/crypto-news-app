// Nasdaq 23/5 Trading Hub、SEC 文件 SR-Nasdaq-2025-109、The News、ByteWire：美東 12/6（日）21:00 起，Nasdaq 夜盤 21:00～03:55 ET、NYSE Arca 至 04:00；每天 20:00 暫停一小時；夜盤只收限價單；以 SIP 就緒為前提
const card=require('./lib-textcard.js');
POST({
  caption:'下週一起，美股幾乎不睡覺。',
  theme:'ink',width:1600,height:900,
  title:'下週一起，美股幾乎不睡覺',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['台灣時間週一早上 10 點，夜盤開張',40,false],
    ['Nasdaq 夜盤開到台灣下午 4 點 55 分',48,true],
    ['一天只停一小時',40,false],
    ['夜盤只能掛限價單',40,false],
    ['美股和幣圈的時差，越來越小',40,true],
  ],
  stats:[['首日','12/7（一）','台灣時間 10:00'],['交易時間','每週 5 天','每天約 23 小時'],['前提','SIP 就緒','報價系統準備好']]}),
});
