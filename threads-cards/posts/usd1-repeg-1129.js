// CoinGecko 11/29 08:31：USD1 0.9978（24h -0.22%），WLFI 0.01616（24h -53.8%）；11/28 USD1 在幣安一度約 0.94（TokenPost、CoinDesk）；孫宇晨指控詐欺、呼籲下架（Cointelegraph、Coingape）
const card=require('./lib-textcard.js');
POST({
  caption:'穩定幣回來了，治理幣沒有。',
  theme:'ink',width:1600,height:900,
  title:'USD1 回到 0.998，WLFI 還在跌一半的位置',titleSize:52,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['昨天：USD1 一度跌到約 0.94',44,false],
    ['WLFI 一天跌掉一半',32,false],
    ['今天：USD1 回到 0.998',44,true],
    ['WLFI 還在 0.016 附近',44,false],
    ['穩定幣回穩，代幣沒回來',32,false],
  ],
  stats:[['USD1','0.998 美元','11/29 早上'],['WLFI','-53.8%','24 小時'],['孫宇晨','指控詐欺','他個人的說法']]}),
});
