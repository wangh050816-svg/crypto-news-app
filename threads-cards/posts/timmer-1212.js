// 動區、TokenPost、Econotimes 12/12：富達 Timmer：BTC 跌破冪次法則支撐（約 6 萬），5.8～6 萬成阻力；3 月時曾說 6 萬是底
const card=require('./lib-textcard.js');
POST({caption:'富達 Timmer：6 萬變阻力。',theme:'ink',width:1600,height:900,
  title:'富達 Timmer：6 萬從地板變天花板',titleSize:56,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['富達全球總經主管 Timmer',40,false],
    ['今年 3 月說 6 萬是比特幣的底',40,false],
    ['現在跌破了冪次法則支撐線',40,false],
    ['5.8 萬到 6 萬變成阻力區',48,true],
    ['先看量子威脅能不能解決',40,true],
  ],
  stats:[['阻力區','5.8～6 萬','美元'],['比特幣 17:35','約 4.77 萬','美元'],['離阻力區','約 +22%','還要漲']]}),
});
