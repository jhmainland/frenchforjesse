"""Drills: ten questions a lesson, at least five of them verbs, no question twice, every right answer accepted with and without accents, right answers stay locked."""
from playwright.sync_api import sync_playwright as P
import collections,pathlib,unicodedata
U='file://'+str(pathlib.Path(__file__).resolve().parents[2]/'index.html')
plain=lambda s:''.join(c for c in unicodedata.normalize('NFD',s) if not unicodedata.combining(c)).replace('’',"'")
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page(viewport={'width':1200,'height':900});er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto(U);g.wait_for_timeout(300)
    L=g.evaluate("UNITS.flatMap((u,i)=>[u.first,...u.lessons].map(l=>`unit-${i+1}-${l.n}`))");C=collections.Counter();V=[];bad=[];AN=g.evaluate("DRILLS.map(u=>u.map(x=>x.map(q=>q[1])))")
    for n,h in enumerate(L):
        g.evaluate("h=>location.hash=h",h);g.wait_for_timeout(15);ids=g.evaluate("[...document.querySelectorAll('[data-gap]')].map(e=>e.id)");a=[]
        ch,le=h.split('-')[1:];VQ=dict((k,q) for q,k in g.evaluate('([i,n])=>verbDrill(i,n,10-document.querySelectorAll("[data-gap]").length+document.querySelectorAll("[id*=-dr-v-]").length)',[int(ch)-1,int(le)+1]))
        for d in ids:
            if '-dr-v-' in d:w=VQ[d.split('-dr-v-')[1]][1];V.append((h,VQ[d.split('-dr-v-')[1]][0],w))
            else:x=d.split('-dr-')[1].split('-');w=AN[int(x[0])][int(x[1])][int(x[2])]
            a.append(w if '-v-' not in d else d);g.fill(f'[id="{d}"]',plain(w) if n%2 else w)
        C[len(a)]+=1
        if len({w.lower() for w in a})<len(a):bad.append((h,a))
        g.click('[data-a=dcheck]')
        if g.locator('.gap input.ok').count()!=len(a):bad.append((h,'not all right'))
    g.evaluate("location.hash='unit-5-2'");g.wait_for_timeout(100);g.click('[data-a=again][data-k$=dr]');I=g.evaluate("[...document.querySelectorAll('[data-gap]')].map(e=>e.id)")
    x=I[0].split('-dr-')[1].split('-');g.fill(f'[id="{I[0]}"]',AN[int(x[0])][int(x[1])][int(x[2])]);g.fill(f'[id="{I[1]}"]','zzz');g.click('[data-a=dcheck]');g.click('[data-a=again][data-k$=dr]')
    print('sizes',dict(C),'bad',bad);print('locked after one right answer:',g.evaluate("[...document.querySelectorAll('[data-gap]')].map(e=>e.disabled)"));print('ERR',er)
    open('/tmp/verbq.txt','w').write('\n'.join(f'{h}: {q} = {w}' for h,q,w in V))
