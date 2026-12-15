// CBS Face the Nation 2026-12-13 官方逐字稿（第一手）：Kashkari "This is not crypto. You know, crypto. There's no actual use case for crypto. AI is showing real productivity benefits..." 談 AI 泡沫引 Greenspan 1996 非理性繁榮。The Block 12/14 同報
const card=require('./lib-textcard.js');
POST({caption:'Fed 總裁：加密貨幣沒有用途。',theme:'ink',width:1600,height:900,
  title:'Fed 總裁上電視：加密貨幣沒有實際用途',titleSize:54,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['主持人問：AI 是泡沫嗎',40,false],
    ['他說企業每天都在找到 AI 的實際用途',40,false],
    ['現在看起來還沒到完全泡沫',40,false],
    ['加密貨幣就沒有實際用途',48,true],
    ['AI 已經在部分產業帶來生產力',40,false],
  ],
  stats:[['說話的人','Kashkari','明尼亞波利斯 Fed 總裁'],['場合','CBS 週日訪談','12/13 播出'],['他拿來比','1996 年','葛林斯潘非理性繁榮']]}),
});
