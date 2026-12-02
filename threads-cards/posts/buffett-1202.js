// Berkshire Hathaway 官方公告（BusinessWire）：Warren Buffett 12/1 辭世，享壽 96 歲；2025 年底卸任執行長，今年卸任董事長；Greg Abel 領導公司；2006 年承諾捐出 99% 財富；2018/5/5 股東會稱比特幣「可能是老鼠藥的平方」（NPR、Fox Business、CNBC 2018）
const card=require('./lib-textcard.js');
POST({
  caption:'奧馬哈先知辭世。',
  theme:'ink',width:1600,height:900,
  title:'巴菲特辭世，享壽 96 歲',titleSize:56,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['波克夏 12/1 正式公告',44,true],
    ['2025 年底才卸任執行長',32,false],
    ['現在由 Greg Abel 帶領公司',44,false],
    ['他對比特幣的評語：老鼠藥的平方',44,false],
    ['2018 年波克夏股東會',32,false],
  ],
  stats:[['享壽','96 歲','12/1 辭世'],['接班人','Greg Abel','已接任執行長'],['捐出財富','99%','2006 年承諾']]}),
});
