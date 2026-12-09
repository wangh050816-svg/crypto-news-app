// POGO（FOIA 取得 SEC 結案報告）、American Banker、The Block 12/8：SEC 執法部門 2025 年 2 月（POGO 稱 2/18）結束對 World Liberty Financial 的 inquiry，一頁文件未載理由；SEC 稱從未升級為 investigation；WLFI 稱文件無任何違法指控
const card=require('./lib-textcard.js');
POST({
  caption:'川普上任不到一個月，SEC 結案了。',
  theme:'ink',width:1600,height:900,
  title:'川普上任不到一個月，SEC 結案了',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['對象：川普家族的 World Liberty Financial',40,false],
    ['一頁結案文件，沒寫理由',48,true],
    ['監督團體 POGO 用資訊公開申請取得',40,false],
    ['SEC：只是初步審查',40,false],
    ['從沒升級成正式調查',40,true],
  ],
  stats:[['川普就職','1/20','2025 年'],['SEC 結案','2 月','2025 年'],['結案理由','未寫明','一頁文件']]}),
});
