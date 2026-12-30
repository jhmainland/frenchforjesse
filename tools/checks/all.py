"""Each volume's "See all lessons" button lists every lesson of the volume once, in order, and hides them again."""
from playwright.sync_api import sync_playwright as P
import pathlib
U='file://'+str(pathlib.Path(__file__).resolve().parents[2]/'index.html')
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');bad=[];er=[]
    for w in(1200,390):
        g=b.new_context(viewport={'width':w,'height':900}).new_page();g.on('pageerror',lambda e:er.append(str(e)));L='.everyl .lessons a[href^="#unit"]'
        for n in range(1,6):
            g.goto(U+f'#volume-{n}');g.wait_for_timeout(300);g.click(f'#vall-{n}')
            want=g.evaluate(f"UNITS.flatMap((u,i)=>u.lv==={n}?[u.first,...u.lessons].map(l=>`#unit-${{i+1}}-${{l.n}}`):[])");got=g.eval_on_selector_all(L,"a=>a.map(x=>x.getAttribute('href'))")
            if want!=got or len(got)!=len(want) or g.evaluate('document.documentElement.scrollWidth')>w:bad.append((w,n,len(got)))
            if n==1:g.screenshot(path=f'/tmp/all-{w}.png',full_page=True)
            g.click(L+' >> nth=9');g.go_back();g.wait_for_timeout(100)
            if g.locator(L).count()!=len(want):bad.append((w,n,'not open after going back'))
            g.click(f'#vall-{n}')
            if g.locator(L).count():bad.append((w,n,'still open'))
    print('bad',bad,'ERR',er)
