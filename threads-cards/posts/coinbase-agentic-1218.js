// The Block 12/17：Armstrong 於 X 宣布 Coinbase is an agentic finance company；6 月推 Coinbase for Agents，可查餘額、看市場、下單、小額付款；AgentKit 2024、x402 2025。Crypto Briefing、TokenPost 同報
const card=require('./lib-textcard.js');
POST({caption:'Coinbase 押注 AI 代理。',theme:'ink',width:1600,height:900,
  title:'Brian Armstrong：Coinbase 現在是代理金融公司',titleSize:52,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['讓 AI 代理直接用 Coinbase 帳戶',44,true],
    ['查餘額、看行情、下單、付小額款',40,false],
    ['代理也能自己開戶',40,false],
    ['別人擋 AI 代理，Coinbase 反著做',48,true],
    ['從加密交易所，走到萬物交易所，再到 AI',36,false],
  ],
  stats:[['AgentKit','2024','錢包工具'],['x402','2025','機器付款協定'],['Coinbase for Agents','2026 年 6 月','連結 AI']]}),
});
