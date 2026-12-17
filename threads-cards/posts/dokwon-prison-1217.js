// Protos 獨家、動區：Do Kwon 關在 FCI Fort Dix，消息來源稱住兩人房、持智慧型手機上網；書面判決誤寫 10 年與 5 年同時執行，口頭宣判 15 年；BOP 刑期計算專家來信後 12/16 更正回 15 年；欠 SEC 2.04 億美元償還不到 1%
const card=require('./lib-textcard.js');
POST({caption:'Do Kwon 的獄中生活。',theme:'ink',width:1600,height:900,
  title:'Do Kwon 獄中有手機，刑期還差點少寫 5 年',titleSize:52,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Protos 取得影片：他坐在床上滑手機',40,false],
    ['消息來源：住兩人房，還能上網',44,true],
    ['多數囚犯住 12 人房，不准有手機',36,false],
    ['書面判決把 15 年寫成 10 年',44,true],
    ['12 月 16 日才改回來',40,false],
  ],
  stats:[['口頭宣判','15 年','紐約南區法院'],['書面誤寫','10 年','已更正'],['欠 SEC','2.04 億美元','還不到 1%']]}),
});
