// 查證：Coinbase 日線；CoinDesk 12/25
const card=require('./lib-textcard.js');
POST({caption:'ZEC 走勢',theme:'ink',width:1600,height:900,
  title:'ZEC 站上 800 美元，一週漲約 25%',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['12/24 收 807.9 美元',42,true],
    ['今天盤中約 820 美元',38,false],
    ['Anthropic 研究稱 Zcash 密碼學最精密',38,false],
    ['主流幣裡漲幅領先',38,false],
  ],
  stats:[['12/24 收盤','807.9','美元'],['12/23 收盤','712','美元'],['單日漲幅','+13%','12/24']]}),
});
