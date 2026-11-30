// XLS-66 借貸修正案 11/27 跨過 80% 驗證者門檻（28→29 票），若維持兩週，約 12/11 14:22 UTC 啟用；依賴 XLS-65 金庫修正案；為無抵押、固定期限貸款，風險落在存款人；有驗證者投反對（Crypto Briefing、TokenPost、Forexcrunch）
const card=require('./lib-textcard.js');
POST({
  caption:'XRP 鏈上要開始放款了。',
  theme:'ink',width:1600,height:900,
  title:'XRP Ledger 原生借貸過關，最快 12/11 上線',titleSize:52,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['驗證者投票：剛好跨過 80% 門檻',44,false],
    ['從 28 票變 29 票',32,false],
    ['貸款不用抵押品',44,true],
    ['借款人在鏈下審核，風險在存款人',44,false],
    ['兩週內有人撤票，倒數就重來',32,false],
  ],
  stats:[['門檻','80%','驗證者票數'],['預計啟用','12/11','票數要撐兩週'],['抵押品','不需要','固定期限貸款']]}),
});
