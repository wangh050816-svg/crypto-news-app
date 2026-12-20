// CBS News 12/18、動區 12/20（引彭博億萬富豪指數、FactSet）：Daniela Amodei 身家逾 330 億美元，美國白手起家女首富；約 2.4 億股、持股約 1.3%；IPO 價 83 美元；6 月身家 155 億；曾任 Stripe 風險管理、OpenAI 多職；UC Santa Cruz 英國文學。Yahoo：ANT 12/18 收 155.07
const card=require('./lib-textcard.js');
POST({caption:'Anthropic 總裁的身家。',theme:'ink',width:1600,height:900,
  title:'英國文學系畢業，成了美國白手起家女首富',titleSize:52,titleY:100,footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Anthropic 總裁 Daniela Amodei',44,true],
    ['彭博估她身家超過 330 億美元',40,false],
    ['手上約 2.4 億股，股價從 IPO 漲了快 9 成',40,false],
    ['6 月時身家約 155 億美元',48,true],
    ['半年翻倍以上',36,false],
  ],
  stats:[['身家','逾 330 億美元','彭博億萬富豪指數'],['持股','約 2.4 億股','約 1.3%'],['股價','83 → 155.07','IPO 價到週五收盤']]}),
});
