# aidangarske.github.io

Source for my engineering portfolio at https://aidangarske.github.io/.

I'm a software engineer at wolfSSL and a computer science senior at Sacramento State (B.S. 2027). The site covers my work on cryptography, trusted hardware, and firmware, with case studies that link to the public pull requests behind every claim.

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | Landing page: who I am, selected work, experience, about |
| `projects/*.html` | Case studies; `wolfip`, `m33mu`, and `wolfcose` are the full deep dives |
| `projects/ecosystem.html` | Every merged pull request of mine in a public repository, filterable by topic |
| `resume.html`, `resume.pdf` | One-page resume (the PDF is printed from the HTML) |
| `style.css`, `fx.js` | All styling, and the small cursor effect on the home page hero |

Plain HTML and CSS with no framework or build step. Every page reads without JavaScript.

## Run locally

```sh
git clone https://github.com/aidangarske/aidangarske.github.io.git
cd aidangarske.github.io
python3 -m http.server 8000
```

Then open http://localhost:8000/. GitHub Pages serves the `main` branch as-is.
