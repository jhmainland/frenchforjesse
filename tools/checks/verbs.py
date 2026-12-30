"""The Verbs page: every table opens, and twelve rounds of practice can be answered right and wrong."""
from playwright.sync_api import sync_playwright as P
import pathlib
U='file://'+str(pathlib.Path(__file__).resolve().parents[2]/'index.html')
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page(viewport={'width':1200,'height':900});er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto(U+'#verbs');g.wait_for_timeout(400)
    for v,f in g.evaluate("VERBS.flatMap(g=>g.verbs.map(w=>[w.v,verbForms(g,w.v).map(x=>x.join(''))]))"):
        g.locator(f'[data-a=vpick][data-v="{v}"]').click();print(v+':',', '.join(f))
        assert all(x in g.inner_text('main') for x in f),v
    bad=[]
    for n in range(12):
        s=g.evaluate("""[...document.querySelectorAll('fieldset.gap')].map(f=>{const who=f.querySelector('label').innerText.trim(),v=f.querySelector('.note').innerText.split(',')[0],p={J:0,T:1,E:2,O:2,N:3,V:4}[who[0]]??(who.startsWith('Ils')?5:2),k=who==='Elles'?5:p,G=VERBS.find(G=>G.verbs.some(w=>w.v===v));return[[who+' '+v,verbForms(G,v)[k].join('')],f.querySelector('input').id]})""")
        for i,(q,d) in enumerate(s):g.fill('#'+d,'xx' if i==0 else q[1])
        g.click('[data-a=vcheck]');a='5 of 6.' in g.inner_text('main') and not g.locator('main img[src*=tick]').count()
        g.click('[data-a=vagain]');g.fill('#'+s[0][1],s[0][0][1]);g.click('[data-a=vcheck]');c='6 of 6.' in g.inner_text('main') and g.locator('main img[src*=tick]').count()==1
        if not(a and c):bad.append(n)
        if n<2:print([x[0] for x in s])
        g.click('[data-a=vnew]')
    print('bad',bad,'ERR',er)
