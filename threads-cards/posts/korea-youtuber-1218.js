// JTBC 12/17 獨家：「참교육」YouTuber 崔勝正涉 40 億韓元幣圈詐騙再被移送；graynews 12/18：80 億報案受害、4 年未羈押、月 2,000 萬韓元高級住宅；動區 12/18 整理
const card=require('./lib-textcard.js');
POST({caption:'抓騙子的人被移送。',theme:'ink',width:1600,height:900,
  title:'南韓抓騙子 YouTuber，自己涉幣圈詐騙被移送',titleSize:52,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['靠上門「教訓」幣圈騙子走紅',44,true],
    ['崔勝正涉嫌主導約 40 億韓元虛擬貨幣詐騙',40,false],
    ['查了 4 年，一直沒被羈押',40,false],
    ['住每月 2,000 萬韓元的高級住宅',48,true],
    ['本人否認，目前只到移送，還沒起訴',36,false],
  ],
  stats:[['涉嫌詐騙','40 億韓元','警方移送'],['報案受害','80 億韓元','至少'],['偵辦時間','4 年','未羈押']]}),
});
