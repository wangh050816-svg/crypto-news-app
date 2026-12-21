// 查證：The Block 12/21、動區 12/21、Kakao Pay 新聞稿（kakaopay.com/news/pr_detail?id=872）：Kakao Pay 與 Coinbase 合作探索韓元穩定幣業務與全球市場觸及；7 月 Kakao 與 Circle 合作；金融委員會 11 月公布《數位資產基本法》草案
const card=require('./lib-textcard.js');
POST({caption:'Kakao Pay 與 Coinbase',theme:'ink',width:1600,height:900,
  title:'Kakao Pay 找上 Coinbase，一起研究韓元穩定幣',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['韓國超級 App Kakao 旗下的 Kakao Pay',44,true],
    ['和 Coinbase 合作探索韓元穩定幣',40,false],
    ['借重 Coinbase 的基礎設施打開全球市場',40,false],
    ['關鍵還在法案何時定案',48,true],
    ['《數位資產基本法》11 月公布草案',36,false],
  ],
  stats:[['7 月','Circle','Kakao 先簽的合作'],['12/21','Coinbase','這次的合作對象'],['Kakao Pay 股價','33,500 韓元','12/21 收盤']]}),
});
