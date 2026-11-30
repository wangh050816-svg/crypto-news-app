// Bybit 技術長 Rockman Zhang：2025 年 2 月 14 億美元駭案完整檢討已完成但不公開，理由是細節可能幫助攻擊者；2025/3 曾承諾「很快」公布；FBI 將 Bybit 與幣安駭案歸於北韓 TraderTraitor（CoinDesk、Cryptonews、Crypto Briefing）
const card=require('./lib-textcard.js');
POST({
  caption:'報告寫完了，但你看不到。',
  theme:'ink',width:1600,height:900,
  title:'Bybit 被駭 14 億美元，完整報告決定不公開',titleSize:52,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['2025 年 2 月：被駭約 14 億美元',44,false],
    ['當時說會「很快」交代完整經過',32,false],
    ['現在：報告寫完了，不公開',44,true],
    ['理由：怕細節幫到下一個駭客',44,false],
    ['FBI 指向北韓駭客集團',32,false],
  ],
  stats:[['被駭金額','約 14 億美元','2025 年 2 月'],['完整報告','只留內部','技術長說法'],['公開時間','沒有時程','目前為止']]}),
});
