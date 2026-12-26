const card=require('./lib-textcard.js');
POST({caption:'阿聯退出川普加密銀行',theme:'ink',width:1600,height:900,
  title:'阿聯投資方放棄川普加密銀行 49% 股權',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['塔赫農支持的投資方全面退出',42,true],
    ['World Liberty 本身 49% 已捐給慈善信託',38,false],
    ['當初投資 5 億美元',38,false],
    ['參議員要求 1/4 前交資料',38,false],
  ],
  stats:[['加密銀行股權','49%','已放棄'],['當初投資','5 億','美元'],['交資料期限','1/4','參議員 Blumenthal']]}),
});
