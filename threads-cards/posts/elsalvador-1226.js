const card=require('./lib-textcard.js');
POST({caption:'薩爾瓦多持續增持比特幣',theme:'ink',width:1600,height:900,
  title:'薩爾瓦多 30 天又買了 31 枚比特幣',titleSize:52,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['12/26 上午再增持 1 枚',42,true],
    ['過去 30 天累計 31 枚',38,false],
    ['大致維持每天 1 枚的節奏',38,false],
    ['資料來自鏈上分析帳號 Onchain Lens',38,false],
  ],
  stats:[['30 天增持','31','枚 BTC'],['總持倉','約 7,876','枚 BTC'],['單日增持','1','枚']]}),
});
