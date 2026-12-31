const card=require('./lib-textcard.js');
POST({caption:'美國點名要換掉的加密演算法',theme:'ink',width:1600,height:900,
  title:'美國點名要換掉的加密演算法',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[['配對密碼、DSA 立即處理', 42, true], ['P-256、Ed25519 盡快遷移', 38, false], ['AI 攻擊 P-521、P-384', 38, false], ['演算法與證明未公開', 38, false]],
  stats:[['聯合聲明', '5 個', '美國機關'], ['立即處理', '配對密碼', '含 DSA'], ['以太坊', 'BLS', '驗證者簽名']]}),
});
