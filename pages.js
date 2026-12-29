// Text for the DELF page and the Sounds page. The facts about the exam come from France Éducation international, which runs it.
const DELF = {
intro:"The DELF, the Diplôme d'études en langue française, is France's official diploma for people learning French. It is awarded by the Ministry of Education and recognised around the world.",
exams:[
{name:"DELF A2",can:"You can handle everyday situations: shops, transport, your routine, your past and your plans.",parts:[
["Compréhension de l'oral","Listening, about 25 minutes","Short recordings about daily life, each played twice."],
["Compréhension des écrits","Reading, 30 minutes","Short everyday texts: messages, notices, instructions, articles."],
["Production écrite","Writing, 45 minutes","Two texts of at least 60 words each. One describes an event or an experience. The other is a letter or message that invites, thanks, apologises or asks."],
["Production orale","Speaking, 6 to 8 minutes","10 minutes to prepare. Introduce yourself, talk about a topic, then act out a scene with the examiner."]]},
{name:"DELF B1",can:"You can cope on your own: follow the main points, tell a story, and give your opinion with reasons.",parts:[
["Compréhension de l'oral","Listening, about 25 minutes","Longer recordings, such as conversations and radio programmes, each played twice."],
["Compréhension des écrits","Reading, 45 minutes","Find the information you need for a task, then understand an article of general interest."],
["Production écrite","Writing, 45 minutes","One text of at least 160 words, giving your point of view on a general subject."],
["Production orale","Speaking, about 15 minutes","10 minutes to prepare. Talk about yourself, act out a scene, then give your point of view on a short document."]]}],
facts:[
["How it is marked","Each of the four parts is worth 25 points. You pass with 50 points out of 100, as long as you score at least 5 in every part. Below 5 in any part, you fail, whatever your total."],
["You choose your level","Each level is a separate exam with its own diploma. You don't need the A2 to sit the B1, so aim for the highest level you can pass comfortably."],
["The order of the day","Listening, reading and writing are sat together, in that order, in one session. The speaking test is separate, one candidate at a time, with two examiners."],
["What examiners look for","Answer every point in the instructions, write at least the number of words asked for, and link your ideas. A few mistakes are expected at A2 and B1. Missing part of the task costs more."]],
steps:[
["Volumes I to III, for the A2","These cover the grammar and everyday topics of the A2: introductions, shopping, health, travel, the past, plans and letters."],
["Volumes IV and V, for the B1","These add what the B1 asks for: opinions, the subjunctive, imagining and regretting, reported speech, argument and storytelling."],
["Sit a practice paper after each volume","Papers 1 to 3 follow the shape of the A2. Paper 4 takes you from A2 to B1, and Paper 5 is at B1. Both use the shape of the B1 exam. Your result shows which of the four parts needs more work."],
["Speak and listen every day","One lesson a day is plenty. Add ten minutes with the flashcards, some French radio, and a chat in the AI Tutor or, better still, with the baker."]],
link:"https://www.france-education-international.fr/diplome/delf-tout-public"
};
["intro"].forEach(k=>DELF[k]=typo(DELF[k]));DELF.exams=DELF.exams.map(x=>({name:x.name,can:typo(x.can),parts:x.parts.map(p=>[typoFr(p[0]),typo(p[1]),typo(p[2])])}));["facts","steps"].forEach(k=>DELF[k]=DELF[k].map(x=>x.map(typo)));
const SOUNDS = {
intro:"French spelling looks harder than it is. Many letters are silent, but the same spelling nearly always makes the same sound.",
vowels:[["a","as in father, but shorter","la table","table"],["é","like the start of ay, with no glide at the end","le café","coffee"],["è ê ai","as in bed","la mère","mother"],["e","a soft uh, as in about; often dropped in speech","le petit","the small one"],["i","as in feet, but shorter","midi","noon"],["o au eau","as in go, with no glide at the end","l'eau","water"],["ou","as in soup","rouge","red"],["u","say ee, then round your lips","la lune","moon"],["eu","say é, then round your lips","deux","two"],["oi","wa, as in what","trois","three"]],
vnote:"The two that take the most practice are u and ou. Compare tu, you, and tout, all; or rue, street, and roue, wheel.",
nasal:[["an en am em","open and round, through the nose","l'enfant","child"],["on om","closer, lips rounded, through the nose","le pont","bridge"],["in im ain ein","a short a, through the nose","le vin","wine"],["un um","in Paris, much the same as in","brun","brown"]],
nasalnote:"In these, you don't pronounce the n or m. The air goes through your nose instead. Before a vowel or a second n, the sound goes back to normal: un is nasal, but une is not.",
habits:[["Silent endings","Most consonants at the end of a word are silent. The usual exceptions are c, r, f and l, the consonants in careful, though the -er of verbs is just é.","petit, grand, vous, parler","small, big, you, to speak"],
["A final -e wakes the consonant","The -e itself is silent, but it makes you say the consonant before it. That is often how you hear a feminine.","petit, petite","small"],
["Liaison","A silent final consonant can come back to life before a vowel. S and x sound like z, and d sounds like t.","les amis, un grand hôtel","the friends, a big hotel"],
["H is never pronounced","Most words that start with h behave as if they start with a vowel. A few, such as le haricot and la Hollande, refuse to join on.","l'homme, l'hôtel, le haricot","the man, the hotel, the bean"],
["The French r","It comes from the back of the throat, like a very light gargle. Start with words where it follows a hard sound, such as très and crème.","très, la crème, Paris","very, cream, Paris"],
["Ch, j and gn","Ch is sh. J, and g before e or i, is the sound in the middle of measure. Gn is like the ny in canyon.","le chat, je, la montagne","cat, I, mountain"],
["The accents","É, è and ê change the sound of e. A cedilla, ç, makes c sound like s. On a and u, an accent only tells words apart: ou, or, and où, where.","le garçon, où, ou","boy, where, or"],
["Even stress","English stresses one part of a word. French keeps every syllable about the same and leans gently on the last one.","l'université","university"]],
abc:"A ah;B bé;C cé;D dé;E euh;F effe;G gé;H ache;I i;J ji;K ka;L elle;M emme;N enne;O o;P pé;Q ku;R erre;S esse;T té;U u;V vé;W double vé;X iks;Y i grec;Z zède".split(";").map(x=>{const i=x.indexOf(" ");return[x.slice(0,i),x.slice(i+1)]}),
abcnote:"You will be asked to spell your name in hotels, at the doctor's and in listening tests. Watch G and J, which are the opposite of what English speakers expect: G is gé and J is ji."
};
["vowels","nasal","habits"].forEach(k=>SOUNDS[k]=SOUNDS[k].map(x=>x.map(typo)));["intro","vnote","nasalnote","abcnote"].forEach(k=>SOUNDS[k]=typo(SOUNDS[k]));
