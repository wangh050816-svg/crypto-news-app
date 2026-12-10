// 中央社、自由財經、TVBS、動區 12/10：Meta 個人 AI 代理 Muse 台灣上線，首波 11 家合作夥伴（momo、PChome、蝦皮、91APP、華碩、長榮、Agoda、KKday、Klook、FunNow、inline），體驗陸續上線；多數功能免費
const card=require('./lib-textcard.js');
POST({caption:'Meta Muse 今天在台灣上線。',theme:'ink',width:1600,height:900,
  title:'Meta 的 AI 助理 Muse 登台',titleSize:56,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['幫你比價、訂房、訂機票',40,false],
    ['購物：momo、PChome、蝦皮',40,false],
    ['旅遊：長榮、Agoda、KKday、Klook',40,false],
    ['AI 開始替人花錢了',52,true],
    ['付款會用卡，還是穩定幣？',40,true],
  ],
  stats:[['上線日期','12/10','台灣'],['首波合作','11 家','體驗陸續開放'],['價格','多數免費','另有付費方案']]}),
});
