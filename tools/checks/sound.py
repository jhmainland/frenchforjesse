"""Sound, with a pretend phone voice in each of the ways phones misbehave. It cannot test a real voice."""
from playwright.sync_api import sync_playwright as P
import pathlib
U='file://'+str(pathlib.Path(__file__).resolve().parents[2]/'index.html')
FAKE="""(mode)=>{const log=window.LOG=[];class Utt{constructor(t){this.text=t}};const ls={};let q=[],cur=null,lastCancel=-1e9,asked=0;
const next=()=>{if(cur||!q.length)return;cur=q.shift();if(!cur.dead&&mode!=='noevents')cur.onstart?.();const me=cur;setTimeout(()=>{if(cur!==me)return;cur=null;if(!me.dead&&mode!=='noevents')me.onend?.();next()},400)};
const s={get speaking(){return !!cur},get pending(){return q.length>0},getVoices(){return mode==='late'&&asked++<1?[]:[{lang:'en-US'},{lang:mode==='android'?'fr_FR':'fr-FR'}]},resume(){},cancel(){q=[];cur=null;lastCancel=performance.now()},
speak(u){if(mode==='dead')return;if(performance.now()-lastCancel<50){log.push('LOST '+u.text);return}log.push([u.lang,u.voice?.lang,u.text].join('|'));q.push(u);setTimeout(next,20)},addEventListener(k,f){ls[k]=f}};
Object.defineProperty(window,'speechSynthesis',{value:s});Object.defineProperty(window,'SpeechSynthesisUtterance',{value:Utt})}"""
with P() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');bad=[];er=[]
    for mode in('good','noevents','late','android','dead'):
        c=b.new_context(viewport={'width':390,'height':800},user_agent='Mozilla/5.0 (iPhone)' if mode=='good' else None);c.add_init_script(f'({FAKE})("{mode}")')
        if mode=='good':c.add_init_script("window.claude={use:async n=>n==='sample'?{complete:async()=>({}),stream:async()=>({}),create:async()=>({})}:null}")
        g=c.new_page();g.on('pageerror',lambda e:er.append((mode,str(e))));g.goto(U+'#unit-1-1');g.wait_for_timeout(400);k=g.locator('main .spk');on=lambda:g.locator('.spk.on').count();L=lambda:g.evaluate('LOG')
        k.nth(0).click();g.wait_for_timeout(150)
        if mode=='dead':
            g.wait_for_timeout(3200)
            if on() or not g.locator('#snd').count():bad.append('dead: no message')
            continue
        if on()!=1 or g.locator('#snd').count()!=(mode=='good'):bad.append((mode,'first',on(),L()))
        k.nth(1).click();g.wait_for_timeout(250)
        if on()!=1 or len(L())<2 or any('LOST' in x for x in L()):bad.append((mode,'switching',L()))
        g.wait_for_timeout(1700)
        if on():bad.append((mode,'stuck on'))
        n=len(L());k.nth(1).click();g.wait_for_timeout(200)
        if len(L())<=n or on()!=1:bad.append((mode,'second play'))
        k.nth(1).click();g.wait_for_timeout(100)
        if on() or g.evaluate('speechSynthesis.speaking'):bad.append((mode,'stop'))
        if any(not x.startswith('fr-FR|fr') for x in L()):bad.append((mode,'language',L()))
        if mode=='good':
            g.evaluate("LOG.length=0;location.hash='exams'");g.wait_for_timeout(200);g.locator('[data-a=start]').nth(4).click();g.wait_for_timeout(300);g.click('[data-a=play]');g.wait_for_timeout(300)
            N=g.evaluate("[LOG.map(x=>x.split('|')[2]).join(' '),EXAMS[5].listening,LOG.length].map(x=>x.replace?x.replace(/\\s+/g,''):x)")
            if N[0]!=N[1]:bad.append(('exam text',N))
            print('exam pieces',N[2])
    print('bad',bad,'ERR',er)
