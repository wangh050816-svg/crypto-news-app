// The Block Starting Block 12/15、動區：Coinbase 密碼學主管 Yehuda Lindell，後量子金庫準備約 18 個月、all hands on deck、been sleeping less；比特幣最快 3 月升級；上週與 Ripple、PayPal 等共 83 家簽 Blockchain Association 聯署信
const card=require('./lib-textcard.js');
POST({caption:'Coinbase 全員衝刺抗量子。',theme:'ink',width:1600,height:900,
  title:'Coinbase 密碼學主管：NSA 警告後，我睡得比較少',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['NSA 本月要求加快改用後量子加密',40,false],
    ['Coinbase 已準備約 18 個月',44,false],
    ['抗量子版的客戶資產金庫，快完成了',48,true],
    ['他看好比特幣最快 3 月升級',44,true],
    ['客戶資產怎麼搬，還要看各條鏈的決定',36,false],
  ],
  stats:[['準備時間','約 18 個月','NSA 警告前就有設計'],['聯署組織','83 家','含 Ripple、PayPal'],['比特幣升級','最快 3 月','Lindell 的看法']]}),
});
