// The Block、Crypto Briefing（Glassnode）12/11：hashprice 約 21 美元／PH/s／日，紀錄低；比 2022 熊市低點約低 63%；區塊獎勵 3.125 vs 2022 6.25
const card=require('./lib-textcard.js');
POST({caption:'礦工收入創新低。',theme:'ink',width:1600,height:900,
  title:'比特幣礦工，賺得比 2022 年還慘',titleSize:56,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['衡量礦工收入的算力價格',40,false],
    ['跌到每 PH/s 每天約 21 美元',48,true],
    ['史上最低',40,false],
    ['比 2022 年熊市低點還低約 63%',40,true],
    ['幣價更高，但獎勵減半、難度更高',40,false],
  ],
  stats:[['算力價格','約 21','美元／PH/s／日'],['比 2022 低點','-63%','Glassnode'],['每塊獎勵','3.125','枚比特幣']]}),
});
