# descarcă de pe Wikimedia Commons fotografiile libere din listă, la 900 px
import json,os,time,urllib.request,urllib.parse,re,unicodedata
os.chdir(os.path.dirname(os.path.abspath(__file__)));os.makedirs('fotografii',exist_ok=True);L=json.load(open('fotografii.json'));n=0
for i,f in enumerate(L):
    d='fotografii/%02d.jpg'%i
    if os.path.exists(d):n+=1;continue
    u='https://commons.wikimedia.org/wiki/Special:FilePath/'+urllib.parse.quote(f['f'].replace(' ','_'))+'?width=900'
    try:
        r=urllib.request.Request(u,headers={'User-Agent':'BucurestiulDemolat/1.0 (https://github.com/asociatia-aiparte/bucurestiul-demolat)'});b=urllib.request.urlopen(r,timeout=60).read()
        if len(b)<3000:raise ValueError('fișier prea mic')
        open(d,'wb').write(b);n+=1
    except Exception as e:print('  nu a mers:',f['f'][:60],e)
    time.sleep(1)
print(n,'din',len(L),'fotografii libere sunt în dosarul „fotografii”.')
