const card=require('./lib-textcard.js');
POST({caption:"12 分鐘提走 1,358 萬美元",theme:'ink',width:1600,height:900,
  title:"12 分鐘提走 1,358 萬美元",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["Paribu 公布初步報告", 42, true], ["第三方資安產品 SQL 注入漏洞", 38, false], ["偷走員工 GitHub 登入狀態", 38, false], ["懷疑有 AI 工具輔助", 38, false]],
  stats:[["被盜", "1,358 萬", "美元"], ["提款", "39 筆", "12 分鐘內"], ["封堵耗時", "約 37", "分鐘"]]}),
});
