// Cointelegraph、FinScans、Coinotag 12/3：NSA 呼籲國安系統立即採用抗量子密碼後，BTC 一度跌至約 55,768（Bitstamp）；爆倉 5.8 億（4 小時）～8.09 億美元（24 小時）各家不一；CoinGecko 12/3 17:45 約 54,083（24h -9.3%）；BTC/ETH 用橢圓曲線簽章，Anthropic 研究為晶格密碼（CoinDesk、Decrypt 12/1）
const card=require('./lib-textcard.js');
POST({
  caption:'國安局一份通知，比特幣跌破 5.6 萬。',
  theme:'ink',width:1600,height:900,
  title:'國安局一份通知，比特幣跌破 5.6 萬',titleSize:54,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['NSA：國安系統加快換抗量子加密',44,false],
    ['比特幣一度跌到約 55,768 美元',44,true],
    ['一天爆倉 5.8 億到 8 億美元',32,false],
    ['但通知針對的是政府系統',44,false],
    ['AI 研究攻的是晶格，比特幣用橢圓曲線',32,false],
  ],
  stats:[['現在價格','約 54,000','美元，24h -9%'],['盤中低點','約 55,768','Bitstamp'],['爆倉','5.8～8 億','美元，各家不一']]}),
});
