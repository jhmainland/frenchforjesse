// The "Find my level" quiz, marked without AI. to: "fr" = English into French, "en" = French into English. lv: the level it tests.
// o: the right answer first, then two wrong ones. They are shuffled on the page.
const QUIZ=[
{lv:1,to:"fr",t:"I am thirty.",o:["J'ai trente ans.","Je suis trente.","Je suis trente ans."]},
{lv:1,to:"fr",t:"I don't have any sugar.",o:["Je n'ai pas de sucre.","Je n'ai pas du sucre.","Je ne pas ai de sucre."]},
{lv:1,to:"en",t:"On va au cinéma ce soir ?",o:["Shall we go to the cinema this evening?","Did they go to the cinema last night?","Is the cinema open this evening?"]},
{lv:2,to:"fr",t:"I get up at seven o'clock.",o:["Je me lève à sept heures.","Je lève à sept heures.","Je suis levé sept heures."]},
{lv:2,to:"fr",t:"Léa went to the market.",o:["Léa est allée au marché.","Léa a allé au marché.","Léa est aller à le marché."]},
{lv:2,to:"en",t:"Je suis malade depuis deux jours.",o:["I have been ill for two days.","I was ill two days ago.","I will be ill for two days."]},
{lv:3,to:"fr",t:"I was asleep when you phoned.",o:["Je dormais quand tu as téléphoné.","J'ai dormi quand tu téléphonais.","Je dors quand tu as téléphoné."]},
{lv:4,to:"fr",t:"If I had time, I would read more.",o:["Si j'avais le temps, je lirais plus.","Si j'aurais le temps, je lisais plus.","Si j'ai le temps, je lirai plus."]},
{lv:5,to:"en",t:"J'ai beau chercher, je ne trouve pas.",o:["However hard I look, I can't find it.","I looked well, so I found it.","It is beautiful, but I can't find it."]},
{lv:5,to:"fr",t:"I regret not having come.",o:["Je regrette de ne pas être venu.","Je regrette que je n'ai pas venu.","Je regrette de n'être pas venir."]},
{lv:4,to:"en",t:"Il faut que je lui en parle avant qu'il parte.",o:["I have to talk to him about it before he leaves.","I had to talk to him because he was leaving.","He has to talk to me about it before I leave."]},
{lv:3,to:"en",t:"Quand j'aurai le temps, je leur écrirai.",o:["When I have time, I will write to them.","When I had time, I wrote to him.","If I had time, I would write to you."]}
].map(q=>({...q,t:q.to==="fr"?typo(q.t):typoFr(q.t),o:q.o.map(q.to==="fr"?typoFr:typo)}));
