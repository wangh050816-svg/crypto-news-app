const card=require('./lib-textcard.js');
POST({caption:'麻州法官駁回 Kalshi 撤案',theme:'ink',width:1600,height:900,
  title:'麻州法官駁回 Kalshi 撤案',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[['8 項指控全部繼續審', 42, true], ['無照經營體育博弈', 38, false], ['誤導行銷', 38, false], ['州與 CFTC 管轄權之爭', 38, false]],
  stats:[['指控', '8 項', '全部保留'], ['提告', '2025', '麻州檢察長'], ['裁定', '駁回', '高等法院']]}),
});
