// Decrypt、The Block、Cointelegraph 12/16：清華 Kaiyi Zhang 用 OpenAI Codex（GPT-6.3 Astra）提出經典 ECDLP 次指數演算法；本人稱 10 小時想出新演算法、OpenAI 週二封其帳號；Decrypt 估算約比現有方法貴 800 萬倍；Wei Dai：not yet a practical break；Corallo：theoretical chink
const card=require('./lib-textcard.js');
POST({caption:'AI 找上比特幣密碼學。',theme:'ink',width:1600,height:900,
  title:'用 AI 攻擊比特幣密碼學，清華研究員交出新演算法',titleSize:48,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['用 OpenAI 最新模型寫演算法、證明和論文',36,false],
    ['不用量子電腦，攻擊橢圓曲線',48,true],
    ['他說：十小時就想出新方法',40,false],
    ['OpenAI 一度封了他的帳號',40,false],
    ['密碼學家：還不能實際破解',44,true],
  ],
  stats:[['想出新方法','10 小時','研究員本人說法'],['運算成本','約 800 萬倍','比現有攻擊方法'],['核心開發者','理論上的裂縫','Matt Corallo']]}),
});
