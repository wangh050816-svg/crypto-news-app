// VinFast 11/30 SEC 6-K：以約 3.7 億美元收購墨西哥 Aguascalientes 的 COMPAS 工廠全部股權，賣方為 Nissan Mexicana 與 Mercedes-Benz AG，資金來自 3.45 億美元聯貸＋現金；工廠為 2017 年啟用、約 10 億美元的合資廠，年產能 23 萬輛；決選對手含比亞迪、吉利（Reuters via Yahoo、Electrek、Just Auto）
const card=require('./lib-barcard.js');
POST({
  caption:'越南首富撿到一座便宜工廠。',
  theme:'ink',width:1600,height:900,
  title:'越南首富用 3.7 億美元，買下賓士和日產的 10 億美元工廠',titleSize:46,titleY:100,
  footer:['',''],
  draw:card({
    bars:[['當年合資蓋廠',10,'約 10 億美元',false],['VinFast 收購價',3.7,'約 3.7 億美元',true]],
    range:[0,12],ticks:[0,2,4,6,8,10,12],fmt:v=>v+' 億',
    stats:[['年產能','23 萬輛','墨西哥工廠'],['擊敗對手','比亞迪、吉利','最後一輪競標'],['資金','3.45 億聯貸','加上現金']],
  }),
});
