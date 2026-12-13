// 動區（引 Kairos Research）、TokenPost、PANews、TechFlow 12/12：Nakamoto 12/11 從 Kraken 貸款抵押錢包轉出 400 BTC，半年第三次，累計 1,250 BTC；抵押品 3,555.112 → 約 3,155；Kraken 貸款本金 1.5 億 USDT；公司未說明用途。Coinbase 08:31 BTC 約 47,690
const card=require('./lib-barcard.js');
POST({caption:'比特幣雜誌母公司又搬 400 枚 BTC。',theme:'ink',width:1600,height:900,
  title:'比特幣雜誌母公司，又把 400 顆幣搬去交易所',titleSize:50,titleY:100,footer:['',''],
  draw:card({bars:[['6 月',600,'600 枚',false],['11 月 17 日',250,'250 枚',false],['12 月 11 日',400,'400 枚',true]],range:[0,800],ticks:[0,200,400,600,800],fmt:v=>v+' 枚',
  stats:[['半年累計','1,250 枚','搬給 Kraken'],['剩下抵押品','約 3,155 枚','現價約 1.5 億美元'],['Kraken 貸款','1.5 億','USDT']]}),
});
