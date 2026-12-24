// 查證：動區 12/24，單一來源
const card=require('./lib-textcard.js');
POST({caption:'Sberbank 開放買幣',theme:'ink',width:1600,height:900,
  title:'俄羅斯最大銀行開放盧布買比特幣',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Sberbank 網銀 App 直接買賣 BTC、ETH',42,true],
    ['第一次交易前要通過風險測驗',38,false],
    ['幣只能放銀行錢包或賣回盧布',38,false],
    ['2027 年初計畫加入 USDT',38,false],
  ],
  stats:[['首批幣種','BTC、ETH','用盧布買賣'],['年度上限','30 萬','盧布，約 3,600 美元'],['錢包申請','4 萬+','份，至 12/24']]}),
});
