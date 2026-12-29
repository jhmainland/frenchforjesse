# French for Jesse

A French course for English speakers, from the middle of A1 to the DELF A2. It has 12 chapters in three volumes, 72 short lessons, about 860 words, and three practice papers. Jean-Pierre de la Rochefoucault, a duck, is the guide.

It is built on the engine of [Lainim Tok Pisin](https://github.com/jhmainland/lainimtokpisin).

## Run it

```
python3 -m http.server 8000
```

Then open http://localhost:8000. There is no build step.

## Files

- `volume-1.js`, `volume-2.js`, `volume-3.js`: the chapters. Words, sentences, grammar, drills, dialogues and Jean-Pierre's notes are all here.
- `build.js`: turns the chapters into lessons. The format of a chapter is explained at the top.
- `content.js`: levels, volume covers and the AI Tutor's scenes.
- `exams.js`, `quiz.js`: the practice papers and the "Find my level" quiz.
- `pages.js`: the About and Sounds pages.
- `guide.js`: Jean-Pierre's pictures. His name is set here and in the greeting in `index.html`.
- `index.html`: styles, page and app code.
- `guide/`, `art/`, `covers/`: pictures. Crop them if you need to, but don't redraw them.

## Good to know

- Every word needs at least one sentence in its lesson that uses it, or the page stops with an error that names the word. Regular forms are recognised (*habiter*, *habite*); list irregular ones after the word.
- Add new words, sentences and drills at the end of a list. Saved progress goes by position.
- Accents are never needed for an answer to count, but the page always shows them.
- The AI Tutor, sentence feedback and exam marking work only when the page is opened in Claude. Everything else works anywhere.

## Checks

`tools/checks/` holds browser tests (Python, Playwright and Chrome). Run them after every change:

- `n.py`: every page loads at laptop and phone width.
- `wq.py`: every word quiz can be finished, and answers are judged fairly.
- `dr.py`: every drill can be finished, with or without accents.
- `ps.py`: no lesson repeats a picture of Jean-Pierre.
- `foot.py`: the footer matches the band above it, and lesson links stay inside a chapter.
- `flow.py`: a lesson, the tutor and all three papers from start to finish.
