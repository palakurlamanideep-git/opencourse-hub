# AGENTS.md

Notes for AI coding agents that work on this project.

## What this is

OpenCourse Hub is a static website. It helps people find free university
courses. Users can search, filter by subject and university, and save
courses in their browser.

There is no build step, no package manager and no dependencies.
The site runs from three plain files.

## Files

- `index.html` — the page structure. All text in the header, hero, platforms
  section and footer lives here.
- `styles.css` — all styles. One stylesheet, CSS variables at the top.
- `app.js` — search, filters, saved courses and rendering. One IIFE.
  It uses no framework.
- `data.js` — the course list. `const COURSES` is an array of objects.
- `AGENTS.md` — this file.

## Data shape

Every course in `data.js` must have these keys:

```js
{
  title: "Introduction to Algorithms",   // course name
  provider: "MIT OpenCourseWare",        // university or platform
  topic: "Computer Science",             // one of the subject names
  level: "Intermediate",                 // "Intro", "Intermediate" or "Advanced"
  desc: "One or two short sentences.",   // shown on the card
  url: "https://ocw.mit.edu/courses/...",// real, working course page
  tags: ["algorithms", "data structures"]// extra search words, lowercase
}
```

The subject chips and the university dropdown are built from the data.
To add a subject or a university, add a course with that value. No other
file needs to change.

## Rules for changes

1. Use only the course page URL after checking it returns HTTP 200.
   Do not invent URLs.
2. Keep the site free of dependencies and build tools.
3. Keep the HTML text in simple English. Short sentences. Active voice.
4. Keep all colours, spacing and radius values in the CSS variables.
5. Do not add tracking, cookies, sign-in, a backend or analytics.
6. Saved courses use `localStorage` key `oc-hub-saved`, which holds an
   array of course URLs. Keep this format if you change the save feature.
7. The layout must work at 320px wide and must not scroll sideways.

## How to run and check

Start a static server in the project folder:

```sh
python3 -m http.server 3001 --bind 0.0.0.0
```

Open `http://localhost:3001/`.

Checks before you finish:

```sh
node --check app.js && node --check data.js
```

Then confirm in a browser:

- The card count equals the number of courses in `data.js`.
- Search, subject chips, the university dropdown and the saved filter
  all change the list.
- No console errors.
- The page has no horizontal scroll at 320px wide.

## Style notes

- Accent colour is MIT red `#a31f34`. Do not change the palette without
  a reason.
- The page is light theme only. Dark mode is not part of the design.
- The site is a course index. Course content belongs to the universities.
