// 同 meta-down-1214：美國 Downdetector IG 回報 平常約 14、台灣 12:36 逾 32,900、13:32 逾 25,800（Reuters、Android Authority）
const card=require('./lib-barcard.js');
POST({caption:'Meta 當機回報量。',theme:'ink',width:1600,height:900,
  title:'平常 14 則，今天中午 3.29 萬則',titleSize:54,titleY:100,footer:['',''],
  draw:card({bars:[['平常',14,'約 14 則',false],['12:36',32900,'逾 3.29 萬',true],['13:32',25800,'逾 2.58 萬',false]],range:[0,40000],ticks:[0,10000,20000,30000,40000],fmt:v=>v?(v/10000)+' 萬':'0',
  stats:[['美國 IG 回報','約 2,350 倍','比平常'],['一起出事','不只 IG','臉書 WhatsApp Threads Muse'],['原因','Meta 未說明','時間為台灣時間']]}),
});
