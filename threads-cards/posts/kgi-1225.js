// 查證：動區 12/25 評論（引幣安新聞稿），單一來源
const card=require('./lib-textcard.js');
POST({caption:'凱基與幣安',theme:'ink',width:1600,height:900,
  title:'凱基金控與幣安、BNB Chain 簽合作備忘錄',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['12/23 簽署，涵蓋 RWA 代幣化、穩定幣',42,true],
    ['幣安 8 月被台灣 VASP 公會列警示名單',38,false],
    ['具體產品與時程未公布',38,false],
    ['虛擬資產服務法預計 2027 Q1 上路',38,false],
  ],
  stats:[['簽署日','12/23','合作備忘錄'],['合作領域','5 大','含 RWA、穩定幣'],['專法上路','2027 Q1','金管會預估']]}),
});
