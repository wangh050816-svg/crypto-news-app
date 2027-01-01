// 12/31 美債殖利率跳升：美國財政部每日殖利率（官方收盤）；美元指數：Anadolu、Reuters／Trading Economics
const card=require('./lib-macrocard');
POST({
  ...card({
    kicker:'今日財經重點',
    title:'美債殖利率年底最後一天大跳升',
    time:'12/31 收盤（美國財政部公布）',
    stats:[
      {label:'10 年期殖利率',value:'5.21',unit:'%',highlight:true},
      {label:'單日變化',value:'+0.15',unit:'個百分點'},
      {label:'全年變化',value:'+1.03',unit:'個百分點'},
    ],
    cases:[
      {head:'◆ 發生什麼事',lines:['2 年期同步升到 4.98%','30 年期升到 5.59%','美元指數站上 107，全年大漲']},
      {head:'◆ 接下來看什麼',lines:['1/8 非農、1/13 CPI','1/28 凌晨 FOMC 會不會再升息','高利率對風險資產的壓力']},
    ],
  }),
  caption:'美債 10 年期殖利率 12/31 升到 5.21%',
});
