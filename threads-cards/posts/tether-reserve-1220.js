// CoinDesk 12/19（tether-says-it-can-put-more-money-behind-usdt-after-risky-bitcoin-gold-bets-revive-scrutiny）、動區轉述 CoinDesk 測算：持倉不變則比特幣與黃金跌價可抹去逾 60 億美元超額儲備；Tether 稱截至 12/19 超額儲備仍逾 60 億美元，另有近 200 億美元獨立投資組合。BDO Q3 鑑證：資產 1,915 億、負債 1,835 億、緩衝近 80 億。Coinbase BTC 9/30 收 83,556，12/20 約 46,862（-44%）。CoinGecko USDT 市值約 1,701 億
const card=require('./lib-textcard.js');
POST({caption:'Tether 的緩衝被吃掉多少。',theme:'ink',width:1600,height:900,
  title:'比特幣和黃金跌價，Tether 出面說還撐得住 USDT',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['USDT 儲備裡有比特幣和黃金',44,true],
    ['比特幣從 9 月底跌了四成多',40,false],
    ['CoinDesk 估算，緩衝可能被吃掉 60 億以上',40,false],
    ['Tether：超額儲備仍超過 60 億美元',48,true],
    ['必要時可動用近 200 億美元投資組合',36,false],
  ],
  stats:[['9 月底緩衝','近 80 億美元','Q3 鑑證'],['Tether 現稱','逾 60 億美元','超額儲備'],['USDT 市值','約 1,700 億','CoinGecko']]}),
});
