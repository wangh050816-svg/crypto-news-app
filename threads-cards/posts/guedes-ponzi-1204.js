// Bloomberg Línea、Diario de Pernambuco、Gazeta do Povo 12/1：巴西聯邦警察 Operação Iznop 針對 OnilX，65 張搜索令；Guedes 被指參與吸引投資人，法院駁回對他的搜索，未被起訴
const card=require('./lib-textcard.js');
POST({
  caption:'巴西前經濟部長，被查到幣圈龐氏騙局裡。',
  theme:'ink',width:1600,height:900,
  title:'巴西前經濟部長，捲進幣圈龐氏騙局調查',titleSize:54,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['聯邦警察 12/1 搜索加密投資公司 OnilX',40,false],
    ['前經濟部長 Paulo Guedes 被指幫忙拉投資人',40,true],
    ['法院駁回對他本人的搜索，目前未被起訴',32,false],
    ['行動代號：Iznop',48,true],
    ['倒過來念，就是 Ponzi',36,false],
  ],
  stats:[['搜索令','65 張','全國多個城市'],['行動代號','Iznop','= Ponzi 倒寫'],['Guedes','未起訴','律師稱一直配合']]}),
});
