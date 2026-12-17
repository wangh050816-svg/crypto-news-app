// Murad X 12/16：SPX6900 will be bigger than Peak DOGE, Peak SHIB and Peak GME combined；CoinGecko 12/17：價格約 0.2358、市值約 2.19 億、ATH 2.27（2025/7/28）、-89.6%；動區：三高點合計約 1,758 億，約 800 倍；CryptoSlate（動區引）TOKEN2049 10/7 承認 8,100 萬美元帳面獲利回吐；打算再抱六到八年
const card=require('./lib-textcard.js');
POST({caption:'Murad 又喊了。',theme:'ink',width:1600,height:900,
  title:'迷因幣喊單王 Murad：SPX6900 會比狗狗幣更大',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['他說：會比狗狗幣、柴犬幣、GME 的高點',36,false],
    ['加起來還大',48,true],
    ['三個高點合計約 1,758 億美元',40,false],
    ['SPX6900 現在市值約 2.2 億美元',40,false],
    ['還要再漲約 800 倍',44,true],
  ],
  stats:[['SPX6900','約 0.236 美元','比高點跌約九成'],['帳面回吐','8,100 萬美元','10 月台上親口承認'],['他的計畫','再抱六到八年','最快 2032 年見分曉']]}),
});
