const card=require('./lib-textcard.js');
POST({caption:"閃電網路錢包 Alby 遭駭，系統全關",theme:'ink',width:1600,height:900,
  title:"閃電網路錢包 Alby 遭駭，系統全關",titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["Alby：攻擊者進入部分系統", 42, true], ["託管版 Alby Hub 受影響", 38, false], ["用戶回報餘額被清空", 38, false], ["影響帳戶數尚未公布", 38, false]],
  stats:[["單一地址收到", "3.23 BTC", "Alex Thorn 追蹤"], ["轉帳筆數", "449 筆", "同一地址"], ["總損失", "未定", "官方未公布"]]}),
});