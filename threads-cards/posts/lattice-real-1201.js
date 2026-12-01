// CoinDesk、Decrypt 11/30：Anthropic 以 Claude 得出晶格密碼分析新結果；Kobeissi 稱「非常重要」；Aaronson：不會對現行系統造成立即危險；BTC/ETH 用橢圓曲線簽章；Bitcoin Core 貢獻者 Rob Hamilton：對比特幣影響為零；審查小組：遠不足以攻破現行 NIST 標準
const card=require('./lib-textcard.js');
POST({
  caption:'傳言是真的，但比特幣沒事。',
  theme:'ink',width:1600,height:900,
  title:'AI 找到攻擊加密的新方法，比特幣為什麼沒事',titleSize:50,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['研究是真的：晶格密碼分析新結果',44,true],
    ['密碼學家：非常重要',32,false],
    ['比特幣、以太坊用的是橢圓曲線',44,false],
    ['和晶格無關，這次打不到',44,false],
    ['審查小組：離攻破現行標準還很遠',32,false],
  ],
  stats:[['研究結果','屬實','多位專家看過'],['比特幣影響','零','Core 貢獻者說法'],['現行系統','沒有立即危險','Aaronson']]}),
});
