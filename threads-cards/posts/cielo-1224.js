// 查證：Cointelegraph 12/24（引 Cielo X 公告），單一來源
const card=require('./lib-textcard.js');
POST({caption:'Cielo 關閉',theme:'ink',width:1600,height:900,
  title:'錢包追蹤平台 Cielo 宣布關閉',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['追蹤與交易服務 12/31 前陸續停止',42,true],
    ['2027/1/20 前要領回資金、匯出資料',38,false],
    ['預付 2027 年訂閱按比例退款',38,false],
    ['公司沒有說明關閉原因',38,false],
  ],
  stats:[['服務停止','12/31','陸續關閉'],['領回期限','2027/1/20','資金與資料'],['用戶數','75 萬+','公司說法']]}),
});
