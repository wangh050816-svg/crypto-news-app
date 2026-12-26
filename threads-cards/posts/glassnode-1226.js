const card=require('./lib-textcard.js');
POST({caption:'比特幣站上 5 萬',theme:'ink',width:1600,height:900,
  title:'比特幣站上 5 萬，Glassnode：底部未必確認',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['12/25 收 49,873，盤中高 50,681',42,true],
    ['兩週來首次站上 5 萬',38,false],
    ['過去 12 次突破，一半三個月內跌回',38,false],
    ['站上 51,000 要看能否守住',38,false],
  ],
  stats:[['12/25 收盤','49,873','美元（Coinbase）'],['盤中高點','50,681','美元'],['觀察價位','51,000','Glassnode']]}),
});
