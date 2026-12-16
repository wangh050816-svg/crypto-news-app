// SEC 投資管理部 12/15 無異議函（The Block、Decrypt）：WisdomTree 追蹤 500 家公司的 ETF 可發行代幣化份額，與傳統份額一比一互換；投票、股息、清算權相同，可放券商或錢包；WisdomTree 稱首例，其他 1940 法案基金可複製
const card=require('./lib-textcard.js');
POST({caption:'同一檔 ETF，兩種份額。',theme:'ink',width:1600,height:900,
  title:'SEC 放行：同一檔 ETF，份額可以直接上鏈',titleSize:52,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['SEC 對 WisdomTree 發出無異議函',40,false],
    ['追蹤 500 家公司的 ETF',44,false],
    ['傳統份額、鏈上份額，一比一互換',48,true],
    ['投票權、股息、清算權都一樣',44,false],
    ['放券商或放錢包都可以',40,true],
  ],
  stats:[['性質','無異議函','SEC 職員意見'],['WisdomTree','第一封','自稱首例'],['其他基金','可照做','發行商主導模式']]}),
});
