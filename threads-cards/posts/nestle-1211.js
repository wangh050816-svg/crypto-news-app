// The Block 12/10、Decrypt、SecurityWeek：雀巢證實資料外洩；Emperador 勒索 8,000 萬美元 BTC 或 XMR；宣稱 36 萬份檔案、51GB；限期 12/26
const card=require('./lib-textcard.js');
POST({caption:'雀巢被勒索 8,000 萬美元加密貨幣。',theme:'ink',width:1600,height:900,
  title:'雀巢被勒索 8,000 萬美元比特幣',titleSize:56,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['KitKat、雀巢咖啡的母公司',40,false],
    ['證實員工與部分客戶資料外洩',40,false],
    ['駭客要 8,000 萬美元',52,true],
    ['只收比特幣或門羅幣',40,false],
    ['12 月 26 日前不付就公開',40,true],
  ],
  stats:[['勒索金額','8,000 萬','美元'],['宣稱偷走','36 萬份','檔案'],['最後期限','12/26','不付就公開']]}),
});
