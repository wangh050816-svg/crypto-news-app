// The Block：代理金融監理官 Jonathan Gould 在眾議院金融服務委員會聽證表示，OCC 「會計畫調查」USD1 脫鉤；未說是否正式檢查；報導指發行商為 OCC 特許的 BitGo Bank & Trust；USD1 曾在部分平台跌到約 0.94（The Block、TokenPost、EconoTimes）
const card=require('./lib-textcard.js');
POST({
  caption:'監理署要查 USD1 了。',
  theme:'ink',width:1600,height:900,
  title:'美國貨幣監理署：會調查 USD1 脫鉤',titleSize:54,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['在眾議院聽證會上表態',44,false],
    ['說法：OCC 會計畫調查這次脫鉤',32,false],
    ['沒說是不是正式檢查',44,true],
    ['發行端由 OCC 特許的信託銀行負責',44,false],
    ['USD1 曾在部分平台跌到約 0.94',32,false],
  ],
  stats:[['表態者','代理監理官','Jonathan Gould'],['調查形式','未說明','是否正式檢查'],['最低價','約 0.94','部分平台']]}),
});
