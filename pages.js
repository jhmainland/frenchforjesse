// Text for the About and Sounds pages.
// ABOUT: [picture, heading, paragraphs, examples [French, English, note]]
const ABOUT = [
["pond","Where the course starts and ends",["This course starts in the middle of A1. It assumes you can already say hello, count to twenty and recognise a few common words. It ends at A2, the level of the DELF A2 exam.","There are three volumes of four chapters. Each chapter has six lessons of about 12 words, with one or two grammar points at a time."]],
["tick","What the DELF A2 asks for",["The DELF is the official French diploma for learners, awarded by France's Ministry of Education. At A2 there are four parts, worth 25 points each: listening, reading, writing and speaking. You need 50 points out of 100 to pass, and at least 5 in every part.","The three practice papers here follow the same four parts."],
 [["Compréhension de l'oral","listening","About 25 minutes. Short recordings, played twice."],["Compréhension des écrits","reading","30 minutes. Short everyday texts."],["Production écrite","writing","45 minutes. Two texts of at least 60 words each."],["Production orale","speaking","6 to 8 minutes, after 10 minutes to prepare. Introduce yourself, talk about a topic, then act out a scene with the examiner."]]],
["lookup","Words you half know already",["English took thousands of words from French after 1066, so you can guess a lot. Just watch out for the false friends."],
 [["la librairie","bookshop","A library is une bibliothèque."],["la monnaie","small change, currency","Money is l'argent."],["assister à","to attend","To assist is aider."],["actuellement","at the moment","Actually is en fait."],["rester","to stay","To rest is se reposer."],["blessé","injured","Not blessed at all, poor thing."]]]
].map(([p,t,ps,eg])=>[p,typo(t),ps.map(typo),eg&&eg.map(x=>[typoFr(x[0]),typo(x[1]),typo(x[2])])]);
const STUDY = {
steps:[["One lesson a day","Each lesson teaches about 12 words and one grammar point. That is enough for one day. Add some French radio, a podcast or a chat with the baker, and you will move faster."],
["Keep the words with flashcards","Download the flashcards under each word list and import them into Anki or Flashcards Deluxe. These apps show you a word again just before you are likely to forget it. Ten minutes a day is worth more than an hour on Sunday."],
["Take your new words out for a spin","Open the AI Tutor after a lesson and try to use five of the new words. Nobody is watching, so make mistakes."],
["Write one sentence","Most lessons ask for a sentence, or two, with a few of the new words. Odd sentences are welcome. They are easier to remember."],
["Sit a practice paper","When you finish a volume, try its practice paper. It shows you which of the four parts needs more work."]].map(x=>x.map(typo))
};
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
