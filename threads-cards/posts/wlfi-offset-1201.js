// World Liberty 在 Dolomite 同時是存款人與借款人，以 USD1 存款抵銷約 1.12 億美元債務，代幣沒有離開池子；池子一度剩不到 2 枚 USD1，其他存款人無法提領；Bitquery 估剩餘債務約 1,730 萬美元（CoinDesk、FinanceFeeds、TokenPost）
const card=require('./lib-textcard.js');
POST({
  caption:'債少了，但池子裡沒有錢。',
  theme:'ink',width:1600,height:900,
  title:'World Liberty 兩天「還」了 1.12 億美元債，現金一毛沒動',titleSize:48,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['它在同一個池子既存錢、又借錢',44,false],
    ['直接拿存款抵掉借款',32,false],
    ['兩天抵掉約 1.12 億美元',44,true],
    ['池子一度剩不到 2 枚 USD1',44,true],
    ['其他存款人還是領不出來',32,false],
  ],
  stats:[['抵銷債務','約 1.12 億','美元，兩天內'],['池子餘額','不到 2 枚','USD1，一度'],['剩餘債務','約 1,730 萬','Bitquery 估計']]}),
});
