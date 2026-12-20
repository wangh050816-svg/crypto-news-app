const {chromium}=require('playwright');
const L=JSON.parse(process.argv[2]);
(async()=>{const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:1400,height:1100},deviceScaleFactor:1,userAgent:'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36'});
for(const [name,sym,range] of L){const p=await ctx.newPage();
 try{const r=await p.goto('https://www.tradingview.com/symbols/'+sym+'/',{waitUntil:'domcontentloaded',timeout:60000});await p.waitForTimeout(6000);
  if(r.status()!==200){console.log(name,'HTTP',r.status());await p.close();continue}
  if(range){const btn=p.getByText(range,{exact:true}).first();try{await btn.click({timeout:5000});await p.waitForTimeout(3500);}catch(e){console.log(name,'no range btn')}}
  const top=await p.evaluate(()=>{const h=document.querySelector('h1');return h?h.getBoundingClientRect().top+scrollY-30:120});
  const bot=await p.evaluate(()=>{const e=[...document.querySelectorAll('*')].find(x=>x.childElementCount===0&&/^All time$/.test(x.textContent.trim()));return e?e.getBoundingClientRect().bottom+scrollY+50:950});
  await p.screenshot({path:'site/'+name+'.png',clip:{x:0,y:Math.max(0,top),width:1400,height:Math.min(1000,bot-top)},fullPage:true});
  console.log(name,await p.title());
 }catch(e){console.log(name,'ERR',e.message.slice(0,100))}
 await p.close();}
await b.close();})();
