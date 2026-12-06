// CoinDesk、Cointelegraph、Crypto Briefing 12/4～5：FinCEN 把 MEXC 轉帳禁令生效日從 12/10 延後到 2027/1/9（30 天）；洗錢重點關注指定不變；FinCEN 未說明原因；MEXC 稱服務正常、持續與 FinCEN 溝通
const card=require('./lib-textcard.js');
POST({
  caption:'MEXC 多了 30 天。',
  theme:'ink',width:1600,height:900,
  title:'美國對 MEXC 的禁令，延後 30 天',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['原本 12/10 生效，美國銀行不能再和 MEXC 轉帳',40,false],
    ['現在延到 2027 年 1 月 9 日',48,true],
    ['洗錢指控的認定沒有撤銷',40,false],
    ['美國金融犯罪執法局沒說為什麼延',40,false],
    ['延期只是讓 MEXC 多了談判時間',40,true],
  ],
  stats:[['原定生效','12/10','2026 年'],['延後到','2027/1/9','多 30 天'],['洗錢認定','不變','11/6 發布']]}),
});
