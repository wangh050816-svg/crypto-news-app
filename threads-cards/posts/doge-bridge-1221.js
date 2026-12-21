// 查證：The Block 12/20、PANews、Crypto Times（引 Blockaid）：doge.gay 跨鏈橋，以太坊與 BNB Chain 各鑄約一個 septillion 無擔保 DOGE 代幣；賣 1.1 兆枚得約 290 萬美元（1,353.18 ETH 約 210 萬、1,846.66 BNB 約 83.5 萬），再贖回約 4,000 萬枚真 DOGE（約 200 萬）；合計約 490 萬；鑄造請求帶有效簽名；狗狗幣主網不受影響
const card=require('./lib-textcard.js');
POST({caption:'doge.gay 跨鏈橋被駭',theme:'ink',width:1600,height:900,
  title:'鑄出天量假 DOGE，攻擊者帶走約 490 萬美元',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['第三方跨鏈橋 doge.gay 被駭',44,true],
    ['以太坊、BNB Chain 各鑄出約一個 septillion',40,false],
    ['鑄造請求都帶著有效簽名',40,false],
    ['賣掉 1.1 兆枚，再贖回真 DOGE',48,true],
    ['狗狗幣主網不受影響',36,false],
  ],
  stats:[['賣出所得','約 290 萬美元','換成 ETH、BNB'],['贖回真 DOGE','約 4,000 萬枚','約 200 萬美元'],['合計','約 490 萬美元','The Block 估算']]}),
});
