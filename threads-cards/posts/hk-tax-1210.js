// The Block、Cointelegraph 12/9（週三）：香港立法會通過稅務修訂，合資格私募基金與家族辦公室的加密投資獲利納入免稅；追溯自 2025/4/1 課稅年度
const card=require('./lib-textcard.js');
POST({caption:'香港加密投資免稅。',theme:'ink',width:1600,height:900,
  title:'香港：家族辦公室炒幣賺錢免稅',titleSize:56,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['香港立法會通過稅務修訂',40,false],
    ['私募基金、家族辦公室',40,false],
    ['加密投資獲利可以免稅',50,true],
    ['追溯到 2025 年 4 月 1 日',40,false],
    ['亞洲在搶有錢人的加密資金',40,true],
  ],
  stats:[['適用對象','基金＋家辦','需符合資格'],['生效','追溯','2025/26 課稅年度起'],['通過日期','12/9','立法會']]}),
});
