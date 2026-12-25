// 查證：動區 12/25（OKX 1 分鐘線）；Coinbase 1 小時線高 50,184.51
const card=require('./lib-textcard.js');
POST({caption:'期權結算後',theme:'ink',width:1600,height:900,
  title:'百億期權結算後，比特幣站回 5 萬',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Deribit 季度期權 16:00 結算',42,true],
    ['15:51 衝到 50,289.7 後跌回',38,false],
    ['16:18 低點 49,595.7',38,false],
    ['16:50 重新站上 5 萬',38,false],
  ],
  stats:[['結算前高點','50,289.7','美元（OKX）'],['結算後低點','49,595.7','美元（OKX）'],['站回 5 萬','16:50','台灣時間']]}),
});
