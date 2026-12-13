// 動區、Business Insider、Benzinga、The Register 12/11～12/13：超過 200 位密碼學家（網站名單 227 人）聯名，要 Anthropic、OpenAI 在防護下開放前沿模型給密碼學研究；連署含圖靈獎得主 Hellman、AES 設計者 Rijmen 與 Daemen；兩家尚未正式回應
const card=require('./lib-textcard.js');
POST({caption:'200 多位密碼學家聯名，要 AI 公司開放模型。',theme:'ink',width:1600,height:900,
  title:'200 多位密碼學家，聯名找 AI 公司要模型',titleSize:52,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Anthropic、OpenAI 限制用 AI 研究破解密碼',40,false],
    ['超過 200 位密碼學家發公開信反對',40,false],
    ['攻擊方能用別的模型，限制只拖慢防守方',42,true],
    ['連署者有圖靈獎得主和 AES 設計者',40,false],
    ['兩家公司還沒正式回應',40,true],
  ],
  stats:[['連署人數','超過 200 位','密碼學家'],['他們要的','開放模型','在嚴格防護下'],['公司回應','尚未','正式回覆']]}),
});
