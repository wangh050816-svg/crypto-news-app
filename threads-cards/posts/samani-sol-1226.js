const card=require('./lib-textcard.js');
POST({caption:'Samani 搬 SOL',theme:'ink',width:1600,height:900,
  title:'跟 Hayes 打賭的 Samani，還在搬 SOL',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Kyle Samani 對賭 Arthur Hayes',42,true],
    ['賭 HYPE 和 SOL 誰漲得好',38,false],
    ['12/25 解除質押約 22 萬枚 SOL',38,false],
    ['當天轉 10 萬枚到 FalconX',38,false],
  ],
  stats:[['解除質押','約 22 萬','枚 SOL'],['轉入 FalconX','10 萬','枚 SOL，12/25'],['賭注','10 萬','美元慈善捐款']]}),
});
