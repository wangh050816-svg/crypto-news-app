// OCC 12/14 開放支付型穩定幣發行商申請與豁免窗口、發布許可手冊；Comptroller Jonathan Gould X 貼文；GENIUS Act 2027/1/18 生效（OCC 公告、The Block、Decrypt、Cointelegraph）。12/15 到 1/18 共 34 天
const card=require('./lib-textcard.js');
POST({caption:'穩定幣執照開跑。',theme:'ink',width:1600,height:900,
  title:'美國穩定幣執照開放申請，只剩 34 天',titleSize:54,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['美國貨幣監理署 OCC 開放申請窗口',40,false],
    ['想在美國發穩定幣，要拿聯邦執照',40,false],
    ['GENIUS 法案 2027 年 1 月 18 日生效',46,true],
    ['審核來不及的，可以先申請豁免',40,false],
    ['中間還卡著聖誕和新年假期',44,true],
  ],
  stats:[['開放日','12/14','OCC 發布許可手冊'],['距離生效','34 天','含年底長假'],['署長','Jonathan Gould','請發行商盡快送件']]}),
});
