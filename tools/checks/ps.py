"""No lesson shows the same picture of Jean-Pierre twice, whatever state it is in."""
from playwright.sync_api import sync_playwright as P
import pathlib,collections
U='file://'+str(pathlib.Path(__file__).resolve().parents[2]/'index.html')
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_page(viewport={'width':1000,'height':900});er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto(U);g.wait_for_timeout(300);bad=[]
    for h in g.evaluate("UNITS.flatMap((u,i)=>[u.first,...u.lessons].map(l=>`unit-${i+1}-${l.n}`))"):
        g.evaluate("h=>location.hash=h",h);g.wait_for_timeout(15)
        for a in(None,'skipjumble','wqstart'):
            if a:g.locator(f'[data-a={a}]').first.click()
            c=collections.Counter(g.evaluate("[...document.querySelectorAll('main img[src^=\"guide/\"]')].map(e=>e.getAttribute('src'))"));d=[k for k,n in c.items() if n>1]
            if d:bad.append((h,a,d))
    print('repeated',bad,'ERR',er)
