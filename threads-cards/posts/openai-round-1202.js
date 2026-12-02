// FT（Reuters、Yahoo、CoinDesk 轉述）：OpenAI 募資目標由 300 億美元、估值至少 1.4 兆，下修到最多 200 億、估值 1.25 兆，仍難完成；IPO 延到 2027 上半年；上季營業虧損約 135 億 vs Anthropic 5.67 億
const card=require('./lib-barcard.js');
POST({
  caption:'OpenAI 募資變難了。',
  theme:'ink',width:1600,height:900,
  title:'OpenAI 下修募資目標，還是收不齊',titleSize:54,titleY:100,
  footer:['',''],
  draw:card({
    bars:[['原本目標',300,'300 億美元',false],['下修後',200,'最多 200 億美元',true]],
    range:[0,350],ticks:[0,50,100,150,200,250,300,350],fmt:v=>v+' 億',
    stats:[['估值','1.25 兆美元','原本至少 1.4 兆'],['IPO','延到 2027 上半年','據 FT'],['上季營業虧損','約 135 億美元','Anthropic 5.67 億']],
  }),
});
