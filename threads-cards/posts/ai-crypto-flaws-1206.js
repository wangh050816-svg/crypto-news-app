// The Hacker News、Engadget、The Decoder、The Block 12/5：OpenAI 與 Anthropic 確認各自在測試未發布模型時發現網路加密的數學弱點；弱點早於 AI；NIST 後量子標準不受影響；非立即威脅；未公布受影響演算法；兩家把自家後量子遷移提前到 2027 上半年；國安局 12/2 通知即以此為依據
const card=require('./lib-textcard.js');
POST({
  caption:'國安局那份通知的源頭，終於說出來了。',
  theme:'ink',width:1600,height:900,
  title:'國安局那份通知的源頭，終於公開了',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['OpenAI、Anthropic 各自證實',40,false],
    ['測試未發布模型時，發現網路加密的弱點',48,true],
    ['沒說是哪個演算法，方法也不公開',40,false],
    ['後量子標準不受影響，眼前沒有立即威脅',40,false],
    ['兩家都把自己的升級提前到 2027 上半年',40,true],
  ],
  stats:[['受影響演算法','未公布','兩家都不說'],['後量子標準','不受影響','NIST 標準'],['自家遷移','2027 上半年','提前完成']]}),
});
