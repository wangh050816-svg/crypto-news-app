// 美國初領失業救濟金人數公布（12/26 當週）：DOL 12/31 新聞稿；預期：Investing.com、Bloomberg 調查
const card=require('./lib-macrocard');
POST({
  ...card({
    kicker:'數據公布',
    title:'美國初領失業救濟金人數',
    time:'12/26 當週　12/31（四）21:30 公布',
    stats:[
      {label:'實際值',value:'18.8',unit:'萬人',highlight:true},
      {label:'市場預期',value:'18.8',unit:'萬人'},
      {label:'前值（修正後）',value:'18.2',unit:'萬人'},
    ],
    cases:[
      {head:'◆ 結果',lines:['和市場預期一樣，比前一週多 6 千人','四週平均升到 18.63 萬人','仍在 1969 年以來的低點附近']},
      {head:'◆ 接下來',lines:['假期週數字雜訊大，趨勢還要再看','續領人數降到 163.7 萬人','1/8 12 月非農才是重點']},
    ],
  }),
  caption:'美國初領失業救濟金人數 18.8 萬人，符合預期',
});
