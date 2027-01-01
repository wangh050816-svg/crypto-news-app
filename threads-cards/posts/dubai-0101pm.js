const card=require('./lib-textcard.js');
POST({caption:"杜拜金融中心：穩定幣儲備只能放同幣別",theme:'ink',width:1600,height:900,
  title:"杜拜金融中心：穩定幣儲備只能放同幣別",titleSize:44,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[["DFSA 新規 1/1 生效", 42, true], ["儲備須為掛鉤貨幣或同幣別資產", 38, false], ["已核准的法幣代幣都符合", 38, false], ["不合格的仍可流通，業者自評", 38, false]],
  stats:[["生效日", "1/1", "2027 年"], ["定案日", "12/15", "DFSA"], ["過渡期", "不需要", "已核准代幣"]]}),
});
