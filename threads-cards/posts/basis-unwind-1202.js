// CoinDesk（引述 Unfolded）：避險基金 CME 比特幣淨空單較紀錄高點減少 96%；Crypto Briefing：11/24 淨空單 1,084 口，2023 年 1 月以來最低，年化基差約 4.8%，僅略高於美債殖利率；Sygnum：基差交易平倉是 11 月 ETF 創紀錄流出 62 億美元的原因之一（Cointelegraph 也報 62 億）
const card=require('./lib-textcard.js');
POST({
  caption:'空單變少，不一定是好消息。',
  theme:'ink',width:1600,height:900,
  title:'避險基金把比特幣空單幾乎平光了',titleSize:54,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['CME 淨空單：2023 年初以來最低',44,true],
    ['較紀錄高點減少九成以上',32,false],
    ['原因：基差只剩約 4.8%',44,false],
    ['跟美債殖利率差不多，套利不划算',44,false],
    ['這些空單原本是套利的避險部位',32,false],
  ],
  stats:[['年化基差','約 4.8%','接近美債殖利率'],['11 月 ETF 流出','62 億美元','創紀錄'],['空單性質','套利避險','非看空押注']]}),
});
