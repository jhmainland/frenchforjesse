// The Verbs page. Only the present tense of regular -er, -ir and -re verbs for now.
// Each group: end, name, endings for je tu il nous vous ils, text, sound, warn, and its verbs.
// A verb: "infinitive|English|English with he or she". The last group of -er verbs change their spelling; verbForms knows how.
const noBreak = s => s.replace(/(^| )-(?=[a-z])/g,"$1\u2011").replace(/iss-/g,"iss\u2011"); // keeps -er and -iss- on one line
const VERBS = [
{end:"er",name:"-er verbs",endings:["e","es","e","ons","ez","ent"],
text:"This is the biggest group by far. Take off -er and add the endings.",
sound:"Je, tu, il and ils all sound the same: the endings -e, -es and -ent are silent. The -ez of vous sounds like é.",
warn:"Aller, to go, looks like one of these but is irregular: je vais, tu vas, il va, nous allons, vous allez, ils vont.",
verbs:"parler|speak|speaks;aimer|like, love|likes, loves;travailler|work|works;habiter|live|lives;regarder|watch|watches;écouter|listen to|listens to;chercher|look for|looks for;demander|ask|asks;donner|give|gives;jouer|play|plays;trouver|find|finds;arriver|arrive|arrives",
changes:"manger|eat|eats|Before -ons, keep an e so that the g stays soft: nous mangeons.;commencer|start|starts|Before -ons, the c needs a cedilla so that it still sounds like s: nous commençons.;acheter|buy|buys|The e becomes è, except with nous and vous.;préférer|prefer|prefers|The second é becomes è, except with nous and vous.;appeler|call|calls|The l doubles, except with nous and vous.;payer|pay|pays|The y becomes i, except with nous and vous. Je paye is also correct."},
{end:"ir",name:"-ir verbs",endings:["is","is","it","issons","issez","issent"],
text:"Take off -ir and add the endings. The plural forms all have -iss-.",
sound:"Je, tu and il sound the same, because the last s or t is silent. With ils, you hear the ss.",
warn:"Many common -ir verbs don't follow this pattern, such as partir, venir and ouvrir. Learn those one by one.",
verbs:"finir|finish|finishes;choisir|choose|chooses;réussir|succeed|succeeds;remplir|fill, fill in|fills, fills in;réfléchir|think it over|thinks it over;grandir|grow up|grows up;vieillir|grow old|grows old;obéir|obey|obeys"},
{end:"re",name:"-re verbs",endings:["s","s","","ons","ez","ent"],
text:"Take off -re and add the endings. With il, elle and on, there is no ending at all.",
sound:"Je, tu and il sound the same, because the d and s are silent. With ils, you hear the d.",
warn:"Prendre, to take, and mettre, to put, are irregular, and so are the verbs built on them, such as comprendre and permettre.",
verbs:"vendre|sell|sells;attendre|wait for|waits for;entendre|hear|hears;répondre|answer|answers;perdre|lose|loses;descendre|go down|goes down;rendre|give back|gives back"}
].map(g=>({...g,...Object.fromEntries(["name","text","sound","warn"].map(k=>[k,noBreak(typo(g[k]))])),
  verbs:[...g.verbs.split(";"),...(g.changes||"").split(";").filter(Boolean)].map(x=>{const [v,en,en3,note]=x.split("|");return{v,en,en3,note:note?noBreak(typo(note)):""}})}));

// The six forms of a verb, each as [stem, ending].
const verbForms = (g,v) => {const stem=v.slice(0,-2);return g.endings.map((e,p)=>{let s=stem;
  const strong=![3,4].includes(p);
  if(g.end==="er"){
    if(p===3&&/g$/.test(s))s+="e";
    if(p===3&&/c$/.test(s))s=s.slice(0,-1)+"ç";
    if(strong&&v==="acheter")s="achèt";
    if(strong&&v==="préférer")s="préfèr";
    if(strong&&v==="appeler")s="appell";
    if(strong&&v==="payer")s="pai";
  }
  return [s,e]})};
const SUBJECTS = [["je","I"],["tu","you"],["il, elle, on","he, she, we"],["nous","we"],["vous","you"],["ils, elles","they"]];
