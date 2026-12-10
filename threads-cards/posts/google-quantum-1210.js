// Decrypt、Cointelegraph 12/9：Google Quantum AI 與 KTH 論文；13 台量子聯網或 37 台傳統聯網，約 21 秒還原私鑰；292 秒→21 秒；機率 61.4%→96.6%；Bitcoin Security Consortium：目前一台都沒有，多數估計 2030 年代
const card=require('./lib-barcard.js');
POST({caption:'Google：21 秒破解比特幣私鑰。',theme:'ink',width:1600,height:900,
  title:'Google：21 秒算出比特幣私鑰',titleSize:56,titleY:100,footer:['',''],
  draw:card({bars:[['先前估計',292,'292 秒',false],['新論文',21,'21 秒',true]],range:[0,320],ticks:[0,100,200,300],fmt:v=>v+' 秒',
  stats:[['需要的量子電腦','13 台','量子網路連線'],['交易確認前破解機率','96.6%','原本 61.4%'],['現在存在幾台','0 台','多數估計 2030 年代']]}),
});
