# TOGAF 10 Study App

A static single-page app for studying TOGAF 10: read every topic, drill glossary flashcards, search everything, practise questions with instant feedback, and sit timed mock exams for Part 1 (Foundation) and Part 2 (Practitioner). It has no backend and no login. Progress, exam answers, the exam clock and scores are saved in the browser's `localStorage`.

Built with React, Vite, TypeScript, React Router (HashRouter), Tailwind CSS v4 and Vitest.

## Run it locally

You need Node.js 20.19 or later (22 LTS recommended).

```bash
npm install
npm run dev
```

Open the address Vite prints (usually http://localhost:5173).

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Type-check and build the static site into `dist/` |
| `npm run preview` | Serve the built `dist/` locally to check it |
| `npm test` | Run the unit tests once (`npm run test:watch` to keep watching) |
| `npm run extract-exams` | Re-create the exam JSON from `src/content/26_Mock_Exam.md` (overwrites `src/data/*.json`) |

## Editing content

Content is kept apart from the components, so you can change it without touching any code.

**Study topics: `src/content/*.md`.** Every file whose name starts with two digits (`07_Phase_A_Architecture_Vision.md`) becomes a topic page. The number sets its order and sidebar group:

| Numbers | Sidebar group |
|---|---|
| 00, 36 | Start here |
| 01–16 | Framework and ADM phases |
| 17–25 | Cross-cutting concepts |
| 27, 29–35 | ADM techniques and applying the ADM |
| 26, 28, 37 | Exam preparation |

The page title comes from the file's first `# ` heading, and the "On this page" list from its `## ` headings. Links between files such as `[Phase A](07_Phase_A_Architecture_Vision.md)` become in-app links automatically.

**Glossary and flashcards** are built from each topic's `## Key Terms — Definition vs What It Is NOT` table. The three columns are the term, the definition, and what it is often confused with. Add a row and it shows up in the glossary, the flashcards and search.

**Mock exams: `src/data/*.json`.** Each file is one paper:

```jsonc
{
  "id": "foundation",               // used in the URL: #/exams/foundation
  "title": "Foundation mock (Part 1)",
  "description": "…",
  "scoring": "standard",            // "standard" (1 point each) or "gradient"
  "durationMinutes": 60,
  "passPercent": 60,                // pass mark = ceil(max score × 60%)
  "questions": [
    {
      "id": "f1",                   // must be unique within the paper
      "section": "TOGAF Overview and Context",
      "prompt": "What does TOGAF stand for?",
      "options": [{ "key": "A", "text": "…" }, { "key": "B", "text": "…" }],
      "answer": "B",                // standard scoring
      "explanation": "Optional, shown when reviewing",
      "topic": "01_TOGAF_Overview"  // optional "revise this topic" link
    }
  ]
}
```

Gradient (Practitioner) questions add a `"scenario"` and replace `"answer"` with points per option, for example `"scores": { "A": 1, "B": 5, "C": 0, "D": 3, "E": 0 }`.

To add a new paper, save another JSON file in `src/data` and add it to the list in `src/utils/exams.ts`. `npm test` checks that the bundled papers have a valid answer for every question.

## What is included

- **38 study topics** covering the six documents of the TOGAF Standard, 10th Edition, Fundamental Content, plus a syllabus map and readiness checklist (topic 36) and Practitioner exam technique (topic 37).
- **Five timed papers:** a 10-question warm-up, Foundation mock 1 (60 questions), Foundation mock 2 (40 questions weighted like the real paper), and two Practitioner papers of 8 scenarios each. Mock 2 uses the real four-option 5/3/1/0 format.
- **Practice mode:** every question from every paper, filtered by topic area, with the answer and explanation shown straight away.
- **Glossary and flashcards** built from each topic's Key Terms table.

The official TOGAF Standard is at https://pubs.opengroup.org/togaf-standard/index.html and needs an Open Group login. Exam formats were checked against the Open Group's public examinations datasheet. No study material can guarantee a pass.

## How saving works

Everything is kept in `localStorage` under keys starting with `togaf-study:`.

- **Study progress:** topics marked as studied, the last topic opened, and flashcards marked as known.
- **Exam in progress:** answers, flagged questions, the current question and the remaining time are saved on every change and every second. After a refresh the paper reopens where you left it. The clock stops while the page is closed and continues from the saved time when you return. A paper whose time has run out is submitted automatically.
- **Scores:** the last 50 finished attempts, shown on the overview and the exams page.

Clearing site data in the browser resets everything. Saved data stays in the browser and device where it was created.

## Deploy

`npm run build` produces a fully static site in `dist/`. The build uses relative asset paths and hash-based routes (`#/topics/...`), so it works from any folder and needs no server rewrite rules.

### GitHub Pages

The workflow in `.github/workflows/deploy-pages.yml` tests, builds and publishes the app on every push to `main`.

1. Push the repository to GitHub.
2. In the repo, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main`, or run the workflow by hand from the **Actions** tab.

The site is published at `https://<user>.github.io/<repo>/`.

To publish by hand instead, build the app and push the contents of `dist/` to a `gh-pages` branch (for example with `npx gh-pages -d dist`), then pick that branch under **Settings → Pages**.

### Netlify

`netlify.toml` already sets the build command and publish folder.

1. In Netlify, choose **Add new site → Import an existing project** and pick this repository.
2. Keep the settings read from `netlify.toml` (command `npm test && npm run build`, publish `dist`) and deploy.

For a one-off upload without Git, run `npm run build` and drag the `dist` folder onto https://app.netlify.com/drop.

## Project structure

```
.
├── .github/workflows/  deploy-pages.yml (GitHub Pages)
├── scripts/            extract-exams.mjs
├── src/
│   ├── components/     Layout, Sidebar, TopicPage, Flashcard, Glossary, ExamTimer,
│   │                   QuestionCard, QuestionNavigator, ResultSummary, AdmWheel,
│   │                   Markdown, SearchBox
│   ├── pages/          Home, Topic, Glossary, Flashcards, Exams, Exam, Search, NotFound
│   ├── content/        Study guide Markdown (one file per topic)
│   ├── data/           Mock exam JSON
│   ├── hooks/          useLocalStorage, useTheme, useProgress, useExamSession
│   └── utils/          scoring, timer, examSession, content, search, storage, types
│                       (+ *.test.ts unit tests)
├── index.html
└── netlify.toml
```

The scoring, pass/fail, timer and exam-session logic in `src/utils` is written as plain functions with no React or browser dependencies, which is what the Vitest tests cover.
