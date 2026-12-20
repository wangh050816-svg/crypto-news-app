import json,glob
T='12/21 00:20 截圖'
TV={
 'btc':('BTCUSD','比特幣 1 個月走勢'),'eth':('ETHUSD','以太坊 1 個月走勢'),
 'coin':('NASDAQ-COIN','Coinbase 股價 1 個月'),'hood':('NASDAQ-HOOD','Robinhood 股價 1 個月'),
 'gemi':('NASDAQ-GEMI','Gemini 股價 3 個月'),'ant':('NASDAQ-ANT','Anthropic 股價 1 個月（11/19 上市）'),
 'mstr':('NASDAQ-MSTR','Strategy 股價今年以來'),'gold':('COMEX-GC1!','黃金期貨 3 個月'),
 'gala':('GALAUSDT','GALA 1 週走勢'),'spx':('SPX6900USD','SPX6900 3 個月'),
 'torn':('TORNUSDT','TORN 1 個月（HTX 報價最後更新 12/16）'),'wlfi':('WLFIUSD','WLFI 3 個月'),
}
def im(k):
  sym,cap=TV[k]
  return {'src':f'img/tv-{k}.png','type':'網站走勢圖','caption':f'{cap}，{T}','source':{'label':'TradingView','url':f'https://www.tradingview.com/symbols/{sym}/'}}
RH={'src':'img/robinhood-agentic.png','type':'官方圖','caption':'Robinhood 官方新聞稿 12/17','source':{'label':'Robinhood','url':'https://robinhood.com/newsroom/robinhood-muse-chatgpt-grokbot'}}
POSTS={'2026-12-16-storm-jan8':['torn'],'2026-12-17-ai-ecdlp':['btc'],'2026-12-17-drake-tornado':['torn','eth'],
 '2026-12-17-gemini-notes':['gemi','btc'],'2026-12-17-murad-spx':['spx'],'2026-12-17-robinhood-bank':['hood'],
 '2026-12-18-coinbase-agentic':['coin'],'2026-12-18-eth-no2':['eth'],'2026-12-19-coinbase-au10tix':['coin'],
 '2026-12-19-eth-rally':['eth','btc'],'2026-12-19-sun-witkoff':['wlfi'],'2026-12-20-amodei':['ant'],
 '2026-12-20-crypto-stocks':['mstr','coin'],'2026-12-20-defi-hacks':['gala'],'2026-12-20-tether-reserve':['btc','gold']}
BR={('2026-12-20-am',2):['btc','eth'],('2026-12-20-am',3):['btc'],('2026-12-20-pm',2):[RH,'hood'],
 ('2026-12-20-pm',3):['ant'],('2026-12-20-pm',5):['btc'],('2026-12-20-pm',6):['eth']}
ops=[]
def ld(p):
  raw=json.load(open(p)); return raw,(raw['data'] if 'data' in raw else raw)
def sv(p,raw,d):
  if 'data' in raw: raw['data']=d
  else: raw=d
  json.dump(raw,open(p,'w'),ensure_ascii=False,indent=1)
for pid,ks in POSTS.items():
  p=f'snapam/posts/{pid}.json'; raw,d=ld(p)
  ims=[x for x in d.get('images',[]) if not x['src'].startswith('img/tv-')]
  ims+= [im(k) for k in ks]; d['images']=ims; sv(p,raw,d)
  ops.append({'op':'update','collection':'posts','doc_id':pid,'data':{'images':ims}})
for bid in ['2026-12-20-am','2026-12-20-pm']:
  p=f'snapam/briefs/{bid}.json'; raw,d=ld(p)
  for (b,i),ks in BR.items():
    if b==bid: d['items'][i]['images']=[k if isinstance(k,dict) else im(k) for k in ks]
  sv(p,raw,d)
  ops.append({'op':'update','collection':'briefs','doc_id':bid,'data':{'items':d['items']}})
json.dump(ops,open('img1220/tvops.json','w'),ensure_ascii=False)
print(len(ops))
