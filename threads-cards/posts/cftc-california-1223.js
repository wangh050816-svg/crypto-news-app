// 查證：CFTC 新聞稿 9339-26（12/22）：週一起訴加州，阻止禁止 Kalshi 事件合約，加州是第 13 個被告的州；The Block 12/22：Bonta 約 3 週前告 Kalshi，每次違規罰 2,500 美元
const card=require('./lib-textcard.js');
POST({caption:'CFTC 告加州',theme:'ink',width:1600,height:900,
  title:'CFTC 反告加州，第 13 個州',titleSize:52,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['CFTC 起訴加州，擋下禁止 Kalshi 的行動',42,true],
    ['12 月初：加州檢察長 Bonta 告 Kalshi',38,false],
    ['指控運動事件合約是非法博弈',38,false],
    ['每次違規最高罰 2,500 美元',38,false],
    ['Selig：州法不能推翻聯邦市場規則',38,false],
  ],
  stats:[['被 CFTC 告的州','第 13 個','加州'],['加州求償','2,500 美元','每次違規'],['被告','加州與 Bonta','另含博弈委員會']]}),
});
