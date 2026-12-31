// 下載金十本週「重要事件週曆壁紙」高清版（深色版第 10 張），只下載不修改
// 用法：node jin10_wall.js <輸出資料夾>   → <資料夾>/jin10-wall-<週一日期>.jpg
const {chromium}=require('playwright');const fs=require('fs'),https=require('https');
const dir=process.argv[2]||'.';const UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({locale:'zh-CN',userAgent:UA});const p=await ctx.newPage();
await p.goto('https://rili.jin10.com/',{waitUntil:'domcontentloaded',timeout:60000});await p.waitForTimeout(6000);
const thumb=await p.$$eval('img',x=>x.map(i=>i.src).find(s=>/showbox\/bizhi\//.test(s)));await b.close();
if(!thumb){console.log('找不到壁紙');process.exit(1)}
const wk=thumb.match(/bizhi\/([\d-]+)\//)[1];const url=`https://cdn.jin10.com/showbox/bizhi/${wk}/1920_1080_10.jpg`;
const out=`${dir}/jin10-wall-${wk}.jpg`;
https.get(url,{headers:{'User-Agent':UA,Referer:'https://xnews.jin10.com/'}},r=>{if(r.statusCode!==200){console.log('HTTP',r.statusCode);process.exit(1)}
 r.pipe(fs.createWriteStream(out)).on('finish',()=>console.log(out,url))});})();
