// BLS：11 月就業報告 12/4 08:30 ET（台灣 12/4 週五 21:30）；共識約 +9 萬（FactSet、Investing.com；各家 8～9 萬），失業率 4.1%；ADP 11 月 +7.6 萬低於預期 8 萬；10 月非農 +16.5 萬；10 年期美債 12/2 收約 5.08%；FOMC 決議 12/10 台灣 03:00（Kiplinger、Admiral Markets、AP）
const card=require('./lib-textcard.js');
POST({
  caption:'週五晚上 9 點半，非農。',
  theme:'ink',width:1600,height:900,
  title:'週五 21:30 非農：Fed 開會前最後一份大數據',titleSize:50,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['市場預期：新增約 9 萬人',44,true],
    ['各家預估在 8 萬到 9 萬之間',32,false],
    ['失業率預期：4.1%',44,false],
    ['前一份 ADP：7.6 萬，低於預期',44,false],
    ['10 年期美債殖利率已經站上 5%',32,false],
  ],
  stats:[['公布時間','12/4（五）21:30','台灣時間'],['10 月非農','16.5 萬','前值'],['Fed 決議','12/10 03:00','台灣時間']]}),
});
