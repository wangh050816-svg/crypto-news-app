// 查證：Cointelegraph 12/24（引 Evernode 社群公告），單一來源
const card=require('./lib-textcard.js');
POST({caption:'Evernode 被駭',theme:'ink',width:1600,height:900,
  title:'Evernode 被駭，決定關閉後換新代幣重啟',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['伺服器私鑰被盜，2,044 個帳戶受害',42,true],
    ['4 小時內又被觸發 268 萬枚 EVR 發放',38,false],
    ['合約沒有暫停功能，修改要投票 5 天以上',38,false],
    ['呼籲停止買進 EVR',38,false],
  ],
  stats:[['受害帳戶','2,044','個'],['被轉走 EVR','約 21 萬','另有 59.2 萬 XAH'],['未授權發放','268 萬','枚 EVR，4 小時內']]}),
});
