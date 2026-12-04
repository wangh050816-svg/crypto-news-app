// CoinGecko 12/4 12:29：BTC 52,045（24h -11.9%）、ZEC 913（24h +17.4%）；Zakura 提 Zcash 抗量子升級 Bonsai，基於 SPHINCS 雜湊簽章，數週內推出（CoinDesk、CryptoPotato、CoinGape 12/3）
const card=require('./lib-textcard.js');
POST({
  caption:'比特幣大跌，ZEC 逆勢漲。',
  theme:'ink',width:1600,height:900,
  title:'比特幣大跌，ZEC 逆勢漲',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Zcash 丟出抗量子升級 Bonsai',42,false],
    ['開發者說：幾週內上線',44,true],
    ['用雜湊簽章，跟這次被挑戰的晶格無關',32,false],
    ['比特幣的方案',40,false],
    ['還沒有啟用時間表',44,true],
  ],
  stats:[['ZEC','約 +17%','24 小時，CoinGecko'],['比特幣','約 -12%','24 小時，CoinGecko'],['ZEC 價格','約 913','美元']]}),
});
