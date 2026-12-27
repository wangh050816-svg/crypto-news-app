const card=require('./lib-textcard.js');
POST({caption:"中國 50 多家支付機構，被 AI 駭客打穿",theme:'ink',width:1600,height:900,
  title:"中國 50 多家支付機構，被 AI 駭客打穿",titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["駭客借 AI 工具入侵銀企直連", 42, true], ["先打進企業 ERP、OA 系統", 38, false], ["改程式碼，偽造劃款指令", 38, false], ["最近一波在 12/24 夜間", 38, false]],
  stats:[["受影響機構", "50 多家", "第三方支付"], ["個別企業損失", "數百萬", "元人民幣"], ["中國大陸", "首例", "9 月底以來"]]}),
});
