const card=require('./lib-textcard.js');
POST({caption:'Bitdeer 挖多少賣多少',theme:'ink',width:1600,height:900,
  title:'Bitdeer 一週挖 231.6 枚，全部賣掉',titleSize:52,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['截至 12/25 的一週',42,true],
    ['產出 231.6 枚 BTC，同期賣出 231.6 枚',38,false],
    ['前一週挖到 257 枚，也全數賣出',38,false],
    ['自有持倉維持零枚，不含客戶存款',38,false],
  ],
  stats:[['本週產出','231.6','枚 BTC'],['本週賣出','231.6','枚 BTC'],['自有持倉','0','枚']]}),
});
