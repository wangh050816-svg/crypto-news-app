// 查證：Coinbase 日線；Cointelegraph 12/24；Admiral Markets、TheStreet（最大痛點 6 萬）；Deribit 結算 08:00 UTC
const card=require('./lib-textcard.js');
POST({caption:'比特幣衝近 5 萬',theme:'ink',width:1600,height:900,
  title:'比特幣聖誕夜衝近 5 萬，今天 16:00 結算',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Deribit 12/25 季度期權到期',42,true],
    ['12/24 收 49,181 美元，單日漲約 4.6%',38,false],
    ['最大痛點約 6 萬美元，多數買權歸零',38,false],
    ['美中延長休戰帶動風險資產',38,false],
  ],
  stats:[['12/24 收盤','49,181','美元'],['期權結算','16:00','台灣時間 12/25'],['到期規模','近百億','美元']]}),
});
