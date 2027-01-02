# scoate blocurile de text din nou/index.html: cheie = 6 cifre din sha1 al conținutului
import re,hashlib,sys
from html.parser import HTMLParser
S=open(__import__('os').path.dirname(__import__('os').path.dirname(__import__('os').path.abspath(__file__)))+'/nou/index.html').read();i0=S.index('<body>');i1=S.index('<script type="importmap">')
BL={'h1','h2','h3','h4','p','li','label','button','figcaption','legend','option','strong','span','div','b','a'}
VOID={'img','input','br','meta','link','hr','source'}
INL={'a','b','strong','em','i','br','span'}
class N:
    def __init__(s,t,a,p,o,oe):s.t=t;s.a=dict(a);s.p=p;s.o=o;s.oe=oe;s.k=[];s.txt=False
class P(HTMLParser):
    def __init__(s):super().__init__(convert_charrefs=False);s.root=N('root',[],None,0,0);s.c=s.root;s.off=[0];[s.off.append(s.off[-1]+len(l)) for l in B.split('\n') for l in [l+'\n']]
    def pos(s):l,c=s.getpos();return s.off[l-1]+c
    def handle_starttag(s,t,a):
        o=s.pos();oe=o+len(s.get_starttag_text());n=N(t,a,s.c,o,oe);s.c.k.append(n)
        if t in VOID:n.e=oe
        else:s.c=n
    def handle_startendtag(s,t,a):pass
    def handle_endtag(s,t):
        if t in VOID:return
        s.c.ie=s.pos();s.c=s.c.p
    def handle_data(s,d):
        if re.search(r'[A-Za-zĂÂÎȘȚăâîșț]{2,}',d):s.c.txt=True
B=S[i0:i1];p=P();p.feed(B)
out=[]
def bloc(n):
    # bloc cu text direct și numai copii în linie: îl traducem întreg
    def inl(m):return all(c.t in INL and not c.a.get('id') and inl(c) for c in m.k)
    if n.txt and inl(n):out.append(n);return
    for c in n.k:bloc(c)
    if n.txt and not inl(n) and n.t not in('root',):out.append(('mixt',n))
bloc(p.root)
H=lambda t:hashlib.sha1(t.encode()).hexdigest()[:6]
if __name__=='__main__':
    for n in out:
        if isinstance(n,tuple):n=n[1];print('MIXT',n.t,B[n.oe:n.ie][:150].replace('\n',' '));continue
        t=B[n.oe:n.ie];print(H(t),n.t,re.sub(r'https?://[^"]*','U',t)[:70])
    for m in re.finditer(r'(alt|aria-label|placeholder)="([^"]{3,})"',B):print(H(m[2]),'@',m[2])
