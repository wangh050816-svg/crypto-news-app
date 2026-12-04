// CoinDesk 12/3：4 個沉睡近 17 年的錢包各轉 50 BTC 到 SegWit 地址；Cointelegraph 12/3 引 Whale Alert：16 個地址各 50 BTC，共 800 BTC
const card=require('./lib-textcard.js');
POST({
  caption:'沉睡 17 年的比特幣，挑這兩天醒來。',
  theme:'ink',width:1600,height:900,
  title:'沉睡 17 年的比特幣，挑這兩天醒來',titleSize:54,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['國安局呼籲改用抗量子加密後',40,false],
    ['多個早期挖礦錢包，各把 50 顆比特幣搬家',40,true],
    ['從最早期的地址，轉到新格式地址',32,false],
    ['看起來像換鎖',48,true],
    ['暫時看不出要賣',36,false],
  ],
  stats:[['每個錢包','50 顆','早期挖礦獎勵'],['沉睡','近 17 年','比特幣最早期'],['錢包數','4～16 個','各家統計不一']]}),
});
