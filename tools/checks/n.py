"""Every page loads: no errors, no undefined text, nothing wider than the screen (1000 and 375 px)."""
from playwright.sync_api import sync_playwright as P
import pathlib
U='file://'+str(pathlib.Path(__file__).resolve().parents[2]/'index.html')
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for w in(1000,375):
        g=b.new_context(viewport={'width':w,'height':800}).new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]));g.on('requestfailed',lambda r:r.url.startswith('file:') and er.append('missing '+r.url))
        g.goto(U+'#home');g.wait_for_timeout(500);print(er[:3],g.inner_text('h1'))
        R=g.evaluate("[...UNITS.flatMap((u,i)=>['unit-'+(i+1),...[u.first,...u.lessons].map(l=>`unit-${i+1}-${l.n}`)]),'home','course','volume-1','volume-2','volume-3','volume-4','volume-6','volume-5',...BONUS.map((b,i)=>'tense-'+(i+1)),'delf','pro','grammar','dictionary','languages','verbs','sounds','flashcards','talk','exams']");bad=[]
        for h in R:
            g.evaluate('h=>location.hash=h',h);g.wait_for_timeout(20);t=g.inner_text('main')
            if 'undefined' in t or 'NaN' in t or ('Tok Pisin' in t and h!='languages') or not g.locator('h1').count() or g.evaluate('document.documentElement.scrollWidth')>w:bad.append(h)
        print(w,len(R),'pages, bad',bad,er)
