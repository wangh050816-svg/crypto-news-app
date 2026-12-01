// 11/28 區塊 977,920：7,500 BTC 從幣安 SAFU 地址移出，SAFU 比特幣歸零；改放 5 億 USDC；幣安稱為內部調撥、非賣出，符合監管要求；目標約 10 億美元；10 月曾動用約一半 SAFU 賠付駭案（Yahoo Finance/CoinDesk、Bloomingbit、Cryptonews）
const card=require('./lib-barcard.js');
POST({
  caption:'保險基金裡一顆比特幣都沒了。',
  theme:'ink',width:1600,height:900,
  title:'幣安保險基金的比特幣歸零，換成 5 億美元 USDC',titleSize:50,titleY:100,
  footer:['',''],
  draw:card({
    bars:[['目標規模',10,'約 10 億美元',false],['現在',5,'5 億美元 USDC',true]],
    range:[0,12],ticks:[0,2,4,6,8,10,12],fmt:v=>v+' 億',
    stats:[['SAFU 比特幣','0 BTC','最後 7,500 顆移出'],['幣安說法','沒有賣出','轉回自家金庫'],['原因','監管要求','未說明哪個監管']],
  }),
});
