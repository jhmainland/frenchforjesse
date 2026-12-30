# French for Jesse

A French course for English speakers, from the middle of A1 to the DELF B1. It has 20 chapters in five volumes, 161 short lessons, about 1,900 words, and five practice papers. François, a duck, is the guide.

It is built on the engine of [Lainim Tok Pisin](https://github.com/jhmainland/lainimtokpisin).

## Run it

```
python3 -m http.server 8000
```

Then open http://localhost:8000. There is no build step.

## Files

- `volume-1.js` to `volume-5.js`: the chapters. Words, sentences, grammar, drills, dialogues and François's notes are all here.
- `build.js`: turns the chapters into lessons. The format of a chapter is explained at the top.
- `content.js`: levels, volume covers and the AI Tutor's scenes.
- `exams.js`, `quiz.js`: the practice papers and the "Find my level" quiz.
- `pages.js`: the DELF and Sounds pages.
- `verbs.js`: the Verb Tables page: regular and irregular verbs in nine tenses and moods; add a verb to a list and its table and drill appear. The page offers one model verb for each regular ending; its drill asks one question at a time from the chosen tenses and verbs.
- Every lesson drills ten questions: grammar gaps, then verbs chosen by `verbDrill` in `verbs.js`. `TENSE_AT` and `VERB_AT` say when the course teaches each tense and verb.
- Bonus lessons, one for each new tense, are listed in `BONUS` in `content.js`. They are placeholders for now.
- `bonus.js`: the 13 verbs-only lessons, one tense each; `BONUS` in `content.js` says where each one goes. Their forms come from `verbs.js`.
- `pro.js`: Volume VI, French at work (C1 to C2), exercises in French. `PRO_CHAPTERS` names its chapters, eight lessons each. Each lesson has ten words and two expressions explained in English, gaps, a listening text or dictation, an email and a closing word quiz. Add new lessons at the end.
- The Grammar and Dictionary pages are built from the volume files, so they need no upkeep (`libPage` in `index.html`).
- `languages.js`: the flags and the language page, which links to Lainim Tok Pisin.
- `guide.js`: François's pictures. His name is set here and in the greeting in `index.html`.
- `index.html`: styles, page and app code.
- `names.js`: usernames, shared with Lainim Tok Pisin (the same file is in both repositories; change both together). People also give a first name, which François and Kapul use when they speak to them (`NAMES.hail`, `NAMES.call`). It holds the address of the Firebase database, whose two values are public by design; never put a private key here. If they are emptied, usernames are hidden and progress stays in the browser. The database's rules are in `tools/firestore.rules`, and `tools/checks/names.py` tests usernames against a stand-in. On the public site it also makes the flags open the front page shared by the courses, `/lainimtokpisin/pacific/`, whose link here ends in `?pacific` and shows the general name Learn French.
- `art/fig-*.webp`: the lettering of each tool ("Fig. 6."), kept apart from the tool so that it is the same size everywhere. Its size is in `FIG` in `index.html`.
- `guide/`, `art/`, `covers/`: pictures. Crop them if you need to, but don't redraw them. Each print is used once on the whole site. `CHAPTER_ART` in `index.html` says which chapter page shows which print.

## Good to know

- Every word needs at least one sentence in its lesson that uses it, or the page stops with an error that names the word. Regular forms are recognised (*habiter*, *habite*); list irregular ones after the word.
- Add new words, sentences and drills at the end of a list. Saved progress goes by position.
- Accents are never needed for an answer to count, but the page always shows them.
- The AI Tutor, sentence feedback and exam marking work only when the page is opened in Claude. Everything else works anywhere.

- The Word Drill (`#words` in `index.html`) uses the words being reviewed: those of finished lessons, plus or minus any switched on or off in the Dictionary (`S.rw`). It marks them like the word quiz. Rounds have up to 20 words. Reviews are spaced: a right answer brings a word back after 1, 3, 7, 14 and then 30 days (`SR_DAYS`), a miss starts it again, and when nothing is due the round is random. Each word's step is saved in `S.sr` and follows the username. It needs no upkeep when lessons are added.

## Checks

`tools/checks/` holds browser tests (Python, Playwright and Chrome). Run them after every change:

- `n.py`: every page loads at laptop and phone width.
- `wq.py`: every word quiz can be finished, and answers are judged fairly.
- `dr.py`: every drill can be finished, with or without accents.
- `ps.py`: no lesson repeats a picture of François.
- `foot.py`: the footer matches the band above it, and lesson links stay inside a chapter.
- `flow.py`: a lesson, the tutor and all five papers from start to finish.

## Credits

Many of the illustrations are adapted from the lithographs of Félix Benoist in *La Bretagne contemporaine* (1865) and the plates of Émile Muller in *Habitations ouvrières et agricoles* (1855–56). The cheesemaking tools are from Diderot and d’Alembert’s *Encyclopédie*; keep the figure number beside each one. The duck with the green tick appears only when an exercise is finished.
