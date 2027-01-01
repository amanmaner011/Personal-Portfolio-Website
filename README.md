# Portfolio website

Personal site of Aman Maner. Plain HTML, CSS and JavaScript with no build step.
Every section has two versions, switched in the header: plain English and technical.

- Work, projects, skills, courses and the three problems: lists in `script.js`
- Education, timeline and section headings: `index.html`
- `both('plain text', 'technical text')` in `script.js`, or `class="p"` and `class="t"` in the HTML, sets the two versions
- After changing `script.js` or `style.css`, raise the `?v=` number in `index.html` so visitors get the new file
- Run locally: `python -m http.server 4173`, then open http://localhost:4173
