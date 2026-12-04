// Unchained、Cointelegraph、Bitrue：Christensen 控股公司 Calteram 自 stUSDS 池借款，提領卡住；11/23 發文 This is on me；Galaxy 領投約 1.03 億美元買下約 32.3 億 SKY，所得大多用於還 stUSDS 借款
const card=require('./lib-textcard.js');
POST({
  caption:'創辦人自己借錢，存款人領不出來。',
  theme:'ink',width:1600,height:900,
  title:'創辦人借錢，存款人領不出來',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['Sky（前 MakerDAO）共同創辦人 Rune Christensen',34,false],
    ['他的公司從 stUSDS 池子借走大筆資金',40,true],
    ['11 月底存款人提領卡住，他發文：「這是我的責任」',32,false],
    ['最後賣掉約 1 億美元 SKY 給 Galaxy',44,true],
    ['才把借的錢還回池子',36,false],
  ],
  stats:[['賣給 Galaxy','約 1.03 億','美元的 SKY'],['數量','約 32 億顆','SKY'],['結果','暫停新借款','stUSDS']]}),
});
