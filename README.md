# Data Engineer Practice Exam

A free practice exam for the AWS Certified Data Engineer – Associate certification (DEA-C01). It has 15 original questions, a 30-minute clock, and an explanation for every option, in English and Spanish.

It runs entirely in the browser, with no backend, no dependencies, and no build step.

**[Open the live demo](https://alexandermydat.github.io/data-engineer-practice-exam/)**

![Start page with the exam and an answer sheet that groups the 15 questions by domain](screenshots/home.png)

## Features

- **Timed exam.** 15 questions in 30 minutes, the same pace of 2 minutes per question as the real exam.
- **Balanced topics.** The questions are split across the four exam domains in roughly the same proportion as the official exam.
- **Useful feedback.** After you finish, you see why each option is right or wrong, with a link to the AWS documentation page that supports the answer.
- **Different order every time.** Questions and options are shuffled on each attempt.
- **Two languages.** You can switch between English and Spanish.
- **Resume later.** An exam in progress survives closing the page, and the clock keeps running, as in a real exam.
- **Works offline and on phones.** After the first visit it opens without a connection, and it can be added to the home screen.
- **Accessible.** Keyboard navigation, visible focus, screen reader labels, dark mode, and reduced motion are supported.

![A question during the exam, with the remaining time and a map of answered and marked questions](screenshots/question.png)

![Results page with the score, the result per domain, and a map to review each question](screenshots/results.png)

## Exam content

| Domain | Weight in the real exam | Questions here |
| --- | --- | --- |
| Data ingestion and transformation | 34% | 5 |
| Data store management | 26% | 4 |
| Data operations and support | 22% | 3 |
| Data security and governance | 18% | 3 |

Two of the questions ask for two answers. The score is the percentage of correct answers, and unanswered questions count as wrong. The 72% target is a study goal. The real exam uses a scaled score from 100 to 1,000, so the two cannot be compared directly.

## Run it on your computer

Download the repository and open `index.html` in a browser.

To also test the offline mode, serve the folder over HTTP and visit <http://localhost:8000>:

```bash
python3 -m http.server 8000
```

## Publish it with GitHub Pages

1. Push these files to the `main` branch of a repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and the `/ (root)` folder, then save.

The site is available after a few minutes at `https://alexandermydat.github.io/data-engineer-practice-exam/`. All paths are relative, so it works under any repository name.

## How it works

```mermaid
flowchart LR
  A[GitHub Pages] -->|HTML, CSS, JavaScript| B[Browser]
  B --> C[Exam logic<br>app.js]
  D[Question bank<br>questions.js] --> C
  C <-->|answers, results, language| E[(localStorage)]
  B <-->|offline copy| F[(Service worker cache)]
```

GitHub Pages only delivers static files. The browser shuffles the questions, runs the clock, calculates the score, and stores the progress.

| File | Purpose |
| --- | --- |
| `index.html` | The page that loads everything else |
| `app.js` | Exam logic, interface, and texts in both languages |
| `questions.js` | The 15 questions, with options, explanations, and sources |
| `styles.css` | Design, inspired by paper answer sheets |
| `sw.js` | Service worker that keeps an offline copy |
| `manifest.webmanifest`, `icon-*.png` | Name and icons for the home screen |
| `tests/questions.test.mjs` | Checks that the question bank is complete and consistent |
| `.nojekyll` | Tells GitHub Pages to publish the files as they are |

### Design decisions

- **Plain JavaScript.** The app has a handful of screens, so a framework would add more weight than value.
- **The deadline is stored, not the remaining seconds.** Reloading the page cannot pause or reset the clock.
- **Prefixed storage.** All the GitHub Pages projects of an account share one origin. This app prefixes its storage keys and caches so that it does not touch the data of other projects.
- **Network first.** The service worker looks for the latest version and uses the saved copy only when there is no connection.

## Change the questions

Edit `questions.js`. Each question has a domain, a documentation link, the text in both languages, and its options. An option with `ok: true` is a correct answer.

Then run the checks, which need Node.js 20 or later:

```bash
node --test
```

The checks expect 15 questions split 5, 4, 3, and 3. Update `tests/questions.test.mjs` if you want a different number.

## Privacy

There are no accounts, cookies, or analytics in this app. Answers and results stay in the browser and can be deleted from the start page. GitHub hosts the site and may log visits under its own privacy policy.

The answers are part of the public source code, so this project is meant for self-study, not for graded assessments.

## Disclaimer

This is an independent study project. It is not affiliated with, sponsored by, or endorsed by Amazon Web Services. AWS and the names of its services are trademarks of Amazon.com, Inc. or its affiliates.

The questions are original and based on public AWS documentation. They are not real exam questions. AWS services change, so check the linked documentation if something looks out of date.

## License

Released under the [MIT License](LICENSE).
