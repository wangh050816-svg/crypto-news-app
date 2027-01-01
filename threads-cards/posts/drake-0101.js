const card=require('./lib-textcard.js');
POST({caption:"研究員喊撤，隱私池 5 億美元恐被掏空",theme:'ink',width:1600,height:900,
  title:"研究員喊撤，隱私池 5 億美元恐被掏空",titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["Justin Drake：BN254 隱私池恐被攻破", 42, true], ["他稱幾天到幾週內，承認沒有公開證據", 38, false], ["Tornado Cash 合約無法升級", 38, false], ["Privacy Pools 關閉第一版存款", 38, false]],
  stats:[["隱私池資金", "約 5 億", "美元，Drake 估計"], ["Tornado Cash", "-35%", "12/6 示警後"], ["主網與一般錢包", "不受影響", "基金會說明"]]}),
});
