// The Block 12/18：孫宇晨 X「Holding USD1 is simply not safe」；Witkoff 稱其 serial liar；USD1 兩個月流通量降約 51% 至約 20 億（DefiLlama）。Cointelegraph 12/18：WLFI 同意付孫宇晨等 36,523 美元，約為其請求 26.4 萬的 14%；孫宇晨稱投資 4,500 萬美元，已改向加州州法院起訴。DefiLlama API 12/19：USD1 週資料 10/5 44.4 億、12/18 19.97 億
const card=require('./lib-barcard.js');
POST({caption:'孫宇晨對嗆 Witkoff。',theme:'ink',width:1600,height:900,
  title:'孫宇晨：拿 USD1 不安全；Witkoff：他是慣性說謊者',titleSize:48,titleY:100,footer:['',''],
  draw:card({bars:[['10/5',44.4,'44.4',false],['10/19',40.4,'40.4',false],['11/2',38.9,'38.9',false],['11/16',31.0,'31.0',false],['11/30',25.2,'25.2',false],['12/18',20.0,'20.0',true]],range:[0,50],ticks:[0,10,20,30,40,50],fmt:v=>v+' 億',
  stats:[['USD1 流通量','約 20 億美元','兩個月少約一半'],['孫宇晨投資','4,500 萬美元','WLFI 代幣'],['WLFI 願付','36,523 美元','法律費用']]}),
});
