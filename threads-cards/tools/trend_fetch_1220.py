import json,urllib.request,datetime,time,sys
UA={'User-Agent':'Mozilla/5.0'}
def get(u):
    for k in range(4):
        try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=30))
        except Exception as e: err=e; time.sleep(6)
    raise err
D=lambda ts:datetime.datetime.fromtimestamp(ts,datetime.UTC).strftime('%Y-%m-%d')
def cb(p,start,end='2026-12-20',gran=86400):
    out={}
    s=datetime.datetime.fromisoformat(start);e=datetime.datetime.fromisoformat(end)
    while s<e:
        t=min(e,s+datetime.timedelta(seconds=gran*290))
        for r in get(f"https://api.exchange.coinbase.com/products/{p}/candles?granularity={gran}&start={s.isoformat()}Z&end={t.isoformat()}Z"):
            k=datetime.datetime.fromtimestamp(r[0],datetime.UTC).strftime('%Y-%m-%d %H:%M' if gran<86400 else '%Y-%m-%d'); out[k]=r[4]
        s=t
    return dict(sorted(out.items()))
def yh(s,rng='1y'):
    r=get(f"https://query1.finance.yahoo.com/v8/finance/chart/{s}?range={rng}&interval=1d")['chart']['result'][0]
    return {D(a):b for a,b in zip(r['timestamp'],r['indicators']['quote'][0]['close']) if b}
def cg(cid,days):
    r=get(f"https://api.coingecko.com/api/v3/coins/{cid}/market_chart?vs_currency=usd&days={days}&interval=daily")
    return {D(a/1000):b for a,b in r['prices']}
out={}
out['BTC']=cb('BTC-USD','2025-12-30')
out['ETH']=cb('ETH-USD','2026-11-15')
out['GALA_H']=cb('GALA-USD','2026-12-17',end='2026-12-20T09:00:00',gran=3600)
for s in ['GC=F','COIN','MSTR','^GSPC','HOOD','GEMI','ANT']: out[s]=yh(s); time.sleep(1)
for c in ['tornado-cash','spx6900','world-liberty-financial']:
    try: out[c]=cg(c,90)
    except Exception as e: out[c]={'err':str(e)}
    time.sleep(8)
json.dump(out,open(sys.argv[1],'w'))
print({k:(len(v),list(v)[-1] if v else None) for k,v in out.items()})
