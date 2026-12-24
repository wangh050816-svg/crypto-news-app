// 查證：Cointelegraph、Decrypt 12/23 引 WSJ：Tahnoon 支持的 Aryam Investment 1 把 World Liberty 49% 股份捐給 Tom Harkin 監督的美國慈善信託；2025 年 1 月同意出資 5 億美元（就職前 4 天）；阿聯政府證實並稱是政府鼓勵退出；民主黨 1 月接掌國會兩院
const card=require('./lib-textcard.js');
POST({caption:'阿聯王室送掉 WLFI 股份',theme:'ink',width:1600,height:900,
  title:'5 億美元買的 49%，阿聯王室直接送掉',titleSize:52,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Aryam 把 World Liberty 49% 股份捐出',42,true],
    ['背後金主：阿聯國安顧問 Tahnoon',38,false],
    ['2025 年 1 月出資 5 億美元，川普就職前 4 天',38,false],
    ['接手方：前參議員 Harkin 監督的慈善信託',38,false],
    ['阿聯政府：是官方鼓勵退出',38,false],
  ],
  stats:[['出資金額','5 億美元','2025 年 1 月'],['捐出股份','49%','World Liberty'],['國會','1 月','民主黨接掌兩院']]}),
});
