const card=require('./lib-textcard.js');
POST({caption:'北韓駭進幣安員工電腦',theme:'ink',width:1600,height:900,
  title:'幣安被偷之前，北韓已駭進 5 名員工電腦',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['《華爾街日報》調查北韓駭客伺服器資料',42,true],
    ['至少 5 名員工電腦遭入侵，含兩名高管',38,false],
    ['入侵時間可追溯到近一年前',38,false],
    ['幣安：當時已處理，未發現資金損失',38,false],
    ['沒有證據顯示和 10 月竊案有關',38,false],
  ],
  stats:[['遭入侵員工','至少 5 名','含兩名高管'],['FaceStealer 行動','逾 4 億','美元，FBI 統計'],['受害者','逾 1,400','名']]}),
});
