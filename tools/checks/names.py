"""Names: hidden until names.js is filled in; then progress follows a name between two devices, nothing is overwritten, the welcome screen says when a username is taken or unknown, and being offline loses nothing. The database is a stand-in."""
from playwright.sync_api import sync_playwright as P
import pathlib,json,re
U='file://'+str(pathlib.Path(__file__).resolve().parents[2]/'index.html')
DB={};down=[False];bad=[];er=[]
def want(ok,*x):
    if not ok:bad.append(x)
def serve(r):
    if down[0]:return r.abort()
    n=re.search(r'/learners/([^?]+)',r.request.url)[1];H={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*','Access-Control-Allow-Methods':'*'};m=r.request.method
    if m=='OPTIONS':return r.fulfill(status=200,headers=H)
    if m=='PATCH':
        b=json.loads(r.request.post_data)['fields'];k=re.findall('fieldPaths=([a-z_]+)',r.request.url);want(set(b)==set(k) and 'at' in b and set(b)<={'at','name','fr','tpi','tpi_fr'} and re.fullmatch('[a-z0-9-]{3,30}',n),'shape',n);DB[n]={**DB.get(n,{}),**b}
    r.fulfill(status=200 if n in DB else 404,headers=H,content_type='application/json',body=json.dumps({'fields':DB.get(n)}))
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    g=b.new_page();g.goto(U+'#course');g.wait_for_timeout(300);on=g.evaluate('!!CLOUD.project');want(on or not g.locator('.me').count(),'hidden while empty')
    def device(w):
        c=b.new_context(viewport={'width':w,'height':900});c.add_init_script("window.CLOUD={project:'test',key:'k',test:1}");c.route('https://firestore.googleapis.com/**',serve);g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)));g.goto(U+'#course');g.wait_for_timeout(400);return g
    S=lambda g:g.evaluate("JSON.parse(localStorage.getItem('fr-jesse-1'))");N=lambda g:g.evaluate('NAMES.me');cloud=lambda n:json.loads(DB[n]['fr']['stringValue'])
    def finish(g,js):g.evaluate("""js=>{const s=JSON.parse(localStorage.getItem('fr-jesse-1')||'{"ord":2,"done":{},"les":{}}');new Function('s',js)(s);localStorage.setItem('fr-jesse-1',JSON.stringify(s))}""",js);g.reload();g.wait_for_timeout(500)
    a,c=device(390),device(1200);M=lambda g:g.inner_text('main');W=lambda g:g.wait_for_timeout(350)
    def enter(g,mode,n):g.click(f'#mem-{mode}');mode=='new' and g.fill('#me-first','zoé');g.fill('#me-in',n);g.keyboard.press('Enter');W(g)
    for g,x in((a,'0'),(c,'1')):
        want('Bienvenue' in M(g) and not g.locator('.shelf').count(),'welcome first');want(g.evaluate('document.documentElement.scrollWidth<=innerWidth'),'wide');g.screenshot(path=f'/tmp/t/me{x}.png')
    enter(a,'in','zoe paris');want('There is no username' in M(a),'unknown');enter(a,'new','a!');want('at least three' in M(a),'short')
    enter(a,'new','Zoé Paris');want(a.locator('#nav-out').is_visible() and a.inner_text('#nav-out')=='Sign out' and 'Signed in as' not in M(a) and not a.locator('.me').count() and 'zoe-paris' in DB,'made');a.screenshot(path='/tmp/t/me2.png')
    want(DB['zoe-paris']['name']['stringValue']=='Zoé','first name kept');a.evaluate("location.hash='home'");W(a);want('Bonjour Zoé' in M(a) and 'Hello Zoé!' in M(a),'greeted',M(a)[:200]);a.evaluate("location.hash='course'");W(a)
    finish(a,"s.done={0:true};s.les={'1-1':true}");want(cloud('zoe-paris')['les']=={'1-1':True},'sent on load')
    c.click('[data-a=meskip]');want(c.locator('.shelf').count() and c.locator('#me-in').count(),'carry on without');finish(c,"s.les={p1:true}");want(c.locator('.shelf').count(),'not asked again')
    enter(c,'new','zoe paris');want('already taken' in M(c) and not N(c),'taken');c.screenshot(path='/tmp/t/me3.png')
    enter(c,'in','zoe paris');want(S(c)['les']=={'p1':True,'1-1':True} and S(c)['done']=={'0':True} and cloud('zoe-paris')['les']=={'p1':True,'1-1':True},'merged both ways')
    c.evaluate("location.hash='dictionary'");c.wait_for_timeout(200);k=c.evaluate("[...document.querySelectorAll('.sw[aria-checked=true]')][0].dataset.k");n=int(c.inner_text('#rv-n').split()[0]);c.click(f'.sw[data-k="{k}"]');c.wait_for_timeout(3300);want(len(cloud('zoe-paris')['rw'])==1,'switch sent')
    a.reload();a.wait_for_timeout(500);a.evaluate("location.hash='dictionary'");a.wait_for_timeout(200);want(int(a.inner_text('#rv-n').split()[0])==n-1 and a.get_attribute(f'.sw[data-k="{k}"]','aria-checked')=='false','words follow to the other device')
    a.evaluate("location.hash='course'");a.wait_for_timeout(100)
    down[0]=True;finish(a,"s.les['1-3']=true");want('safe on this device' in a.inner_text('.me') and S(a)['les'].get('1-3'),'offline');a.click('#nav-out');a.wait_for_timeout(300);want('still signed in' in a.inner_text('.peek') and N(a),'no sign-out while offline')
    down[0]=False;finish(c,"s.les['1-2']=true");a.reload();a.wait_for_timeout(500);want(set(cloud('zoe-paris')['les'])=={'p1','1-1','1-2','1-3'},'both kept',cloud('zoe-paris')['les'])
    a.click('#nav-out');a.wait_for_timeout(400);want(a.locator('#me-in').count() and not S(a)['les'] and not N(a),'switch name');want('Bienvenue' in M(a) and 'signed out' in M(a),'welcome again');enter(a,'new','john-4821');want('fr' not in DB['john-4821'] and len(cloud('zoe-paris')['les'])==4,'second learner starts clean')
    d=device(390);down[0]=True;enter(d,'in','zoe paris');want('could not be checked' in M(d),'offline at the door');d.click('[data-a=meskip]');want(d.locator('.shelf').count(),'never locked out');down[0]=False
    for g in(a,c):g.evaluate("location.hash='course'");g.wait_for_timeout(100);want(g.evaluate('document.documentElement.scrollWidth<=innerWidth'),'wide')
    print('bad',bad,'ERR',er)
