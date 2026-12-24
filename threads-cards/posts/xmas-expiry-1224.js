// 查證：CoinDesk 12/23（約 106 億美元、避險到 3.5 萬）、Economic Times（Deribit 約 100 億、3.5 萬賣權 7,452 BTC）、Castle Labs（12/25 08:00 UTC 結算）；Coinbase 12/23 收 47,002.85
const card=require('./lib-textcard.js');
POST({caption:'聖誕期權到期',theme:'ink',width:1600,height:900,
  title:'100 億美元比特幣期權，聖誕節結算',titleSize:52,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Deribit 12/25 季度到期',42,true],
    ['台灣時間 12/25（週五）16:00 結算',38,false],
    ['交易員仍持有跌到 3.5 萬的避險部位',38,false],
    ['聖誕假期，美股休市、流動性薄',38,false],
  ],
  stats:[['Deribit 到期規模','約 100 億','美元'],['最大持倉之一','35,000','美元賣權'],['12/23 收盤','47,003','美元']]}),
});
