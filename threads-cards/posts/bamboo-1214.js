// The Block、CoinDesk、動區、Dealroom/Startup Daily 12/14：Bamboo 61 12/11 進入自願接管，FTI Consulting 管理，提現交易暫停，10,579 名用戶，平均 2,677 澳元，合計約 2,830 萬澳元（約 1,840 萬美元）；用戶屬無擔保債權人；首次債權人會議 12/22 前
const card=require('./lib-textcard.js');
POST({caption:'Bamboo 停止提現。',theme:'ink',width:1600,height:900,
  title:'澳洲零錢投資 App 停止提現，1 萬人卡關',titleSize:52,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Bamboo 主打刷卡零錢自動買幣',40,false],
    ['12/11 進入自願接管，提現、交易全停',44,true],
    ['約 1.06 萬名用戶，平均每人 2,677 澳元',40,false],
    ['用戶排在無擔保債權人',40,false],
    ['拿回多少、何時拿回，都還不知道',44,true],
  ],
  stats:[['凍結資產','約 2,830 萬','澳元'],['用戶數','10,579 人','管理人公布'],['債權人會議','12/22 前','FTI Consulting 召開']]}),
});
