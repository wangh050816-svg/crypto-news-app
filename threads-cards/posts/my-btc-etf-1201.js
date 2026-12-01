// The Edge（引述馬來西亞證監會公開說明書）：Halogen Shariah Bitcoin ETF 預定 12/2 在馬來西亞交易所主板掛牌，為當地首檔數位資產 ETF；至少 95% 淨值投資現貨比特幣；追蹤 FTSE Bitcoin Index；伊斯蘭教法顧問 Amanie Advisors（CoinDesk）
const card=require('./lib-textcard.js');
POST({
  caption:'伊斯蘭教法認證的比特幣 ETF。',
  theme:'ink',width:1600,height:900,
  title:'馬來西亞首檔比特幣 ETF，預定明天掛牌',titleSize:52,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['馬來西亞第一檔數位資產 ETF',44,true],
    ['預定 12/2 在馬來西亞交易所掛牌',32,false],
    ['至少 95% 資產買現貨比特幣',44,false],
    ['有伊斯蘭教法顧問把關',44,false],
    ['散戶用股票帳戶就能買',32,false],
  ],
  stats:[['掛牌日','12/2','預定'],['現貨比特幣','至少 95%','淨值比例'],['認證','伊斯蘭教法','符合教法規範']]}),
});
