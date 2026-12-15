// validatorqueue.com（資料 pectrified.com，12/15 08:3x 讀取，標示 917 分鐘前更新）：退出 1,425,015 ETH 等 25 天 20 小時；進入 364,432 ETH 等 6 天 12 小時；質押 44.6M（36.45%）。動區引 Ethwatch：退出 147 萬、等 25 天 11 小時、進入 40.5 萬；Glamsterdam 主網目標 1/26，12/15 19:12 UTC 上 Hoodi
const card=require('./lib-barcard.js');
POST({caption:'以太坊質押排隊離場。',theme:'ink',width:1600,height:900,
  title:'142 萬枚 ETH 排隊退出質押，要等 25 天',titleSize:52,titleY:100,footer:['',''],
  draw:card({bars:[['排隊退出',1425015,'約 142.5 萬枚',true],['排隊進入',364432,'約 36.4 萬枚',false]],range:[0,1600000],ticks:[0,400000,800000,1200000,1600000],fmt:v=>(v/10000)+' 萬',
  stats:[['退出等待','25 天 20 小時','進入只要 6 天半'],['目前質押','4,460 萬枚','約占總量 36%'],['下一個關卡','1 月 26 日','Glamsterdam 升級']]}),
});
