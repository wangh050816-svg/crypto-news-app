const card=require('./lib-textcard.js');
POST({caption:"幣安帳號被封，何一解釋三種處置",theme:'ink',width:1600,height:900,
  title:"幣安帳號被封，何一解釋三種處置",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["何一回應用戶永久封號", 42, true], ["封號：碰過高風險地址或行為", 38, false], ["凍結：多半和案件有關", 38, false], ["補資料：多半是監管要求", 38, false]],
  stats:[["封號常見原因", "買賣 KYC", "用別人帳號、假地址"], ["凍結", "涉案", "多半和案件有關"], ["當事人", "已提出", "資產"]]}),
});
