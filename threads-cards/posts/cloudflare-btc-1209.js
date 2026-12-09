// Decrypt、Yahoo Tech、TipRanks 12/8：Matthew Prince 稱破解比特幣可能不需要量子電腦，未附細節，被加社群備註；Samson Mow 回 "Can you shut up already?"；Prince 否認放空；FinanceFeeds、Digital Today：Gemini 評估從 Cloudflare 改用 Amazon CloudFront
const card=require('./lib-textcard.js');
POST({
  caption:'幣圈對 Cloudflare 執行長翻臉。',
  theme:'ink',width:1600,height:900,
  title:'幣圈對 Cloudflare 執行長翻臉',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Prince：破解比特幣可能不用量子電腦',40,false],
    ['沒附細節，貼文被加上社群備註',48,true],
    ['Samson Mow：你可以閉嘴了嗎？',40,false],
    ['Gemini 評估搬到亞馬遜',40,false],
    ['Prince 否認放空',40,true],
  ],
  stats:[['發文','Prince','Cloudflare 執行長'],['社群備註','有','質疑缺乏證據'],['Gemini','評估中','改用 CloudFront']]}),
});
