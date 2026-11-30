// 傳言：Anthropic 11/17 在 MIT Lattice Frontier 閉門研討會發表晶格密碼分析成果；Anthropic 未證實；21 位專家成立 CIRG（獨立，非 Anthropic 組織）；MIT 教授 Vaikuntanathan 稱部分傳言誇大、有些完全錯誤；無證據顯示現行加密被實際破解（Cointelegraph、CoinDesk）
const card=require('./lib-textcard.js');
POST({
  caption:'AI 破解加密？先看誰證實了。',
  theme:'ink',width:1600,height:900,
  title:'「AI 破解加密」的傳言，密碼學家出來滅火',titleSize:52,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['傳言：AI 在晶格密碼分析有突破',44,false],
    ['晶格是後量子加密的主流路線',32,false],
    ['Anthropic 沒有證實',44,true],
    ['專家：有些傳言根本是錯的',44,true],
    ['沒有證據顯示現行加密被攻破',32,false],
  ],
  stats:[['審查小組','21 位專家','獨立組織'],['公司回應','未證實','Anthropic'],['實際攻擊','沒有證據','目前為止']]}),
});
