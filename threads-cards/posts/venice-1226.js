const card=require('./lib-textcard.js');
POST({caption:'Venice AI 估值 10 億美元',theme:'ink',width:1600,height:900,
  title:'比特幣老將的 AI 公司，估值 10 億美元',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Erik Voorhees 創辦的 Venice',42,true],
    ['7 月 Dragonfly 領投 6,500 萬美元',38,false],
    ['公司說註冊用戶已破 600 萬',38,false],
    ['投資人拿到股權和代幣',38,false],
    ['代幣沒有公司所有權',38,false],
  ],
  stats:[['估值','10 億','美元'],['註冊用戶','600 萬+','公司自報'],['11 月營收','1,500～1,700 萬','美元，公司估計']]}),
});
