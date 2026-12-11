// 動區（引彭博）、TokenPost、mlq.ai（引 Bloomberg）：軟銀 5 年期 CDS 12/5 約 585 基點，2009/8 以來最高；OpenAI 疑慮
const card=require('./lib-textcard.js');
POST({caption:'軟銀違約保險費創 2009 年來新高。',theme:'ink',width:1600,height:900,
  title:'軟銀的違約保險費，漲到 17 年新高',titleSize:56,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['5 年期信用違約交換利差',40,false],
    ['12 月 5 日升到約 585 個基點',48,true],
    ['2009 年 8 月以來最高',40,false],
    ['市場擔心押在 OpenAI 的大筆借款',40,false],
    ['利差反映風險定價，軟銀沒有違約',36,false],
  ],
  stats:[['CDS 利差','約 585','基點'],['保 1,000 萬美元債務','約 58.5 萬','美元／年'],['上次這麼高','2009','年 8 月']]}),
});
