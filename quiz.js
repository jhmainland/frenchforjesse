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
{lv:3,to:"en",t:"Quand j'aurai le temps, je leur écrirai.",o:["When I have time, I will write to them.","When I had time, I wrote to him.","If I had time, I would write to you."]}
].map(q=>({...q,t:q.to==="fr"?typo(q.t):typoFr(q.t),o:q.o.map(q.to==="fr"?typoFr:typo)}));
