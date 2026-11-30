// WSJ（經 Cointelegraph/TradingView、Seeking Alpha、Benzinga 轉述）：SpaceX 與 Tesla 全股票合併最快年底達成協議；10 月起正式談判，兩家董事會已成立特別委員會；卡關在換股比例；報導稱 Tesla 股東可能要求 20% 以上溢價；需股東同意與各國監管審查
const card=require('./lib-textcard.js');
POST({
  caption:'馬斯克想把兩家公司合成一家。',
  theme:'ink',width:1600,height:900,
  title:'SpaceX 和 Tesla 合併，最快年底談成',titleSize:54,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['形式：全股票合併',44,false],
    ['兩家董事會都成立了特別委員會',32,false],
    ['卡關點：換股比例',44,true],
    ['Tesla 股東可能要 20% 以上溢價',44,false],
    ['談成後還要股東投票、監管審查',32,false],
  ],
  stats:[['目標時間','最快年底','據 WSJ'],['卡關','換股比例','雙方還在談'],['下一關','股東投票','加各國監管']]}),
});
