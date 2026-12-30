// The course engine's data. Chapters are written in volume-1.js to volume-5.js with CH({...}); build() turns them into UNITS.
//
// CH fields:  lv volume (1 to 5) · tp French title · en English title
//   tip         [text, French example, English]: a grammar tip in Lesson 1
//   idiom       "French expression|word for word|what it means|French example|English", shown on the chapter page
//   talk        the dialogue in Lesson 1, one line each: "speaker|French|English"
//   ask         two questions on the dialogue: [question, right answer, wrong, wrong, number of the line that answers it, from 0]
//   grammar     [rule, French example, English, three drill gaps "Sentence with [answer]|English;..."]. [a/b] accepts either.
//   lessons     { t title, g numbers of the grammar points taught here, w words, s sentences, n notes from François }
//     w         "word|meaning|note|other forms;..."  note: m or f (gender), mp or fp (plural), =xxx (feminine form), or any short text.
//               A gender is only shown when the article hides it, as in l'eau.
//               Other forms are irregular forms used in sentences: "aller|to go||vais,vas,va". Regular forms are recognised automatically.
//     s         "French|English" lines. Every word needs a sentence that uses it, or the page stops with an error that names the word.
//     n         [picture, heading, [paragraphs], French example, English]
// Type plain ' and a normal space before ? ! : ; and the page shows proper French typography.

/* Lower case, no accents, plain apostrophes. Used wherever French is compared. */
const fold = s => String(s).toLowerCase().replace(/\u0153/g,"oe").replace(/\u00e6/g,"ae").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\u2019/g,"'").replace(/\u00a0/g," ");
const typo = s => String(s).replace(/'/g,"\u2019");
const typoFr = s => typo(s).replace(/ ([?!:;\u00bb])/g,"\u00a0$1").replace(/\u00ab /g,"\u00ab\u00a0");
const ARTICLE = /^(?:(le|la|les|un|une|des|du|de la) |(l'|de l'))(?=.)/;
const noArticle = w => fold(w).replace(ARTICLE,"");

/* ---------- which words a sentence uses ---------- */
const ER = "e|es|ons|eons|ez|ent|er|ee|ees|ais|eais|ait|eait|ions|iez|aient|eaient|ant|era|erai|eras|erons|erez|eront|erais|erait".split("|");
const OTHER = "s|t|is|it|issons|issez|issent|i|ie|ies|u|ue|us|ues|ons|ez|ent|ais|ait|ions|iez|aient|ir|re|irai|iras|ira|irons|irez|iront|rai|ras|ra|rons|rez|ront".split("|");
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
const FORMS = new Map();
const formsOf = v => { if (FORMS.has(v)) return FORMS.get(v);
  const w = noArticle(v[0]).replace(/^(?:se |s')(?=.)/,""), out = new Set([fold(v[0]),w]), verb = /^to /.test(v[1]);
  (v[4]||[]).forEach(x=>out.add(fold(x)));
  if (/^=/.test(v[2]||"")) { const f=fold(v[2].slice(1)); out.add(f); out.add(f+"s"); }
  if (!w.includes(" ")) {
    if (verb && w.endsWith("er")) ER.forEach(e=>out.add(w.slice(0,-2)+e));
    else if (verb) { out.add(w.slice(0,-2)); OTHER.forEach(e=>out.add(w.slice(0,-2)+e)); }
    else { ["s","x","e","es"].forEach(e=>out.add(w+e)); if (w.endsWith("al")) out.add(w.slice(0,-1)+"ux"); }
  } else { out.add(w+"s"); const tail=w.replace(/^(?:avoir|etre|faire|prendre|aller|mettre|jouer|passer) /,""); if (verb && tail!==w) out.add(tail); }
  const re = new RegExp("(?:^|[^a-z0-9])("+[...out].filter(Boolean).sort((a,b)=>b.length-a.length).map(x=>reEsc(x)+(x.endsWith("'")?"":"(?![a-z0-9])")).join("|")+")");
  FORMS.set(v,re); return re; };
const uses = (sentence,v) => formsOf(v).test(fold(sentence));

/* ---------- chapters ---------- */
const UNITS = [], DRILLS = [], LISTEN = [];
const NOTE = { m:"masculine", f:"feminine", mp:"masculine plural", fp:"feminine plural" };
const pairs = s => s.trim().split("\n").map(l=>l.trim()).filter(Boolean).map(l=>{ const [a,b]=l.split("|"); if(!b) throw Error("No English for: "+l); return [typoFr(a),typo(b)]; });
const drillItem = x => { const [t,en]=x.trim().split("|"), m=t.match(/\[([^\]]+)\]/); if(!m||!en) throw Error("Drill needs [answer]|English: "+x);
  const alt=m[1].split("/").map(typoFr), q=[typoFr(t.replace(m[0],"___"))+"  ("+typo(en)+")",alt[0]]; q.alt=alt; q.tp=typoFr(t.replace(m[0],alt[0])); return q; };
function CH(c){
  const i=UNITS.length, v=[], lessons=c.lessons.map((l,n)=>{ const from=v.length;
    l.w.trim().split(";").map(x=>x.trim()).filter(Boolean).forEach(e=>{ const [w,m,note="",f=""]=e.split("|").map(x=>x.trim()); if(!m) throw Error("No meaning for "+w);
      const shown = NOTE[note] && /^l[ae] /.test(w) ? "" : NOTE[note] || (note[0]==="=" ? "feminine: "+typo(note.slice(1)) : typo(note));
      v.push([typoFr(w),typo(m),note,shown,f.split(",").map(x=>x.trim()).filter(Boolean)]); });
    const lines=pairs(l.s);
    v.slice(from).forEach(x=>{ if(!lines.some(y=>uses(y[0],x))) throw Error(`No sentence uses "${x[0]}" in Lesson ${n+1} of Chapter ${i+1}`); });
    return { title:typo(l.t), parts:[{title:typo(l.t),from,to:v.length}], from, to:v.length, lines, n, points:l.g||[],
      notes:(l.n||[]).map(([p,t,ps,fr,en])=>[p,typo(t),ps.map(typo),typoFr(fr),typo(en)]) }; });
  const three=x=>[typo(x[0]),typoFr(x[1]),typo(x[2])];
  UNITS.push({ lv:c.lv, tp:typoFr(c.tp), en:typo(c.en), g:c.grammar.map(three), tip:three(c.tip), idiom:c.idiom.split("|").map((x,i)=>i%3?typo(x):typoFr(x)), v, core:lessons[0].to,
    d:c.talk.trim().split("\n").map(l=>{ const [a,b,e]=l.trim().split("|"); return [a,typoFr(b),typo(e)]; }), first:lessons[0], lessons:lessons.slice(1) });
  DRILLS.push(c.grammar.map(g=>{ const d=g[3].split(/;(?! )/).map(drillItem); if(d.length!==3) throw Error("Three drill gaps needed: "+g[0]); return d; }));
  LISTEN.push(c.ask.map(q=>[typo(q[0]),typoFr(q[1]),typoFr(q[2]),typoFr(q[3]),typoFr(UNITS[i].d[q[4]][1])]));
}

/* A chapter's lesson: 0 is Lesson 1, then 1 is Lesson 2, and so on. */
const les=(i,n)=>+n?UNITS[i]?.lessons[n-1]:UNITS[i]?.first;
/* n below counts from 1 (Lesson 1 = 1). A lesson drills the points it teaches; one that teaches none goes back to an earlier point of its chapter. */
const introAt=(i,n)=>{ const g=les(i,n-1).points; return g.length?g:undefined; };
const pointsFor=(i,n)=>{ const g=introAt(i,n); if(g) return g; const seen=[]; for(let k=1;k<n;k++) seen.push(...(introAt(i,k)||[])); return seen.length?[seen[n%seen.length]]:[0]; };

/* ---------- Build the sentence ---------- */
/* k: "u3" is Chapter 3, Lesson 1; "u3-l2" its Lesson 3; "t5" the fifth bonus lesson (bonus.js). */
const lessonAt=k=>{const b=k.match(/^t(\d+)$/);if(b){const i=BONUS[b[1]-1][0]-1;return{i,n:BONUS[b[1]-1][1],u:UNITS[i],l:BL[b[1]-1]}}const m=k.match(/^u(\d+)(?:-l(\d+))?$/),i=m[1]-1,n=+(m[2]||0);return{i,n,u:UNITS[i],l:les(i,n)}};
const lessonKey=(i,n)=>`u${i+1}${+n?"-l"+n:""}`;
/* Five fixed sentences per lesson, always in the same order, picked from the lesson's own sentences: 3 to 9 words, together using as many of its new words as possible. */
const FIVE=5, JUMBLE={}, wordCount=t=>t.split(" ").length;
/* A time or place phrase can open a French sentence or close it, so both orders are right. */
const MOVES="aujourd'hui|demain|hier|hier soir|ce soir|ce matin|ce week-end|le matin|le soir|le week-end|le lundi|le samedi|le dimanche|maintenant|en \u00e9t\u00e9|en hiver|la semaine prochaine|l'ann\u00e9e prochaine|la semaine derni\u00e8re|samedi|dimanche|lundi|parfois".split("|");
const otherOrders=t=>{ const end=t.slice(-1), body=typoFr(t).replace(/[\u00a0 ]?[.!?]$/,""), out=[], low=s=>s[0].toLowerCase()+s.slice(1), up=s=>s[0].toUpperCase()+s.slice(1);
  if(end==="?") return out; const c=body.split(", ");
  if(c.length===2 && c[0].split(" ").length<4) out.push(up(low(c[1]))+" "+low(c[0])+end);
  if(c.length===1) MOVES.map(typo).forEach(m=>{ if(body.endsWith(" "+m)) out.push(up(m)+", "+low(body.slice(0,-m.length-1))+end); if(low(body).startsWith(m+" ")) out.push(up(body.slice(m.length+1))+" "+m+end); });
  return out; };
const jumbleList=k=>JUMBLE[k]??=(()=>{ const {u,n,l}=lessonAt(k), cut=t=>t.split(/(?<=[.?!])\s+(?=\p{Lu})/u), seen=new Set();
  const all=[...l.lines,...(n?[]:u.d.map(d=>[d[1],d[2]]))].flatMap(([a,b])=>{const A=cut(a),B=cut(b);return A.length===B.length?A.map((x,j)=>[x,B[j]]):[]})
    .filter(([t])=>{const c=wordCount(t),key=fold(t);if(c<3||c>9||/["(:;\u00ab]/.test(t)||seen.has(key))return false;seen.add(key);return true});
  const words=u.v.slice(l.from,l.to), used=new Set(), pick=[];
  while(pick.length<Math.min(FIVE,all.length)){ let best=-1,top=-99; all.forEach(([t],i)=>{ if(pick.includes(i))return; const c=wordCount(t), s=words.filter(w=>!used.has(w)&&uses(t,w)).length+(c>7?-1:0); if(s>top){top=s;best=i} });
    pick.push(best); words.forEach(w=>uses(all[best][0],w)&&used.add(w)); }
  return pick.sort((a,b)=>a-b).map(i=>[...all[i],...otherOrders(all[i][0])]); })();
