// 2027/1/4～1/8 美國重要經濟數據行事曆（台灣時間）
// 時間：BLS 官方行事曆（JOLTS、非農）＋ ForexFactory ＋ U.S. Bank 週報（Bloomberg）；前值：ForexFactory 與 U.S. Bank 一致
const cal=require('./lib-weekcal');
POST({...cal({
  kicker:'本週重要經濟數據',title:'1/4～1/8 財經行事曆',note:'台灣時間',
  days:[
    {d:'週一',date:'1/4',items:[]},
    {d:'週二',date:'1/5',items:[
      {t:'23:00',name:['ISM 製造業 PMI'],prev:'前值 55.4'},
      {t:'23:00',name:['JOLTS 職缺數'],prev:'前值 774 萬'}]},
    {d:'週三',date:'1/6',items:[
      {t:'21:15',name:['ADP 就業人數'],prev:'前值 7.6 萬'}]},
    {d:'週四',date:'1/7',items:[
      {t:'21:30',name:['初領失業金人數'],prev:'前值 12/31 公布'},
      {t:'23:00',name:['ISM 服務業 PMI'],prev:'前值 55.8'}]},
    {d:'週五',date:'1/8',items:[
      {t:'21:30',name:['12 月非農就業','失業率'],prev:'前值 -0.6 萬、4.0%',hot:true},
      {t:'23:00',name:['密大消費者信心','初值'],prev:'前值 56.4'}]},
  ]}),caption:'1/4～1/8 美國重要經濟數據行事曆（台灣時間）'});
