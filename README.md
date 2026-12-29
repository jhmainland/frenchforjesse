# French for Jesse

A French course for Jesse, built on the engine of [Lainim Tok Pisin](https://github.com/jhmainland/lainimtokpisin): short lessons in chapters and volumes, word lists with a speaker button, "In use" sentences, Build the sentence, grammar drills, a word quiz, tips from a guide character, exams and an AI tutor.

**Status:** starting point. Every file is still the Tok Pisin course, copied as it stood on 30 December 2026. The French content, guide character and pictures replace it next.

## Run it

```
python3 -m http.server 8000
```

Then open http://localhost:8000. There is no build step.

## How the course is put together

- `index.html`: styles, page and app code.
- `content.js`, `early.js`, `vocab.js`, `sentences.js`, `first.js`: chapters, word lists and sentences. Each word needs at least one sentence that uses it, or the page stops with an error.
- `grammar.js` and `drills.js`: grammar points, drills and the guide's notes on single lessons.
- `exams.js`, `quiz.js`, `listen.js`, `jumble.js`: exams, the level quiz, listening questions and Build the sentence.
- `kapul.js`: which picture of the guide goes where.
- `pages.js`, `languages.js`: the About, Sounds and Contact pages and the language picker.
- `fr/`: the Tok Pisin course's French-language copy. Not needed for a French course for English speakers, so it can go.
- `guide/`, `art/`, `covers/`: pictures.
