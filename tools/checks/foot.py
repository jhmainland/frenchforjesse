"""The footer has the same colour as the band above it, and previous and next links stay inside a chapter."""
from playwright.sync_api import sync_playwright as P
from PIL import Image
import io,pathlib
U='file://'+str(pathlib.Path(__file__).resolve().parents[2]/'index.html')
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');er=[];bad=[];cross=[]
    g=b.new_page(viewport={'width':1000,'height':700});g.on('pageerror',lambda e:er.append(str(e)));g.goto(U);g.wait_for_timeout(300)
    for h in['home','course','volume-1','unit-1','unit-3','unit-1-1','unit-9-5','delf','volume-5','sounds','flashcards','talk','exams']:
        g.evaluate("h=>location.hash=h",h);g.wait_for_timeout(250);g.evaluate("scrollTo(0,99999)");g.wait_for_timeout(150);r=g.evaluate("document.querySelector('footer').getBoundingClientRect().top")
        im=Image.open(io.BytesIO(g.screenshot())).convert('RGB')
        if 5<r<695 and im.getpixel((5,int(r)-6))!=im.getpixel((5,int(r)+6)):bad.append(h)
    for h in g.evaluate("UNITS.flatMap((u,i)=>[u.first,...u.lessons].map(l=>`unit-${i+1}-${l.n}`))"):
        g.evaluate("h=>location.hash=h",h);g.wait_for_timeout(15);c=h.rsplit('-',1)[0]
        cross+=[(h,x) for x in g.evaluate("[...document.querySelectorAll('.topline a')].map(a=>a.getAttribute('href'))") if not(x=='#'+c or x.startswith(f'#{c}-'))]
    print('footer mismatches',bad,'cross-chapter links',cross,'ERR',er)
