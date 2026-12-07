// 路透（經 CNBC、The Block、Yahoo 12/6）：NSA 考慮限制 AI 公司的密碼學研究，包括研究人員須有政府安全許可、限制商用 AI 找出演算法弱點、重大發現須讓 NSA 先看；Google、OpenAI、Anthropic 已應要求暫停相關研究；方案尚未定案
const card=require('./lib-textcard.js');
POST({
  caption:'AI 找到的密碼學弱點，國安局想先看。',
  theme:'ink',width:1600,height:900,
  title:'AI 找到的密碼學弱點，國安局想先看',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['路透：美國國安局考慮限制 AI 公司的密碼學研究',40,false],
    ['重大發現，要先交給國安局看',48,true],
    ['研究人員可能需要政府安全許可',40,false],
    ['Google、OpenAI、Anthropic 已先暫停相關研究',40,false],
    ['方案還沒定案',40,true],
  ],
  stats:[['暫停的公司','3 家','Google、OpenAI、Anthropic'],['國安局方案','考慮中','尚未定案'],['消息來源','路透','兩名知情人士']]}),
});
