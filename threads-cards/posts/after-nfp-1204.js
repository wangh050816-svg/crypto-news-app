// 12/4 BLS 11 月非農（Morningstar、Reuters via TokenPost、MLQ、Bloomingbit）：-6,000（預期約 8～9.2 萬）；失業率 4.0%（前 4.1%）；時薪月增 0.2%（預期 0.3%）；10 月 16.5 萬下修至 14.4 萬，9～10 月合計下修 7.8 萬；10 年期 08:36 ET 約 5.026%（-4.6bp）；CoinGecko 21:51 BTC 52,273
const card=require('./lib-textcard.js');
POST({
  caption:'非農竟然倒退，失業率卻往下掉。',
  theme:'ink',width:1600,height:900,
  title:'非農竟然倒退，失業率卻往下掉',titleSize:58,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['11 月非農：減少 6,000 人',46,true],
    ['市場原本預期增加約 9 萬',36,false],
    ['10 月從 16.5 萬下修到 14.4 萬',32,false],
    ['失業率反而降到 4.0%',46,true],
    ['Fed 下週怎麼做，更難猜了',36,false],
  ],
  stats:[['新增就業','-6,000','預期約 +9 萬'],['失業率','4.0%','前值 4.1%'],['時薪月增','0.2%','預期 0.3%']]}),
});
