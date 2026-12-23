// 查證：Bitmax 12/21 公告（韓國經濟、DigitalToday、Financetoday 報導公告內容）、Cointelegraph 12/22：551.5 BTC 年底前換成 25,768,410 USDT，約 349.6 億韓元、約 2,600 萬美元，占 2025 年底總資產 32.62%；12/22 收 1,214 韓元 +29.98%
const card=require('./lib-textcard.js');
POST({caption:'Bitmax 賣光比特幣',theme:'ink',width:1600,height:900,
  title:'韓國最大比特幣金庫公司，要把 BTC 全賣光',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['551.5 枚 BTC，年底前全部換成 USDT',42,true],
    ['約 2,600 萬美元，占總資產約三分之一',38,false],
    ['理由：看不出比特幣短期反彈',38,false],
    ['不想再認更多帳面虧損',38,false],
    ['宣布隔天，股價漲停 30%',38,false],
  ],
  stats:[['要賣的 BTC','551.5 枚','全部持幣'],['換成 USDT','約 2,600 萬','美元'],['12/22 股價','+29.98%','漲停']]}),
});
