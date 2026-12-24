// 查證：Cointelegraph 12/24、BBC、Al Jazeera、AFP
const card=require('./lib-textcard.js');
POST({caption:'美中休戰延長',theme:'ink',width:1600,height:900,
  title:'美中貿易休戰延長半年，延到 2027/7/10',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['貝森特 12/23 宣布，中國商務部證實',42,true],
    ['原本 1/10 到期，延長六個月',38,false],
    ['比特幣 24 小時漲 0.9% 到 47,595',38,false],
    ['美國眾議院本週通過 AI 晶片出口管制法案',38,false],
  ],
  stats:[['休戰延到','2027/7/10','原本 1/10 到期'],['延長','6 個月','雙方確認'],['比特幣','+0.9%','12/24 UTC 7:00 前 24 小時']]}),
});
