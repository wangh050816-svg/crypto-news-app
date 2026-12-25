// 查證：SoSoValue X 12/24（78.1 億）、The Block（64.5 億、2025 年 214 億）、Cointelegraph（Farside 12/23）
const card=require('./lib-textcard.js');
POST({caption:'比特幣 ETF 年度淨流出',theme:'ink',width:1600,height:900,
  title:'比特幣現貨 ETF，今年首度全年淨流出',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['上市以來第一次全年淨流出',42,true],
    ['各家統計都超過 60 億美元',38,false],
    ['2025 年還淨流入約 214 億美元',38,false],
    ['12/23 單日小幅淨流入',38,false],
  ],
  stats:[['今年淨流出','60 億+','美元，各家口徑不同'],['2025 年','+214 億','美元淨流入'],['12/23 單日','+1,980 萬','美元']]}),
});
