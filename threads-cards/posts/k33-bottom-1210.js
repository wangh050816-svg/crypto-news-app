// The Block、動區 12/9：K33 判斷週期低點可能已出現；兩日跌幅 FTX 後最大；連九週收黑；現貨量 2020 年代最大放量；Glassnode：崩跌後期貨 OI 增 9%
const card=require('./lib-textcard.js');
POST({caption:'K33：比特幣可能已經見底。',theme:'ink',width:1600,height:900,
  title:'K33：比特幣可能已經見底',titleSize:56,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['兩天跌幅 FTX 倒閉以來最大',40,false],
    ['連續九週收黑',40,false],
    ['現貨成交 2020 年代最大放量',40,false],
    ['週期低點很可能已經出現',50,true],
    ['Glassnode：槓桿還沒洗乾淨',40,true],
  ],
  stats:[['上週低點','約 4.1 萬','美元'],['崩跌後期貨未平倉','+9%','Glassnode'],['現在','約 5.0 萬','美元']]}),
});
