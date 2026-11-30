// 越南社群出現 Claude API 額度七折轉賣（1,000 美元額度賣 700）、出租 Mac mini 讓海外客戶遠端用 Claude Code；Anthropic 條款禁止轉讓與未授權轉售，有賣家稱帳號被永久封鎖（動區動趨、unwire.pro）
const card=require('./lib-textcard.js');
POST({
  caption:'AI 額度也有二手市場。',
  theme:'ink',width:1600,height:900,
  title:'越南新副業：Claude 額度打七折轉賣',titleSize:54,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['1,000 美元額度，賣 700 美元',44,true],
    ['用的是賣家的帳號和 API 金鑰',32,false],
    ['另一種：出租 Mac mini',44,false],
    ['讓海外客戶遠端用 Claude Code',32,false],
    ['條款禁止轉賣，已有帳號被封',44,false],
  ],
  stats:[['折扣','七折','1,000 賣 700'],['條款','禁止轉賣','Anthropic'],['風險','帳號被封','賣家自述']]}),
});
