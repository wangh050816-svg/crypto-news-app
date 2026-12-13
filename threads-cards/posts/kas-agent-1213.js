// 動區、The Defiant、BeInCrypto、TokenPost 12/12：Ledger Kaspa App 亂數漏洞後，15 個地址約 3,760 萬美元 KAS 被 unlost.money 移入託管；Cobo 共同創辦人神魚稱是自己的 AI Agent 搶救；原持有人寄信驗證可領回；不索取助記詞；原持有人是否同意未知
const card=require('./lib-textcard.js');
POST({caption:'AI Agent 搬走 3,760 萬美元 KAS。',theme:'ink',width:1600,height:900,
  title:'AI Agent 先動手，3,760 萬美元的幣被搬走',titleSize:52,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Ledger 公布 Kaspa App 有亂數漏洞',40,false],
    ['不到一天，15 個地址的 KAS 被一次搬走',40,false],
    ['Cobo 共同創辦人神魚：是我的 Agent 搶救的',44,true],
    ['原持有人寄信驗證，就能領回',40,false],
    ['幣的主人有沒有同意，目前沒有答案',40,true],
  ],
  stats:[['被搬走','約 3,760 萬','美元的 KAS'],['涉及地址','15 個','移入託管'],['領回方式','寄信驗證','不需助記詞']]}),
});
