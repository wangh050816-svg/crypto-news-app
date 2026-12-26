const card=require('./lib-textcard.js');
POST({caption:'幣安通知用戶改由不丹實體服務',theme:'ink',width:1600,height:900,
  title:'幣安開始通知：1/1 起改由不丹實體服務',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['12/26 下午向部分地區用戶推送',42,true],
    ['服務方改為 Binance Asia Pte. Ltd.',38,false],
    ['同時成為用戶資料控制者',38,false],
    ['使用條款與隱私通知同日更新',38,false],
  ],
  stats:[['生效日','1/1','2027 年'],['服務實體','Binance Asia','不丹格勒普'],['通知對象','部分用戶','地區未公布']]}),
});
