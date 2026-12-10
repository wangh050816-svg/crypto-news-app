// The Block、Cointelegraph、Decrypt 12/9-10：FOMC 12-0 升息一碼至 4%～4.25%；川普週日貼文要求大降息；CNBC：助理 Natalie Harp 週末寄信給理事；華許稱未收到，「獨立不等於孤立」
const card=require('./lib-textcard.js');
POST({caption:'川普要大降息，華許照升不誤。',theme:'ink',width:1600,height:900,
  title:'川普要大降息，華許照升不誤',titleSize:56,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['川普：我們要的是一次大降息',40,false],
    ['助理寄信給 Fed 理事施壓',40,false],
    ['Fed 12 票全數同意升息一碼',48,true],
    ['華許：沒收到那封信',40,false],
    ['「獨立不等於孤立」',44,true],
  ],
  stats:[['新利率區間','4%～4.25%',''],['投票結果','12：0','全數同意'],['2027 預估','4.6%','點陣圖中位數']]}),
});
