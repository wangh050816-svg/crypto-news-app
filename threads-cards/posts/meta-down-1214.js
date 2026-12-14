// Reuters（經 NBC、Yahoo）、Android Authority、ynet、中央社 12/14：Downdetector 約 ET 23:15（台灣 12:15）起報案暴增；美國 IG 回報 ET 23:36 逾 32,900、00:32 逾 25,800，平常基準約 14；FB、WhatsApp、Messenger、Threads、Muse 同步異常；Meta 未說明原因
const card=require('./lib-textcard.js');
POST({caption:'Meta 中午大當機。',theme:'ink',width:1600,height:900,
  title:'Meta 大當機：IG、臉書、WhatsApp、Threads 一起掛',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['台灣時間 12:15 左右，回報開始暴增',40,false],
    ['IG 動態刷不出來，WhatsApp 傳不了圖',40,false],
    ['Threads、臉書發文卡住',40,false],
    ['連 AI 助理 Muse 也沒回應',44,true],
    ['Meta 還沒說原因',44,true],
  ],
  stats:[['美國 IG 回報','逾 3.29 萬則','台灣時間 12:36'],['平常','約 14 則','Downdetector 基準'],['一小時後','逾 2.58 萬則','台灣時間 13:32']]}),
});
