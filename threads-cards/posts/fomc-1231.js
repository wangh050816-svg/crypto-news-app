const card=require('./lib-textcard.js');
POST({caption:'FOMC 紀要：幾乎所有人要再升息',theme:'ink',width:1600,height:900,
  title:'FOMC 紀要：幾乎所有人要再升息',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[['12 比 0 升 1 碼', 42, true], ['利率 4%～4.25%', 38, false], ['通膨進展停滯', 38, false], ['兩位認為可升 2 碼', 38, false]],
  stats:[['利率區間', '4～4.25%', '12/9 決議'], ['11 月 PCE', '3.8%', '年增'], ['下次會議', '1/26～27', '2027']]}),
});
