// 查證：Decrypt 12/21、CoinDesk 12/21：Armstrong 12/20 在 X 發文 most crypto tokens were noise and speculation. That phase is over；CoinDesk 引 CoinGecko：2025 年 1,160 萬個代幣失敗
const card=require('./lib-textcard.js');
POST({caption:'Armstrong 談代幣',theme:'ink',width:1600,height:900,
  title:'Coinbase 老闆：多數代幣只是投機',titleSize:52,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['「多數加密代幣只是噪音和投機」',44,true],
    ['「這個階段已經結束」',40,false],
    ['他點名有用的：比特幣、數位美元',40,false],
    ['24 小時代幣化股票、DeFi 借貸',40,false],
    ['Armstrong 12/20 在 X 發文',36,false],
  ],
  stats:[['2025 年失敗代幣','1,160 萬個','一年之內'],['OKX 徐明星','有交易所在炒代幣','也在 X 發文'],['Coinbase 自己','仍上架大量代幣','被市場質疑']]}),
});
