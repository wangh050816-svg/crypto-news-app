// 在金十首頁「市場快訊」找含關鍵字的條目，逐則截圖（只截元素，不改內容）。用法：node jin10_flash.js "<正則>" <輸出檔名前綴>
const {chromium}=require('playwright');const fs=require('fs');
const kw=new RegExp(process.argv[2]);const out=process.argv[3];
(async()=>{const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:1400,height:1100},deviceScaleFactor:2,locale:'zh-CN',userAgent:'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36'});
const p=await ctx.newPage();await p.goto('https://www.jin10.com/',{waitUntil:'domcontentloaded',timeout:60000});await p.waitForTimeout(8000);
for(let i=0;i<25;i++){await p.mouse.wheel(0,2500);await p.waitForTimeout(900);}
const items=await p.$$('.jin-flash-item-container');console.log('items',items.length);
let n=0;
for(const it of items){const t=(await it.innerText()).replace(/\s+/g,' ');
 if(kw.test(t)){n++;console.log(n,t.slice(0,160));await it.scrollIntoViewIfNeeded();await it.screenshot({path:`${out}-${n}.png`});}}
await b.close();})();
