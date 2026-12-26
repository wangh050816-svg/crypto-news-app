const card=require('./lib-textcard.js');
POST({caption:'預測市場監管',theme:'ink',width:1600,height:900,
  title:'47 州圍堵體育預測合約',titleSize:50,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['各州指控用聯邦牌照規避州稅',42,true],
    ['體育合約占平台約八成業務',38,false],
    ['四家上訴法院三家判州政府勝',38,false],
    ['最快 2027 年上最高法院',38,false],
  ],
  stats:[['要求關停','47 州','體育合約'],['體育占比','約 80%','平台業務'],['上訴法院','1 勝 3 敗','平台方']]}),
});
