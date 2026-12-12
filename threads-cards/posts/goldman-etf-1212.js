// The Block、Cointelegraph、動區 12/11：高盛撤回 Bitcoin Premium Income ETF 註冊，4 月申請、未售出任何股份；剛完成收購 NEOS（已有比特幣收益 ETF）
const card=require('./lib-textcard.js');
POST({caption:'高盛撤回比特幣收益 ETF。',theme:'ink',width:1600,height:900,
  title:'高盛撤回比特幣 ETF，因為直接買了一家',titleSize:52,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['高盛 4 月申請的比特幣收益 ETF',40,false],
    ['延後上市好幾次之後',40,false],
    ['正式向 SEC 撤回',48,true],
    ['剛完成收購 NEOS',40,false],
    ['對方手上已經有比特幣收益 ETF',40,true],
  ],
  stats:[['申請時間','4 月','2026 年'],['賣出股份','0','未發行'],['替代方案','收購','NEOS']]}),
});
