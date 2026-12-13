// CZ X 貼文 2131741160272277587（第一手）、動區、TokenPost、PANews 12/12：Ray Youssef 稱借團隊給 CZ 半年、CZ 一聰沒捐；CZ：從未承諾捐款、不記得借過團隊、當年談收購 Paxful 因估值差太多放棄；BCF 2018～2020 在非洲出資蓋 100 多所學校；Paxful 已在美認罪，Ray 被起訴
const card=require('./lib-textcard.js');
POST({caption:'CZ 回嗆 Paxful 創辦人。',theme:'ink',width:1600,height:900,
  title:'CZ 對嗆 Paxful 創辦人：我沒答應捐錢',titleSize:54,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Ray：我把團隊借給 CZ 半年',40,false],
    ['想一起蓋 100 所學校，結果一聰都沒捐',40,false],
    ['CZ：從沒承諾捐款，也不記得借過團隊',44,true],
    ['兩人結怨，起點是當年談收購 Paxful',40,false],
    ['估值差太多，最後沒談成',40,true],
  ],
  stats:[['Ray 說','一聰都沒捐','還罵 CZ 小氣'],['CZ 說','100 多所學校','幣安慈善自己蓋'],['雙方','都沒拿出紀錄','各說各話']]}),
});
