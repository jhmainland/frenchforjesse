"""The open book on each volume page: no lesson marks on chapters, rows level across the pages and evenly spread, nothing sideways."""
from playwright.sync_api import sync_playwright as P
import pathlib
U='file://'+str(pathlib.Path(__file__).resolve().parents[2]/'index.html')
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');bad=[];er=[]
    for w in(1200,920,800,390):
        g=b.new_page(viewport={'width':w,'height':900});g.on('pageerror',lambda e:er.append(str(e)));g.goto(U)
        for n in range(1,6):
            g.evaluate('h=>location.hash=h',f'volume-{n}');g.wait_for_timeout(200)
            r=g.evaluate("[...document.querySelectorAll('.book .pg')].map(p=>[...p.querySelectorAll('a')].map(a=>{const r=a.getBoundingClientRect(),s=a.firstElementChild.getBoundingClientRect();return[Math.round(r.top),Math.round(r.height),s.bottom<=r.bottom+1]}))")
            flat=[a for q in r for a in q]
            if g.locator('.book .pd').count() or len(flat)!=4 or not all(a[2] for a in flat) or g.evaluate('document.documentElement.scrollWidth')>w or w>760 and max(a[1] for a in flat)-min(a[1] for a in flat)>4 or w>760 and [a[0] for a in r[0]]!=[a[0] for a in r[1]]:bad.append((w,n,r))
            if n==2:g.screenshot(path=f'/tmp/book-{w}.png',full_page=True)
            g.click(f'#vall-{n}')
            if g.locator('.everyl .pd').count()<32:bad.append((w,n,'marks missing from the lessons'))
    print('bad',bad,'ERR',er)
