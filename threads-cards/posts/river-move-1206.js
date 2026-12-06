// Crypto Briefing、TokenPost 12/5：River 把 32,231 BTC 移到 9 個新 SegWit 地址，主地址約 2 萬、另一個約 1 萬，其餘 7 個；CEO Leishman：不再把冷錢包放在公鑰已曝光的地址；新儲備證明尚未發布
const card=require('./lib-barcard.js');
POST({
  caption:'3.2 萬顆比特幣，一個週末搬完家。',
  theme:'ink',width:1600,height:900,
  title:'3.2 萬顆比特幣，一個週末搬家',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({
    bars:[['主地址','2','約 2 萬顆',true],['第二地址','1','約 1 萬顆',true],['其他 7 個','0.22','約 2,200 顆',false]],
    range:[0,2.5],ticks:[0,0.5,1,1.5,2,2.5],fmt:v=>v+' 萬',
    stats:[['搬動總量','32,231 顆','比特幣'],['新地址','9 個','SegWit 格式'],['儲備證明','尚未發布','地址待確認']]}),
});
