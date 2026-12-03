// 孫宇晨 12/2 悼念巴菲特，回憶 2019 年以約 457 萬美元拍下巴菲特慈善午餐；巴菲特事後告訴 CNBC 他不持有任何加密貨幣、那頓飯沒讓他改變想法（crypto.news、Coin Alert News）
const card=require('./lib-textcard.js');
POST({
  caption:'457 萬美元的一頓飯。',
  theme:'ink',width:1600,height:900,
  title:'孫宇晨 457 萬美元吃一頓飯，巴菲特到最後都沒買比特幣',titleSize:46,titleY:100,
  footer:['',''],
  draw:card({y0:230,gap:26,lines:[
    ['2019 年：孫宇晨拍下巴菲特午餐',44,false],
    ['花了約 457 萬美元',44,true],
    ['飯後巴菲特對 CNBC 說',32,false],
    ['手上沒有任何加密貨幣',44,false],
    ['那頓飯也沒讓他改變想法',32,false],
  ],
  stats:[['午餐價格','約 457 萬','美元，2019 年'],['巴菲特持幣','0','他自己說的'],['孫宇晨','發文悼念','12/2']]}),
});
