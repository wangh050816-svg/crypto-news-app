// The Block、CryptoSlate、PrimeXBT、Wisevoter 12/12：美國現貨比特幣 ETF 週淨流入約 5.71 億（Farside 571.3M），結束連 6 週淨流出；FBTC +606.1M、IBIT +42.2M、GBTC -46.5M；其餘 11 檔合計 -35M
const card=require('./lib-barcard.js');
POST({caption:'比特幣 ETF 結束連 6 週流出。',theme:'ink',width:1600,height:900,
  title:'連 6 週流出後，ETF 錢回來了，但靠的是一家',titleSize:52,titleY:100,footer:['',''],
  draw:card({bars:[['富達 FBTC',606.1,'+6.06 億',true],['12 檔合計',571.3,'+5.71 億',false],['貝萊德 IBIT',42.2,'+0.42 億',false]],range:[0,800],ticks:[0,200,400,600,800],fmt:v=>(v/100).toFixed(1).replace('.0','')+' 億',
  stats:[['本週淨流入','約 5.71 億','美元'],['灰度 GBTC','約 -0.47 億','本週淨流出'],['富達以外 11 檔','約 -0.35 億','合計淨流出']]}),
});
